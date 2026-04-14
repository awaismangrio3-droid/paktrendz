import { c as createLucideIcon, q as useParams, u as useTranslation, r as reactExports, j as jsxRuntimeExports, v as Package, L as Link, B as Button, O as OrderStatus, a as Badge, A as MapPin, z as PaymentMethod } from "./index-DXtAS-rr.js";
import { L as LoadingSkeleton } from "./LoadingSkeleton-BvoTgO6p.js";
import { f as formatPKR } from "./PriceDisplay-g_MO0DFu.js";
import { u as useDocumentMeta } from "./use-document-meta-DY98Y1_o.js";
import { b as useOrders } from "./use-queries-Cpe6eyfT.js";
import { C as CircleCheck } from "./circle-check-C8IzMTuj.js";
import { T as Truck } from "./truck-CcMwZ9Du.js";
import { A as ArrowLeft } from "./arrow-left-2z-NOm4t.js";
import { C as Circle } from "./circle-DkkPH6z9.js";
import "./skeleton-CT9SGg45.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
      key: "18etb6"
    }
  ],
  ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }]
];
const Wallet = createLucideIcon("wallet", __iconNode);
const TIMELINE = [
  { status: OrderStatus.Confirmed, label: "Confirmed", icon: CircleCheck },
  { status: OrderStatus.Packed, label: "Packed", icon: Package },
  { status: OrderStatus.Shipped, label: "Shipped", icon: Truck },
  {
    status: OrderStatus.OutForDelivery,
    label: "Out for Delivery",
    icon: Truck
  },
  { status: OrderStatus.Delivered, label: "Delivered", icon: CircleCheck }
];
const statusBadgeClasses = {
  [OrderStatus.Confirmed]: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  [OrderStatus.Packed]: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  [OrderStatus.Shipped]: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  [OrderStatus.OutForDelivery]: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
  [OrderStatus.Delivered]: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  [OrderStatus.Cancelled]: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
};
const paymentLabels = {
  [PaymentMethod.CashOnDelivery]: "Cash on Delivery",
  [PaymentMethod.JazzCash]: "JazzCash",
  [PaymentMethod.EasyPaisa]: "EasyPaisa",
  [PaymentMethod.Card]: "Credit / Debit Card",
  [PaymentMethod.BankTransfer]: "Bank Transfer"
};
function AccountOrderDetail() {
  const { orderId } = useParams({ from: "/account/orders/$orderId" });
  const { t } = useTranslation();
  useDocumentMeta(`Order #${orderId}`, "Track your PakTrendz order");
  const { getOrder } = useOrders();
  const [order, setOrder] = reactExports.useState(null);
  const [isLoading, setIsLoading] = reactExports.useState(true);
  const getOrderRef = reactExports.useRef(getOrder);
  getOrderRef.current = getOrder;
  reactExports.useEffect(() => {
    getOrderRef.current(BigInt(orderId)).then(setOrder).catch(() => setOrder(null)).finally(() => setIsLoading(false));
  }, [orderId]);
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-2xl mx-auto px-4 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "detail" }) });
  }
  if (!order) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-4 py-20 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-12 h-12 text-muted-foreground mx-auto mb-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-semibold mb-1", children: "Order not found" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mb-6", children: [
        "Order #",
        orderId,
        " could not be found."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/account/orders", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", className: "rounded-full", children: "Back to Orders" }) })
    ] });
  }
  const timelineStatuses = TIMELINE.map((t2) => t2.status);
  const currentStep = timelineStatuses.indexOf(order.status);
  const isCancelled = order.status === OrderStatus.Cancelled;
  const orderDate = new Date(
    Number(order.createdAt) / 1e6
  ).toLocaleDateString("en-PK", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-5 fade-in-up", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/account/orders", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "ghost",
          size: "icon",
          className: "rounded-full w-8 h-8",
          "aria-label": "Back",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" })
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-xl font-bold text-foreground truncate", children: [
          t("order_number"),
          " #",
          String(order.id)
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: orderDate })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Badge,
        {
          className: `text-xs font-medium ${statusBadgeClasses[order.status]}`,
          children: order.status === OrderStatus.OutForDelivery ? "Out for Delivery" : order.status
        }
      )
    ] }),
    !isCancelled && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold text-foreground mb-5 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "w-4 h-4 text-primary" }),
        t("order_tracking_timeline")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute start-4 top-4 bottom-4 w-0.5 bg-border" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-0", children: TIMELINE.map((step, i) => {
          const isCompleted = i < currentStep;
          const isCurrent = i === currentStep;
          const isPending = i > currentStep;
          const trackingEvent = order.trackingTimeline.find(
            (e) => e.status === step.status
          );
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-start gap-4 relative pb-5 last:pb-0",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `relative z-10 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-smooth ${isCompleted ? "bg-primary text-primary-foreground" : isCurrent ? "bg-primary text-primary-foreground ring-4 ring-primary/20" : "bg-muted text-muted-foreground"}`,
                    children: isCompleted ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4" }) : isCurrent ? /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: "w-4 h-4" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 pt-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "p",
                    {
                      className: `text-sm font-medium ${isPending ? "text-muted-foreground" : "text-foreground"}`,
                      children: [
                        step.label,
                        isCurrent && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ms-2 text-xs font-normal text-primary", children: "Current" })
                      ]
                    }
                  ),
                  trackingEvent && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                    new Date(
                      Number(trackingEvent.timestamp) / 1e6
                    ).toLocaleString("en-PK", {
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit"
                    }),
                    trackingEvent.note && ` · ${trackingEvent.note}`
                  ] }),
                  !trackingEvent && !isPending && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "In progress" })
                ] })
              ]
            },
            step.status
          );
        }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold text-foreground mb-4 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-4 h-4 text-primary" }),
        t("order_items"),
        " (",
        order.items.length,
        ")"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: order.items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-3",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: item.productImage || "/assets/images/placeholder.svg",
                alt: item.productName,
                className: "w-14 h-14 rounded-lg object-cover bg-muted flex-shrink-0"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: item.productName }),
              item.variantDesc && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: item.variantDesc }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                "Qty: ",
                String(item.quantity),
                " × ",
                formatPKR(item.unitPrice)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm flex-shrink-0", children: formatPKR(item.totalPrice) })
          ]
        },
        `${String(item.productId)}-${String(item.variantId ?? "")}`
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border mt-4 pt-4 space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Subtotal" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatPKR(order.subtotal) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Shipping" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: Number(order.shippingFee) === 0 ? "Free" : formatPKR(order.shippingFee) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-bold text-foreground text-base pt-1 border-t border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("cart_total") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatPKR(order.totalAmount) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold text-foreground mb-3 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-primary" }),
          t("order_shipping_address")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("address", { className: "not-italic text-sm space-y-0.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: order.shippingAddress.fullName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: order.shippingAddress.addressLine1 }),
          order.shippingAddress.addressLine2 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: order.shippingAddress.addressLine2 }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
            order.shippingAddress.city,
            ", ",
            order.shippingAddress.province
          ] }),
          order.shippingAddress.postalCode && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: order.shippingAddress.postalCode }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: order.shippingAddress.phone })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold text-foreground mb-3 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-4 h-4 text-primary" }),
          t("order_payment_method")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: paymentLabels[order.paymentMethod] }),
        order.notes && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 pt-3 border-t border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium mb-1", children: t("order_notes") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: order.notes })
        ] })
      ] })
    ] })
  ] });
}
export {
  AccountOrderDetail as default
};
