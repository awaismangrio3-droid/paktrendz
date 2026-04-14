import { u as useTranslation, s as useCartStore, r as reactExports, j as jsxRuntimeExports, x as ShoppingCart, L as Link, B as Button, T as Trash2, t as useWishlistStore, H as Heart, a as Badge } from "./index-DXtAS-rr.js";
import { S as Skeleton } from "./skeleton-CT9SGg45.js";
import { u as useDocumentMeta } from "./use-document-meta-DY98Y1_o.js";
import { u as useListProducts } from "./use-queries-Cpe6eyfT.js";
const FREE_SHIPPING_THRESHOLD = 2e3;
const STANDARD_SHIPPING_FEE = 150;
function formatPKR(amount) {
  const num = typeof amount === "bigint" ? Number(amount) : amount;
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0
  }).format(num);
}
function WishlistSection() {
  const { t } = useTranslation();
  const { ids, toggle } = useWishlistStore();
  const { getProduct } = useListProducts();
  const { addItem, openCart } = useCartStore();
  const [products, setProducts] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  const fetchWishlist = reactExports.useCallback(() => {
    if (ids.length === 0) {
      setLoading(false);
      setProducts([]);
      return;
    }
    setLoading(true);
    Promise.all(ids.map((id) => getProduct(id))).then(
      (results) => setProducts(results.filter((p) => p !== null))
    ).finally(() => setLoading(false));
  }, [ids, getProduct]);
  reactExports.useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4", children: ["a", "b", "c", "d"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-[3/4] rounded-xl" }, k)) });
  }
  if (ids.length === 0 || products.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center gap-4 py-16 text-center",
        "data-ocid": "wishlist-empty-state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "w-7 h-7 text-muted-foreground/40" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-base font-semibold text-foreground", children: [
            t("account_wishlist"),
            " is empty"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Save products you love here" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", className: "rounded-full", children: t("btn_view_all") }) })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4", children: products.map((product) => {
    const image = product.images[0] ?? "/assets/images/placeholder.svg";
    const inStock = product.totalStock > 0n;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "group bg-card border border-border rounded-xl overflow-hidden hover:shadow-md hover:border-primary/20 transition-smooth",
        "data-ocid": "wishlist-item-card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products/$slug", params: { slug: product.seo.slug }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[4/3] overflow-hidden bg-muted", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: image,
                alt: product.name,
                className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500",
                loading: "lazy"
              }
            ),
            !inStock && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-background/60 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: t("label_out_of_stock") }) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: product.category }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products/$slug", params: { slug: product.seo.slug }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground line-clamp-2 hover:text-primary transition-colors", children: product.name }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-bold text-primary", children: formatPKR(product.price) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  className: "flex-1 rounded-full text-xs h-8",
                  disabled: !inStock,
                  "data-ocid": "wishlist-add-to-cart",
                  onClick: () => {
                    addItem({
                      productId: product.id,
                      productName: product.name,
                      productImage: image,
                      quantity: 1,
                      unitPrice: Number(product.price)
                    });
                    openCart();
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-3 h-3 me-1" }),
                    t("btn_add_cart")
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "aria-label": "Remove from wishlist",
                  "data-ocid": "wishlist-remove-btn",
                  onClick: () => toggle(product.id),
                  className: "w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-destructive hover:border-destructive/40 transition-smooth",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                }
              )
            ] })
          ] })
        ]
      },
      String(product.id)
    );
  }) });
}
function Cart() {
  const { t } = useTranslation();
  const { items, removeItem, updateQty, total } = useCartStore();
  const [activeTab, setActiveTab] = reactExports.useState("cart");
  useDocumentMeta(
    "Cart & Wishlist",
    "View your cart items and wishlist on PakTrendz"
  );
  const subtotal = total();
  const shippingFee = subtotal === 0 ? 0 : subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const grandTotal = subtotal + shippingFee;
  const tabs = [
    { key: "cart", label: t("cart_title") },
    { key: "wishlist", label: t("account_wishlist") }
  ];
  function renderCartItem(item) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex gap-4 items-start py-5 border-b border-border last:border-0",
        "data-ocid": "cart-page-item-row",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 md:w-24 md:h-24 rounded-xl overflow-hidden bg-muted border border-border flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: item.productImage || "/assets/images/placeholder.svg",
              alt: item.productName,
              className: "w-full h-full object-cover"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm md:text-base line-clamp-2", children: item.productName }),
            item.variantDesc && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: item.variantDesc }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-bold text-primary mt-1", children: formatPKR(item.unitPrice * item.quantity) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              formatPKR(item.unitPrice),
              " each"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center border border-border rounded-full overflow-hidden", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "aria-label": "Decrease quantity",
                    "data-ocid": "cart-page-qty-decrease",
                    onClick: () => updateQty(item.productId, item.variantId, item.quantity - 1),
                    className: "w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth",
                    children: "−"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-8 text-center text-sm font-semibold text-foreground", children: item.quantity }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "aria-label": "Increase quantity",
                    "data-ocid": "cart-page-qty-increase",
                    onClick: () => updateQty(item.productId, item.variantId, item.quantity + 1),
                    className: "w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth",
                    children: "+"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  "aria-label": "Remove item",
                  "data-ocid": "cart-page-item-remove",
                  onClick: () => removeItem(item.productId, item.variantId),
                  className: "flex items-center gap-1.5 text-xs text-muted-foreground hover:text-destructive transition-smooth font-medium",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" }),
                    t("cart_remove")
                  ]
                }
              )
            ] })
          ] })
        ]
      },
      `${String(item.productId)}-${String(item.variantId ?? "default")}`
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-muted/20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 md:px-8 py-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-2xl font-display font-bold text-foreground", children: [
        t("nav_cart"),
        " & ",
        t("account_wishlist")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Manage your items and saved products" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 md:px-8 py-6 md:py-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "inline-flex bg-card border border-border rounded-xl p-1 mb-8",
          "data-ocid": "cart-page-tabs",
          children: tabs.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setActiveTab(tab.key),
              className: `px-5 py-2 rounded-lg text-sm font-semibold transition-smooth ${activeTab === tab.key ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
              children: tab.label
            },
            tab.key
          ))
        }
      ),
      activeTab === "cart" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2", children: items.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-border rounded-2xl flex flex-col items-center justify-center gap-4 py-20 text-center",
            "data-ocid": "cart-page-empty-state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-9 h-9 text-muted-foreground/40" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-semibold text-foreground", children: t("cart_empty") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: t("cart_empty_sub") })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "rounded-full mt-2", children: t("btn_view_all") }) })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-2xl px-5 md:px-6", children: items.map(renderCartItem) }) }),
        items.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-5 sticky top-24 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-lg", children: "Order Summary" }),
          shippingFee > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-center bg-secondary/20 border border-secondary/30 rounded-xl px-3 py-2 text-muted-foreground", children: [
            "Add",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-foreground", children: formatPKR(FREE_SHIPPING_THRESHOLD - subtotal) }),
            " ",
            "more for",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-primary", children: "FREE shipping" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 text-sm border-t border-border pt-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("cart_subtotal") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: formatPKR(subtotal) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("cart_shipping") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: shippingFee === 0 ? "font-semibold text-primary" : "font-medium text-foreground",
                  children: shippingFee === 0 ? t("cart_free_shipping") : formatPKR(shippingFee)
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-bold text-base text-foreground border-t border-border pt-3 mt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("cart_total") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary text-xl", children: formatPKR(grandTotal) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/checkout", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "lg",
              className: "w-full rounded-full font-semibold mt-2",
              "data-ocid": "cart-page-checkout-btn",
              children: t("cart_checkout")
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-1 pt-2", children: [
            "✓ Cash on Delivery available",
            "✓ Free returns within 7 days",
            "✓ Secure checkout"
          ].map((trust) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-muted-foreground text-center",
              children: trust
            },
            trust
          )) })
        ] }) })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(WishlistSection, {})
    ] })
  ] });
}
export {
  Cart as default
};
