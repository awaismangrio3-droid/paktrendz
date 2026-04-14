import { c as createLucideIcon, r as reactExports, b as useControllableState, j as jsxRuntimeExports, d as composeEventHandlers, P as Primitive, e as useComposedRefs, f as useDirection, g as clamp, h as createContextScope, i as cn, u as useTranslation, k as useSearch, l as useNavigate, m as Search, I as Input, X, B as Button, a as Badge, n as Separator, C as Category } from "./index-DXtAS-rr.js";
import { C as Checkbox } from "./checkbox-DAgNvu2Z.js";
import { L as Label } from "./label-DHrscqqE.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-YHU5OSRF.js";
import { u as useSize, a as usePrevious } from "./index-_dWp5Yx2.js";
import { c as createCollection } from "./index-Z-Vjh6cu.js";
import { S as Switch } from "./switch-S-Mw8PPB.js";
import { E as EmptyState } from "./EmptyState-CBuS5m7K.js";
import { L as LoadingSkeleton } from "./LoadingSkeleton-BvoTgO6p.js";
import { P as ProductCard } from "./ProductCard-2GGeajGs.js";
import { u as useDocumentMeta } from "./use-document-meta-DY98Y1_o.js";
import { u as useListProducts } from "./use-queries-Cpe6eyfT.js";
import { C as ChevronLeft } from "./chevron-left-C2ZK2bKG.js";
import { C as ChevronRight } from "./chevron-right-CktHZ9wd.js";
import { S as Star } from "./star-D4K1NDQ_.js";
import "./skeleton-CT9SGg45.js";
import "./eye-Dsc8Gkw8.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
      key: "sc7q7i"
    }
  ]
];
const Funnel = createLucideIcon("funnel", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode);
var PAGE_KEYS = ["PageUp", "PageDown"];
var ARROW_KEYS = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];
var BACK_KEYS = {
  "from-left": ["Home", "PageDown", "ArrowDown", "ArrowLeft"],
  "from-right": ["Home", "PageDown", "ArrowDown", "ArrowRight"],
  "from-bottom": ["Home", "PageDown", "ArrowDown", "ArrowLeft"],
  "from-top": ["Home", "PageDown", "ArrowUp", "ArrowLeft"]
};
var SLIDER_NAME = "Slider";
var [Collection, useCollection, createCollectionScope] = createCollection(SLIDER_NAME);
var [createSliderContext] = createContextScope(SLIDER_NAME, [
  createCollectionScope
]);
var [SliderProvider, useSliderContext] = createSliderContext(SLIDER_NAME);
var Slider$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      name,
      min = 0,
      max = 100,
      step = 1,
      orientation = "horizontal",
      disabled = false,
      minStepsBetweenThumbs = 0,
      defaultValue = [min],
      value,
      onValueChange = () => {
      },
      onValueCommit = () => {
      },
      inverted = false,
      form,
      ...sliderProps
    } = props;
    const thumbRefs = reactExports.useRef(/* @__PURE__ */ new Set());
    const valueIndexToChangeRef = reactExports.useRef(0);
    const isHorizontal = orientation === "horizontal";
    const SliderOrientation = isHorizontal ? SliderHorizontal : SliderVertical;
    const [values = [], setValues] = useControllableState({
      prop: value,
      defaultProp: defaultValue,
      onChange: (value2) => {
        var _a;
        const thumbs = [...thumbRefs.current];
        (_a = thumbs[valueIndexToChangeRef.current]) == null ? void 0 : _a.focus();
        onValueChange(value2);
      }
    });
    const valuesBeforeSlideStartRef = reactExports.useRef(values);
    function handleSlideStart(value2) {
      const closestIndex = getClosestValueIndex(values, value2);
      updateValues(value2, closestIndex);
    }
    function handleSlideMove(value2) {
      updateValues(value2, valueIndexToChangeRef.current);
    }
    function handleSlideEnd() {
      const prevValue = valuesBeforeSlideStartRef.current[valueIndexToChangeRef.current];
      const nextValue = values[valueIndexToChangeRef.current];
      const hasChanged = nextValue !== prevValue;
      if (hasChanged) onValueCommit(values);
    }
    function updateValues(value2, atIndex, { commit } = { commit: false }) {
      const decimalCount = getDecimalCount(step);
      const snapToStep = roundValue(Math.round((value2 - min) / step) * step + min, decimalCount);
      const nextValue = clamp(snapToStep, [min, max]);
      setValues((prevValues = []) => {
        const nextValues = getNextSortedValues(prevValues, nextValue, atIndex);
        if (hasMinStepsBetweenValues(nextValues, minStepsBetweenThumbs * step)) {
          valueIndexToChangeRef.current = nextValues.indexOf(nextValue);
          const hasChanged = String(nextValues) !== String(prevValues);
          if (hasChanged && commit) onValueCommit(nextValues);
          return hasChanged ? nextValues : prevValues;
        } else {
          return prevValues;
        }
      });
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      SliderProvider,
      {
        scope: props.__scopeSlider,
        name,
        disabled,
        min,
        max,
        valueIndexToChangeRef,
        thumbs: thumbRefs.current,
        values,
        orientation,
        form,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Collection.Provider, { scope: props.__scopeSlider, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Collection.Slot, { scope: props.__scopeSlider, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          SliderOrientation,
          {
            "aria-disabled": disabled,
            "data-disabled": disabled ? "" : void 0,
            ...sliderProps,
            ref: forwardedRef,
            onPointerDown: composeEventHandlers(sliderProps.onPointerDown, () => {
              if (!disabled) valuesBeforeSlideStartRef.current = values;
            }),
            min,
            max,
            inverted,
            onSlideStart: disabled ? void 0 : handleSlideStart,
            onSlideMove: disabled ? void 0 : handleSlideMove,
            onSlideEnd: disabled ? void 0 : handleSlideEnd,
            onHomeKeyDown: () => !disabled && updateValues(min, 0, { commit: true }),
            onEndKeyDown: () => !disabled && updateValues(max, values.length - 1, { commit: true }),
            onStepKeyDown: ({ event, direction: stepDirection }) => {
              if (!disabled) {
                const isPageKey = PAGE_KEYS.includes(event.key);
                const isSkipKey = isPageKey || event.shiftKey && ARROW_KEYS.includes(event.key);
                const multiplier = isSkipKey ? 10 : 1;
                const atIndex = valueIndexToChangeRef.current;
                const value2 = values[atIndex];
                const stepInDirection = step * multiplier * stepDirection;
                updateValues(value2 + stepInDirection, atIndex, { commit: true });
              }
            }
          }
        ) }) })
      }
    );
  }
);
Slider$1.displayName = SLIDER_NAME;
var [SliderOrientationProvider, useSliderOrientationContext] = createSliderContext(SLIDER_NAME, {
  startEdge: "left",
  endEdge: "right",
  size: "width",
  direction: 1
});
var SliderHorizontal = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      min,
      max,
      dir,
      inverted,
      onSlideStart,
      onSlideMove,
      onSlideEnd,
      onStepKeyDown,
      ...sliderProps
    } = props;
    const [slider, setSlider] = reactExports.useState(null);
    const composedRefs = useComposedRefs(forwardedRef, (node) => setSlider(node));
    const rectRef = reactExports.useRef(void 0);
    const direction = useDirection(dir);
    const isDirectionLTR = direction === "ltr";
    const isSlidingFromLeft = isDirectionLTR && !inverted || !isDirectionLTR && inverted;
    function getValueFromPointer(pointerPosition) {
      const rect = rectRef.current || slider.getBoundingClientRect();
      const input = [0, rect.width];
      const output = isSlidingFromLeft ? [min, max] : [max, min];
      const value = linearScale(input, output);
      rectRef.current = rect;
      return value(pointerPosition - rect.left);
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      SliderOrientationProvider,
      {
        scope: props.__scopeSlider,
        startEdge: isSlidingFromLeft ? "left" : "right",
        endEdge: isSlidingFromLeft ? "right" : "left",
        direction: isSlidingFromLeft ? 1 : -1,
        size: "width",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          SliderImpl,
          {
            dir: direction,
            "data-orientation": "horizontal",
            ...sliderProps,
            ref: composedRefs,
            style: {
              ...sliderProps.style,
              ["--radix-slider-thumb-transform"]: "translateX(-50%)"
            },
            onSlideStart: (event) => {
              const value = getValueFromPointer(event.clientX);
              onSlideStart == null ? void 0 : onSlideStart(value);
            },
            onSlideMove: (event) => {
              const value = getValueFromPointer(event.clientX);
              onSlideMove == null ? void 0 : onSlideMove(value);
            },
            onSlideEnd: () => {
              rectRef.current = void 0;
              onSlideEnd == null ? void 0 : onSlideEnd();
            },
            onStepKeyDown: (event) => {
              const slideDirection = isSlidingFromLeft ? "from-left" : "from-right";
              const isBackKey = BACK_KEYS[slideDirection].includes(event.key);
              onStepKeyDown == null ? void 0 : onStepKeyDown({ event, direction: isBackKey ? -1 : 1 });
            }
          }
        )
      }
    );
  }
);
var SliderVertical = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      min,
      max,
      inverted,
      onSlideStart,
      onSlideMove,
      onSlideEnd,
      onStepKeyDown,
      ...sliderProps
    } = props;
    const sliderRef = reactExports.useRef(null);
    const ref = useComposedRefs(forwardedRef, sliderRef);
    const rectRef = reactExports.useRef(void 0);
    const isSlidingFromBottom = !inverted;
    function getValueFromPointer(pointerPosition) {
      const rect = rectRef.current || sliderRef.current.getBoundingClientRect();
      const input = [0, rect.height];
      const output = isSlidingFromBottom ? [max, min] : [min, max];
      const value = linearScale(input, output);
      rectRef.current = rect;
      return value(pointerPosition - rect.top);
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      SliderOrientationProvider,
      {
        scope: props.__scopeSlider,
        startEdge: isSlidingFromBottom ? "bottom" : "top",
        endEdge: isSlidingFromBottom ? "top" : "bottom",
        size: "height",
        direction: isSlidingFromBottom ? 1 : -1,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          SliderImpl,
          {
            "data-orientation": "vertical",
            ...sliderProps,
            ref,
            style: {
              ...sliderProps.style,
              ["--radix-slider-thumb-transform"]: "translateY(50%)"
            },
            onSlideStart: (event) => {
              const value = getValueFromPointer(event.clientY);
              onSlideStart == null ? void 0 : onSlideStart(value);
            },
            onSlideMove: (event) => {
              const value = getValueFromPointer(event.clientY);
              onSlideMove == null ? void 0 : onSlideMove(value);
            },
            onSlideEnd: () => {
              rectRef.current = void 0;
              onSlideEnd == null ? void 0 : onSlideEnd();
            },
            onStepKeyDown: (event) => {
              const slideDirection = isSlidingFromBottom ? "from-bottom" : "from-top";
              const isBackKey = BACK_KEYS[slideDirection].includes(event.key);
              onStepKeyDown == null ? void 0 : onStepKeyDown({ event, direction: isBackKey ? -1 : 1 });
            }
          }
        )
      }
    );
  }
);
var SliderImpl = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeSlider,
      onSlideStart,
      onSlideMove,
      onSlideEnd,
      onHomeKeyDown,
      onEndKeyDown,
      onStepKeyDown,
      ...sliderProps
    } = props;
    const context = useSliderContext(SLIDER_NAME, __scopeSlider);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.span,
      {
        ...sliderProps,
        ref: forwardedRef,
        onKeyDown: composeEventHandlers(props.onKeyDown, (event) => {
          if (event.key === "Home") {
            onHomeKeyDown(event);
            event.preventDefault();
          } else if (event.key === "End") {
            onEndKeyDown(event);
            event.preventDefault();
          } else if (PAGE_KEYS.concat(ARROW_KEYS).includes(event.key)) {
            onStepKeyDown(event);
            event.preventDefault();
          }
        }),
        onPointerDown: composeEventHandlers(props.onPointerDown, (event) => {
          const target = event.target;
          target.setPointerCapture(event.pointerId);
          event.preventDefault();
          if (context.thumbs.has(target)) {
            target.focus();
          } else {
            onSlideStart(event);
          }
        }),
        onPointerMove: composeEventHandlers(props.onPointerMove, (event) => {
          const target = event.target;
          if (target.hasPointerCapture(event.pointerId)) onSlideMove(event);
        }),
        onPointerUp: composeEventHandlers(props.onPointerUp, (event) => {
          const target = event.target;
          if (target.hasPointerCapture(event.pointerId)) {
            target.releasePointerCapture(event.pointerId);
            onSlideEnd(event);
          }
        })
      }
    );
  }
);
var TRACK_NAME = "SliderTrack";
var SliderTrack = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeSlider, ...trackProps } = props;
    const context = useSliderContext(TRACK_NAME, __scopeSlider);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.span,
      {
        "data-disabled": context.disabled ? "" : void 0,
        "data-orientation": context.orientation,
        ...trackProps,
        ref: forwardedRef
      }
    );
  }
);
SliderTrack.displayName = TRACK_NAME;
var RANGE_NAME = "SliderRange";
var SliderRange = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeSlider, ...rangeProps } = props;
    const context = useSliderContext(RANGE_NAME, __scopeSlider);
    const orientation = useSliderOrientationContext(RANGE_NAME, __scopeSlider);
    const ref = reactExports.useRef(null);
    const composedRefs = useComposedRefs(forwardedRef, ref);
    const valuesCount = context.values.length;
    const percentages = context.values.map(
      (value) => convertValueToPercentage(value, context.min, context.max)
    );
    const offsetStart = valuesCount > 1 ? Math.min(...percentages) : 0;
    const offsetEnd = 100 - Math.max(...percentages);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.span,
      {
        "data-orientation": context.orientation,
        "data-disabled": context.disabled ? "" : void 0,
        ...rangeProps,
        ref: composedRefs,
        style: {
          ...props.style,
          [orientation.startEdge]: offsetStart + "%",
          [orientation.endEdge]: offsetEnd + "%"
        }
      }
    );
  }
);
SliderRange.displayName = RANGE_NAME;
var THUMB_NAME = "SliderThumb";
var SliderThumb = reactExports.forwardRef(
  (props, forwardedRef) => {
    const getItems = useCollection(props.__scopeSlider);
    const [thumb, setThumb] = reactExports.useState(null);
    const composedRefs = useComposedRefs(forwardedRef, (node) => setThumb(node));
    const index = reactExports.useMemo(
      () => thumb ? getItems().findIndex((item) => item.ref.current === thumb) : -1,
      [getItems, thumb]
    );
    return /* @__PURE__ */ jsxRuntimeExports.jsx(SliderThumbImpl, { ...props, ref: composedRefs, index });
  }
);
var SliderThumbImpl = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeSlider, index, name, ...thumbProps } = props;
    const context = useSliderContext(THUMB_NAME, __scopeSlider);
    const orientation = useSliderOrientationContext(THUMB_NAME, __scopeSlider);
    const [thumb, setThumb] = reactExports.useState(null);
    const composedRefs = useComposedRefs(forwardedRef, (node) => setThumb(node));
    const isFormControl = thumb ? context.form || !!thumb.closest("form") : true;
    const size = useSize(thumb);
    const value = context.values[index];
    const percent = value === void 0 ? 0 : convertValueToPercentage(value, context.min, context.max);
    const label = getLabel(index, context.values.length);
    const orientationSize = size == null ? void 0 : size[orientation.size];
    const thumbInBoundsOffset = orientationSize ? getThumbInBoundsOffset(orientationSize, percent, orientation.direction) : 0;
    reactExports.useEffect(() => {
      if (thumb) {
        context.thumbs.add(thumb);
        return () => {
          context.thumbs.delete(thumb);
        };
      }
    }, [thumb, context.thumbs]);
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "span",
      {
        style: {
          transform: "var(--radix-slider-thumb-transform)",
          position: "absolute",
          [orientation.startEdge]: `calc(${percent}% + ${thumbInBoundsOffset}px)`
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Collection.ItemSlot, { scope: props.__scopeSlider, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Primitive.span,
            {
              role: "slider",
              "aria-label": props["aria-label"] || label,
              "aria-valuemin": context.min,
              "aria-valuenow": value,
              "aria-valuemax": context.max,
              "aria-orientation": context.orientation,
              "data-orientation": context.orientation,
              "data-disabled": context.disabled ? "" : void 0,
              tabIndex: context.disabled ? void 0 : 0,
              ...thumbProps,
              ref: composedRefs,
              style: value === void 0 ? { display: "none" } : props.style,
              onFocus: composeEventHandlers(props.onFocus, () => {
                context.valueIndexToChangeRef.current = index;
              })
            }
          ) }),
          isFormControl && /* @__PURE__ */ jsxRuntimeExports.jsx(
            SliderBubbleInput,
            {
              name: name ?? (context.name ? context.name + (context.values.length > 1 ? "[]" : "") : void 0),
              form: context.form,
              value
            },
            index
          )
        ]
      }
    );
  }
);
SliderThumb.displayName = THUMB_NAME;
var BUBBLE_INPUT_NAME = "RadioBubbleInput";
var SliderBubbleInput = reactExports.forwardRef(
  ({ __scopeSlider, value, ...props }, forwardedRef) => {
    const ref = reactExports.useRef(null);
    const composedRefs = useComposedRefs(ref, forwardedRef);
    const prevValue = usePrevious(value);
    reactExports.useEffect(() => {
      const input = ref.current;
      if (!input) return;
      const inputProto = window.HTMLInputElement.prototype;
      const descriptor = Object.getOwnPropertyDescriptor(inputProto, "value");
      const setValue = descriptor.set;
      if (prevValue !== value && setValue) {
        const event = new Event("input", { bubbles: true });
        setValue.call(input, value);
        input.dispatchEvent(event);
      }
    }, [prevValue, value]);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.input,
      {
        style: { display: "none" },
        ...props,
        ref: composedRefs,
        defaultValue: value
      }
    );
  }
);
SliderBubbleInput.displayName = BUBBLE_INPUT_NAME;
function getNextSortedValues(prevValues = [], nextValue, atIndex) {
  const nextValues = [...prevValues];
  nextValues[atIndex] = nextValue;
  return nextValues.sort((a, b) => a - b);
}
function convertValueToPercentage(value, min, max) {
  const maxSteps = max - min;
  const percentPerStep = 100 / maxSteps;
  const percentage = percentPerStep * (value - min);
  return clamp(percentage, [0, 100]);
}
function getLabel(index, totalValues) {
  if (totalValues > 2) {
    return `Value ${index + 1} of ${totalValues}`;
  } else if (totalValues === 2) {
    return ["Minimum", "Maximum"][index];
  } else {
    return void 0;
  }
}
function getClosestValueIndex(values, nextValue) {
  if (values.length === 1) return 0;
  const distances = values.map((value) => Math.abs(value - nextValue));
  const closestDistance = Math.min(...distances);
  return distances.indexOf(closestDistance);
}
function getThumbInBoundsOffset(width, left, direction) {
  const halfWidth = width / 2;
  const halfPercent = 50;
  const offset = linearScale([0, halfPercent], [0, halfWidth]);
  return (halfWidth - offset(left) * direction) * direction;
}
function getStepsBetweenValues(values) {
  return values.slice(0, -1).map((value, index) => values[index + 1] - value);
}
function hasMinStepsBetweenValues(values, minStepsBetweenValues) {
  if (minStepsBetweenValues > 0) {
    const stepsBetweenValues = getStepsBetweenValues(values);
    const actualMinStepsBetweenValues = Math.min(...stepsBetweenValues);
    return actualMinStepsBetweenValues >= minStepsBetweenValues;
  }
  return true;
}
function linearScale(input, output) {
  return (value) => {
    if (input[0] === input[1] || output[0] === output[1]) return output[0];
    const ratio = (output[1] - output[0]) / (input[1] - input[0]);
    return output[0] + ratio * (value - input[0]);
  };
}
function getDecimalCount(value) {
  return (String(value).split(".")[1] || "").length;
}
function roundValue(value, decimalCount) {
  const rounder = Math.pow(10, decimalCount);
  return Math.round(value * rounder) / rounder;
}
var Root = Slider$1;
var Track = SliderTrack;
var Range = SliderRange;
var Thumb = SliderThumb;
function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  ...props
}) {
  const _values = reactExports.useMemo(
    () => Array.isArray(value) ? value : Array.isArray(defaultValue) ? defaultValue : [min, max],
    [value, defaultValue, min, max]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Root,
    {
      "data-slot": "slider",
      defaultValue,
      value,
      min,
      max,
      className: cn(
        "relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Track,
          {
            "data-slot": "slider-track",
            className: cn(
              "bg-muted relative grow overflow-hidden rounded-full data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5"
            ),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Range,
              {
                "data-slot": "slider-range",
                className: cn(
                  "bg-primary absolute data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
                )
              }
            )
          }
        ),
        Array.from({ length: _values.length }, (value2, _) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          Thumb,
          {
            "data-slot": "slider-thumb",
            className: "border-primary bg-background ring-ring/50 block size-4 shrink-0 rounded-full border shadow-sm transition-[color,box-shadow] hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50"
          },
          `${value2}`
        ))
      ]
    }
  );
}
const CATEGORIES = Object.values(Category);
const PAGE_SIZE = 20;
const MAX_PRICE = 5e4;
const MIN_PRICE = 0;
function categoryLabel(cat, t) {
  const map = {
    HomeAndLiving: "cat_home",
    PetSupplies: "cat_pets",
    Fashion: "cat_fashion",
    Electronics: "cat_electronics",
    Beauty: "cat_beauty",
    Kids: "cat_kids",
    Food: "cat_food",
    Sports: "cat_sports"
  };
  const key = map[cat] ?? `cat_${cat.toLowerCase()}`;
  return t(key);
}
function sortProducts(products, sort) {
  const arr = [...products];
  switch (sort) {
    case "price_low":
      return arr.sort((a, b) => Number(a.price) - Number(b.price));
    case "price_high":
      return arr.sort((a, b) => Number(b.price) - Number(a.price));
    case "newest":
      return arr.sort((a, b) => Number(b.createdAt) - Number(a.createdAt));
    case "rating":
      return arr.sort((a, b) => b.rating - a.rating);
    case "most_reviewed":
      return arr.sort((a, b) => Number(b.reviewCount) - Number(a.reviewCount));
    default:
      return arr;
  }
}
function applyFrontendFilters(products, filter) {
  return products.filter((p) => {
    if (filter.searchTerm) {
      const q = filter.searchTerm.toLowerCase();
      if (!p.name.toLowerCase().includes(q) && !p.description.toLowerCase().includes(q) && !p.tags.some((t) => t.toLowerCase().includes(q)))
        return false;
    }
    if (filter.category && p.category !== filter.category) return false;
    if (filter.minPrice !== void 0 && Number(p.price) < filter.minPrice)
      return false;
    if (filter.maxPrice !== void 0 && Number(p.price) > filter.maxPrice)
      return false;
    if (filter.minRating !== void 0 && p.rating < filter.minRating)
      return false;
    if (filter.isBestseller && !p.isBestseller) return false;
    if (filter.isNew && !p.isNew) return false;
    return true;
  });
}
function Products() {
  const { t } = useTranslation();
  useDocumentMeta(
    "Products – PakTrendz | Shop Fashion, Electronics & More in Pakistan",
    "Browse all PakTrendz products – fashion, electronics, home & living, beauty, pet supplies & more. Filter by price, rating, and category."
  );
  const rawSearch = useSearch({ strict: false });
  const navigate = useNavigate();
  const urlQ = rawSearch.q ?? "";
  const urlCategory = rawSearch.category || null;
  const urlMinPrice = rawSearch.minPrice ? Number(rawSearch.minPrice) : MIN_PRICE;
  const urlMaxPrice = rawSearch.maxPrice ? Number(rawSearch.maxPrice) : MAX_PRICE;
  const urlMinRating = rawSearch.minRating ? Number(rawSearch.minRating) : 0;
  const urlBestseller = rawSearch.bestseller === "1";
  const urlNew = rawSearch.newArrivals === "1";
  const urlSort = rawSearch.sort || "relevance";
  const urlPage = rawSearch.page ? Number(rawSearch.page) : 1;
  const [searchTerm, setSearchTerm] = reactExports.useState(urlQ);
  const [selectedCategories, setSelectedCategories] = reactExports.useState(
    urlCategory ? [urlCategory] : []
  );
  const [priceRange, setPriceRange] = reactExports.useState([
    urlMinPrice,
    urlMaxPrice
  ]);
  const [minRating, setMinRating] = reactExports.useState(urlMinRating);
  const [isBestseller, setIsBestseller] = reactExports.useState(urlBestseller);
  const [isNew, setIsNew] = reactExports.useState(urlNew);
  const [sortKey, setSortKey] = reactExports.useState(urlSort);
  const [currentPage, setCurrentPage] = reactExports.useState(urlPage);
  const [showMobileFilters, setShowMobileFilters] = reactExports.useState(false);
  const [suggestions, setSuggestions] = reactExports.useState([]);
  const [showSuggestions, setShowSuggestions] = reactExports.useState(false);
  const searchInputRef = reactExports.useRef(null);
  const [allProducts, setAllProducts] = reactExports.useState([]);
  const [isLoading, setIsLoading] = reactExports.useState(true);
  const { listProducts, seedInitialProducts, isFetching } = useListProducts();
  const listProductsRef = reactExports.useRef(listProducts);
  const seedRef = reactExports.useRef(seedInitialProducts);
  listProductsRef.current = listProducts;
  seedRef.current = seedInitialProducts;
  reactExports.useEffect(() => {
    if (isFetching) return;
    setIsLoading(true);
    const fn = listProductsRef.current;
    const seed = seedRef.current;
    fn(null, 0n, 200n).then((data) => {
      if (data.length === 0) {
        return seed().then(() => fn(null, 0n, 200n));
      }
      return data;
    }).then(setAllProducts).catch(() => setAllProducts([])).finally(() => setIsLoading(false));
  }, [isFetching]);
  const syncURL = reactExports.useCallback(
    (overrides) => {
      const q = overrides.q !== void 0 ? overrides.q : searchTerm;
      const cats = overrides.cats !== void 0 ? overrides.cats : selectedCategories;
      const minP = overrides.minP !== void 0 ? overrides.minP : priceRange[0];
      const maxP = overrides.maxP !== void 0 ? overrides.maxP : priceRange[1];
      const rating = overrides.rating !== void 0 ? overrides.rating : minRating;
      const bs = overrides.bestseller !== void 0 ? overrides.bestseller : isBestseller;
      const nw = overrides.newArrivals !== void 0 ? overrides.newArrivals : isNew;
      const srt = overrides.sort !== void 0 ? overrides.sort : sortKey;
      const pg = overrides.page !== void 0 ? overrides.page : 1;
      const params = {};
      if (q) params.q = q;
      if (cats.length === 1) params.category = cats[0];
      if (minP > MIN_PRICE) params.minPrice = String(minP);
      if (maxP < MAX_PRICE) params.maxPrice = String(maxP);
      if (rating > 0) params.minRating = String(rating);
      if (bs) params.bestseller = "1";
      if (nw) params.newArrivals = "1";
      if (srt !== "relevance") params.sort = srt;
      if (pg > 1) params.page = String(pg);
      navigate({ to: "/products", search: params });
    },
    [
      searchTerm,
      selectedCategories,
      priceRange,
      minRating,
      isBestseller,
      isNew,
      sortKey,
      navigate
    ]
  );
  reactExports.useEffect(() => {
    if (!searchTerm || searchTerm.length < 2 || allProducts.length === 0) {
      setSuggestions([]);
      return;
    }
    const q = searchTerm.toLowerCase();
    const names = allProducts.filter((p) => p.name.toLowerCase().includes(q)).map((p) => p.name).slice(0, 6);
    const tagSuggestions = allProducts.flatMap((p) => p.tags).filter((tag) => tag.toLowerCase().includes(q)).filter((tag, i, a) => a.indexOf(tag) === i).slice(0, 3);
    setSuggestions([.../* @__PURE__ */ new Set([...names, ...tagSuggestions])].slice(0, 6));
  }, [searchTerm, allProducts]);
  const filtered = reactExports.useMemo(() => {
    const activeFilter = {
      searchTerm: searchTerm || void 0,
      category: selectedCategories.length === 1 ? selectedCategories[0] : void 0,
      minPrice: priceRange[0] > MIN_PRICE ? priceRange[0] : void 0,
      maxPrice: priceRange[1] < MAX_PRICE ? priceRange[1] : void 0,
      minRating: minRating > 0 ? minRating : void 0,
      isBestseller: isBestseller || void 0,
      isNew: isNew || void 0
    };
    return applyFrontendFilters(allProducts, activeFilter);
  }, [
    allProducts,
    searchTerm,
    selectedCategories,
    priceRange,
    minRating,
    isBestseller,
    isNew
  ]);
  const sorted = reactExports.useMemo(
    () => sortProducts(filtered, sortKey),
    [filtered, sortKey]
  );
  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginated = sorted.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );
  const hasActiveFilters = !!searchTerm || selectedCategories.length > 0 || priceRange[0] > MIN_PRICE || priceRange[1] < MAX_PRICE || minRating > 0 || isBestseller || isNew;
  function clearAllFilters() {
    setSearchTerm("");
    setSelectedCategories([]);
    setPriceRange([MIN_PRICE, MAX_PRICE]);
    setMinRating(0);
    setIsBestseller(false);
    setIsNew(false);
    setSortKey("relevance");
    setCurrentPage(1);
    navigate({ to: "/products", search: {} });
  }
  function handleSearchSubmit(term) {
    setSearchTerm(term);
    setCurrentPage(1);
    setShowSuggestions(false);
    syncURL({ q: term, page: 1 });
  }
  function handleCategoryToggle(cat) {
    const next = selectedCategories.includes(cat) ? selectedCategories.filter((c) => c !== cat) : [...selectedCategories, cat];
    setSelectedCategories(next);
    setCurrentPage(1);
    syncURL({ cats: next, page: 1 });
  }
  function handlePriceCommit(val) {
    setPriceRange(val);
    setCurrentPage(1);
    syncURL({ minP: val[0], maxP: val[1], page: 1 });
  }
  function handleRating(r) {
    const next = minRating === r ? 0 : r;
    setMinRating(next);
    setCurrentPage(1);
    syncURL({ rating: next, page: 1 });
  }
  function handleBestsellerToggle(v) {
    setIsBestseller(v);
    setCurrentPage(1);
    syncURL({ bestseller: v, page: 1 });
  }
  function handleNewToggle(v) {
    setIsNew(v);
    setCurrentPage(1);
    syncURL({ newArrivals: v, page: 1 });
  }
  function handleSort(s) {
    setSortKey(s);
    setCurrentPage(1);
    syncURL({ sort: s, page: 1 });
  }
  function handlePage(p) {
    setCurrentPage(p);
    syncURL({ page: p });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  const headingText = selectedCategories.length === 1 ? categoryLabel(selectedCategories[0], t) : searchTerm ? `${t("search_results")} "${searchTerm}"` : t("nav_products");
  function FilterPanel() {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-sm font-semibold text-foreground mb-3 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { className: "w-4 h-4 text-primary" }),
          t("filter_price_range")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Slider,
            {
              min: MIN_PRICE,
              max: MAX_PRICE,
              step: 500,
              value: priceRange,
              onValueChange: (v) => setPriceRange(v),
              onValueCommit: (v) => handlePriceCommit(v),
              className: "mb-3",
              "data-ocid": "price-range-slider"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "PKR ",
              priceRange[0].toLocaleString()
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "PKR ",
              priceRange[1].toLocaleString()
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground mb-3", children: t("filter_rating") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", "data-ocid": "rating-filter", children: [5, 4, 3, 2, 1].map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => handleRating(r),
            className: `w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-smooth border ${minRating === r ? "bg-primary/10 border-primary/30 text-primary" : "border-transparent hover:bg-muted text-foreground"}`,
            "data-ocid": `rating-${r}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0.5", children: Array.from({ length: 5 }, (_, i) => i + 1).map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                Star,
                {
                  className: `w-3 h-3 ${i <= r ? "fill-secondary text-secondary" : "text-muted-foreground/30"}`
                },
                i
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "& up" })
            ]
          },
          r
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground mb-3", children: t("filter_category") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "category-checkboxes", children: CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Checkbox,
            {
              id: `cat-${cat}`,
              checked: selectedCategories.includes(cat),
              onCheckedChange: () => handleCategoryToggle(cat),
              "data-ocid": `cat-check-${cat.toLowerCase()}`
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Label,
            {
              htmlFor: `cat-${cat}`,
              className: "text-sm text-foreground cursor-pointer",
              children: categoryLabel(cat, t)
            }
          )
        ] }, cat)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm text-foreground", children: t("badge_bestseller") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Switch,
            {
              checked: isBestseller,
              onCheckedChange: handleBestsellerToggle,
              "data-ocid": "bestseller-toggle"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm text-foreground", children: t("section_new") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Switch,
            {
              checked: isNew,
              onCheckedChange: handleNewToggle,
              "data-ocid": "new-arrivals-toggle"
            }
          )
        ] })
      ] }),
      hasActiveFilters && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "w-full rounded-full",
            onClick: clearAllFilters,
            "data-ocid": "clear-all-filters",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5 me-1.5" }),
              t("filter_clear")
            ]
          }
        )
      ] })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border sticky top-0 z-20 shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 max-w-xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              ref: searchInputRef,
              className: "ps-9 h-10 rounded-full bg-muted/60 border-input focus:bg-background",
              placeholder: t("nav_search_placeholder"),
              value: searchTerm,
              "data-ocid": "products-search",
              onChange: (e) => {
                setSearchTerm(e.target.value);
                setShowSuggestions(true);
              },
              onKeyDown: (e) => {
                if (e.key === "Enter") handleSearchSubmit(searchTerm);
                if (e.key === "Escape") setShowSuggestions(false);
              },
              onFocus: () => setShowSuggestions(true),
              onBlur: () => setTimeout(() => setShowSuggestions(false), 150),
              autoComplete: "off"
            }
          ),
          searchTerm && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "absolute end-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground",
              onClick: () => {
                setSearchTerm("");
                syncURL({ q: "", page: 1 });
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
            }
          ),
          showSuggestions && suggestions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-full mt-1 start-0 end-0 bg-popover border border-border rounded-xl shadow-lg z-30 overflow-hidden", children: suggestions.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "w-full text-start px-4 py-2.5 text-sm text-foreground hover:bg-muted transition-colors flex items-center gap-2",
              onMouseDown: () => handleSearchSubmit(s),
              "data-ocid": "suggestion-item",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-3.5 h-3.5 text-muted-foreground shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: s })
              ]
            },
            s
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Select,
            {
              value: sortKey,
              onValueChange: (v) => handleSort(v),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SelectTrigger,
                  {
                    className: "h-10 rounded-full text-sm w-44 bg-muted/60 border-input",
                    "data-ocid": "sort-select",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: t("sort_by") })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "relevance", children: "Relevance" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "price_low", children: t("sort_price_low") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "price_high", children: t("sort_price_high") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "newest", children: t("sort_newest") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "rating", children: t("sort_rating") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "most_reviewed", children: "Most Reviewed" })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "icon",
              className: "h-10 w-10 rounded-full lg:hidden border-input bg-muted/60",
              onClick: () => setShowMobileFilters(!showMobileFilters),
              "data-ocid": "mobile-filters-toggle",
              "aria-label": "Toggle filters",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "w-4 h-4" })
            }
          )
        ] })
      ] }),
      hasActiveFilters && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-2 mt-2 flex-wrap overflow-x-auto pb-0.5",
          "data-ocid": "active-filters",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground shrink-0", children: "Active:" }),
            searchTerm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "secondary",
                className: "gap-1 text-xs rounded-full shrink-0",
                children: [
                  "🔍 ",
                  searchTerm,
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": "Remove search filter",
                      onClick: () => {
                        setSearchTerm("");
                        syncURL({ q: "", page: 1 });
                      },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" })
                    }
                  )
                ]
              }
            ),
            selectedCategories.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "secondary",
                className: "gap-1 text-xs rounded-full shrink-0",
                children: [
                  categoryLabel(cat, t),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `Remove ${cat} filter`,
                      onClick: () => handleCategoryToggle(cat),
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" })
                    }
                  )
                ]
              },
              cat
            )),
            (priceRange[0] > MIN_PRICE || priceRange[1] < MAX_PRICE) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "secondary",
                className: "gap-1 text-xs rounded-full shrink-0",
                children: [
                  "PKR ",
                  priceRange[0].toLocaleString(),
                  " –",
                  " ",
                  priceRange[1].toLocaleString(),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": "Remove price filter",
                      onClick: () => {
                        setPriceRange([MIN_PRICE, MAX_PRICE]);
                        syncURL({ minP: MIN_PRICE, maxP: MAX_PRICE, page: 1 });
                      },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" })
                    }
                  )
                ]
              }
            ),
            minRating > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "secondary",
                className: "gap-1 text-xs rounded-full shrink-0",
                children: [
                  "⭐ ",
                  minRating,
                  "+ stars",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": "Remove rating filter",
                      onClick: () => {
                        setMinRating(0);
                        syncURL({ rating: 0, page: 1 });
                      },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" })
                    }
                  )
                ]
              }
            ),
            isBestseller && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "secondary",
                className: "gap-1 text-xs rounded-full shrink-0",
                children: [
                  "🏆 ",
                  t("badge_bestseller"),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": "Remove bestseller filter",
                      onClick: () => handleBestsellerToggle(false),
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" })
                    }
                  )
                ]
              }
            ),
            isNew && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "secondary",
                className: "gap-1 text-xs rounded-full shrink-0",
                children: [
                  "✨ ",
                  t("badge_new"),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": "Remove new arrivals filter",
                      onClick: () => handleNewToggle(false),
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" })
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "text-xs text-muted-foreground hover:text-destructive transition-colors underline shrink-0 ms-1",
                onClick: clearAllFilters,
                "data-ocid": "clear-filters-inline",
                children: t("filter_clear")
              }
            )
          ]
        }
      )
    ] }) }),
    showMobileFilters && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:hidden fixed inset-0 z-40 flex", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "absolute inset-0 bg-foreground/40",
          onClick: () => setShowMobileFilters(false),
          "aria-label": "Close filters"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative ms-auto w-80 max-w-full bg-card h-full overflow-y-auto p-5 shadow-xl animate-in slide-in-from-right", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-semibold text-foreground", children: t("filter_title") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setShowMobileFilters(false),
              className: "w-8 h-8 rounded-full flex items-center justify-center hover:bg-muted transition-colors",
              "aria-label": "Close",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FilterPanel, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            className: "w-full rounded-full",
            onClick: () => setShowMobileFilters(false),
            "data-ocid": "apply-filters-mobile",
            children: [
              t("filter_apply"),
              " (",
              filtered.length,
              ")"
            ]
          }
        ) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 py-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden lg:block w-60 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-5 sticky top-[73px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground", children: t("filter_title") }),
          hasActiveFilters && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "text-xs text-muted-foreground hover:text-destructive transition-colors",
              onClick: clearAllFilters,
              children: t("filter_clear")
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FilterPanel, {})
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold text-foreground font-display", children: headingText }),
          !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
            filtered.length,
            " product",
            filtered.length !== 1 ? "s" : "",
            " ",
            "found",
            totalPages > 1 && ` · Page ${safePage} of ${totalPages}`
          ] })
        ] }) }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "product-grid", count: 12 }) : paginated.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          EmptyState,
          {
            icon: "🔍",
            title: t("no_results"),
            description: hasActiveFilters ? "No products match your current filters. Try adjusting your criteria." : "No products available at the moment. Check back soon!",
            action: hasActiveFilters ? { label: t("filter_clear"), onClick: clearAllFilters } : void 0
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4",
              "data-ocid": "products-grid",
              children: paginated.map((product) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product }, String(product.id)))
            }
          ),
          totalPages > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center justify-center gap-1.5 mt-8",
              "data-ocid": "pagination",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "icon",
                    className: "h-9 w-9 rounded-full",
                    disabled: safePage <= 1,
                    onClick: () => handlePage(safePage - 1),
                    "aria-label": "Previous page",
                    "data-ocid": "pagination-prev",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" })
                  }
                ),
                Array.from({ length: totalPages }, (_, i) => i + 1).filter((p) => Math.abs(p - safePage) <= 2).map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: p === safePage ? "default" : "outline",
                    size: "sm",
                    className: "h-9 min-w-9 rounded-full text-sm",
                    onClick: () => handlePage(p),
                    "aria-label": `Page ${p}`,
                    "data-ocid": `pagination-page-${p}`,
                    children: p
                  },
                  p
                )),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "icon",
                    className: "h-9 w-9 rounded-full",
                    disabled: safePage >= totalPages,
                    onClick: () => handlePage(safePage + 1),
                    "aria-label": "Next page",
                    "data-ocid": "pagination-next",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
                  }
                )
              ]
            }
          )
        ] })
      ] })
    ] }) })
  ] });
}
export {
  Products as default
};
