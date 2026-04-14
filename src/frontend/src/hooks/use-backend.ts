import { useActor } from "@caffeineai/core-infrastructure";
import type { CreateActorOptions } from "@caffeineai/core-infrastructure";
import { Actor, HttpAgent } from "@icp-sdk/core/agent";
import { Backend, type ExternalBlob } from "../backend";
import { type _SERVICE, idlFactory } from "../declarations/backend.did";

// createActorFunction<Backend> compatible with useActor
// The signature must match: (canisterId, uploadFile, downloadFile, options) => T
// where uploadFile: (file: ExternalBlob) => Promise<Uint8Array>
// and   downloadFile: (file: Uint8Array) => Promise<ExternalBlob>
function createBackendActor(
  canisterId: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  uploadFile: (file: any) => Promise<any>,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  downloadFile: (file: any) => Promise<any>,
  options: CreateActorOptions,
): Backend {
  const agent =
    options.agent ??
    new HttpAgent({
      host: options.agentOptions?.host,
    });
  const actor = Actor.createActor<_SERVICE>(idlFactory, {
    agent,
    canisterId,
    ...options.actorOptions,
  });
  const upload = (file: ExternalBlob): Promise<Uint8Array<ArrayBuffer>> =>
    uploadFile(file) as Promise<Uint8Array<ArrayBuffer>>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const download = (bytes: any): Promise<ExternalBlob> =>
    downloadFile(bytes as Uint8Array<ArrayBuffer>) as Promise<ExternalBlob>;
  return new Backend(actor, upload, download, options.processError);
}

export function useBackend() {
  const { actor, isFetching } = useActor(createBackendActor);
  return { actor, isFetching };
}
