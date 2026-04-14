import { c as createLucideIcon, r as reactExports, f as useDirection, b as useControllableState, j as jsxRuntimeExports, P as Primitive, e as useComposedRefs, d as composeEventHandlers, p as Presence, h as createContextScope, i as cn, u as useTranslation, l as useNavigate, s as useCartStore, y as useAuthStore, z as PaymentMethod, B as Button, A as MapPin, v as Package, I as Input, a as Badge, n as Separator } from "./index-DXtAS-rr.js";
import { C as Checkbox } from "./checkbox-DAgNvu2Z.js";
import { L as Label } from "./label-DHrscqqE.js";
import { R as Root, I as Item, c as createRovingFocusGroupScope } from "./index-CsG7xprZ.js";
import { a as usePrevious, u as useSize, C as Check } from "./index-_dWp5Yx2.js";
import { C as Circle } from "./circle-DkkPH6z9.js";
import { T as Textarea } from "./textarea-p9GSd5dT.js";
import { u as ue } from "./index-DGmqTz_F.js";
import { u as useDocumentMeta } from "./use-document-meta-DY98Y1_o.js";
import { b as useOrders } from "./use-queries-Cpe6eyfT.js";
import { S as ShieldCheck } from "./shield-check-BiTLl6wt.js";
import { C as ChevronLeft } from "./chevron-left-C2ZK2bKG.js";
import { C as ChevronRight } from "./chevron-right-CktHZ9wd.js";
import "./index-Z-Vjh6cu.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode);
var RADIO_NAME = "Radio";
var [createRadioContext, createRadioScope] = createContextScope(RADIO_NAME);
var [RadioProvider, useRadioContext] = createRadioContext(RADIO_NAME);
var Radio = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeRadio,
      name,
      checked = false,
      required,
      disabled,
      value = "on",
      onCheck,
      form,
      ...radioProps
    } = props;
    const [button, setButton] = reactExports.useState(null);
    const composedRefs = useComposedRefs(forwardedRef, (node) => setButton(node));
    const hasConsumerStoppedPropagationRef = reactExports.useRef(false);
    const isFormControl = button ? form || !!button.closest("form") : true;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(RadioProvider, { scope: __scopeRadio, checked, disabled, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Primitive.button,
        {
          type: "button",
          role: "radio",
          "aria-checked": checked,
          "data-state": getState(checked),
          "data-disabled": disabled ? "" : void 0,
          disabled,
          value,
          ...radioProps,
          ref: composedRefs,
          onClick: composeEventHandlers(props.onClick, (event) => {
            if (!checked) onCheck == null ? void 0 : onCheck();
            if (isFormControl) {
              hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
              if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
            }
          })
        }
      ),
      isFormControl && /* @__PURE__ */ jsxRuntimeExports.jsx(
        RadioBubbleInput,
        {
          control: button,
          bubbles: !hasConsumerStoppedPropagationRef.current,
          name,
          value,
          checked,
          required,
          disabled,
          form,
          style: { transform: "translateX(-100%)" }
        }
      )
    ] });
  }
);
Radio.displayName = RADIO_NAME;
var INDICATOR_NAME = "RadioIndicator";
var RadioIndicator = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeRadio, forceMount, ...indicatorProps } = props;
    const context = useRadioContext(INDICATOR_NAME, __scopeRadio);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Presence, { present: forceMount || context.checked, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.span,
      {
        "data-state": getState(context.checked),
        "data-disabled": context.disabled ? "" : void 0,
        ...indicatorProps,
        ref: forwardedRef
      }
    ) });
  }
);
RadioIndicator.displayName = INDICATOR_NAME;
var BUBBLE_INPUT_NAME = "RadioBubbleInput";
var RadioBubbleInput = reactExports.forwardRef(
  ({
    __scopeRadio,
    control,
    checked,
    bubbles = true,
    ...props
  }, forwardedRef) => {
    const ref = reactExports.useRef(null);
    const composedRefs = useComposedRefs(ref, forwardedRef);
    const prevChecked = usePrevious(checked);
    const controlSize = useSize(control);
    reactExports.useEffect(() => {
      const input = ref.current;
      if (!input) return;
      const inputProto = window.HTMLInputElement.prototype;
      const descriptor = Object.getOwnPropertyDescriptor(
        inputProto,
        "checked"
      );
      const setChecked = descriptor.set;
      if (prevChecked !== checked && setChecked) {
        const event = new Event("click", { bubbles });
        setChecked.call(input, checked);
        input.dispatchEvent(event);
      }
    }, [prevChecked, checked, bubbles]);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.input,
      {
        type: "radio",
        "aria-hidden": true,
        defaultChecked: checked,
        ...props,
        tabIndex: -1,
        ref: composedRefs,
        style: {
          ...props.style,
          ...controlSize,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0
        }
      }
    );
  }
);
RadioBubbleInput.displayName = BUBBLE_INPUT_NAME;
function getState(checked) {
  return checked ? "checked" : "unchecked";
}
var ARROW_KEYS = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];
var RADIO_GROUP_NAME = "RadioGroup";
var [createRadioGroupContext] = createContextScope(RADIO_GROUP_NAME, [
  createRovingFocusGroupScope,
  createRadioScope
]);
var useRovingFocusGroupScope = createRovingFocusGroupScope();
var useRadioScope = createRadioScope();
var [RadioGroupProvider, useRadioGroupContext] = createRadioGroupContext(RADIO_GROUP_NAME);
var RadioGroup$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeRadioGroup,
      name,
      defaultValue,
      value: valueProp,
      required = false,
      disabled = false,
      orientation,
      dir,
      loop = true,
      onValueChange,
      ...groupProps
    } = props;
    const rovingFocusGroupScope = useRovingFocusGroupScope(__scopeRadioGroup);
    const direction = useDirection(dir);
    const [value, setValue] = useControllableState({
      prop: valueProp,
      defaultProp: defaultValue ?? null,
      onChange: onValueChange,
      caller: RADIO_GROUP_NAME
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      RadioGroupProvider,
      {
        scope: __scopeRadioGroup,
        name,
        required,
        disabled,
        value,
        onValueChange: setValue,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Root,
          {
            asChild: true,
            ...rovingFocusGroupScope,
            orientation,
            dir: direction,
            loop,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Primitive.div,
              {
                role: "radiogroup",
                "aria-required": required,
                "aria-orientation": orientation,
                "data-disabled": disabled ? "" : void 0,
                dir: direction,
                ...groupProps,
                ref: forwardedRef
              }
            )
          }
        )
      }
    );
  }
);
RadioGroup$1.displayName = RADIO_GROUP_NAME;
var ITEM_NAME = "RadioGroupItem";
var RadioGroupItem$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeRadioGroup, disabled, ...itemProps } = props;
    const context = useRadioGroupContext(ITEM_NAME, __scopeRadioGroup);
    const isDisabled = context.disabled || disabled;
    const rovingFocusGroupScope = useRovingFocusGroupScope(__scopeRadioGroup);
    const radioScope = useRadioScope(__scopeRadioGroup);
    const ref = reactExports.useRef(null);
    const composedRefs = useComposedRefs(forwardedRef, ref);
    const checked = context.value === itemProps.value;
    const isArrowKeyPressedRef = reactExports.useRef(false);
    reactExports.useEffect(() => {
      const handleKeyDown = (event) => {
        if (ARROW_KEYS.includes(event.key)) {
          isArrowKeyPressedRef.current = true;
        }
      };
      const handleKeyUp = () => isArrowKeyPressedRef.current = false;
      document.addEventListener("keydown", handleKeyDown);
      document.addEventListener("keyup", handleKeyUp);
      return () => {
        document.removeEventListener("keydown", handleKeyDown);
        document.removeEventListener("keyup", handleKeyUp);
      };
    }, []);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Item,
      {
        asChild: true,
        ...rovingFocusGroupScope,
        focusable: !isDisabled,
        active: checked,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Radio,
          {
            disabled: isDisabled,
            required: context.required,
            checked,
            ...radioScope,
            ...itemProps,
            name: context.name,
            ref: composedRefs,
            onCheck: () => context.onValueChange(itemProps.value),
            onKeyDown: composeEventHandlers((event) => {
              if (event.key === "Enter") event.preventDefault();
            }),
            onFocus: composeEventHandlers(itemProps.onFocus, () => {
              var _a;
              if (isArrowKeyPressedRef.current) (_a = ref.current) == null ? void 0 : _a.click();
            })
          }
        )
      }
    );
  }
);
RadioGroupItem$1.displayName = ITEM_NAME;
var INDICATOR_NAME2 = "RadioGroupIndicator";
var RadioGroupIndicator = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeRadioGroup, ...indicatorProps } = props;
    const radioScope = useRadioScope(__scopeRadioGroup);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(RadioIndicator, { ...radioScope, ...indicatorProps, ref: forwardedRef });
  }
);
RadioGroupIndicator.displayName = INDICATOR_NAME2;
var Root2 = RadioGroup$1;
var Item2 = RadioGroupItem$1;
var Indicator = RadioGroupIndicator;
function RadioGroup({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root2,
    {
      "data-slot": "radio-group",
      className: cn("grid gap-3", className),
      ...props
    }
  );
}
function RadioGroupItem({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Item2,
    {
      "data-slot": "radio-group-item",
      className: cn(
        "border-input text-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 aspect-square size-4 shrink-0 rounded-full border shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Indicator,
        {
          "data-slot": "radio-group-indicator",
          className: "relative flex items-center justify-center",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: "fill-primary absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2" })
        }
      )
    }
  );
}
function formatPKR(amount) {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0
  }).format(amount);
}
const FREE_SHIPPING_THRESHOLD = 2e3;
const STANDARD_SHIPPING_FEE = 150;
const EXPRESS_SHIPPING_FEE = 300;
const PAKISTAN_PROVINCES = [
  "Punjab",
  "Sindh",
  "KPK",
  "Balochistan",
  "Islamabad Capital Territory",
  "Azad Kashmir",
  "Gilgit-Baltistan"
];
function getShippingOptions(subtotal) {
  const stdFee = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  return [
    {
      id: "standard",
      label: "Standard COD (3–5 days)",
      desc: stdFee === 0 ? "FREE — You qualify!" : `PKR ${stdFee}`,
      fee: stdFee
    },
    {
      id: "express",
      label: "Express COD (1–2 days)",
      desc: `PKR ${EXPRESS_SHIPPING_FEE}`,
      fee: EXPRESS_SHIPPING_FEE
    }
  ];
}
const PAYMENT_OPTIONS = [
  {
    value: PaymentMethod.CashOnDelivery,
    label: "Cash on Delivery",
    icon: "💵",
    available: true
  },
  {
    value: PaymentMethod.JazzCash,
    label: "JazzCash",
    icon: "🟠",
    available: false
  },
  {
    value: PaymentMethod.EasyPaisa,
    label: "EasyPaisa",
    icon: "🟢",
    available: false
  },
  {
    value: PaymentMethod.BankTransfer,
    label: "Bank Transfer",
    icon: "🏦",
    available: false
  }
];
const STEPS = [
  { label: "Shipping Info", icon: MapPin },
  { label: "Shipping Method", icon: Package },
  { label: "Payment", icon: CreditCard },
  { label: "Review & Confirm", icon: ShieldCheck }
];
function validateForm(form) {
  const errors = {};
  if (!form.fullName.trim()) errors.fullName = "Full name is required";
  if (!form.phone.trim() || !/^(\+92|0)[0-9]{10}$/.test(form.phone.replace(/\s/g, "")))
    errors.phone = "Enter a valid Pakistani number (e.g. 03001234567)";
  if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = "Enter a valid email address";
  if (!form.addressLine1.trim())
    errors.addressLine1 = "Street address is required";
  if (!form.city.trim()) errors.city = "City is required";
  if (!form.province) errors.province = "Province is required";
  return errors;
}
function Checkout() {
  var _a;
  const { t } = useTranslation();
  const navigate = useNavigate();
  useDocumentMeta(
    "Checkout",
    "Complete your order with Cash on Delivery across Pakistan"
  );
  const { items, total, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const { createOrder } = useOrders();
  const subtotal = total();
  const shippingOptions = getShippingOptions(subtotal);
  const [step, setStep] = reactExports.useState(0);
  const [isGuestCheckout, setIsGuestCheckout] = reactExports.useState(!user);
  const [form, setForm] = reactExports.useState({
    fullName: (user == null ? void 0 : user.name) ?? "",
    phone: (user == null ? void 0 : user.phone) ?? "",
    email: (user == null ? void 0 : user.email) ?? "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    province: "",
    postalCode: "",
    notes: ""
  });
  const [formErrors, setFormErrors] = reactExports.useState({});
  const [selectedShipping, setSelectedShipping] = reactExports.useState(
    shippingOptions[0].id
  );
  const [payment, setPayment] = reactExports.useState(
    PaymentMethod.CashOnDelivery
  );
  const [termsAccepted, setTermsAccepted] = reactExports.useState(false);
  const [isPlacingOrder, setIsPlacingOrder] = reactExports.useState(false);
  const currentShipping = shippingOptions.find((m) => m.id === selectedShipping) ?? shippingOptions[0];
  const grandTotal = subtotal + currentShipping.fee;
  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => ({ ...prev, [field]: void 0 }));
    }
  }
  function handleNext() {
    if (step === 0) {
      const errors = validateForm(form);
      if (Object.keys(errors).length > 0) {
        setFormErrors(errors);
        return;
      }
    }
    setStep((s) => Math.min(s + 1, 3));
  }
  async function handlePlaceOrder() {
    if (!termsAccepted) return;
    setIsPlacingOrder(true);
    try {
      const shippingAddress = {
        fullName: form.fullName,
        phone: form.phone,
        addressLine1: form.addressLine1,
        addressLine2: form.addressLine2,
        city: form.city,
        province: form.province,
        postalCode: form.postalCode
      };
      const order = await createOrder({
        customerName: form.fullName,
        customerPhone: form.phone,
        customerEmail: form.email,
        shippingAddress,
        items: items.map((i) => ({
          productId: i.productId,
          productName: i.productName,
          productImage: i.productImage,
          variantId: i.variantId,
          variantDesc: i.variantDesc,
          quantity: BigInt(i.quantity),
          unitPrice: BigInt(i.unitPrice),
          totalPrice: BigInt(i.unitPrice * i.quantity)
        })),
        paymentMethod: payment,
        notes: form.notes,
        userId: void 0
      });
      clearCart();
      void navigate({
        to: "/order-confirmation/$orderId",
        params: { orderId: String(order.id) }
      });
    } catch {
      ue.error("Failed to place order. Please try again.");
    } finally {
      setIsPlacingOrder(false);
    }
  }
  if (items.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-muted/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-4 py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-display font-bold text-foreground", children: "Your cart is empty" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Add some products before checking out." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "outline",
          className: "rounded-full",
          onClick: () => void navigate({ to: "/products" }),
          children: "Shop Now"
        }
      )
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-muted/20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-5xl mx-auto px-4 md:px-8 py-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-display font-bold text-foreground", children: t("checkout_title") }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-5xl mx-auto px-4 md:px-8 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center", "data-ocid": "checkout-stepper", children: STEPS.map((s, idx) => {
      const Icon = s.icon;
      const done = idx < step;
      const active = idx === step;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center flex-1 last:flex-none",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-smooth ${done ? "bg-primary text-primary-foreground" : active ? "bg-primary/10 text-primary border-2 border-primary" : "bg-muted text-muted-foreground"}`,
                  children: done ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `text-[10px] md:text-xs font-medium hidden sm:block whitespace-nowrap ${active ? "text-primary" : done ? "text-foreground" : "text-muted-foreground"}`,
                  children: s.label
                }
              )
            ] }),
            idx < STEPS.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `flex-1 h-0.5 mx-2 mt-[-14px] sm:mt-[-20px] transition-smooth ${done ? "bg-primary" : "bg-border"}`
              }
            )
          ]
        },
        s.label
      );
    }) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-5xl mx-auto px-4 md:px-8 py-6 md:py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-5 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-5 md:p-7 fade-in-up", children: [
        step === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-display font-bold text-foreground", children: t("checkout_step_shipping") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Where should we deliver your order?" })
          ] }),
          !user && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 p-4 bg-muted/40 rounded-xl border border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Checkbox,
              {
                id: "guest",
                checked: isGuestCheckout,
                onCheckedChange: (v) => setIsGuestCheckout(!!v),
                "data-ocid": "checkout-guest-checkbox"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "guest",
                  className: "font-semibold text-foreground cursor-pointer",
                  children: "Continue as Guest"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "No account needed for COD orders" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "fullName", className: "text-sm font-medium", children: [
                t("checkout_full_name"),
                " *"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "fullName",
                  value: form.fullName,
                  onChange: (e) => updateField("fullName", e.target.value),
                  placeholder: "Ahmed Ali",
                  className: formErrors.fullName ? "border-destructive" : "",
                  "data-ocid": "checkout-fullname-input"
                }
              ),
              formErrors.fullName && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: formErrors.fullName })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "phone", className: "text-sm font-medium", children: [
                t("checkout_phone"),
                " *"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "phone",
                  value: form.phone,
                  onChange: (e) => updateField("phone", e.target.value),
                  placeholder: "03001234567",
                  className: formErrors.phone ? "border-destructive" : "",
                  "data-ocid": "checkout-phone-input"
                }
              ),
              formErrors.phone && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: formErrors.phone })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 sm:col-span-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "email", className: "text-sm font-medium", children: t("checkout_email") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "email",
                  type: "email",
                  value: form.email,
                  onChange: (e) => updateField("email", e.target.value),
                  placeholder: "ahmed@example.com",
                  className: formErrors.email ? "border-destructive" : "",
                  "data-ocid": "checkout-email-input"
                }
              ),
              formErrors.email && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: formErrors.email })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 sm:col-span-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "addr1", className: "text-sm font-medium", children: [
                t("checkout_address"),
                " *"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "addr1",
                  value: form.addressLine1,
                  onChange: (e) => updateField("addressLine1", e.target.value),
                  placeholder: "House #5, Street 3, DHA Phase 6",
                  className: formErrors.addressLine1 ? "border-destructive" : "",
                  "data-ocid": "checkout-address1-input"
                }
              ),
              formErrors.addressLine1 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: formErrors.addressLine1 })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 sm:col-span-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "addr2", className: "text-sm font-medium", children: "Address Line 2 (optional)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "addr2",
                  value: form.addressLine2,
                  onChange: (e) => updateField("addressLine2", e.target.value),
                  placeholder: "Apartment, floor...",
                  "data-ocid": "checkout-address2-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "city", className: "text-sm font-medium", children: [
                t("checkout_city"),
                " *"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "city",
                  value: form.city,
                  onChange: (e) => updateField("city", e.target.value),
                  placeholder: "Lahore",
                  className: formErrors.city ? "border-destructive" : "",
                  "data-ocid": "checkout-city-input"
                }
              ),
              formErrors.city && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: formErrors.city })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "province", className: "text-sm font-medium", children: [
                t("checkout_province"),
                " *"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "select",
                {
                  id: "province",
                  value: form.province,
                  onChange: (e) => updateField("province", e.target.value),
                  className: `w-full h-10 px-3 rounded-md border text-sm bg-background text-foreground transition-smooth focus:outline-none focus:ring-2 focus:ring-ring ${formErrors.province ? "border-destructive" : "border-input"}`,
                  "data-ocid": "checkout-province-select",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select Province" }),
                    PAKISTAN_PROVINCES.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: p, children: p }, p))
                  ]
                }
              ),
              formErrors.province && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: formErrors.province })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "postal", className: "text-sm font-medium", children: t("checkout_postal") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "postal",
                  value: form.postalCode,
                  onChange: (e) => updateField("postalCode", e.target.value),
                  placeholder: "54000",
                  "data-ocid": "checkout-postal-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 sm:col-span-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "notes", className: "text-sm font-medium", children: t("checkout_notes") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  id: "notes",
                  value: form.notes,
                  onChange: (e) => updateField("notes", e.target.value),
                  placeholder: "Any special instructions for delivery...",
                  rows: 2,
                  "data-ocid": "checkout-notes-input"
                }
              )
            ] })
          ] })
        ] }),
        step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-display font-bold text-foreground", children: "Shipping Method" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Choose your preferred delivery speed" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            RadioGroup,
            {
              value: selectedShipping,
              onValueChange: setSelectedShipping,
              className: "space-y-3",
              "data-ocid": "checkout-shipping-method-group",
              children: shippingOptions.map((option) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "label",
                {
                  htmlFor: `shipping-${option.id}`,
                  className: `flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-smooth ${selectedShipping === option.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      RadioGroupItem,
                      {
                        value: option.id,
                        id: `shipping-${option.id}`
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground", children: option.label }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: `text-sm mt-0.5 ${option.fee === 0 ? "text-primary font-semibold" : "text-muted-foreground"}`,
                          children: option.desc
                        }
                      )
                    ] }),
                    option.fee === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary/10 text-primary border border-primary/20 text-xs", children: "FREE" })
                  ]
                },
                option.id
              ))
            }
          )
        ] }),
        step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-display font-bold text-foreground", children: "Payment Method" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "All orders are COD — pay on delivery" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            RadioGroup,
            {
              value: payment,
              onValueChange: (v) => setPayment(v),
              className: "space-y-3",
              "data-ocid": "checkout-payment-method-group",
              children: PAYMENT_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "label",
                {
                  htmlFor: `payment-${opt.value}`,
                  className: `flex items-center gap-4 p-4 rounded-xl border transition-smooth ${opt.available ? `cursor-pointer ${payment === opt.value ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"}` : "cursor-not-allowed opacity-60 border-border bg-muted/20"}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      RadioGroupItem,
                      {
                        value: opt.value,
                        id: `payment-${opt.value}`,
                        disabled: !opt.available
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: opt.icon }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 font-semibold text-sm text-foreground", children: opt.label }),
                    !opt.available ? /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: "Coming Soon" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary/10 text-primary border-primary/20 text-xs", children: "Recommended" })
                  ]
                },
                opt.value
              ))
            }
          )
        ] }),
        step === 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-display font-bold text-foreground", children: "Review Your Order" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Please verify everything before placing your order" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground", children: [
              "Items (",
              items.length,
              ")"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex gap-3 items-center py-2 border-b border-border last:border-0",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-lg overflow-hidden bg-muted border border-border flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: item.productImage || "/assets/images/placeholder.svg",
                      alt: item.productName,
                      className: "w-full h-full object-cover"
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground line-clamp-1", children: item.productName }),
                    item.variantDesc && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: item.variantDesc }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      "Qty: ",
                      item.quantity
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-foreground flex-shrink-0", children: formatPKR(item.unitPrice * item.quantity) })
                ]
              },
              `${String(item.productId)}-${String(item.variantId ?? "r")}`
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-xl p-4 space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground mb-2", children: "📍 Delivery Address" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: form.fullName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: form.phone }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: form.addressLine1 }),
              form.addressLine2 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: form.addressLine2 }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
                form.city,
                ", ",
                form.province,
                " ",
                form.postalCode
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-xl p-4 space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground mb-2", children: "🚚 Order Details" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Shipping" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: currentShipping.fee === 0 ? "text-primary font-semibold" : "text-foreground",
                    children: currentShipping.fee === 0 ? "FREE" : formatPKR(currentShipping.fee)
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Payment" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: (_a = PAYMENT_OPTIONS.find((p) => p.value === payment)) == null ? void 0 : _a.label })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-bold text-foreground border-t border-border pt-2 mt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: formatPKR(grandTotal) })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-start gap-3 p-4 bg-muted/30 rounded-xl border border-border",
              "data-ocid": "checkout-terms-checkbox",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Checkbox,
                  {
                    id: "terms",
                    checked: termsAccepted,
                    onCheckedChange: (v) => setTermsAccepted(!!v)
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Label,
                  {
                    htmlFor: "terms",
                    className: "text-sm text-muted-foreground cursor-pointer leading-relaxed",
                    children: [
                      "I agree to the",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-medium cursor-pointer", children: "Terms & Conditions" }),
                      " ",
                      "and",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-medium cursor-pointer", children: "Privacy Policy" }),
                      ". I understand this order will be delivered via Cash on Delivery."
                    ]
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: `flex gap-3 mt-6 pt-5 border-t border-border ${step > 0 ? "justify-between" : "justify-end"}`,
            children: [
              step > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  className: "rounded-full gap-2",
                  onClick: () => setStep((s) => s - 1),
                  "data-ocid": "checkout-back-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" }),
                    t("checkout_back")
                  ]
                }
              ),
              step < 3 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  className: "rounded-full gap-2 ms-auto",
                  onClick: handleNext,
                  "data-ocid": "checkout-next-btn",
                  children: [
                    t("checkout_next"),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "lg",
                  className: "rounded-full gap-2 ms-auto",
                  disabled: !termsAccepted || isPlacingOrder,
                  onClick: () => void handlePlaceOrder(),
                  "data-ocid": "checkout-place-order-btn",
                  children: isPlacingOrder ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-4 h-4" }),
                    t("checkout_place_order")
                  ] })
                }
              )
            ]
          }
        )
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-5 sticky top-24 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground", children: "Order Summary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 max-h-48 overflow-y-auto pr-1", children: items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex gap-2 items-center text-sm",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg overflow-hidden bg-muted flex-shrink-0 border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: item.productImage || "/assets/images/placeholder.svg",
                  alt: item.productName,
                  className: "w-full h-full object-cover"
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "flex-1 text-xs text-muted-foreground line-clamp-2", children: [
                item.productName,
                " × ",
                item.quantity
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground flex-shrink-0", children: formatPKR(item.unitPrice * item.quantity) })
            ]
          },
          `${String(item.productId)}-${String(item.variantId ?? "s")}`
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Subtotal" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: formatPKR(subtotal) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Shipping" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: currentShipping.fee === 0 ? "font-semibold text-primary" : "font-medium text-foreground",
                children: currentShipping.fee === 0 ? "FREE" : formatPKR(currentShipping.fee)
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-bold text-base", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary text-xl", children: formatPKR(grandTotal) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1 pt-2", children: [
          "✓ Cash on Delivery",
          "✓ Free returns 7 days",
          "✓ Secure & private"
        ].map((badge) => /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: badge }, badge)) })
      ] }) })
    ] }) })
  ] });
}
export {
  Checkout as default
};
