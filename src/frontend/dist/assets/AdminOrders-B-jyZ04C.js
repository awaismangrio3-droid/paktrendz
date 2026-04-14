import { u as useTranslation, r as reactExports, j as jsxRuntimeExports, m as Search, I as Input, a as Badge, L as Link, B as Button, O as OrderStatus } from "./index-DXtAS-rr.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-YHU5OSRF.js";
import { A as AdminLayout } from "./AdminLayout-DERYS41z.js";
import { L as LoadingSkeleton } from "./LoadingSkeleton-BvoTgO6p.js";
import { f as formatPKR } from "./PriceDisplay-g_MO0DFu.js";
import { u as useDocumentMeta } from "./use-document-meta-DY98Y1_o.js";
import { b as useOrders } from "./use-queries-Cpe6eyfT.js";
import { C as ChevronRight } from "./chevron-right-CktHZ9wd.js";
import "./index-Z-Vjh6cu.js";
import "./index-_dWp5Yx2.js";
import "./shopping-bag-DWlc-bEn.js";
import "./skeleton-CT9SGg45.js";
const statusColors = {
  [OrderStatus.Confirmed]: "bg-blue-500/10 text-blue-700 dark:text-blue-400",
  [OrderStatus.Packed]: "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400",
  [OrderStatus.Shipped]: "bg-purple-500/10 text-purple-700 dark:text-purple-400",
  [OrderStatus.OutForDelivery]: "bg-orange-500/10 text-orange-700 dark:text-orange-400",
  [OrderStatus.Delivered]: "bg-green-500/10 text-green-700 dark:text-green-400",
  [OrderStatus.Cancelled]: "bg-destructive/10 text-destructive"
};
const ALL_STATUSES = ["all", ...Object.values(OrderStatus)];
function statusLabel(s) {
  const map = {
    all: "All Statuses",
    Confirmed: "Confirmed",
    Packed: "Packed",
    Shipped: "Shipped",
    OutForDelivery: "Out for Delivery",
    Delivered: "Delivered",
    Cancelled: "Cancelled"
  };
  return map[s] ?? s;
}
function formatDate(ts) {
  return new Date(Number(ts / 1000000n)).toLocaleDateString("en-PK", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function AdminOrders() {
  useDocumentMeta("Admin – Orders", "Manage PakTrendz orders");
  const { t } = useTranslation();
  const { listAllOrders } = useOrders();
  const [orders, setOrders] = reactExports.useState([]);
  const [isLoading, setIsLoading] = reactExports.useState(true);
  const [search, setSearch] = reactExports.useState("");
  const [statusFilter, setStatusFilter] = reactExports.useState("all");
  const listRef = reactExports.useRef(listAllOrders);
  listRef.current = listAllOrders;
  reactExports.useEffect(() => {
    const fn = listRef.current;
    fn(0n, 100n).then(setOrders).catch(() => setOrders([])).finally(() => setIsLoading(false));
  }, []);
  const filtered = orders.filter((o) => {
    const matchSearch = !search || String(o.id).includes(search) || o.customerName.toLowerCase().includes(search.toLowerCase()) || o.customerPhone.includes(search);
    const matchStatus = statusFilter === "all" || o.status === statusFilter;
    return matchSearch && matchStatus;
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 sm:px-6 py-6 space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold text-foreground", children: t("admin_orders") }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-4 h-4 absolute start-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            className: "ps-9 max-w-xs text-sm h-9",
            placeholder: "Search by ID, name or phone...",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            "data-ocid": "admin-orders-search"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Select,
        {
          value: statusFilter,
          onValueChange: (v) => setStatusFilter(v),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SelectTrigger,
              {
                className: "w-48 h-9 text-sm",
                "data-ocid": "admin-orders-status-filter",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: t("admin_filter_status") })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: ALL_STATUSES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s, children: statusLabel(s) }, s)) })
          ]
        }
      )
    ] }),
    !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
      filtered.length,
      " of ",
      orders.length,
      " orders"
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "list", count: 5 }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden sm:grid grid-cols-[1fr_2fr_1.5fr_1fr_1fr_auto] text-xs font-semibold uppercase tracking-wide text-muted-foreground bg-muted/50 px-4 py-3 gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("admin_order_id") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("admin_customer_name") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("admin_order_date") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("admin_order_status") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-end", children: t("admin_order_total") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", {})
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "px-4 py-12 text-center text-sm text-muted-foreground", children: t("admin_no_orders") }) : filtered.map((order) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "admin-order-row",
          className: "flex sm:grid sm:grid-cols-[1fr_2fr_1.5fr_1fr_1fr_auto] items-center gap-2 px-4 py-3.5 hover:bg-muted/30 transition-colors",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-mono text-muted-foreground shrink-0", children: [
              "#",
              String(order.id)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 sm:min-w-auto", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: order.customerName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground sm:hidden", children: formatPKR(order.totalAmount) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:block text-sm text-muted-foreground", children: formatDate(order.createdAt) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                className: `text-xs shrink-0 border-0 ${statusColors[order.status]}`,
                children: statusLabel(order.status)
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:block text-sm font-semibold text-foreground text-end", children: formatPKR(order.totalAmount) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/admin/orders/$orderId",
                params: { orderId: String(order.id) },
                "data-ocid": "admin-view-order-btn",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "ghost",
                    size: "sm",
                    className: "h-7 w-7 p-0 rounded-full",
                    "aria-label": "View order",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
                  }
                )
              }
            )
          ]
        },
        String(order.id)
      )) })
    ] })
  ] }) });
}
export {
  AdminOrders as default
};
