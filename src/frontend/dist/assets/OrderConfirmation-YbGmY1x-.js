import { c as createLucideIcon, u as useTranslation, q as useParams, r as reactExports, j as jsxRuntimeExports, a as Badge, v as Package, n as Separator, A as MapPin, L as Link, B as Button } from "./index-DXtAS-rr.js";
import { S as Skeleton } from "./skeleton-CT9SGg45.js";
import { u as useDocumentMeta } from "./use-document-meta-DY98Y1_o.js";
import { b as useOrders } from "./use-queries-Cpe6eyfT.js";
import { C as CircleCheck } from "./circle-check-C8IzMTuj.js";
import { T as Truck } from "./truck-CcMwZ9Du.js";
import { S as ShoppingBag } from "./shopping-bag-DWlc-bEn.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }]
];
const MessageCircle = createLucideIcon("message-circle", __iconNode);
function formatPKR(amount) {
  const num = typeof amount === "bigint" ? Number(amount) : amount;
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0
  }).format(num);
}
function formatDate(timestamp) {
  const ms = Number(timestamp) / 1e6;
  return new Intl.DateTimeFormat("en-PK", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(ms));
}
function getEstimatedDelivery() {
  const d = /* @__PURE__ */ new Date();
  d.setDate(d.getDate() + 4);
  return new Intl.DateTimeFormat("en-PK", { dateStyle: "long" }).format(d);
}
const WHATSAPP_NUMBER = "923001234567";
function OrderConfirmation() {
  const { t } = useTranslation();
  const { orderId } = useParams({ from: "/order-confirmation/$orderId" });
  useDocumentMeta(
    "Order Confirmed!",
    "Your PakTrendz order has been placed successfully"
  );
  const { getOrder } = useOrders();
  const getOrderRef = reactExports.useRef(getOrder);
  const [order, setOrder] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(true);
  reactExports.useEffect(() => {
    if (!orderId) return;
    let cancelled = false;
    setLoading(true);
    getOrderRef.current(BigInt(orderId)).then((o) => {
      if (!cancelled) setOrder(o);
    }).finally(() => {
      if (!cancelled) setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [orderId]);
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-muted/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-xl mx-auto px-4 py-16 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-24 rounded-full mx-auto" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-64 mx-auto" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-48 mx-auto" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 w-full rounded-2xl mt-8" })
    ] }) });
  }
  const whatsappMsg = order ? `Hello! I just placed order #${String(order.id)} on PakTrendz. Can you confirm my order status?` : "Hello! I just placed an order on PakTrendz. Can you help me?";
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMsg)}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-muted/20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 md:px-8 py-10 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 border-4 border-primary/20 mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-10 h-10 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl md:text-3xl font-display font-bold text-foreground mb-2", children: "Order Placed Successfully! 🎉" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-base mb-4", children: [
        "Thank you",
        order ? `, ${order.customerName}` : "",
        "! Your order has been confirmed."
      ] }),
      order && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Badge,
        {
          className: "bg-primary/10 text-primary border border-primary/20 text-sm px-4 py-1.5",
          "data-ocid": "order-confirmation-id",
          children: [
            "Order #",
            String(order.id)
          ]
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 md:px-8 py-8 space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-2xl p-5 flex items-center gap-4 fade-in-up",
          "data-ocid": "order-confirmation-delivery",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "w-6 h-6 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: "Estimated Delivery" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-bold text-primary mt-0.5", children: getEstimatedDelivery() }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Standard Cash on Delivery (3–5 business days)" })
            ] })
          ]
        }
      ),
      order && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-5 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-5 h-5 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-foreground", children: [
              "Items Ordered (",
              order.items.length,
              ")"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: order.items.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex gap-3 items-center py-2 border-b border-border last:border-0",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-xl overflow-hidden bg-muted border border-border flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: item.productImage || "/assets/images/placeholder.svg",
                    alt: item.productName,
                    className: "w-full h-full object-cover"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground line-clamp-1", children: item.productName }),
                  item.variantDesc && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: item.variantDesc }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                    formatPKR(item.unitPrice),
                    " × ",
                    Number(item.quantity)
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-foreground flex-shrink-0", children: formatPKR(item.totalPrice) })
              ]
            },
            `${String(item.productId)}-${idx}`
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Subtotal" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: formatPKR(order.subtotal) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Shipping" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: Number(order.shippingFee) === 0 ? "font-semibold text-primary" : "font-medium text-foreground",
                  children: Number(order.shippingFee) === 0 ? "FREE" : formatPKR(order.shippingFee)
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-bold text-base text-foreground border-t border-border pt-2 mt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary text-xl", children: formatPKR(order.totalAmount) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-5 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-5 h-5 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground", children: "Delivery Address" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-muted-foreground space-y-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: order.shippingAddress.fullName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: order.shippingAddress.phone }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: order.shippingAddress.addressLine1 }),
            order.shippingAddress.addressLine2 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: order.shippingAddress.addressLine2 }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
              order.shippingAddress.city,
              ", ",
              order.shippingAddress.province,
              " ",
              order.shippingAddress.postalCode
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-center text-muted-foreground", children: [
          "Order placed on ",
          formatDate(order.createdAt)
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
          "data-ocid": "order-confirmation-actions",
          children: [
            order && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/account/orders/$orderId",
                params: { orderId: String(order.id) },
                className: "col-span-1",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    className: "w-full rounded-full gap-2",
                    "data-ocid": "order-confirmation-track-btn",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "w-4 h-4" }),
                      t("order_track")
                    ]
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: whatsappUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "col-span-1",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    className: "w-full rounded-full gap-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366]/10",
                    "data-ocid": "order-confirmation-whatsapp-btn",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
                      t("whatsapp_chat")
                    ]
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", className: "col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                className: "w-full rounded-full gap-2",
                "data-ocid": "order-confirmation-shop-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-4 h-4" }),
                  "Continue Shopping"
                ]
              }
            ) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-2xl px-5 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-4 text-center", children: [
        { icon: "🔒", title: "Secure Order", desc: "Your data is safe" },
        { icon: "🚚", title: "Fast Delivery", desc: "3–5 business days" },
        { icon: "↩️", title: "Easy Returns", desc: "7-day return policy" }
      ].map((badge) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl", children: badge.icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground", children: badge.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: badge.desc })
      ] }, badge.title)) }) })
    ] })
  ] });
}
export {
  OrderConfirmation as default
};
