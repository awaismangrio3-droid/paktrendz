var __typeError = (msg) => {
  throw TypeError(msg);
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
var _client, _currentQuery, _currentQueryInitialState, _currentResult, _currentResultState, _currentResultOptions, _currentThenable, _selectError, _selectFn, _selectResult, _lastQueryWithDefinedData, _staleTimeoutId, _refetchIntervalId, _currentRefetchInterval, _trackedProps, _QueryObserver_instances, executeFetch_fn, updateStaleTimeout_fn, computeRefetchInterval_fn, updateRefetchInterval_fn, updateTimers_fn, clearStaleTimeout_fn, clearRefetchInterval_fn, updateQuery_fn, notify_fn, _a;
import { a7 as ProtocolError, a8 as TimeoutWaitingForResponseErrorCode, a9 as utf8ToBytes, aa as ExternalError, ab as MissingRootKeyErrorCode, ac as Certificate, ad as lookupResultToBuffer, ae as RequestStatusResponseStatus, af as UnknownError, ag as RequestStatusDoneNoReplyErrorCode, ah as RejectError, ai as CertifiedRejectErrorCode, aj as UNREACHABLE_ERROR, ak as InputError, al as InvalidReadStateRequestErrorCode, am as ReadRequestType, an as Principal, ao as IDL, ap as MissingCanisterIdErrorCode, aq as HttpAgent, ar as encode, as as QueryResponseStatus, at as UncertifiedRejectErrorCode, au as isV3ResponseBody, av as isV2ResponseBody, aw as UncertifiedRejectUpdateErrorCode, ax as UnexpectedErrorCode, ay as decode, az as Subscribable, aA as pendingThenable, aB as resolveEnabled, aC as shallowEqualObjects, aD as resolveStaleTime, aE as noop, aF as environmentManager, aG as isValidTimeout, aH as timeUntilStale, aI as timeoutManager, aJ as focusManager, aK as fetchState, aL as replaceData, aM as notifyManager, r as reactExports, aN as shouldThrowError, aO as useQueryClient, aP as useInternetIdentity, aQ as createActorWithConfig, aR as Record, aS as Variant, aT as Vec, aU as Opt, aV as Service, aW as Func, aX as Nat, aY as Bool, aZ as Text, a_ as Principal$1, a$ as Null, b0 as Int, b1 as Float64 } from "./index-DXtAS-rr.js";
const FIVE_MINUTES_IN_MSEC = 5 * 60 * 1e3;
function defaultStrategy() {
  return chain(conditionalDelay(once(), 1e3), backoff(1e3, 1.2), timeout(FIVE_MINUTES_IN_MSEC));
}
function once() {
  let first = true;
  return async () => {
    if (first) {
      first = false;
      return true;
    }
    return false;
  };
}
function conditionalDelay(condition, timeInMsec) {
  return async (canisterId, requestId, status) => {
    if (await condition(canisterId, requestId, status)) {
      return new Promise((resolve) => setTimeout(resolve, timeInMsec));
    }
  };
}
function timeout(timeInMsec) {
  const end = Date.now() + timeInMsec;
  return async (_canisterId, requestId, status) => {
    if (Date.now() > end) {
      throw ProtocolError.fromCode(new TimeoutWaitingForResponseErrorCode(`Request timed out after ${timeInMsec} msec`, requestId, status));
    }
  };
}
function backoff(startingThrottleInMsec, backoffFactor) {
  let currentThrottling = startingThrottleInMsec;
  return () => new Promise((resolve) => setTimeout(() => {
    currentThrottling *= backoffFactor;
    resolve();
  }, currentThrottling));
}
function chain(...strategies) {
  return async (canisterId, requestId, status) => {
    for (const a of strategies) {
      await a(canisterId, requestId, status);
    }
  };
}
const DEFAULT_POLLING_OPTIONS = {
  preSignReadStateRequest: false
};
function hasProperty(value, property) {
  return Object.prototype.hasOwnProperty.call(value, property);
}
function isObjectWithProperty(value, property) {
  return value !== null && typeof value === "object" && hasProperty(value, property);
}
function hasFunction(value, property) {
  return hasProperty(value, property) && typeof value[property] === "function";
}
function isSignedReadStateRequestWithExpiry(value) {
  return isObjectWithProperty(value, "body") && isObjectWithProperty(value.body, "content") && value.body.content.request_type === ReadRequestType.ReadState && isObjectWithProperty(value.body.content, "ingress_expiry") && typeof value.body.content.ingress_expiry === "object" && value.body.content.ingress_expiry !== null && hasFunction(value.body.content.ingress_expiry, "toHash");
}
async function pollForResponse(agent, canisterId, requestId, options = {}) {
  const path = [utf8ToBytes("request_status"), requestId];
  let state;
  let currentRequest;
  const preSignReadStateRequest = options.preSignReadStateRequest ?? false;
  if (preSignReadStateRequest) {
    currentRequest = await constructRequest({
      paths: [path],
      agent,
      pollingOptions: options
    });
    state = await agent.readState(canisterId, { paths: [path] }, void 0, currentRequest);
  } else {
    state = await agent.readState(canisterId, { paths: [path] });
  }
  if (agent.rootKey == null) {
    throw ExternalError.fromCode(new MissingRootKeyErrorCode());
  }
  const cert = await Certificate.create({
    certificate: state.certificate,
    rootKey: agent.rootKey,
    canisterId,
    blsVerify: options.blsVerify,
    agent
  });
  const maybeBuf = lookupResultToBuffer(cert.lookup_path([...path, utf8ToBytes("status")]));
  let status;
  if (typeof maybeBuf === "undefined") {
    status = RequestStatusResponseStatus.Unknown;
  } else {
    status = new TextDecoder().decode(maybeBuf);
  }
  switch (status) {
    case RequestStatusResponseStatus.Replied: {
      return {
        reply: lookupResultToBuffer(cert.lookup_path([...path, "reply"])),
        certificate: cert
      };
    }
    case RequestStatusResponseStatus.Received:
    case RequestStatusResponseStatus.Unknown:
    case RequestStatusResponseStatus.Processing: {
      const strategy = options.strategy ?? defaultStrategy();
      await strategy(canisterId, requestId, status);
      return pollForResponse(agent, canisterId, requestId, {
        ...options,
        // Pass over either the strategy already provided or the new one created above
        strategy,
        request: currentRequest
      });
    }
    case RequestStatusResponseStatus.Rejected: {
      const rejectCode = new Uint8Array(lookupResultToBuffer(cert.lookup_path([...path, "reject_code"])))[0];
      const rejectMessage = new TextDecoder().decode(lookupResultToBuffer(cert.lookup_path([...path, "reject_message"])));
      const errorCodeBuf = lookupResultToBuffer(cert.lookup_path([...path, "error_code"]));
      const errorCode = errorCodeBuf ? new TextDecoder().decode(errorCodeBuf) : void 0;
      throw RejectError.fromCode(new CertifiedRejectErrorCode(requestId, rejectCode, rejectMessage, errorCode));
    }
    case RequestStatusResponseStatus.Done:
      throw UnknownError.fromCode(new RequestStatusDoneNoReplyErrorCode(requestId));
  }
  throw UNREACHABLE_ERROR;
}
async function constructRequest(options) {
  var _a2;
  const { paths, agent, pollingOptions } = options;
  if (pollingOptions.request && isSignedReadStateRequestWithExpiry(pollingOptions.request)) {
    return pollingOptions.request;
  }
  const request = await ((_a2 = agent.createReadStateRequest) == null ? void 0 : _a2.call(agent, {
    paths
  }, void 0));
  if (!isSignedReadStateRequestWithExpiry(request)) {
    throw InputError.fromCode(new InvalidReadStateRequestErrorCode(request));
  }
  return request;
}
const metadataSymbol = Symbol.for("ic-agent-metadata");
class Actor {
  /**
   * Get the Agent class this Actor would call, or undefined if the Actor would use
   * the default agent (global.ic.agent).
   * @param actor The actor to get the agent of.
   */
  static agentOf(actor) {
    return actor[metadataSymbol].config.agent;
  }
  /**
   * Get the interface of an actor, in the form of an instance of a Service.
   * @param actor The actor to get the interface of.
   */
  static interfaceOf(actor) {
    return actor[metadataSymbol].service;
  }
  static canisterIdOf(actor) {
    return Principal.from(actor[metadataSymbol].config.canisterId);
  }
  static createActorClass(interfaceFactory, options) {
    const service = interfaceFactory({ IDL });
    class CanisterActor extends Actor {
      constructor(config) {
        if (!config.canisterId) {
          throw InputError.fromCode(new MissingCanisterIdErrorCode(config.canisterId));
        }
        const canisterId = typeof config.canisterId === "string" ? Principal.fromText(config.canisterId) : config.canisterId;
        super({
          config: {
            ...DEFAULT_ACTOR_CONFIG,
            ...config,
            canisterId
          },
          service
        });
        for (const [methodName, func] of service._fields) {
          if (options == null ? void 0 : options.httpDetails) {
            func.annotations.push(ACTOR_METHOD_WITH_HTTP_DETAILS);
          }
          if (options == null ? void 0 : options.certificate) {
            func.annotations.push(ACTOR_METHOD_WITH_CERTIFICATE);
          }
          this[methodName] = _createActorMethod(this, methodName, func, config.blsVerify);
        }
      }
    }
    return CanisterActor;
  }
  /**
   * Creates an actor with the given interface factory and configuration.
   *
   * The [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package can be used to generate the interface factory for your canister.
   * @param interfaceFactory - the interface factory for the actor, typically generated by the [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package
   * @param configuration - the configuration for the actor
   * @returns an actor with the given interface factory and configuration
   * @example
   * Using the interface factory generated by the [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package:
   * ```ts
   * import { Actor, HttpAgent } from '@icp-sdk/core/agent';
   * import { Principal } from '@icp-sdk/core/principal';
   * import { idlFactory } from './api/declarations/hello-world.did';
   *
   * const canisterId = Principal.fromText('rrkah-fqaaa-aaaaa-aaaaq-cai');
   *
   * const agent = await HttpAgent.create({
   *   host: 'https://icp-api.io',
   * });
   *
   * const actor = Actor.createActor(idlFactory, {
   *   agent,
   *   canisterId,
   * });
   *
   * const response = await actor.greet('world');
   * console.log(response);
   * ```
   * @example
   * Using the `createActor` wrapper function generated by the [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package:
   * ```ts
   * import { HttpAgent } from '@icp-sdk/core/agent';
   * import { Principal } from '@icp-sdk/core/principal';
   * import { createActor } from './api/hello-world';
   *
   * const canisterId = Principal.fromText('rrkah-fqaaa-aaaaa-aaaaq-cai');
   *
   * const agent = await HttpAgent.create({
   *   host: 'https://icp-api.io',
   * });
   *
   * const actor = createActor(canisterId, {
   *   agent,
   * });
   *
   * const response = await actor.greet('world');
   * console.log(response);
   * ```
   */
  static createActor(interfaceFactory, configuration) {
    if (!configuration.canisterId) {
      throw InputError.fromCode(new MissingCanisterIdErrorCode(configuration.canisterId));
    }
    return new (this.createActorClass(interfaceFactory))(configuration);
  }
  /**
   * Returns an actor with methods that return the http response details along with the result
   * @param interfaceFactory - the interface factory for the actor
   * @param configuration - the configuration for the actor
   * @deprecated - use createActor with actorClassOptions instead
   */
  static createActorWithHttpDetails(interfaceFactory, configuration) {
    return new (this.createActorClass(interfaceFactory, { httpDetails: true }))(configuration);
  }
  /**
   * Returns an actor with methods that return the http response details along with the result
   * @param interfaceFactory - the interface factory for the actor
   * @param configuration - the configuration for the actor
   * @param actorClassOptions - options for the actor class extended details to return with the result
   */
  static createActorWithExtendedDetails(interfaceFactory, configuration, actorClassOptions = {
    httpDetails: true,
    certificate: true
  }) {
    return new (this.createActorClass(interfaceFactory, actorClassOptions))(configuration);
  }
  constructor(metadata) {
    this[metadataSymbol] = Object.freeze(metadata);
  }
}
function decodeReturnValue(types, msg) {
  const returnValues = decode(types, msg);
  switch (returnValues.length) {
    case 0:
      return void 0;
    case 1:
      return returnValues[0];
    default:
      return returnValues;
  }
}
const DEFAULT_ACTOR_CONFIG = {
  pollingOptions: DEFAULT_POLLING_OPTIONS
};
const ACTOR_METHOD_WITH_HTTP_DETAILS = "http-details";
const ACTOR_METHOD_WITH_CERTIFICATE = "certificate";
function _createActorMethod(actor, methodName, func, blsVerify) {
  let caller;
  if (func.annotations.includes("query") || func.annotations.includes("composite_query")) {
    caller = async (options, ...args) => {
      var _a2, _b;
      options = {
        ...options,
        ...(_b = (_a2 = actor[metadataSymbol].config).queryTransform) == null ? void 0 : _b.call(_a2, methodName, args, {
          ...actor[metadataSymbol].config,
          ...options
        })
      };
      const agent = options.agent || actor[metadataSymbol].config.agent || new HttpAgent();
      const cid = Principal.from(options.canisterId || actor[metadataSymbol].config.canisterId);
      const arg = encode(func.argTypes, args);
      const result = await agent.query(cid, {
        methodName,
        arg,
        effectiveCanisterId: options.effectiveCanisterId
      });
      const httpDetails = {
        ...result.httpDetails,
        requestDetails: result.requestDetails
      };
      switch (result.status) {
        case QueryResponseStatus.Rejected: {
          const uncertifiedRejectErrorCode = new UncertifiedRejectErrorCode(result.requestId, result.reject_code, result.reject_message, result.error_code, result.signatures);
          uncertifiedRejectErrorCode.callContext = {
            canisterId: cid,
            methodName,
            httpDetails
          };
          throw RejectError.fromCode(uncertifiedRejectErrorCode);
        }
        case QueryResponseStatus.Replied:
          return func.annotations.includes(ACTOR_METHOD_WITH_HTTP_DETAILS) ? {
            httpDetails,
            result: decodeReturnValue(func.retTypes, result.reply.arg)
          } : decodeReturnValue(func.retTypes, result.reply.arg);
      }
    };
  } else {
    caller = async (options, ...args) => {
      var _a2, _b;
      options = {
        ...options,
        ...(_b = (_a2 = actor[metadataSymbol].config).callTransform) == null ? void 0 : _b.call(_a2, methodName, args, {
          ...actor[metadataSymbol].config,
          ...options
        })
      };
      const agent = options.agent || actor[metadataSymbol].config.agent || HttpAgent.createSync();
      const { canisterId, effectiveCanisterId, pollingOptions } = {
        ...DEFAULT_ACTOR_CONFIG,
        ...actor[metadataSymbol].config,
        ...options
      };
      const cid = Principal.from(canisterId);
      const ecid = effectiveCanisterId !== void 0 ? Principal.from(effectiveCanisterId) : cid;
      const arg = encode(func.argTypes, args);
      const { requestId, response, requestDetails } = await agent.call(cid, {
        methodName,
        arg,
        effectiveCanisterId: ecid,
        nonce: options.nonce
      });
      let reply;
      let certificate;
      if (isV3ResponseBody(response.body)) {
        if (agent.rootKey == null) {
          throw ExternalError.fromCode(new MissingRootKeyErrorCode());
        }
        const cert = response.body.certificate;
        certificate = await Certificate.create({
          certificate: cert,
          rootKey: agent.rootKey,
          canisterId: ecid,
          blsVerify,
          agent
        });
        const path = [utf8ToBytes("request_status"), requestId];
        const status = new TextDecoder().decode(lookupResultToBuffer(certificate.lookup_path([...path, "status"])));
        switch (status) {
          case "replied":
            reply = lookupResultToBuffer(certificate.lookup_path([...path, "reply"]));
            break;
          case "rejected": {
            const rejectCode = new Uint8Array(lookupResultToBuffer(certificate.lookup_path([...path, "reject_code"])))[0];
            const rejectMessage = new TextDecoder().decode(lookupResultToBuffer(certificate.lookup_path([...path, "reject_message"])));
            const error_code_buf = lookupResultToBuffer(certificate.lookup_path([...path, "error_code"]));
            const error_code = error_code_buf ? new TextDecoder().decode(error_code_buf) : void 0;
            const certifiedRejectErrorCode = new CertifiedRejectErrorCode(requestId, rejectCode, rejectMessage, error_code);
            certifiedRejectErrorCode.callContext = {
              canisterId: cid,
              methodName,
              httpDetails: response
            };
            throw RejectError.fromCode(certifiedRejectErrorCode);
          }
        }
      } else if (isV2ResponseBody(response.body)) {
        const { reject_code, reject_message, error_code } = response.body;
        const errorCode = new UncertifiedRejectUpdateErrorCode(requestId, reject_code, reject_message, error_code);
        errorCode.callContext = {
          canisterId: cid,
          methodName,
          httpDetails: response
        };
        throw RejectError.fromCode(errorCode);
      }
      if (response.status === 202) {
        const pollOptions = {
          ...pollingOptions,
          blsVerify
        };
        const response2 = await pollForResponse(agent, ecid, requestId, pollOptions);
        certificate = response2.certificate;
        reply = response2.reply;
      }
      const shouldIncludeHttpDetails = func.annotations.includes(ACTOR_METHOD_WITH_HTTP_DETAILS);
      const shouldIncludeCertificate = func.annotations.includes(ACTOR_METHOD_WITH_CERTIFICATE);
      const httpDetails = { ...response, requestDetails };
      if (reply !== void 0) {
        if (shouldIncludeHttpDetails && shouldIncludeCertificate) {
          return {
            httpDetails,
            certificate,
            result: decodeReturnValue(func.retTypes, reply)
          };
        } else if (shouldIncludeCertificate) {
          return {
            certificate,
            result: decodeReturnValue(func.retTypes, reply)
          };
        } else if (shouldIncludeHttpDetails) {
          return {
            httpDetails,
            result: decodeReturnValue(func.retTypes, reply)
          };
        }
        return decodeReturnValue(func.retTypes, reply);
      } else {
        const errorCode = new UnexpectedErrorCode(`Call was returned undefined. We cannot determine if the call was successful or not. Return types: [${func.retTypes.map((t) => t.display()).join(",")}].`);
        errorCode.callContext = {
          canisterId: cid,
          methodName,
          httpDetails
        };
        throw UnknownError.fromCode(errorCode);
      }
    };
  }
  const handler = (...args) => caller({}, ...args);
  handler.withOptions = (options) => (...args) => caller(options, ...args);
  return handler;
}
var QueryObserver = (_a = class extends Subscribable {
  constructor(client, options) {
    super();
    __privateAdd(this, _QueryObserver_instances);
    __privateAdd(this, _client);
    __privateAdd(this, _currentQuery);
    __privateAdd(this, _currentQueryInitialState);
    __privateAdd(this, _currentResult);
    __privateAdd(this, _currentResultState);
    __privateAdd(this, _currentResultOptions);
    __privateAdd(this, _currentThenable);
    __privateAdd(this, _selectError);
    __privateAdd(this, _selectFn);
    __privateAdd(this, _selectResult);
    // This property keeps track of the last query with defined data.
    // It will be used to pass the previous data and query to the placeholder function between renders.
    __privateAdd(this, _lastQueryWithDefinedData);
    __privateAdd(this, _staleTimeoutId);
    __privateAdd(this, _refetchIntervalId);
    __privateAdd(this, _currentRefetchInterval);
    __privateAdd(this, _trackedProps, /* @__PURE__ */ new Set());
    this.options = options;
    __privateSet(this, _client, client);
    __privateSet(this, _selectError, null);
    __privateSet(this, _currentThenable, pendingThenable());
    this.bindMethods();
    this.setOptions(options);
  }
  bindMethods() {
    this.refetch = this.refetch.bind(this);
  }
  onSubscribe() {
    if (this.listeners.size === 1) {
      __privateGet(this, _currentQuery).addObserver(this);
      if (shouldFetchOnMount(__privateGet(this, _currentQuery), this.options)) {
        __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
      } else {
        this.updateResult();
      }
      __privateMethod(this, _QueryObserver_instances, updateTimers_fn).call(this);
    }
  }
  onUnsubscribe() {
    if (!this.hasListeners()) {
      this.destroy();
    }
  }
  shouldFetchOnReconnect() {
    return shouldFetchOn(
      __privateGet(this, _currentQuery),
      this.options,
      this.options.refetchOnReconnect
    );
  }
  shouldFetchOnWindowFocus() {
    return shouldFetchOn(
      __privateGet(this, _currentQuery),
      this.options,
      this.options.refetchOnWindowFocus
    );
  }
  destroy() {
    this.listeners = /* @__PURE__ */ new Set();
    __privateMethod(this, _QueryObserver_instances, clearStaleTimeout_fn).call(this);
    __privateMethod(this, _QueryObserver_instances, clearRefetchInterval_fn).call(this);
    __privateGet(this, _currentQuery).removeObserver(this);
  }
  setOptions(options) {
    const prevOptions = this.options;
    const prevQuery = __privateGet(this, _currentQuery);
    this.options = __privateGet(this, _client).defaultQueryOptions(options);
    if (this.options.enabled !== void 0 && typeof this.options.enabled !== "boolean" && typeof this.options.enabled !== "function" && typeof resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== "boolean") {
      throw new Error(
        "Expected enabled to be a boolean or a callback that returns a boolean"
      );
    }
    __privateMethod(this, _QueryObserver_instances, updateQuery_fn).call(this);
    __privateGet(this, _currentQuery).setOptions(this.options);
    if (prevOptions._defaulted && !shallowEqualObjects(this.options, prevOptions)) {
      __privateGet(this, _client).getQueryCache().notify({
        type: "observerOptionsUpdated",
        query: __privateGet(this, _currentQuery),
        observer: this
      });
    }
    const mounted = this.hasListeners();
    if (mounted && shouldFetchOptionally(
      __privateGet(this, _currentQuery),
      prevQuery,
      this.options,
      prevOptions
    )) {
      __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
    }
    this.updateResult();
    if (mounted && (__privateGet(this, _currentQuery) !== prevQuery || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== resolveEnabled(prevOptions.enabled, __privateGet(this, _currentQuery)) || resolveStaleTime(this.options.staleTime, __privateGet(this, _currentQuery)) !== resolveStaleTime(prevOptions.staleTime, __privateGet(this, _currentQuery)))) {
      __privateMethod(this, _QueryObserver_instances, updateStaleTimeout_fn).call(this);
    }
    const nextRefetchInterval = __privateMethod(this, _QueryObserver_instances, computeRefetchInterval_fn).call(this);
    if (mounted && (__privateGet(this, _currentQuery) !== prevQuery || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== resolveEnabled(prevOptions.enabled, __privateGet(this, _currentQuery)) || nextRefetchInterval !== __privateGet(this, _currentRefetchInterval))) {
      __privateMethod(this, _QueryObserver_instances, updateRefetchInterval_fn).call(this, nextRefetchInterval);
    }
  }
  getOptimisticResult(options) {
    const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), options);
    const result = this.createResult(query, options);
    if (shouldAssignObserverCurrentProperties(this, result)) {
      __privateSet(this, _currentResult, result);
      __privateSet(this, _currentResultOptions, this.options);
      __privateSet(this, _currentResultState, __privateGet(this, _currentQuery).state);
    }
    return result;
  }
  getCurrentResult() {
    return __privateGet(this, _currentResult);
  }
  trackResult(result, onPropTracked) {
    return new Proxy(result, {
      get: (target, key) => {
        this.trackProp(key);
        onPropTracked == null ? void 0 : onPropTracked(key);
        if (key === "promise") {
          this.trackProp("data");
          if (!this.options.experimental_prefetchInRender && __privateGet(this, _currentThenable).status === "pending") {
            __privateGet(this, _currentThenable).reject(
              new Error(
                "experimental_prefetchInRender feature flag is not enabled"
              )
            );
          }
        }
        return Reflect.get(target, key);
      }
    });
  }
  trackProp(key) {
    __privateGet(this, _trackedProps).add(key);
  }
  getCurrentQuery() {
    return __privateGet(this, _currentQuery);
  }
  refetch({ ...options } = {}) {
    return this.fetch({
      ...options
    });
  }
  fetchOptimistic(options) {
    const defaultedOptions = __privateGet(this, _client).defaultQueryOptions(options);
    const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), defaultedOptions);
    return query.fetch().then(() => this.createResult(query, defaultedOptions));
  }
  fetch(fetchOptions) {
    return __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this, {
      ...fetchOptions,
      cancelRefetch: fetchOptions.cancelRefetch ?? true
    }).then(() => {
      this.updateResult();
      return __privateGet(this, _currentResult);
    });
  }
  createResult(query, options) {
    var _a2;
    const prevQuery = __privateGet(this, _currentQuery);
    const prevOptions = this.options;
    const prevResult = __privateGet(this, _currentResult);
    const prevResultState = __privateGet(this, _currentResultState);
    const prevResultOptions = __privateGet(this, _currentResultOptions);
    const queryChange = query !== prevQuery;
    const queryInitialState = queryChange ? query.state : __privateGet(this, _currentQueryInitialState);
    const { state } = query;
    let newState = { ...state };
    let isPlaceholderData = false;
    let data;
    if (options._optimisticResults) {
      const mounted = this.hasListeners();
      const fetchOnMount = !mounted && shouldFetchOnMount(query, options);
      const fetchOptionally = mounted && shouldFetchOptionally(query, prevQuery, options, prevOptions);
      if (fetchOnMount || fetchOptionally) {
        newState = {
          ...newState,
          ...fetchState(state.data, query.options)
        };
      }
      if (options._optimisticResults === "isRestoring") {
        newState.fetchStatus = "idle";
      }
    }
    let { error, errorUpdatedAt, status } = newState;
    data = newState.data;
    let skipSelect = false;
    if (options.placeholderData !== void 0 && data === void 0 && status === "pending") {
      let placeholderData;
      if ((prevResult == null ? void 0 : prevResult.isPlaceholderData) && options.placeholderData === (prevResultOptions == null ? void 0 : prevResultOptions.placeholderData)) {
        placeholderData = prevResult.data;
        skipSelect = true;
      } else {
        placeholderData = typeof options.placeholderData === "function" ? options.placeholderData(
          (_a2 = __privateGet(this, _lastQueryWithDefinedData)) == null ? void 0 : _a2.state.data,
          __privateGet(this, _lastQueryWithDefinedData)
        ) : options.placeholderData;
      }
      if (placeholderData !== void 0) {
        status = "success";
        data = replaceData(
          prevResult == null ? void 0 : prevResult.data,
          placeholderData,
          options
        );
        isPlaceholderData = true;
      }
    }
    if (options.select && data !== void 0 && !skipSelect) {
      if (prevResult && data === (prevResultState == null ? void 0 : prevResultState.data) && options.select === __privateGet(this, _selectFn)) {
        data = __privateGet(this, _selectResult);
      } else {
        try {
          __privateSet(this, _selectFn, options.select);
          data = options.select(data);
          data = replaceData(prevResult == null ? void 0 : prevResult.data, data, options);
          __privateSet(this, _selectResult, data);
          __privateSet(this, _selectError, null);
        } catch (selectError) {
          __privateSet(this, _selectError, selectError);
        }
      }
    }
    if (__privateGet(this, _selectError)) {
      error = __privateGet(this, _selectError);
      data = __privateGet(this, _selectResult);
      errorUpdatedAt = Date.now();
      status = "error";
    }
    const isFetching = newState.fetchStatus === "fetching";
    const isPending = status === "pending";
    const isError = status === "error";
    const isLoading = isPending && isFetching;
    const hasData = data !== void 0;
    const result = {
      status,
      fetchStatus: newState.fetchStatus,
      isPending,
      isSuccess: status === "success",
      isError,
      isInitialLoading: isLoading,
      isLoading,
      data,
      dataUpdatedAt: newState.dataUpdatedAt,
      error,
      errorUpdatedAt,
      failureCount: newState.fetchFailureCount,
      failureReason: newState.fetchFailureReason,
      errorUpdateCount: newState.errorUpdateCount,
      isFetched: query.isFetched(),
      isFetchedAfterMount: newState.dataUpdateCount > queryInitialState.dataUpdateCount || newState.errorUpdateCount > queryInitialState.errorUpdateCount,
      isFetching,
      isRefetching: isFetching && !isPending,
      isLoadingError: isError && !hasData,
      isPaused: newState.fetchStatus === "paused",
      isPlaceholderData,
      isRefetchError: isError && hasData,
      isStale: isStale(query, options),
      refetch: this.refetch,
      promise: __privateGet(this, _currentThenable),
      isEnabled: resolveEnabled(options.enabled, query) !== false
    };
    const nextResult = result;
    if (this.options.experimental_prefetchInRender) {
      const hasResultData = nextResult.data !== void 0;
      const isErrorWithoutData = nextResult.status === "error" && !hasResultData;
      const finalizeThenableIfPossible = (thenable) => {
        if (isErrorWithoutData) {
          thenable.reject(nextResult.error);
        } else if (hasResultData) {
          thenable.resolve(nextResult.data);
        }
      };
      const recreateThenable = () => {
        const pending = __privateSet(this, _currentThenable, nextResult.promise = pendingThenable());
        finalizeThenableIfPossible(pending);
      };
      const prevThenable = __privateGet(this, _currentThenable);
      switch (prevThenable.status) {
        case "pending":
          if (query.queryHash === prevQuery.queryHash) {
            finalizeThenableIfPossible(prevThenable);
          }
          break;
        case "fulfilled":
          if (isErrorWithoutData || nextResult.data !== prevThenable.value) {
            recreateThenable();
          }
          break;
        case "rejected":
          if (!isErrorWithoutData || nextResult.error !== prevThenable.reason) {
            recreateThenable();
          }
          break;
      }
    }
    return nextResult;
  }
  updateResult() {
    const prevResult = __privateGet(this, _currentResult);
    const nextResult = this.createResult(__privateGet(this, _currentQuery), this.options);
    __privateSet(this, _currentResultState, __privateGet(this, _currentQuery).state);
    __privateSet(this, _currentResultOptions, this.options);
    if (__privateGet(this, _currentResultState).data !== void 0) {
      __privateSet(this, _lastQueryWithDefinedData, __privateGet(this, _currentQuery));
    }
    if (shallowEqualObjects(nextResult, prevResult)) {
      return;
    }
    __privateSet(this, _currentResult, nextResult);
    const shouldNotifyListeners = () => {
      if (!prevResult) {
        return true;
      }
      const { notifyOnChangeProps } = this.options;
      const notifyOnChangePropsValue = typeof notifyOnChangeProps === "function" ? notifyOnChangeProps() : notifyOnChangeProps;
      if (notifyOnChangePropsValue === "all" || !notifyOnChangePropsValue && !__privateGet(this, _trackedProps).size) {
        return true;
      }
      const includedProps = new Set(
        notifyOnChangePropsValue ?? __privateGet(this, _trackedProps)
      );
      if (this.options.throwOnError) {
        includedProps.add("error");
      }
      return Object.keys(__privateGet(this, _currentResult)).some((key) => {
        const typedKey = key;
        const changed = __privateGet(this, _currentResult)[typedKey] !== prevResult[typedKey];
        return changed && includedProps.has(typedKey);
      });
    };
    __privateMethod(this, _QueryObserver_instances, notify_fn).call(this, { listeners: shouldNotifyListeners() });
  }
  onQueryUpdate() {
    this.updateResult();
    if (this.hasListeners()) {
      __privateMethod(this, _QueryObserver_instances, updateTimers_fn).call(this);
    }
  }
}, _client = new WeakMap(), _currentQuery = new WeakMap(), _currentQueryInitialState = new WeakMap(), _currentResult = new WeakMap(), _currentResultState = new WeakMap(), _currentResultOptions = new WeakMap(), _currentThenable = new WeakMap(), _selectError = new WeakMap(), _selectFn = new WeakMap(), _selectResult = new WeakMap(), _lastQueryWithDefinedData = new WeakMap(), _staleTimeoutId = new WeakMap(), _refetchIntervalId = new WeakMap(), _currentRefetchInterval = new WeakMap(), _trackedProps = new WeakMap(), _QueryObserver_instances = new WeakSet(), executeFetch_fn = function(fetchOptions) {
  __privateMethod(this, _QueryObserver_instances, updateQuery_fn).call(this);
  let promise = __privateGet(this, _currentQuery).fetch(
    this.options,
    fetchOptions
  );
  if (!(fetchOptions == null ? void 0 : fetchOptions.throwOnError)) {
    promise = promise.catch(noop);
  }
  return promise;
}, updateStaleTimeout_fn = function() {
  __privateMethod(this, _QueryObserver_instances, clearStaleTimeout_fn).call(this);
  const staleTime = resolveStaleTime(
    this.options.staleTime,
    __privateGet(this, _currentQuery)
  );
  if (environmentManager.isServer() || __privateGet(this, _currentResult).isStale || !isValidTimeout(staleTime)) {
    return;
  }
  const time = timeUntilStale(__privateGet(this, _currentResult).dataUpdatedAt, staleTime);
  const timeout2 = time + 1;
  __privateSet(this, _staleTimeoutId, timeoutManager.setTimeout(() => {
    if (!__privateGet(this, _currentResult).isStale) {
      this.updateResult();
    }
  }, timeout2));
}, computeRefetchInterval_fn = function() {
  return (typeof this.options.refetchInterval === "function" ? this.options.refetchInterval(__privateGet(this, _currentQuery)) : this.options.refetchInterval) ?? false;
}, updateRefetchInterval_fn = function(nextInterval) {
  __privateMethod(this, _QueryObserver_instances, clearRefetchInterval_fn).call(this);
  __privateSet(this, _currentRefetchInterval, nextInterval);
  if (environmentManager.isServer() || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) === false || !isValidTimeout(__privateGet(this, _currentRefetchInterval)) || __privateGet(this, _currentRefetchInterval) === 0) {
    return;
  }
  __privateSet(this, _refetchIntervalId, timeoutManager.setInterval(() => {
    if (this.options.refetchIntervalInBackground || focusManager.isFocused()) {
      __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
    }
  }, __privateGet(this, _currentRefetchInterval)));
}, updateTimers_fn = function() {
  __privateMethod(this, _QueryObserver_instances, updateStaleTimeout_fn).call(this);
  __privateMethod(this, _QueryObserver_instances, updateRefetchInterval_fn).call(this, __privateMethod(this, _QueryObserver_instances, computeRefetchInterval_fn).call(this));
}, clearStaleTimeout_fn = function() {
  if (__privateGet(this, _staleTimeoutId)) {
    timeoutManager.clearTimeout(__privateGet(this, _staleTimeoutId));
    __privateSet(this, _staleTimeoutId, void 0);
  }
}, clearRefetchInterval_fn = function() {
  if (__privateGet(this, _refetchIntervalId)) {
    timeoutManager.clearInterval(__privateGet(this, _refetchIntervalId));
    __privateSet(this, _refetchIntervalId, void 0);
  }
}, updateQuery_fn = function() {
  const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), this.options);
  if (query === __privateGet(this, _currentQuery)) {
    return;
  }
  const prevQuery = __privateGet(this, _currentQuery);
  __privateSet(this, _currentQuery, query);
  __privateSet(this, _currentQueryInitialState, query.state);
  if (this.hasListeners()) {
    prevQuery == null ? void 0 : prevQuery.removeObserver(this);
    query.addObserver(this);
  }
}, notify_fn = function(notifyOptions) {
  notifyManager.batch(() => {
    if (notifyOptions.listeners) {
      this.listeners.forEach((listener) => {
        listener(__privateGet(this, _currentResult));
      });
    }
    __privateGet(this, _client).getQueryCache().notify({
      query: __privateGet(this, _currentQuery),
      type: "observerResultsUpdated"
    });
  });
}, _a);
function shouldLoadOnMount(query, options) {
  return resolveEnabled(options.enabled, query) !== false && query.state.data === void 0 && !(query.state.status === "error" && options.retryOnMount === false);
}
function shouldFetchOnMount(query, options) {
  return shouldLoadOnMount(query, options) || query.state.data !== void 0 && shouldFetchOn(query, options, options.refetchOnMount);
}
function shouldFetchOn(query, options, field) {
  if (resolveEnabled(options.enabled, query) !== false && resolveStaleTime(options.staleTime, query) !== "static") {
    const value = typeof field === "function" ? field(query) : field;
    return value === "always" || value !== false && isStale(query, options);
  }
  return false;
}
function shouldFetchOptionally(query, prevQuery, options, prevOptions) {
  return (query !== prevQuery || resolveEnabled(prevOptions.enabled, query) === false) && (!options.suspense || query.state.status !== "error") && isStale(query, options);
}
function isStale(query, options) {
  return resolveEnabled(options.enabled, query) !== false && query.isStaleByTime(resolveStaleTime(options.staleTime, query));
}
function shouldAssignObserverCurrentProperties(observer, optimisticResult) {
  if (!shallowEqualObjects(observer.getCurrentResult(), optimisticResult)) {
    return true;
  }
  return false;
}
var IsRestoringContext = reactExports.createContext(false);
var useIsRestoring = () => reactExports.useContext(IsRestoringContext);
IsRestoringContext.Provider;
function createValue() {
  let isReset = false;
  return {
    clearReset: () => {
      isReset = false;
    },
    reset: () => {
      isReset = true;
    },
    isReset: () => {
      return isReset;
    }
  };
}
var QueryErrorResetBoundaryContext = reactExports.createContext(createValue());
var useQueryErrorResetBoundary = () => reactExports.useContext(QueryErrorResetBoundaryContext);
var ensurePreventErrorBoundaryRetry = (options, errorResetBoundary, query) => {
  const throwOnError = (query == null ? void 0 : query.state.error) && typeof options.throwOnError === "function" ? shouldThrowError(options.throwOnError, [query.state.error, query]) : options.throwOnError;
  if (options.suspense || options.experimental_prefetchInRender || throwOnError) {
    if (!errorResetBoundary.isReset()) {
      options.retryOnMount = false;
    }
  }
};
var useClearResetErrorBoundary = (errorResetBoundary) => {
  reactExports.useEffect(() => {
    errorResetBoundary.clearReset();
  }, [errorResetBoundary]);
};
var getHasError = ({
  result,
  errorResetBoundary,
  throwOnError,
  query,
  suspense
}) => {
  return result.isError && !errorResetBoundary.isReset() && !result.isFetching && query && (suspense && result.data === void 0 || shouldThrowError(throwOnError, [result.error, query]));
};
var ensureSuspenseTimers = (defaultedOptions) => {
  if (defaultedOptions.suspense) {
    const MIN_SUSPENSE_TIME_MS = 1e3;
    const clamp = (value) => value === "static" ? value : Math.max(value ?? MIN_SUSPENSE_TIME_MS, MIN_SUSPENSE_TIME_MS);
    const originalStaleTime = defaultedOptions.staleTime;
    defaultedOptions.staleTime = typeof originalStaleTime === "function" ? (...args) => clamp(originalStaleTime(...args)) : clamp(originalStaleTime);
    if (typeof defaultedOptions.gcTime === "number") {
      defaultedOptions.gcTime = Math.max(
        defaultedOptions.gcTime,
        MIN_SUSPENSE_TIME_MS
      );
    }
  }
};
var willFetch = (result, isRestoring) => result.isLoading && result.isFetching && !isRestoring;
var shouldSuspend = (defaultedOptions, result) => (defaultedOptions == null ? void 0 : defaultedOptions.suspense) && result.isPending;
var fetchOptimistic = (defaultedOptions, observer, errorResetBoundary) => observer.fetchOptimistic(defaultedOptions).catch(() => {
  errorResetBoundary.clearReset();
});
function useBaseQuery(options, Observer, queryClient) {
  var _a2, _b, _c, _d;
  const isRestoring = useIsRestoring();
  const errorResetBoundary = useQueryErrorResetBoundary();
  const client = useQueryClient();
  const defaultedOptions = client.defaultQueryOptions(options);
  (_b = (_a2 = client.getDefaultOptions().queries) == null ? void 0 : _a2._experimental_beforeQuery) == null ? void 0 : _b.call(
    _a2,
    defaultedOptions
  );
  const query = client.getQueryCache().get(defaultedOptions.queryHash);
  defaultedOptions._optimisticResults = isRestoring ? "isRestoring" : "optimistic";
  ensureSuspenseTimers(defaultedOptions);
  ensurePreventErrorBoundaryRetry(defaultedOptions, errorResetBoundary, query);
  useClearResetErrorBoundary(errorResetBoundary);
  const isNewCacheEntry = !client.getQueryCache().get(defaultedOptions.queryHash);
  const [observer] = reactExports.useState(
    () => new Observer(
      client,
      defaultedOptions
    )
  );
  const result = observer.getOptimisticResult(defaultedOptions);
  const shouldSubscribe = !isRestoring && options.subscribed !== false;
  reactExports.useSyncExternalStore(
    reactExports.useCallback(
      (onStoreChange) => {
        const unsubscribe = shouldSubscribe ? observer.subscribe(notifyManager.batchCalls(onStoreChange)) : noop;
        observer.updateResult();
        return unsubscribe;
      },
      [observer, shouldSubscribe]
    ),
    () => observer.getCurrentResult(),
    () => observer.getCurrentResult()
  );
  reactExports.useEffect(() => {
    observer.setOptions(defaultedOptions);
  }, [defaultedOptions, observer]);
  if (shouldSuspend(defaultedOptions, result)) {
    throw fetchOptimistic(defaultedOptions, observer, errorResetBoundary);
  }
  if (getHasError({
    result,
    errorResetBoundary,
    throwOnError: defaultedOptions.throwOnError,
    query,
    suspense: defaultedOptions.suspense
  })) {
    throw result.error;
  }
  (_d = (_c = client.getDefaultOptions().queries) == null ? void 0 : _c._experimental_afterQuery) == null ? void 0 : _d.call(
    _c,
    defaultedOptions,
    result
  );
  if (defaultedOptions.experimental_prefetchInRender && !environmentManager.isServer() && willFetch(result, isRestoring)) {
    const promise = isNewCacheEntry ? (
      // Fetch immediately on render in order to ensure `.promise` is resolved even if the component is unmounted
      fetchOptimistic(defaultedOptions, observer, errorResetBoundary)
    ) : (
      // subscribe to the "cache promise" so that we can finalize the currentThenable once data comes in
      query == null ? void 0 : query.promise
    );
    promise == null ? void 0 : promise.catch(noop).finally(() => {
      observer.updateResult();
    });
  }
  return !defaultedOptions.notifyOnChangeProps ? observer.trackResult(result) : result;
}
function useQuery(options, queryClient) {
  return useBaseQuery(options, QueryObserver);
}
function hasAccessControl(actor) {
  return typeof actor === "object" && actor !== null && "_initializeAccessControl" in actor;
}
const ACTOR_QUERY_KEY = "actor";
function useActor(createActor) {
  const { identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const actorQuery = useQuery({
    queryKey: [ACTOR_QUERY_KEY, identity == null ? void 0 : identity.getPrincipal().toString()],
    queryFn: async () => {
      const isAuthenticated = !!identity;
      if (!isAuthenticated) {
        return await createActorWithConfig(createActor);
      }
      const actorOptions = {
        agentOptions: {
          identity
        }
      };
      const actor = await createActorWithConfig(createActor, actorOptions);
      if (hasAccessControl(actor)) {
        await actor._initializeAccessControl();
      }
      return actor;
    },
    // Only refetch when identity changes
    staleTime: Number.POSITIVE_INFINITY,
    // This will cause the actor to be recreated when the identity changes
    enabled: true
  });
  reactExports.useEffect(() => {
    if (actorQuery.data) {
      queryClient.invalidateQueries({
        predicate: (query) => {
          return !query.queryKey.includes(ACTOR_QUERY_KEY);
        }
      });
      queryClient.refetchQueries({
        predicate: (query) => {
          return !query.queryKey.includes(ACTOR_QUERY_KEY);
        }
      });
    }
  }, [actorQuery.data, queryClient]);
  return {
    actor: actorQuery.data || null,
    isFetching: actorQuery.isFetching
  };
}
const Address = Record({
  "province": Text,
  "city": Text,
  "postalCode": Text,
  "fullName": Text,
  "addressLine1": Text,
  "addressLine2": Text,
  "phone": Text
});
const UserId = Principal$1;
const UserRole = Variant({
  "Customer": Null,
  "Admin": Null
});
const OrderId = Nat;
const ProductId = Nat;
const PublicUser = Record({
  "id": UserId,
  "name": Text,
  "role": UserRole,
  "email": Text,
  "addresses": Vec(Address),
  "orderIds": Vec(OrderId),
  "phone": Text,
  "wishlist": Vec(ProductId)
});
const CartId = Text;
const AddToCartInput = Record({
  "productId": ProductId,
  "variantId": Opt(Nat),
  "quantity": Nat,
  "cartId": CartId
});
const Timestamp = Int;
const CartItem = Record({
  "priceSnapshot": Nat,
  "variantDesc": Opt(Text),
  "productId": ProductId,
  "productName": Text,
  "variantId": Opt(Nat),
  "quantity": Nat,
  "productImage": Text
});
const Cart = Record({
  "id": CartId,
  "userId": Opt(UserId),
  "createdAt": Timestamp,
  "updatedAt": Timestamp,
  "items": Vec(CartItem)
});
const OrderStatus = Variant({
  "Packed": Null,
  "Delivered": Null,
  "Confirmed": Null,
  "Cancelled": Null,
  "Shipped": Null,
  "OutForDelivery": Null
});
const TrackingEvent = Record({
  "status": OrderStatus,
  "note": Text,
  "timestamp": Timestamp
});
const PaymentMethod = Variant({
  "Card": Null,
  "BankTransfer": Null,
  "JazzCash": Null,
  "CashOnDelivery": Null,
  "EasyPaisa": Null
});
const OrderItem = Record({
  "variantDesc": Opt(Text),
  "productId": ProductId,
  "productName": Text,
  "variantId": Opt(Nat),
  "quantity": Nat,
  "unitPrice": Nat,
  "totalPrice": Nat,
  "productImage": Text
});
const Order = Record({
  "id": OrderId,
  "trackingTimeline": Vec(TrackingEvent),
  "customerName": Text,
  "status": OrderStatus,
  "paymentMethod": PaymentMethod,
  "customerPhone": Text,
  "userId": Opt(UserId),
  "createdAt": Timestamp,
  "shippingFee": Nat,
  "updatedAt": Timestamp,
  "totalAmount": Nat,
  "notes": Text,
  "shippingAddress": Address,
  "items": Vec(OrderItem),
  "customerEmail": Text,
  "subtotal": Nat
});
const CreateOrderInput = Record({
  "customerName": Text,
  "paymentMethod": PaymentMethod,
  "customerPhone": Text,
  "userId": Opt(UserId),
  "notes": Text,
  "shippingAddress": Address,
  "items": Vec(OrderItem),
  "customerEmail": Text
});
const SeoData = Record({
  "metaDesc": Text,
  "slug": Text,
  "metaTitle": Text
});
const ProductVariant = Record({
  "id": Nat,
  "color": Opt(Text),
  "size": Opt(Text),
  "priceDelta": Int,
  "stock": Nat,
  "material": Opt(Text)
});
const Category = Variant({
  "Food": Null,
  "Kids": Null,
  "HomeAndLiving": Null,
  "Fashion": Null,
  "Beauty": Null,
  "PetSupplies": Null,
  "Electronics": Null,
  "Sports": Null
});
const CreateProductInput = Record({
  "seo": SeoData,
  "name": Text,
  "tags": Vec(Text),
  "description": Text,
  "variants": Vec(ProductVariant),
  "isFeatured": Bool,
  "isBestseller": Bool,
  "category": Category,
  "isNew": Bool,
  "price": Nat,
  "images": Vec(Text)
});
const Product = Record({
  "id": ProductId,
  "seo": SeoData,
  "name": Text,
  "createdAt": Timestamp,
  "tags": Vec(Text),
  "description": Text,
  "variants": Vec(ProductVariant),
  "updatedAt": Timestamp,
  "totalStock": Nat,
  "isFeatured": Bool,
  "isBestseller": Bool,
  "category": Category,
  "rating": Float64,
  "isNew": Bool,
  "price": Nat,
  "reviewCount": Nat,
  "images": Vec(Text)
});
const CreateReviewInput = Record({
  "productId": ProductId,
  "comment": Text,
  "rating": Nat
});
const ReviewId = Nat;
const Review = Record({
  "id": ReviewId,
  "userName": Text,
  "userId": UserId,
  "createdAt": Timestamp,
  "productId": ProductId,
  "isVerifiedPurchase": Bool,
  "comment": Text,
  "rating": Nat,
  "helpfulCount": Nat
});
const ProductFilter = Record({
  "minRating": Opt(Float64),
  "tags": Opt(Vec(Text)),
  "maxPrice": Opt(Nat),
  "searchTerm": Opt(Text),
  "isFeatured": Opt(Bool),
  "isBestseller": Opt(Bool),
  "category": Opt(Category),
  "minPrice": Opt(Nat),
  "isNew": Opt(Bool)
});
const LoginInput = Record({
  "password": Text,
  "email": Text
});
const RegisterInput = Record({
  "password": Text,
  "name": Text,
  "email": Text,
  "phone": Text
});
const UpdateCartItemInput = Record({
  "productId": ProductId,
  "variantId": Opt(Nat),
  "quantity": Nat,
  "cartId": CartId
});
const UpdateProfileInput = Record({
  "name": Opt(Text),
  "phone": Opt(Text)
});
const UpdateOrderStatusInput = Record({
  "status": OrderStatus,
  "note": Text,
  "orderId": OrderId
});
const UpdateProductInput = Record({
  "id": ProductId,
  "seo": Opt(SeoData),
  "name": Opt(Text),
  "tags": Opt(Vec(Text)),
  "description": Opt(Text),
  "variants": Opt(Vec(ProductVariant)),
  "isFeatured": Opt(Bool),
  "isBestseller": Opt(Bool),
  "category": Opt(Category),
  "isNew": Opt(Bool),
  "price": Opt(Nat),
  "images": Opt(Vec(Text))
});
Service({
  "addMyAddress": Func([Address], [Opt(PublicUser)], []),
  "addToCart": Func([AddToCartInput], [Cart], []),
  "adminOverview": Func(
    [],
    [Record({ "isAdminCaller": Bool, "totalUsers": Nat })],
    []
  ),
  "cancelOrder": Func([OrderId], [Opt(Order)], []),
  "clearCart": Func([CartId], [], []),
  "createOrder": Func([CreateOrderInput], [Order], []),
  "createProduct": Func([CreateProductInput], [Product], []),
  "createReview": Func([CreateReviewInput], [Review], []),
  "deleteProduct": Func([ProductId], [Bool], []),
  "deleteReview": Func([ReviewId], [Bool], []),
  "getAdminOverview": Func(
    [],
    [
      Record({
        "totalProducts": Nat,
        "totalOrders": Nat,
        "recentOrderIds": Vec(Nat),
        "totalRevenue": Nat,
        "totalCustomers": Nat
      })
    ],
    []
  ),
  "getBestsellers": Func([Nat], [Vec(Product)], ["query"]),
  "getCart": Func([CartId], [Opt(Cart)], ["query"]),
  "getFeaturedProducts": Func([Nat], [Vec(Product)], ["query"]),
  "getMyOrders": Func([], [Vec(Order)], []),
  "getMyProfile": Func([], [Opt(PublicUser)], []),
  "getOrder": Func([OrderId], [Opt(Order)], ["query"]),
  "getProduct": Func([ProductId], [Opt(Product)], ["query"]),
  "getProductBySlug": Func([Text], [Opt(Product)], ["query"]),
  "getProductReviews": Func([ProductId], [Vec(Review)], ["query"]),
  "getProductsByCategory": Func([Category], [Vec(Product)], ["query"]),
  "getUserById": Func([UserId], [Opt(PublicUser)], []),
  "initAdmin": Func([], [Bool], []),
  "isAdmin": Func([UserId], [Bool], ["query"]),
  "listAllOrders": Func([Nat, Nat], [Vec(Order)], []),
  "listAllUsers": Func([Nat, Nat], [Vec(PublicUser)], []),
  "listProducts": Func(
    [Opt(ProductFilter), Nat, Nat],
    [Vec(Product)],
    ["query"]
  ),
  "login": Func(
    [LoginInput],
    [Variant({ "ok": PublicUser, "invalidCredentials": Null })],
    []
  ),
  "markReviewHelpful": Func([ReviewId], [Opt(Review)], []),
  "mergeGuestCart": Func([CartId], [Cart], []),
  "register": Func(
    [RegisterInput],
    [
      Variant({
        "ok": PublicUser,
        "emailTaken": Null,
        "invalidInput": Text
      })
    ],
    []
  ),
  "removeFromCart": Func(
    [CartId, ProductId, Opt(Nat)],
    [Cart],
    []
  ),
  "seedInitialProducts": Func([], [Nat], []),
  "toggleWishlist": Func([ProductId, Bool], [Opt(PublicUser)], []),
  "updateCartItem": Func([UpdateCartItemInput], [Cart], []),
  "updateMyProfile": Func([UpdateProfileInput], [Opt(PublicUser)], []),
  "updateOrderStatus": Func(
    [UpdateOrderStatusInput],
    [Opt(Order)],
    []
  ),
  "updateProduct": Func([UpdateProductInput], [Opt(Product)], [])
});
const idlFactory = ({ IDL: IDL2 }) => {
  const Address2 = IDL2.Record({
    "province": IDL2.Text,
    "city": IDL2.Text,
    "postalCode": IDL2.Text,
    "fullName": IDL2.Text,
    "addressLine1": IDL2.Text,
    "addressLine2": IDL2.Text,
    "phone": IDL2.Text
  });
  const UserId2 = IDL2.Principal;
  const UserRole2 = IDL2.Variant({ "Customer": IDL2.Null, "Admin": IDL2.Null });
  const OrderId2 = IDL2.Nat;
  const ProductId2 = IDL2.Nat;
  const PublicUser2 = IDL2.Record({
    "id": UserId2,
    "name": IDL2.Text,
    "role": UserRole2,
    "email": IDL2.Text,
    "addresses": IDL2.Vec(Address2),
    "orderIds": IDL2.Vec(OrderId2),
    "phone": IDL2.Text,
    "wishlist": IDL2.Vec(ProductId2)
  });
  const CartId2 = IDL2.Text;
  const AddToCartInput2 = IDL2.Record({
    "productId": ProductId2,
    "variantId": IDL2.Opt(IDL2.Nat),
    "quantity": IDL2.Nat,
    "cartId": CartId2
  });
  const Timestamp2 = IDL2.Int;
  const CartItem2 = IDL2.Record({
    "priceSnapshot": IDL2.Nat,
    "variantDesc": IDL2.Opt(IDL2.Text),
    "productId": ProductId2,
    "productName": IDL2.Text,
    "variantId": IDL2.Opt(IDL2.Nat),
    "quantity": IDL2.Nat,
    "productImage": IDL2.Text
  });
  const Cart2 = IDL2.Record({
    "id": CartId2,
    "userId": IDL2.Opt(UserId2),
    "createdAt": Timestamp2,
    "updatedAt": Timestamp2,
    "items": IDL2.Vec(CartItem2)
  });
  const OrderStatus2 = IDL2.Variant({
    "Packed": IDL2.Null,
    "Delivered": IDL2.Null,
    "Confirmed": IDL2.Null,
    "Cancelled": IDL2.Null,
    "Shipped": IDL2.Null,
    "OutForDelivery": IDL2.Null
  });
  const TrackingEvent2 = IDL2.Record({
    "status": OrderStatus2,
    "note": IDL2.Text,
    "timestamp": Timestamp2
  });
  const PaymentMethod2 = IDL2.Variant({
    "Card": IDL2.Null,
    "BankTransfer": IDL2.Null,
    "JazzCash": IDL2.Null,
    "CashOnDelivery": IDL2.Null,
    "EasyPaisa": IDL2.Null
  });
  const OrderItem2 = IDL2.Record({
    "variantDesc": IDL2.Opt(IDL2.Text),
    "productId": ProductId2,
    "productName": IDL2.Text,
    "variantId": IDL2.Opt(IDL2.Nat),
    "quantity": IDL2.Nat,
    "unitPrice": IDL2.Nat,
    "totalPrice": IDL2.Nat,
    "productImage": IDL2.Text
  });
  const Order2 = IDL2.Record({
    "id": OrderId2,
    "trackingTimeline": IDL2.Vec(TrackingEvent2),
    "customerName": IDL2.Text,
    "status": OrderStatus2,
    "paymentMethod": PaymentMethod2,
    "customerPhone": IDL2.Text,
    "userId": IDL2.Opt(UserId2),
    "createdAt": Timestamp2,
    "shippingFee": IDL2.Nat,
    "updatedAt": Timestamp2,
    "totalAmount": IDL2.Nat,
    "notes": IDL2.Text,
    "shippingAddress": Address2,
    "items": IDL2.Vec(OrderItem2),
    "customerEmail": IDL2.Text,
    "subtotal": IDL2.Nat
  });
  const CreateOrderInput2 = IDL2.Record({
    "customerName": IDL2.Text,
    "paymentMethod": PaymentMethod2,
    "customerPhone": IDL2.Text,
    "userId": IDL2.Opt(UserId2),
    "notes": IDL2.Text,
    "shippingAddress": Address2,
    "items": IDL2.Vec(OrderItem2),
    "customerEmail": IDL2.Text
  });
  const SeoData2 = IDL2.Record({
    "metaDesc": IDL2.Text,
    "slug": IDL2.Text,
    "metaTitle": IDL2.Text
  });
  const ProductVariant2 = IDL2.Record({
    "id": IDL2.Nat,
    "color": IDL2.Opt(IDL2.Text),
    "size": IDL2.Opt(IDL2.Text),
    "priceDelta": IDL2.Int,
    "stock": IDL2.Nat,
    "material": IDL2.Opt(IDL2.Text)
  });
  const Category2 = IDL2.Variant({
    "Food": IDL2.Null,
    "Kids": IDL2.Null,
    "HomeAndLiving": IDL2.Null,
    "Fashion": IDL2.Null,
    "Beauty": IDL2.Null,
    "PetSupplies": IDL2.Null,
    "Electronics": IDL2.Null,
    "Sports": IDL2.Null
  });
  const CreateProductInput2 = IDL2.Record({
    "seo": SeoData2,
    "name": IDL2.Text,
    "tags": IDL2.Vec(IDL2.Text),
    "description": IDL2.Text,
    "variants": IDL2.Vec(ProductVariant2),
    "isFeatured": IDL2.Bool,
    "isBestseller": IDL2.Bool,
    "category": Category2,
    "isNew": IDL2.Bool,
    "price": IDL2.Nat,
    "images": IDL2.Vec(IDL2.Text)
  });
  const Product2 = IDL2.Record({
    "id": ProductId2,
    "seo": SeoData2,
    "name": IDL2.Text,
    "createdAt": Timestamp2,
    "tags": IDL2.Vec(IDL2.Text),
    "description": IDL2.Text,
    "variants": IDL2.Vec(ProductVariant2),
    "updatedAt": Timestamp2,
    "totalStock": IDL2.Nat,
    "isFeatured": IDL2.Bool,
    "isBestseller": IDL2.Bool,
    "category": Category2,
    "rating": IDL2.Float64,
    "isNew": IDL2.Bool,
    "price": IDL2.Nat,
    "reviewCount": IDL2.Nat,
    "images": IDL2.Vec(IDL2.Text)
  });
  const CreateReviewInput2 = IDL2.Record({
    "productId": ProductId2,
    "comment": IDL2.Text,
    "rating": IDL2.Nat
  });
  const ReviewId2 = IDL2.Nat;
  const Review2 = IDL2.Record({
    "id": ReviewId2,
    "userName": IDL2.Text,
    "userId": UserId2,
    "createdAt": Timestamp2,
    "productId": ProductId2,
    "isVerifiedPurchase": IDL2.Bool,
    "comment": IDL2.Text,
    "rating": IDL2.Nat,
    "helpfulCount": IDL2.Nat
  });
  const ProductFilter2 = IDL2.Record({
    "minRating": IDL2.Opt(IDL2.Float64),
    "tags": IDL2.Opt(IDL2.Vec(IDL2.Text)),
    "maxPrice": IDL2.Opt(IDL2.Nat),
    "searchTerm": IDL2.Opt(IDL2.Text),
    "isFeatured": IDL2.Opt(IDL2.Bool),
    "isBestseller": IDL2.Opt(IDL2.Bool),
    "category": IDL2.Opt(Category2),
    "minPrice": IDL2.Opt(IDL2.Nat),
    "isNew": IDL2.Opt(IDL2.Bool)
  });
  const LoginInput2 = IDL2.Record({ "password": IDL2.Text, "email": IDL2.Text });
  const RegisterInput2 = IDL2.Record({
    "password": IDL2.Text,
    "name": IDL2.Text,
    "email": IDL2.Text,
    "phone": IDL2.Text
  });
  const UpdateCartItemInput2 = IDL2.Record({
    "productId": ProductId2,
    "variantId": IDL2.Opt(IDL2.Nat),
    "quantity": IDL2.Nat,
    "cartId": CartId2
  });
  const UpdateProfileInput2 = IDL2.Record({
    "name": IDL2.Opt(IDL2.Text),
    "phone": IDL2.Opt(IDL2.Text)
  });
  const UpdateOrderStatusInput2 = IDL2.Record({
    "status": OrderStatus2,
    "note": IDL2.Text,
    "orderId": OrderId2
  });
  const UpdateProductInput2 = IDL2.Record({
    "id": ProductId2,
    "seo": IDL2.Opt(SeoData2),
    "name": IDL2.Opt(IDL2.Text),
    "tags": IDL2.Opt(IDL2.Vec(IDL2.Text)),
    "description": IDL2.Opt(IDL2.Text),
    "variants": IDL2.Opt(IDL2.Vec(ProductVariant2)),
    "isFeatured": IDL2.Opt(IDL2.Bool),
    "isBestseller": IDL2.Opt(IDL2.Bool),
    "category": IDL2.Opt(Category2),
    "isNew": IDL2.Opt(IDL2.Bool),
    "price": IDL2.Opt(IDL2.Nat),
    "images": IDL2.Opt(IDL2.Vec(IDL2.Text))
  });
  return IDL2.Service({
    "addMyAddress": IDL2.Func([Address2], [IDL2.Opt(PublicUser2)], []),
    "addToCart": IDL2.Func([AddToCartInput2], [Cart2], []),
    "adminOverview": IDL2.Func(
      [],
      [IDL2.Record({ "isAdminCaller": IDL2.Bool, "totalUsers": IDL2.Nat })],
      []
    ),
    "cancelOrder": IDL2.Func([OrderId2], [IDL2.Opt(Order2)], []),
    "clearCart": IDL2.Func([CartId2], [], []),
    "createOrder": IDL2.Func([CreateOrderInput2], [Order2], []),
    "createProduct": IDL2.Func([CreateProductInput2], [Product2], []),
    "createReview": IDL2.Func([CreateReviewInput2], [Review2], []),
    "deleteProduct": IDL2.Func([ProductId2], [IDL2.Bool], []),
    "deleteReview": IDL2.Func([ReviewId2], [IDL2.Bool], []),
    "getAdminOverview": IDL2.Func(
      [],
      [
        IDL2.Record({
          "totalProducts": IDL2.Nat,
          "totalOrders": IDL2.Nat,
          "recentOrderIds": IDL2.Vec(IDL2.Nat),
          "totalRevenue": IDL2.Nat,
          "totalCustomers": IDL2.Nat
        })
      ],
      []
    ),
    "getBestsellers": IDL2.Func([IDL2.Nat], [IDL2.Vec(Product2)], ["query"]),
    "getCart": IDL2.Func([CartId2], [IDL2.Opt(Cart2)], ["query"]),
    "getFeaturedProducts": IDL2.Func([IDL2.Nat], [IDL2.Vec(Product2)], ["query"]),
    "getMyOrders": IDL2.Func([], [IDL2.Vec(Order2)], []),
    "getMyProfile": IDL2.Func([], [IDL2.Opt(PublicUser2)], []),
    "getOrder": IDL2.Func([OrderId2], [IDL2.Opt(Order2)], ["query"]),
    "getProduct": IDL2.Func([ProductId2], [IDL2.Opt(Product2)], ["query"]),
    "getProductBySlug": IDL2.Func([IDL2.Text], [IDL2.Opt(Product2)], ["query"]),
    "getProductReviews": IDL2.Func([ProductId2], [IDL2.Vec(Review2)], ["query"]),
    "getProductsByCategory": IDL2.Func(
      [Category2],
      [IDL2.Vec(Product2)],
      ["query"]
    ),
    "getUserById": IDL2.Func([UserId2], [IDL2.Opt(PublicUser2)], []),
    "initAdmin": IDL2.Func([], [IDL2.Bool], []),
    "isAdmin": IDL2.Func([UserId2], [IDL2.Bool], ["query"]),
    "listAllOrders": IDL2.Func([IDL2.Nat, IDL2.Nat], [IDL2.Vec(Order2)], []),
    "listAllUsers": IDL2.Func([IDL2.Nat, IDL2.Nat], [IDL2.Vec(PublicUser2)], []),
    "listProducts": IDL2.Func(
      [IDL2.Opt(ProductFilter2), IDL2.Nat, IDL2.Nat],
      [IDL2.Vec(Product2)],
      ["query"]
    ),
    "login": IDL2.Func(
      [LoginInput2],
      [IDL2.Variant({ "ok": PublicUser2, "invalidCredentials": IDL2.Null })],
      []
    ),
    "markReviewHelpful": IDL2.Func([ReviewId2], [IDL2.Opt(Review2)], []),
    "mergeGuestCart": IDL2.Func([CartId2], [Cart2], []),
    "register": IDL2.Func(
      [RegisterInput2],
      [
        IDL2.Variant({
          "ok": PublicUser2,
          "emailTaken": IDL2.Null,
          "invalidInput": IDL2.Text
        })
      ],
      []
    ),
    "removeFromCart": IDL2.Func(
      [CartId2, ProductId2, IDL2.Opt(IDL2.Nat)],
      [Cart2],
      []
    ),
    "seedInitialProducts": IDL2.Func([], [IDL2.Nat], []),
    "toggleWishlist": IDL2.Func(
      [ProductId2, IDL2.Bool],
      [IDL2.Opt(PublicUser2)],
      []
    ),
    "updateCartItem": IDL2.Func([UpdateCartItemInput2], [Cart2], []),
    "updateMyProfile": IDL2.Func(
      [UpdateProfileInput2],
      [IDL2.Opt(PublicUser2)],
      []
    ),
    "updateOrderStatus": IDL2.Func(
      [UpdateOrderStatusInput2],
      [IDL2.Opt(Order2)],
      []
    ),
    "updateProduct": IDL2.Func([UpdateProductInput2], [IDL2.Opt(Product2)], [])
  });
};
function candid_some(value) {
  return [
    value
  ];
}
function candid_none() {
  return [];
}
function record_opt_to_undefined(arg) {
  return arg == null ? void 0 : arg;
}
class Backend {
  constructor(actor, _uploadFile, _downloadFile, processError) {
    this.actor = actor;
    this._uploadFile = _uploadFile;
    this._downloadFile = _downloadFile;
    this.processError = processError;
  }
  async addMyAddress(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.addMyAddress(arg0);
        return from_candid_opt_n1(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addMyAddress(arg0);
      return from_candid_opt_n1(this._uploadFile, this._downloadFile, result);
    }
  }
  async addToCart(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.addToCart(to_candid_AddToCartInput_n6(this._uploadFile, this._downloadFile, arg0));
        return from_candid_Cart_n8(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addToCart(to_candid_AddToCartInput_n6(this._uploadFile, this._downloadFile, arg0));
      return from_candid_Cart_n8(this._uploadFile, this._downloadFile, result);
    }
  }
  async adminOverview() {
    if (this.processError) {
      try {
        const result = await this.actor.adminOverview();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.adminOverview();
      return result;
    }
  }
  async cancelOrder(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.cancelOrder(arg0);
        return from_candid_opt_n16(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.cancelOrder(arg0);
      return from_candid_opt_n16(this._uploadFile, this._downloadFile, result);
    }
  }
  async clearCart(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.clearCart(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.clearCart(arg0);
      return result;
    }
  }
  async createOrder(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.createOrder(to_candid_CreateOrderInput_n29(this._uploadFile, this._downloadFile, arg0));
        return from_candid_Order_n17(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.createOrder(to_candid_CreateOrderInput_n29(this._uploadFile, this._downloadFile, arg0));
      return from_candid_Order_n17(this._uploadFile, this._downloadFile, result);
    }
  }
  async createProduct(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.createProduct(to_candid_CreateProductInput_n36(this._uploadFile, this._downloadFile, arg0));
        return from_candid_Product_n43(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.createProduct(to_candid_CreateProductInput_n36(this._uploadFile, this._downloadFile, arg0));
      return from_candid_Product_n43(this._uploadFile, this._downloadFile, result);
    }
  }
  async createReview(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.createReview(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.createReview(arg0);
      return result;
    }
  }
  async deleteProduct(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteProduct(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteProduct(arg0);
      return result;
    }
  }
  async deleteReview(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteReview(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteReview(arg0);
      return result;
    }
  }
  async getAdminOverview() {
    if (this.processError) {
      try {
        const result = await this.actor.getAdminOverview();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getAdminOverview();
      return result;
    }
  }
  async getBestsellers(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getBestsellers(arg0);
        return from_candid_vec_n50(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getBestsellers(arg0);
      return from_candid_vec_n50(this._uploadFile, this._downloadFile, result);
    }
  }
  async getCart(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getCart(arg0);
        return from_candid_opt_n51(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getCart(arg0);
      return from_candid_opt_n51(this._uploadFile, this._downloadFile, result);
    }
  }
  async getFeaturedProducts(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getFeaturedProducts(arg0);
        return from_candid_vec_n50(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getFeaturedProducts(arg0);
      return from_candid_vec_n50(this._uploadFile, this._downloadFile, result);
    }
  }
  async getMyOrders() {
    if (this.processError) {
      try {
        const result = await this.actor.getMyOrders();
        return from_candid_vec_n52(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getMyOrders();
      return from_candid_vec_n52(this._uploadFile, this._downloadFile, result);
    }
  }
  async getMyProfile() {
    if (this.processError) {
      try {
        const result = await this.actor.getMyProfile();
        return from_candid_opt_n1(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getMyProfile();
      return from_candid_opt_n1(this._uploadFile, this._downloadFile, result);
    }
  }
  async getOrder(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getOrder(arg0);
        return from_candid_opt_n16(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getOrder(arg0);
      return from_candid_opt_n16(this._uploadFile, this._downloadFile, result);
    }
  }
  async getProduct(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getProduct(arg0);
        return from_candid_opt_n53(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getProduct(arg0);
      return from_candid_opt_n53(this._uploadFile, this._downloadFile, result);
    }
  }
  async getProductBySlug(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getProductBySlug(arg0);
        return from_candid_opt_n53(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getProductBySlug(arg0);
      return from_candid_opt_n53(this._uploadFile, this._downloadFile, result);
    }
  }
  async getProductReviews(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getProductReviews(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getProductReviews(arg0);
      return result;
    }
  }
  async getProductsByCategory(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getProductsByCategory(to_candid_Category_n41(this._uploadFile, this._downloadFile, arg0));
        return from_candid_vec_n50(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getProductsByCategory(to_candid_Category_n41(this._uploadFile, this._downloadFile, arg0));
      return from_candid_vec_n50(this._uploadFile, this._downloadFile, result);
    }
  }
  async getUserById(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getUserById(arg0);
        return from_candid_opt_n1(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getUserById(arg0);
      return from_candid_opt_n1(this._uploadFile, this._downloadFile, result);
    }
  }
  async initAdmin() {
    if (this.processError) {
      try {
        const result = await this.actor.initAdmin();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.initAdmin();
      return result;
    }
  }
  async isAdmin(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.isAdmin(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.isAdmin(arg0);
      return result;
    }
  }
  async listAllOrders(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.listAllOrders(arg0, arg1);
        return from_candid_vec_n52(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listAllOrders(arg0, arg1);
      return from_candid_vec_n52(this._uploadFile, this._downloadFile, result);
    }
  }
  async listAllUsers(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.listAllUsers(arg0, arg1);
        return from_candid_vec_n54(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listAllUsers(arg0, arg1);
      return from_candid_vec_n54(this._uploadFile, this._downloadFile, result);
    }
  }
  async listProducts(arg0, arg1, arg2) {
    if (this.processError) {
      try {
        const result = await this.actor.listProducts(to_candid_opt_n55(this._uploadFile, this._downloadFile, arg0), arg1, arg2);
        return from_candid_vec_n50(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listProducts(to_candid_opt_n55(this._uploadFile, this._downloadFile, arg0), arg1, arg2);
      return from_candid_vec_n50(this._uploadFile, this._downloadFile, result);
    }
  }
  async login(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.login(arg0);
        return from_candid_variant_n58(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.login(arg0);
      return from_candid_variant_n58(this._uploadFile, this._downloadFile, result);
    }
  }
  async markReviewHelpful(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.markReviewHelpful(arg0);
        return from_candid_opt_n59(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.markReviewHelpful(arg0);
      return from_candid_opt_n59(this._uploadFile, this._downloadFile, result);
    }
  }
  async mergeGuestCart(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.mergeGuestCart(arg0);
        return from_candid_Cart_n8(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.mergeGuestCart(arg0);
      return from_candid_Cart_n8(this._uploadFile, this._downloadFile, result);
    }
  }
  async register(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.register(arg0);
        return from_candid_variant_n60(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.register(arg0);
      return from_candid_variant_n60(this._uploadFile, this._downloadFile, result);
    }
  }
  async removeFromCart(arg0, arg1, arg2) {
    if (this.processError) {
      try {
        const result = await this.actor.removeFromCart(arg0, arg1, to_candid_opt_n61(this._uploadFile, this._downloadFile, arg2));
        return from_candid_Cart_n8(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.removeFromCart(arg0, arg1, to_candid_opt_n61(this._uploadFile, this._downloadFile, arg2));
      return from_candid_Cart_n8(this._uploadFile, this._downloadFile, result);
    }
  }
  async seedInitialProducts() {
    if (this.processError) {
      try {
        const result = await this.actor.seedInitialProducts();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.seedInitialProducts();
      return result;
    }
  }
  async toggleWishlist(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.toggleWishlist(arg0, arg1);
        return from_candid_opt_n1(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.toggleWishlist(arg0, arg1);
      return from_candid_opt_n1(this._uploadFile, this._downloadFile, result);
    }
  }
  async updateCartItem(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.updateCartItem(to_candid_UpdateCartItemInput_n62(this._uploadFile, this._downloadFile, arg0));
        return from_candid_Cart_n8(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateCartItem(to_candid_UpdateCartItemInput_n62(this._uploadFile, this._downloadFile, arg0));
      return from_candid_Cart_n8(this._uploadFile, this._downloadFile, result);
    }
  }
  async updateMyProfile(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.updateMyProfile(to_candid_UpdateProfileInput_n63(this._uploadFile, this._downloadFile, arg0));
        return from_candid_opt_n1(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateMyProfile(to_candid_UpdateProfileInput_n63(this._uploadFile, this._downloadFile, arg0));
      return from_candid_opt_n1(this._uploadFile, this._downloadFile, result);
    }
  }
  async updateOrderStatus(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.updateOrderStatus(to_candid_UpdateOrderStatusInput_n65(this._uploadFile, this._downloadFile, arg0));
        return from_candid_opt_n16(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateOrderStatus(to_candid_UpdateOrderStatusInput_n65(this._uploadFile, this._downloadFile, arg0));
      return from_candid_opt_n16(this._uploadFile, this._downloadFile, result);
    }
  }
  async updateProduct(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.updateProduct(to_candid_UpdateProductInput_n69(this._uploadFile, this._downloadFile, arg0));
        return from_candid_opt_n53(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateProduct(to_candid_UpdateProductInput_n69(this._uploadFile, this._downloadFile, arg0));
      return from_candid_opt_n53(this._uploadFile, this._downloadFile, result);
    }
  }
}
function from_candid_CartItem_n12(_uploadFile, _downloadFile, value) {
  return from_candid_record_n13(_uploadFile, _downloadFile, value);
}
function from_candid_Cart_n8(_uploadFile, _downloadFile, value) {
  return from_candid_record_n9(_uploadFile, _downloadFile, value);
}
function from_candid_Category_n48(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n49(_uploadFile, _downloadFile, value);
}
function from_candid_OrderItem_n27(_uploadFile, _downloadFile, value) {
  return from_candid_record_n28(_uploadFile, _downloadFile, value);
}
function from_candid_OrderStatus_n22(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n23(_uploadFile, _downloadFile, value);
}
function from_candid_Order_n17(_uploadFile, _downloadFile, value) {
  return from_candid_record_n18(_uploadFile, _downloadFile, value);
}
function from_candid_PaymentMethod_n24(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n25(_uploadFile, _downloadFile, value);
}
function from_candid_ProductVariant_n46(_uploadFile, _downloadFile, value) {
  return from_candid_record_n47(_uploadFile, _downloadFile, value);
}
function from_candid_Product_n43(_uploadFile, _downloadFile, value) {
  return from_candid_record_n44(_uploadFile, _downloadFile, value);
}
function from_candid_PublicUser_n2(_uploadFile, _downloadFile, value) {
  return from_candid_record_n3(_uploadFile, _downloadFile, value);
}
function from_candid_TrackingEvent_n20(_uploadFile, _downloadFile, value) {
  return from_candid_record_n21(_uploadFile, _downloadFile, value);
}
function from_candid_UserRole_n4(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n5(_uploadFile, _downloadFile, value);
}
function from_candid_opt_n1(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_PublicUser_n2(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n10(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_opt_n14(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_opt_n15(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_opt_n16(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_Order_n17(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n51(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_Cart_n8(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n53(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_Product_n43(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n59(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_record_n13(_uploadFile, _downloadFile, value) {
  return {
    priceSnapshot: value.priceSnapshot,
    variantDesc: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.variantDesc)),
    productId: value.productId,
    productName: value.productName,
    variantId: record_opt_to_undefined(from_candid_opt_n15(_uploadFile, _downloadFile, value.variantId)),
    quantity: value.quantity,
    productImage: value.productImage
  };
}
function from_candid_record_n18(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    trackingTimeline: from_candid_vec_n19(_uploadFile, _downloadFile, value.trackingTimeline),
    customerName: value.customerName,
    status: from_candid_OrderStatus_n22(_uploadFile, _downloadFile, value.status),
    paymentMethod: from_candid_PaymentMethod_n24(_uploadFile, _downloadFile, value.paymentMethod),
    customerPhone: value.customerPhone,
    userId: record_opt_to_undefined(from_candid_opt_n10(_uploadFile, _downloadFile, value.userId)),
    createdAt: value.createdAt,
    shippingFee: value.shippingFee,
    updatedAt: value.updatedAt,
    totalAmount: value.totalAmount,
    notes: value.notes,
    shippingAddress: value.shippingAddress,
    items: from_candid_vec_n26(_uploadFile, _downloadFile, value.items),
    customerEmail: value.customerEmail,
    subtotal: value.subtotal
  };
}
function from_candid_record_n21(_uploadFile, _downloadFile, value) {
  return {
    status: from_candid_OrderStatus_n22(_uploadFile, _downloadFile, value.status),
    note: value.note,
    timestamp: value.timestamp
  };
}
function from_candid_record_n28(_uploadFile, _downloadFile, value) {
  return {
    variantDesc: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.variantDesc)),
    productId: value.productId,
    productName: value.productName,
    variantId: record_opt_to_undefined(from_candid_opt_n15(_uploadFile, _downloadFile, value.variantId)),
    quantity: value.quantity,
    unitPrice: value.unitPrice,
    totalPrice: value.totalPrice,
    productImage: value.productImage
  };
}
function from_candid_record_n3(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    name: value.name,
    role: from_candid_UserRole_n4(_uploadFile, _downloadFile, value.role),
    email: value.email,
    addresses: value.addresses,
    orderIds: value.orderIds,
    phone: value.phone,
    wishlist: value.wishlist
  };
}
function from_candid_record_n44(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    seo: value.seo,
    name: value.name,
    createdAt: value.createdAt,
    tags: value.tags,
    description: value.description,
    variants: from_candid_vec_n45(_uploadFile, _downloadFile, value.variants),
    updatedAt: value.updatedAt,
    totalStock: value.totalStock,
    isFeatured: value.isFeatured,
    isBestseller: value.isBestseller,
    category: from_candid_Category_n48(_uploadFile, _downloadFile, value.category),
    rating: value.rating,
    isNew: value.isNew,
    price: value.price,
    reviewCount: value.reviewCount,
    images: value.images
  };
}
function from_candid_record_n47(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    color: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.color)),
    size: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.size)),
    priceDelta: value.priceDelta,
    stock: value.stock,
    material: record_opt_to_undefined(from_candid_opt_n14(_uploadFile, _downloadFile, value.material))
  };
}
function from_candid_record_n9(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    userId: record_opt_to_undefined(from_candid_opt_n10(_uploadFile, _downloadFile, value.userId)),
    createdAt: value.createdAt,
    updatedAt: value.updatedAt,
    items: from_candid_vec_n11(_uploadFile, _downloadFile, value.items)
  };
}
function from_candid_variant_n23(_uploadFile, _downloadFile, value) {
  return "Packed" in value ? "Packed" : "Delivered" in value ? "Delivered" : "Confirmed" in value ? "Confirmed" : "Cancelled" in value ? "Cancelled" : "Shipped" in value ? "Shipped" : "OutForDelivery" in value ? "OutForDelivery" : value;
}
function from_candid_variant_n25(_uploadFile, _downloadFile, value) {
  return "Card" in value ? "Card" : "BankTransfer" in value ? "BankTransfer" : "JazzCash" in value ? "JazzCash" : "CashOnDelivery" in value ? "CashOnDelivery" : "EasyPaisa" in value ? "EasyPaisa" : value;
}
function from_candid_variant_n49(_uploadFile, _downloadFile, value) {
  return "Food" in value ? "Food" : "Kids" in value ? "Kids" : "HomeAndLiving" in value ? "HomeAndLiving" : "Fashion" in value ? "Fashion" : "Beauty" in value ? "Beauty" : "PetSupplies" in value ? "PetSupplies" : "Electronics" in value ? "Electronics" : "Sports" in value ? "Sports" : value;
}
function from_candid_variant_n5(_uploadFile, _downloadFile, value) {
  return "Customer" in value ? "Customer" : "Admin" in value ? "Admin" : value;
}
function from_candid_variant_n58(_uploadFile, _downloadFile, value) {
  return "ok" in value ? {
    __kind__: "ok",
    ok: from_candid_PublicUser_n2(_uploadFile, _downloadFile, value.ok)
  } : "invalidCredentials" in value ? {
    __kind__: "invalidCredentials",
    invalidCredentials: value.invalidCredentials
  } : value;
}
function from_candid_variant_n60(_uploadFile, _downloadFile, value) {
  return "ok" in value ? {
    __kind__: "ok",
    ok: from_candid_PublicUser_n2(_uploadFile, _downloadFile, value.ok)
  } : "emailTaken" in value ? {
    __kind__: "emailTaken",
    emailTaken: value.emailTaken
  } : "invalidInput" in value ? {
    __kind__: "invalidInput",
    invalidInput: value.invalidInput
  } : value;
}
function from_candid_vec_n11(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_CartItem_n12(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n19(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_TrackingEvent_n20(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n26(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_OrderItem_n27(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n45(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_ProductVariant_n46(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n50(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_Product_n43(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n52(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_Order_n17(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n54(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_PublicUser_n2(_uploadFile, _downloadFile, x));
}
function to_candid_AddToCartInput_n6(_uploadFile, _downloadFile, value) {
  return to_candid_record_n7(_uploadFile, _downloadFile, value);
}
function to_candid_Category_n41(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n42(_uploadFile, _downloadFile, value);
}
function to_candid_CreateOrderInput_n29(_uploadFile, _downloadFile, value) {
  return to_candid_record_n30(_uploadFile, _downloadFile, value);
}
function to_candid_CreateProductInput_n36(_uploadFile, _downloadFile, value) {
  return to_candid_record_n37(_uploadFile, _downloadFile, value);
}
function to_candid_OrderItem_n34(_uploadFile, _downloadFile, value) {
  return to_candid_record_n35(_uploadFile, _downloadFile, value);
}
function to_candid_OrderStatus_n67(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n68(_uploadFile, _downloadFile, value);
}
function to_candid_PaymentMethod_n31(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n32(_uploadFile, _downloadFile, value);
}
function to_candid_ProductFilter_n56(_uploadFile, _downloadFile, value) {
  return to_candid_record_n57(_uploadFile, _downloadFile, value);
}
function to_candid_ProductVariant_n39(_uploadFile, _downloadFile, value) {
  return to_candid_record_n40(_uploadFile, _downloadFile, value);
}
function to_candid_UpdateCartItemInput_n62(_uploadFile, _downloadFile, value) {
  return to_candid_record_n7(_uploadFile, _downloadFile, value);
}
function to_candid_UpdateOrderStatusInput_n65(_uploadFile, _downloadFile, value) {
  return to_candid_record_n66(_uploadFile, _downloadFile, value);
}
function to_candid_UpdateProductInput_n69(_uploadFile, _downloadFile, value) {
  return to_candid_record_n70(_uploadFile, _downloadFile, value);
}
function to_candid_UpdateProfileInput_n63(_uploadFile, _downloadFile, value) {
  return to_candid_record_n64(_uploadFile, _downloadFile, value);
}
function to_candid_opt_n55(_uploadFile, _downloadFile, value) {
  return value === null ? candid_none() : candid_some(to_candid_ProductFilter_n56(_uploadFile, _downloadFile, value));
}
function to_candid_opt_n61(_uploadFile, _downloadFile, value) {
  return value === null ? candid_none() : candid_some(value);
}
function to_candid_record_n30(_uploadFile, _downloadFile, value) {
  return {
    customerName: value.customerName,
    paymentMethod: to_candid_PaymentMethod_n31(_uploadFile, _downloadFile, value.paymentMethod),
    customerPhone: value.customerPhone,
    userId: value.userId ? candid_some(value.userId) : candid_none(),
    notes: value.notes,
    shippingAddress: value.shippingAddress,
    items: to_candid_vec_n33(_uploadFile, _downloadFile, value.items),
    customerEmail: value.customerEmail
  };
}
function to_candid_record_n35(_uploadFile, _downloadFile, value) {
  return {
    variantDesc: value.variantDesc ? candid_some(value.variantDesc) : candid_none(),
    productId: value.productId,
    productName: value.productName,
    variantId: value.variantId ? candid_some(value.variantId) : candid_none(),
    quantity: value.quantity,
    unitPrice: value.unitPrice,
    totalPrice: value.totalPrice,
    productImage: value.productImage
  };
}
function to_candid_record_n37(_uploadFile, _downloadFile, value) {
  return {
    seo: value.seo,
    name: value.name,
    tags: value.tags,
    description: value.description,
    variants: to_candid_vec_n38(_uploadFile, _downloadFile, value.variants),
    isFeatured: value.isFeatured,
    isBestseller: value.isBestseller,
    category: to_candid_Category_n41(_uploadFile, _downloadFile, value.category),
    isNew: value.isNew,
    price: value.price,
    images: value.images
  };
}
function to_candid_record_n40(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    color: value.color ? candid_some(value.color) : candid_none(),
    size: value.size ? candid_some(value.size) : candid_none(),
    priceDelta: value.priceDelta,
    stock: value.stock,
    material: value.material ? candid_some(value.material) : candid_none()
  };
}
function to_candid_record_n57(_uploadFile, _downloadFile, value) {
  return {
    minRating: value.minRating ? candid_some(value.minRating) : candid_none(),
    tags: value.tags ? candid_some(value.tags) : candid_none(),
    maxPrice: value.maxPrice ? candid_some(value.maxPrice) : candid_none(),
    searchTerm: value.searchTerm ? candid_some(value.searchTerm) : candid_none(),
    isFeatured: value.isFeatured ? candid_some(value.isFeatured) : candid_none(),
    isBestseller: value.isBestseller ? candid_some(value.isBestseller) : candid_none(),
    category: value.category ? candid_some(to_candid_Category_n41(_uploadFile, _downloadFile, value.category)) : candid_none(),
    minPrice: value.minPrice ? candid_some(value.minPrice) : candid_none(),
    isNew: value.isNew ? candid_some(value.isNew) : candid_none()
  };
}
function to_candid_record_n64(_uploadFile, _downloadFile, value) {
  return {
    name: value.name ? candid_some(value.name) : candid_none(),
    phone: value.phone ? candid_some(value.phone) : candid_none()
  };
}
function to_candid_record_n66(_uploadFile, _downloadFile, value) {
  return {
    status: to_candid_OrderStatus_n67(_uploadFile, _downloadFile, value.status),
    note: value.note,
    orderId: value.orderId
  };
}
function to_candid_record_n7(_uploadFile, _downloadFile, value) {
  return {
    productId: value.productId,
    variantId: value.variantId ? candid_some(value.variantId) : candid_none(),
    quantity: value.quantity,
    cartId: value.cartId
  };
}
function to_candid_record_n70(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    seo: value.seo ? candid_some(value.seo) : candid_none(),
    name: value.name ? candid_some(value.name) : candid_none(),
    tags: value.tags ? candid_some(value.tags) : candid_none(),
    description: value.description ? candid_some(value.description) : candid_none(),
    variants: value.variants ? candid_some(to_candid_vec_n38(_uploadFile, _downloadFile, value.variants)) : candid_none(),
    isFeatured: value.isFeatured ? candid_some(value.isFeatured) : candid_none(),
    isBestseller: value.isBestseller ? candid_some(value.isBestseller) : candid_none(),
    category: value.category ? candid_some(to_candid_Category_n41(_uploadFile, _downloadFile, value.category)) : candid_none(),
    isNew: value.isNew ? candid_some(value.isNew) : candid_none(),
    price: value.price ? candid_some(value.price) : candid_none(),
    images: value.images ? candid_some(value.images) : candid_none()
  };
}
function to_candid_variant_n32(_uploadFile, _downloadFile, value) {
  return value == "Card" ? {
    Card: null
  } : value == "BankTransfer" ? {
    BankTransfer: null
  } : value == "JazzCash" ? {
    JazzCash: null
  } : value == "CashOnDelivery" ? {
    CashOnDelivery: null
  } : value == "EasyPaisa" ? {
    EasyPaisa: null
  } : value;
}
function to_candid_variant_n42(_uploadFile, _downloadFile, value) {
  return value == "Food" ? {
    Food: null
  } : value == "Kids" ? {
    Kids: null
  } : value == "HomeAndLiving" ? {
    HomeAndLiving: null
  } : value == "Fashion" ? {
    Fashion: null
  } : value == "Beauty" ? {
    Beauty: null
  } : value == "PetSupplies" ? {
    PetSupplies: null
  } : value == "Electronics" ? {
    Electronics: null
  } : value == "Sports" ? {
    Sports: null
  } : value;
}
function to_candid_variant_n68(_uploadFile, _downloadFile, value) {
  return value == "Packed" ? {
    Packed: null
  } : value == "Delivered" ? {
    Delivered: null
  } : value == "Confirmed" ? {
    Confirmed: null
  } : value == "Cancelled" ? {
    Cancelled: null
  } : value == "Shipped" ? {
    Shipped: null
  } : value == "OutForDelivery" ? {
    OutForDelivery: null
  } : value;
}
function to_candid_vec_n33(_uploadFile, _downloadFile, value) {
  return value.map((x) => to_candid_OrderItem_n34(_uploadFile, _downloadFile, x));
}
function to_candid_vec_n38(_uploadFile, _downloadFile, value) {
  return value.map((x) => to_candid_ProductVariant_n39(_uploadFile, _downloadFile, x));
}
function createBackendActor(canisterId, uploadFile, downloadFile, options) {
  var _a2;
  const agent = options.agent ?? new HttpAgent({
    host: (_a2 = options.agentOptions) == null ? void 0 : _a2.host
  });
  const actor = Actor.createActor(idlFactory, {
    agent,
    canisterId,
    ...options.actorOptions
  });
  const upload = (file) => uploadFile(file);
  const download = (bytes) => downloadFile(bytes);
  return new Backend(actor, upload, download, options.processError);
}
function useBackend() {
  const { actor, isFetching } = useActor(createBackendActor);
  return { actor, isFetching };
}
function useListProducts() {
  const { actor, isFetching } = useBackend();
  return {
    isFetching,
    listProducts: (filter, page, pageSize) => (actor == null ? void 0 : actor.listProducts(filter, page, pageSize)) ?? Promise.resolve([]),
    getFeaturedProducts: (limit) => (actor == null ? void 0 : actor.getFeaturedProducts(limit)) ?? Promise.resolve([]),
    getBestsellers: (limit) => (actor == null ? void 0 : actor.getBestsellers(limit)) ?? Promise.resolve([]),
    getProduct: (id) => (actor == null ? void 0 : actor.getProduct(id)) ?? Promise.resolve(null),
    getProductBySlug: (slug) => (actor == null ? void 0 : actor.getProductBySlug(slug)) ?? Promise.resolve(null),
    getProductsByCategory: (category) => (actor == null ? void 0 : actor.getProductsByCategory(category)) ?? Promise.resolve([]),
    seedInitialProducts: () => {
      if (!actor) throw new Error("No actor");
      return actor.seedInitialProducts();
    }
  };
}
function useReviews() {
  const { actor } = useBackend();
  return {
    getProductReviews: (productId) => (actor == null ? void 0 : actor.getProductReviews(productId)) ?? Promise.resolve([]),
    createReview: (input) => {
      if (!actor) throw new Error("No actor");
      return actor.createReview(input);
    },
    markReviewHelpful: (reviewId) => {
      if (!actor) throw new Error("No actor");
      return actor.markReviewHelpful(reviewId);
    },
    deleteReview: (reviewId) => {
      if (!actor) throw new Error("No actor");
      return actor.deleteReview(reviewId);
    }
  };
}
function useOrders() {
  const { actor } = useBackend();
  return {
    getMyOrders: () => (actor == null ? void 0 : actor.getMyOrders()) ?? Promise.resolve([]),
    getOrder: (id) => (actor == null ? void 0 : actor.getOrder(id)) ?? Promise.resolve(null),
    createOrder: (input) => {
      if (!actor) throw new Error("No actor");
      return actor.createOrder(input);
    },
    cancelOrder: (orderId) => {
      if (!actor) throw new Error("No actor");
      return actor.cancelOrder(orderId);
    },
    listAllOrders: (page, pageSize) => (actor == null ? void 0 : actor.listAllOrders(page, pageSize)) ?? Promise.resolve([]),
    updateOrderStatus: (input) => {
      if (!actor) throw new Error("No actor");
      return actor.updateOrderStatus(input);
    }
  };
}
function useAuth() {
  const { actor, isFetching } = useBackend();
  return {
    isFetching,
    login: (input) => {
      if (!actor) throw new Error("No actor");
      return actor.login(input);
    },
    register: (input) => {
      if (!actor) throw new Error("No actor");
      return actor.register(input);
    },
    getMyProfile: () => (actor == null ? void 0 : actor.getMyProfile()) ?? Promise.resolve(null),
    updateMyProfile: (input) => {
      if (!actor) throw new Error("No actor");
      return actor.updateMyProfile(input);
    },
    addMyAddress: (address) => {
      if (!actor) throw new Error("No actor");
      return actor.addMyAddress(address);
    },
    toggleWishlist: (productId, add) => {
      if (!actor) throw new Error("No actor");
      return actor.toggleWishlist(productId, add);
    },
    getUserById: (id) => (actor == null ? void 0 : actor.getUserById(id)) ?? Promise.resolve(null),
    listAllUsers: (page, pageSize) => (actor == null ? void 0 : actor.listAllUsers(page, pageSize)) ?? Promise.resolve([])
  };
}
function useAdminProducts() {
  const { actor } = useBackend();
  return {
    createProduct: (input) => {
      if (!actor) throw new Error("No actor");
      return actor.createProduct(input);
    },
    updateProduct: (input) => {
      if (!actor) throw new Error("No actor");
      return actor.updateProduct(input);
    },
    deleteProduct: (id) => {
      if (!actor) throw new Error("No actor");
      return actor.deleteProduct(id);
    }
  };
}
export {
  useReviews as a,
  useOrders as b,
  useAuth as c,
  useAdminProducts as d,
  useListProducts as u
};
