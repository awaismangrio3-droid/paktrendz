import { u as useTranslation, r as reactExports, j as jsxRuntimeExports, m as Search, I as Input } from "./index-DXtAS-rr.js";
import { A as AdminLayout } from "./AdminLayout-DERYS41z.js";
import { L as LoadingSkeleton } from "./LoadingSkeleton-BvoTgO6p.js";
import { f as formatPKR } from "./PriceDisplay-g_MO0DFu.js";
import { u as useDocumentMeta } from "./use-document-meta-DY98Y1_o.js";
import { c as useAuth, b as useOrders } from "./use-queries-Cpe6eyfT.js";
import "./shopping-bag-DWlc-bEn.js";
import "./skeleton-CT9SGg45.js";
function formatDate(ts) {
  if (!ts) return "—";
  return new Date(Number(ts / 1000000n)).toLocaleDateString("en-PK", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function AdminCustomers() {
  useDocumentMeta("Admin – Customers", "Manage PakTrendz customers");
  const { t } = useTranslation();
  const { listAllUsers } = useAuth();
  const { listAllOrders } = useOrders();
  const [customers, setCustomers] = reactExports.useState([]);
  const [isLoading, setIsLoading] = reactExports.useState(true);
  const [search, setSearch] = reactExports.useState("");
  const [expandedId, setExpandedId] = reactExports.useState(null);
  const usersRef = reactExports.useRef(listAllUsers);
  const ordersRef = reactExports.useRef(listAllOrders);
  usersRef.current = listAllUsers;
  ordersRef.current = listAllOrders;
  reactExports.useEffect(() => {
    Promise.all([usersRef.current(0n, 100n), ordersRef.current(0n, 200n)]).then(([users, allOrders]) => {
      const enriched = users.map((u) => {
        const userOrders = allOrders.filter(
          (o) => o.userId !== void 0 && o.userId !== null && o.userId.toText() === u.id.toText()
        );
        const lifetimeSpend = userOrders.reduce(
          (sum, o) => sum + Number(o.totalAmount),
          0
        );
        const sortedDates = userOrders.map((o) => o.createdAt).sort((a, b) => Number(b - a));
        return {
          customer: u,
          orders: userOrders,
          lifetimeSpend,
          lastOrderDate: sortedDates[0] ?? null
        };
      });
      setCustomers(enriched);
    }).catch(() => {
    }).finally(() => setIsLoading(false));
  }, []);
  const filtered = customers.filter((c) => {
    if (!search) return true;
    const s = search.toLowerCase();
    return c.customer.name.toLowerCase().includes(s) || c.customer.email.toLowerCase().includes(s) || c.customer.phone.includes(s);
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 sm:px-6 py-6 space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold text-foreground", children: t("admin_customers") }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-xs", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-4 h-4 absolute start-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          className: "ps-9 text-sm h-9",
          placeholder: t("admin_search_customers"),
          value: search,
          onChange: (e) => setSearch(e.target.value),
          "data-ocid": "admin-customers-search"
        }
      )
    ] }),
    !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
      filtered.length,
      " of ",
      customers.length,
      " customers"
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "list", count: 5 }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden sm:grid grid-cols-[2fr_2fr_1fr_1.5fr_1.5fr] text-xs font-semibold uppercase tracking-wide text-muted-foreground bg-muted/50 px-4 py-3 gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("admin_customer_name") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("admin_customer_email") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("admin_customer_orders") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("admin_customer_spend") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("admin_customer_last_order") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "px-4 py-12 text-center text-sm text-muted-foreground", children: search ? "No customers match your search" : t("admin_no_customers") }) : filtered.map(
        ({ customer, orders, lifetimeSpend, lastOrderDate }) => {
          var _a, _b;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "w-full flex sm:grid sm:grid-cols-[2fr_2fr_1fr_1.5fr_1.5fr] items-center gap-3 px-4 py-3.5 hover:bg-muted/30 transition-colors text-start",
                onClick: () => setExpandedId(
                  (prev) => prev === customer.id.toText() ? null : customer.id.toText()
                ),
                "data-ocid": "admin-customer-row",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary shrink-0", children: ((_b = (_a = customer.name) == null ? void 0 : _a[0]) == null ? void 0 : _b.toUpperCase()) ?? "?" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: customer.name }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground sm:hidden truncate", children: customer.email })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:block text-sm text-muted-foreground truncate", children: customer.email }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:block text-sm text-foreground", children: orders.length }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:block text-sm font-semibold text-foreground", children: lifetimeSpend > 0 ? formatPKR(lifetimeSpend) : "—" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:block text-sm text-muted-foreground", children: formatDate(lastOrderDate) })
                ]
              }
            ),
            expandedId === customer.id.toText() && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pb-4 bg-muted/20 border-t border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground pt-3 mb-2", children: "Order History" }),
              orders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground py-2", children: "No orders found" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: orders.map((order) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center justify-between text-xs",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-muted-foreground", children: [
                      "#",
                      String(order.id)
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: formatDate(order.createdAt) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: order.status }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: formatPKR(order.totalAmount) })
                  ]
                },
                String(order.id)
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 pt-2 border-t border-border flex justify-between text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "Phone: ",
                  customer.phone
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "Role:",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: customer.role })
                ] })
              ] })
            ] })
          ] }, customer.id.toText());
        }
      ) })
    ] })
  ] }) });
}
export {
  AdminCustomers as default
};
