import { c as createLucideIcon, u as useTranslation, r as reactExports, O as OrderStatus, j as jsxRuntimeExports, v as Package, L as Link, a as Badge } from "./index-DXtAS-rr.js";
import { A as AdminLayout, U as Users } from "./AdminLayout-DERYS41z.js";
import { f as formatPKR } from "./PriceDisplay-g_MO0DFu.js";
import { u as useDocumentMeta } from "./use-document-meta-DY98Y1_o.js";
import { b as useOrders, c as useAuth, u as useListProducts } from "./use-queries-Cpe6eyfT.js";
import { S as ShoppingBag } from "./shopping-bag-DWlc-bEn.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
];
const ArrowUpRight = createLucideIcon("arrow-up-right", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
];
const TrendingUp = createLucideIcon("trending-up", __iconNode);
const statusColors = {
  [OrderStatus.Confirmed]: "bg-blue-500/10 text-blue-700 dark:text-blue-400",
  [OrderStatus.Packed]: "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400",
  [OrderStatus.Shipped]: "bg-purple-500/10 text-purple-700 dark:text-purple-400",
  [OrderStatus.OutForDelivery]: "bg-orange-500/10 text-orange-700 dark:text-orange-400",
  [OrderStatus.Delivered]: "bg-green-500/10 text-green-700 dark:text-green-400",
  [OrderStatus.Cancelled]: "bg-destructive/10 text-destructive"
};
function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  color
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-start justify-between mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `w-10 h-10 rounded-lg flex items-center justify-center ${color}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5" })
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-foreground", children: value }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground mt-0.5", children: label }),
    sub && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: sub })
  ] });
}
function Admin() {
  useDocumentMeta("Admin Dashboard", "PakTrendz admin panel");
  const { t } = useTranslation();
  const { listAllOrders } = useOrders();
  const { listAllUsers } = useAuth();
  const { listProducts } = useListProducts();
  const [orders, setOrders] = reactExports.useState([]);
  const [customers, setCustomers] = reactExports.useState([]);
  const [productCount, setProductCount] = reactExports.useState(0);
  const [isLoading, setIsLoading] = reactExports.useState(true);
  const ordersRef = reactExports.useRef(listAllOrders);
  const usersRef = reactExports.useRef(listAllUsers);
  const productsRef = reactExports.useRef(listProducts);
  ordersRef.current = listAllOrders;
  usersRef.current = listAllUsers;
  productsRef.current = listProducts;
  reactExports.useEffect(() => {
    Promise.all([
      ordersRef.current(0n, 50n),
      usersRef.current(0n, 50n),
      productsRef.current(null, 0n, 200n)
    ]).then(([o, u, p]) => {
      setOrders(o);
      setCustomers(u);
      setProductCount(p.length);
    }).catch(() => {
    }).finally(() => setIsLoading(false));
  }, []);
  const totalRevenue = orders.reduce(
    (sum, o) => sum + (o.status !== OrderStatus.Cancelled ? Number(o.totalAmount) : 0),
    0
  );
  const recentOrders = orders.slice(0, 5);
  const recentCustomers = customers.slice(0, 5);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 sm:px-6 py-6 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground", children: t("admin_overview") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Welcome back — here's what's happening today" })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "bg-card rounded-xl border border-border p-5 h-28 animate-pulse"
      },
      i
    )) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid grid-cols-2 sm:grid-cols-4 gap-4",
        "data-ocid": "admin-stats-grid",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              icon: TrendingUp,
              label: t("admin_total_sales"),
              value: formatPKR(totalRevenue),
              color: "bg-primary/10 text-primary"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              icon: ShoppingBag,
              label: t("admin_total_orders"),
              value: String(orders.length),
              color: "bg-secondary/10 text-secondary-foreground"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              icon: Users,
              label: t("admin_total_customers"),
              value: String(customers.length),
              color: "bg-accent/20 text-accent-foreground"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              icon: Package,
              label: t("admin_total_products"),
              value: String(productCount),
              color: "bg-muted text-muted-foreground"
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 py-4 border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground", children: t("admin_recent_orders") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/admin/orders",
              className: "text-xs text-primary hover:underline flex items-center gap-1",
              "data-ocid": "admin-view-all-orders",
              children: [
                "View all ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "w-3 h-3" })
              ]
            }
          )
        ] }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 px-5 py-3 animate-pulse", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-4 bg-muted rounded" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-4 bg-muted rounded" })
        ] }, i)) }) : recentOrders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "px-5 py-8 text-center text-sm text-muted-foreground", children: t("admin_no_orders") }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: recentOrders.map((order) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/admin/orders/$orderId",
            params: { orderId: String(order.id) },
            className: "flex items-center gap-3 px-5 py-3 hover:bg-muted/50 transition-colors",
            "data-ocid": "admin-recent-order-row",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-foreground truncate", children: [
                  "#",
                  String(order.id),
                  " — ",
                  order.customerName
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: formatPKR(order.totalAmount) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  className: `text-xs shrink-0 border-0 ${statusColors[order.status]}`,
                  children: order.status
                }
              )
            ]
          },
          String(order.id)
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 py-4 border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground", children: t("admin_recent_customers") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/admin/customers",
              className: "text-xs text-primary hover:underline flex items-center gap-1",
              "data-ocid": "admin-view-all-customers",
              children: [
                "View all ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "w-3 h-3" })
              ]
            }
          )
        ] }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 px-5 py-3 animate-pulse", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-muted shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-4 bg-muted rounded" })
        ] }, i)) }) : recentCustomers.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "px-5 py-8 text-center text-sm text-muted-foreground", children: t("admin_no_customers") }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: recentCustomers.map((customer) => {
          var _a, _b;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-3 px-5 py-3",
              "data-ocid": "admin-recent-customer-row",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary shrink-0", children: ((_b = (_a = customer.name) == null ? void 0 : _a[0]) == null ? void 0 : _b.toUpperCase()) ?? "?" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: customer.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: customer.email })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground shrink-0", children: [
                  customer.orderIds.length,
                  " orders"
                ] })
              ]
            },
            customer.id.toText()
          );
        }) })
      ] })
    ] })
  ] }) });
}
export {
  Admin as default
};
