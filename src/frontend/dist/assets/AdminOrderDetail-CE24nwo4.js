import { q as useParams, u as useTranslation, r as reactExports, j as jsxRuntimeExports, L as Link, a as Badge, O as OrderStatus, U as User, N as Phone, A as MapPin, n as Separator, B as Button } from "./index-DXtAS-rr.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-YHU5OSRF.js";
import { T as Textarea } from "./textarea-p9GSd5dT.js";
import { u as ue } from "./index-DGmqTz_F.js";
import { A as AdminLayout } from "./AdminLayout-DERYS41z.js";
import { L as LoadingSkeleton } from "./LoadingSkeleton-BvoTgO6p.js";
import { f as formatPKR } from "./PriceDisplay-g_MO0DFu.js";
import { u as useDocumentMeta } from "./use-document-meta-DY98Y1_o.js";
import { b as useOrders } from "./use-queries-Cpe6eyfT.js";
import { A as ArrowLeft } from "./arrow-left-2z-NOm4t.js";
import { C as CircleCheck } from "./circle-check-C8IzMTuj.js";
import { C as Circle } from "./circle-DkkPH6z9.js";
import "./index-Z-Vjh6cu.js";
import "./index-_dWp5Yx2.js";
import "./shopping-bag-DWlc-bEn.js";
import "./skeleton-CT9SGg45.js";
const STATUS_FLOW = [
  OrderStatus.Confirmed,
  OrderStatus.Packed,
  OrderStatus.Shipped,
  OrderStatus.OutForDelivery,
  OrderStatus.Delivered
];
const statusColors = {
  [OrderStatus.Confirmed]: "bg-blue-500/10 text-blue-700 dark:text-blue-400",
  [OrderStatus.Packed]: "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400",
  [OrderStatus.Shipped]: "bg-purple-500/10 text-purple-700 dark:text-purple-400",
  [OrderStatus.OutForDelivery]: "bg-orange-500/10 text-orange-700 dark:text-orange-400",
  [OrderStatus.Delivered]: "bg-green-500/10 text-green-700 dark:text-green-400",
  [OrderStatus.Cancelled]: "bg-destructive/10 text-destructive"
};
function statusLabel(s) {
  const map = {
    [OrderStatus.Confirmed]: "Confirmed",
    [OrderStatus.Packed]: "Packed",
    [OrderStatus.Shipped]: "Shipped",
    [OrderStatus.OutForDelivery]: "Out for Delivery",
    [OrderStatus.Delivered]: "Delivered",
    [OrderStatus.Cancelled]: "Cancelled"
  };
  return map[s] ?? s;
}
function formatDate(ts) {
  return new Date(Number(ts / 1000000n)).toLocaleString("en-PK", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function AdminOrderDetail() {
  const { orderId } = useParams({ from: "/admin/orders/$orderId" });
  useDocumentMeta(`Admin – Order #${orderId}`, "Order detail");
  const { t } = useTranslation();
  const { getOrder, updateOrderStatus } = useOrders();
  const [order, setOrder] = reactExports.useState(null);
  const [isLoading, setIsLoading] = reactExports.useState(true);
  const [isUpdating, setIsUpdating] = reactExports.useState(false);
  const [selectedStatus, setSelectedStatus] = reactExports.useState("");
  const [adminNote, setAdminNote] = reactExports.useState("");
  const getOrderRef = reactExports.useRef(getOrder);
  const updateRef = reactExports.useRef(updateOrderStatus);
  getOrderRef.current = getOrder;
  updateRef.current = updateOrderStatus;
  reactExports.useEffect(() => {
    getOrderRef.current(BigInt(orderId)).then((o) => {
      setOrder(o);
      if (o) setSelectedStatus(o.status);
    }).catch(() => setOrder(null)).finally(() => setIsLoading(false));
  }, [orderId]);
  async function handleStatusUpdate() {
    if (!order || !selectedStatus || selectedStatus === order.status) return;
    setIsUpdating(true);
    try {
      const updated = await updateRef.current({
        orderId: order.id,
        status: selectedStatus,
        note: adminNote.trim() || `Status updated to ${statusLabel(selectedStatus)}`
      });
      if (updated) {
        setOrder(updated);
        setAdminNote("");
        ue.success("Order status updated");
      }
    } catch {
      ue.error("Failed to update status");
    } finally {
      setIsUpdating(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 sm:px-6 py-6 space-y-5 max-w-3xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Link,
      {
        to: "/admin/orders",
        className: "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors",
        "data-ocid": "admin-back-orders",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
          t("admin_back_to_orders")
        ]
      }
    ),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "detail" }) : !order ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-16 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Order not found" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-xl font-bold text-foreground", children: [
            "Order #",
            String(order.id)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: formatDate(order.createdAt) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            className: `text-sm px-3 py-1 border-0 ${statusColors[order.status]}`,
            children: statusLabel(order.status)
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground mb-4", children: "Order Progress" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0.5", children: STATUS_FLOW.map((s, i) => {
          const idx = STATUS_FLOW.indexOf(order.status);
          const done = i <= idx;
          const isLast = i === STATUS_FLOW.length - 1;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `flex items-center ${!isLast ? "flex-1" : ""}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
                  done ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-5 h-5 text-primary shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: "w-5 h-5 text-border shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `text-[10px] text-center leading-tight ${done ? "text-primary font-medium" : "text-muted-foreground"}`,
                      children: statusLabel(s)
                    }
                  )
                ] }),
                !isLast && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `h-0.5 flex-1 mx-1 mb-4 rounded-full ${done && i < idx ? "bg-primary" : "bg-border"}`
                  }
                )
              ]
            },
            s
          );
        }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-5 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground", children: "Customer Info" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4 text-muted-foreground shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: order.customerName })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4 text-muted-foreground shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: order.customerPhone })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-muted-foreground shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: order.shippingAddress.addressLine1 }),
              order.shippingAddress.addressLine2 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: order.shippingAddress.addressLine2 }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                order.shippingAddress.city,
                ",",
                " ",
                order.shippingAddress.province
              ] })
            ] })
          ] }),
          order.customerEmail && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: order.customerEmail })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-5 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground", children: "Order Summary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: order.items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: item.productImage || "/assets/images/placeholder.svg",
                    alt: item.productName,
                    className: "w-8 h-8 rounded object-cover bg-muted shrink-0"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-foreground truncate", children: item.productName }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                    "× ",
                    String(item.quantity),
                    item.variantDesc && ` • ${item.variantDesc}`
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-foreground shrink-0", children: formatPKR(item.totalPrice) })
              ]
            },
            `${String(item.productId)}-${String(item.variantId ?? "")}`
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Subtotal" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatPKR(order.subtotal) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Shipping" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: Number(order.shippingFee) === 0 ? "Free" : formatPKR(order.shippingFee) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-bold text-foreground text-base", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatPKR(order.totalAmount) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            "Payment: ",
            order.paymentMethod
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "section",
        {
          className: "bg-card rounded-xl border border-border p-5 space-y-4",
          "data-ocid": "admin-update-status-section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground", children: t("admin_update_status") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: selectedStatus,
                  onValueChange: (v) => setSelectedStatus(v),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "admin-status-select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select status" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: Object.values(OrderStatus).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s, children: statusLabel(s) }, s)) })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  className: "rounded-full",
                  disabled: isUpdating || !selectedStatus || selectedStatus === order.status,
                  onClick: handleStatusUpdate,
                  "data-ocid": "admin-status-update-btn",
                  children: isUpdating ? "Updating..." : t("admin_update_status")
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: t("admin_order_notes") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  rows: 2,
                  placeholder: "Add a note for this status update...",
                  value: adminNote,
                  onChange: (e) => setAdminNote(e.target.value),
                  "data-ocid": "admin-order-note-input"
                }
              )
            ] })
          ]
        }
      ),
      order.trackingTimeline.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground mb-4", children: "History" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [...order.trackingTimeline].reverse().map((event) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-start gap-3 text-sm",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: statusLabel(event.status) }),
                event.note && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: event.note }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: formatDate(event.timestamp) })
              ] })
            ]
          },
          `${event.status}-${String(event.timestamp)}`
        )) })
      ] })
    ] })
  ] }) });
}
export {
  AdminOrderDetail as default
};
