import { c as createLucideIcon, u as useTranslation, y as useAuthStore, l as useNavigate, r as reactExports, j as jsxRuntimeExports, v as Package, H as Heart, L as Link, U as User, B as Button } from "./index-DXtAS-rr.js";
import { f as formatPKR } from "./PriceDisplay-g_MO0DFu.js";
import { u as useDocumentMeta } from "./use-document-meta-DY98Y1_o.js";
import { b as useOrders } from "./use-queries-Cpe6eyfT.js";
import { S as ShoppingBag } from "./shopping-bag-DWlc-bEn.js";
import { C as ChevronRight } from "./chevron-right-CktHZ9wd.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
      key: "1yiouv"
    }
  ],
  ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]
];
const Award = createLucideIcon("award", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
];
const LogOut = createLucideIcon("log-out", __iconNode$1);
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
      d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
      key: "1qme2f"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Settings = createLucideIcon("settings", __iconNode);
const menuItems = [
  { icon: Package, labelKey: "account_orders", to: "/account/orders" },
  { icon: Heart, labelKey: "account_wishlist", to: "/account/wishlist" },
  { icon: Settings, labelKey: "account_settings", to: "/account/settings" }
];
function AccountNotLoggedIn({ t }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md mx-auto px-4 py-20 text-center fade-in-up", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-9 h-9 text-muted-foreground" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground mb-2", children: t("nav_account") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6 text-sm leading-relaxed", children: "Sign in to view your orders, wishlist, and profile settings." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 justify-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/login", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "rounded-full px-6", children: t("nav_login") }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/register", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", className: "rounded-full px-6", children: t("nav_register") }) })
    ] })
  ] });
}
function Account() {
  var _a, _b;
  const { t } = useTranslation();
  useDocumentMeta(t("account_title"), "Manage your PakTrendz account");
  const { user, isLoggedIn, logout } = useAuthStore();
  const navigate = useNavigate();
  const { getMyOrders } = useOrders();
  const getOrdersRef = reactExports.useRef(getMyOrders);
  getOrdersRef.current = getMyOrders;
  const [orders, setOrders] = reactExports.useState([]);
  reactExports.useEffect(() => {
    if (!isLoggedIn) return;
    getOrdersRef.current().then(setOrders).catch(() => setOrders([]));
  }, [isLoggedIn]);
  if (!isLoggedIn) return /* @__PURE__ */ jsxRuntimeExports.jsx(AccountNotLoggedIn, { t });
  const totalSpent = orders.reduce((sum, o) => sum + Number(o.totalAmount), 0);
  const loyaltyPoints = Math.floor(totalSpent / 100);
  const memberSince = (user == null ? void 0 : user.id) ? (/* @__PURE__ */ new Date()).toLocaleDateString("en-PK", { month: "long", year: "numeric" }) : "";
  const stats = [
    {
      icon: ShoppingBag,
      label: t("account_total_orders"),
      value: String(orders.length),
      color: "text-primary",
      bg: "bg-primary/10"
    },
    {
      icon: Package,
      label: t("account_total_spent"),
      value: formatPKR(totalSpent),
      color: "text-secondary-foreground",
      bg: "bg-secondary/30"
    },
    {
      icon: Award,
      label: t("account_loyalty_points"),
      value: loyaltyPoints.toLocaleString(),
      color: "text-amber-600 dark:text-amber-400",
      bg: "bg-amber-100/60 dark:bg-amber-900/20"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-5 fade-in-up", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border p-6 flex items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary flex-shrink-0", children: ((_b = (_a = user == null ? void 0 : user.name) == null ? void 0 : _a[0]) == null ? void 0 : _b.toUpperCase()) ?? "U" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold text-foreground truncate", children: user == null ? void 0 : user.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground truncate", children: user == null ? void 0 : user.email }),
        (user == null ? void 0 : user.phone) && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: user.phone }),
        memberSince && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
          t("account_member_since"),
          " ",
          memberSince
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", children: stats.map(({ icon: Icon, label, value, color, bg }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card rounded-xl border border-border p-4 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `w-9 h-9 rounded-full ${bg} flex items-center justify-center mx-auto mb-2`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `w-4 h-4 ${color}` })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5 leading-tight", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-sm truncate", children: value })
        ]
      },
      label
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border divide-y divide-border overflow-hidden", children: [
      menuItems.map(({ icon: Icon, labelKey, to }) => /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to, "data-ocid": `account-menu-${labelKey}`, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-5 py-4 hover:bg-muted/50 transition-colors", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-muted-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-sm font-medium text-foreground", children: t(labelKey) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 text-muted-foreground" })
      ] }) }, to)),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: "w-full flex items-center gap-3 px-5 py-4 hover:bg-destructive/5 transition-colors",
          onClick: () => {
            logout();
            void navigate({ to: "/" });
          },
          "data-ocid": "logout-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-4 h-4 text-destructive" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-destructive", children: t("nav_logout") })
          ]
        }
      )
    ] })
  ] });
}
export {
  Account as default
};
