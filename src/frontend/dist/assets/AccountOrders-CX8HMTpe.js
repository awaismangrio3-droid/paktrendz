import { u as useTranslation, y as useAuthStore, l as useNavigate, r as reactExports, j as jsxRuntimeExports, v as Package, L as Link, B as Button, a as Badge, O as OrderStatus } from "./index-DXtAS-rr.js";
import { E as EmptyState } from "./EmptyState-CBuS5m7K.js";
import { L as LoadingSkeleton } from "./LoadingSkeleton-BvoTgO6p.js";
import { f as formatPKR } from "./PriceDisplay-g_MO0DFu.js";
import { u as useDocumentMeta } from "./use-document-meta-DY98Y1_o.js";
import { b as useOrders } from "./use-queries-Cpe6eyfT.js";
import { A as ArrowLeft } from "./arrow-left-2z-NOm4t.js";
import "./skeleton-CT9SGg45.js";
const statusConfig = {
  [OrderStatus.Confirmed]: {
    label: "Confirmed",
    classes: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800"
  },
  [OrderStatus.Packed]: {
    label: "Packed",
    classes: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border-amber-200 dark:border-amber-800"
  },
  [OrderStatus.Shipped]: {
    label: "Shipped",
    classes: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 border-purple-200 dark:border-purple-800"
  },
  [OrderStatus.OutForDelivery]: {
    label: "Out for Delivery",
    classes: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 border-orange-200 dark:border-orange-800"
  },
  [OrderStatus.Delivered]: {
    label: "Delivered",
    classes: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800"
  },
  [OrderStatus.Cancelled]: {
    label: "Cancelled",
    classes: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800"
  }
};
const PAGE_SIZE = 8;
function OrderCard({
  order,
  t
}) {
  const status = statusConfig[order.status];
  const itemCount = Number(order.items.reduce((s, i) => s + i.quantity, 0n));
  const date = new Date(Number(order.createdAt) / 1e6).toLocaleDateString(
    "en-PK",
    {
      year: "numeric",
      month: "short",
      day: "numeric"
    }
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "order-row",
      className: "bg-card rounded-xl border border-border p-5 hover:shadow-sm transition-smooth",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-semibold text-foreground", children: [
              t("order_number"),
              " #",
              String(order.id)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: date })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              className: `text-xs font-medium border ${status.classes}`,
              variant: "outline",
              children: status.label
            }
          )
        ] }),
        order.items[0] && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-3 py-2 border-y border-border/50", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: order.items[0].productImage || "/assets/images/placeholder.svg",
              alt: order.items[0].productName,
              className: "w-10 h-10 rounded-lg object-cover bg-muted flex-shrink-0"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground truncate font-medium", children: order.items[0].productName }),
            order.items.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "+",
              order.items.length - 1,
              " more item",
              order.items.length - 1 > 1 ? "s" : ""
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            itemCount,
            " item",
            itemCount !== 1 ? "s" : ""
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-base", children: formatPKR(order.totalAmount) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/account/orders/$orderId",
            params: { orderId: String(order.id) },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                size: "sm",
                className: "rounded-full text-xs h-8 px-4",
                "data-ocid": "view-order-btn",
                children: t("order_track")
              }
            )
          }
        ) })
      ]
    }
  );
}
function AccountOrders() {
  const { t } = useTranslation();
  useDocumentMeta(t("orders_title"), "View your PakTrendz order history");
  const { isLoggedIn } = useAuthStore();
  const navigate = useNavigate();
  const { getMyOrders } = useOrders();
  const getOrdersRef = reactExports.useRef(getMyOrders);
  getOrdersRef.current = getMyOrders;
  const [orders, setOrders] = reactExports.useState([]);
  const [isLoading, setIsLoading] = reactExports.useState(true);
  const [page, setPage] = reactExports.useState(0);
  reactExports.useEffect(() => {
    if (!isLoggedIn) {
      setIsLoading(false);
      return;
    }
    getOrdersRef.current().then(setOrders).catch(() => setOrders([])).finally(() => setIsLoading(false));
  }, [isLoggedIn]);
  if (!isLoggedIn) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, {}),
        title: "Please sign in",
        description: "Sign in to view your order history",
        action: {
          label: t("nav_login"),
          onClick: () => void navigate({ to: "/login" })
        }
      }
    );
  }
  const totalPages = Math.ceil(orders.length / PAGE_SIZE);
  const pageOrders = orders.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/account", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "ghost",
          size: "icon",
          className: "rounded-full w-8 h-8",
          "aria-label": "Back",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" })
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground", children: t("orders_title") }),
      orders.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground ms-auto", children: [
        orders.length,
        " order",
        orders.length !== 1 ? "s" : ""
      ] })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "list", count: 4 }) : orders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-10 h-10 text-muted-foreground" }),
        title: t("orders_empty"),
        description: t("orders_empty_sub"),
        action: {
          label: "Start Shopping",
          onClick: () => void navigate({ to: "/products" })
        }
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: pageOrders.map((order) => /* @__PURE__ */ jsxRuntimeExports.jsx(OrderCard, { order, t }, String(order.id))) }),
      totalPages > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 mt-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "rounded-full",
            disabled: page === 0,
            onClick: () => setPage((p) => p - 1),
            "data-ocid": "orders-prev-page",
            children: "Previous"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground px-2", children: [
          page + 1,
          " / ",
          totalPages
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "rounded-full",
            disabled: page >= totalPages - 1,
            onClick: () => setPage((p) => p + 1),
            "data-ocid": "orders-next-page",
            children: "Next"
          }
        )
      ] })
    ] })
  ] });
}
export {
  AccountOrders as default
};
