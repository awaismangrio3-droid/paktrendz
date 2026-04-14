import { u as useTranslation, t as useWishlistStore, r as reactExports, j as jsxRuntimeExports, L as Link, B as Button, H as Heart, s as useCartStore, X, a as Badge, x as ShoppingCart } from "./index-DXtAS-rr.js";
import { u as ue } from "./index-DGmqTz_F.js";
import { E as EmptyState } from "./EmptyState-CBuS5m7K.js";
import { L as LoadingSkeleton } from "./LoadingSkeleton-BvoTgO6p.js";
import { f as formatPKR } from "./PriceDisplay-g_MO0DFu.js";
import { u as useDocumentMeta } from "./use-document-meta-DY98Y1_o.js";
import { u as useListProducts } from "./use-queries-Cpe6eyfT.js";
import { A as ArrowLeft } from "./arrow-left-2z-NOm4t.js";
import { S as Star } from "./star-D4K1NDQ_.js";
import "./skeleton-CT9SGg45.js";
function WishlistCard({
  product,
  onRemove,
  t
}) {
  var _a, _b;
  const { addItem } = useCartStore();
  const [addedToCart, setAddedToCart] = reactExports.useState(false);
  function handleAddToCart() {
    addItem({
      productId: product.id,
      productName: product.name,
      productImage: product.images[0] ?? "",
      quantity: 1,
      unitPrice: Number(product.price)
    });
    setAddedToCart(true);
    ue.success(`${product.name} added to cart!`);
    setTimeout(() => setAddedToCart(false), 2e3);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card rounded-xl border border-border overflow-hidden hover:shadow-md transition-smooth group",
      "data-ocid": "wishlist-item",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-square overflow-hidden bg-muted", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/products/$slug",
              params: { slug: ((_a = product.seo) == null ? void 0 : _a.slug) ?? String(product.id) },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: product.images[0] || "/assets/images/placeholder.svg",
                  alt: product.name,
                  className: "w-full h-full object-cover group-hover:scale-105 transition-smooth"
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onRemove(product.id),
              className: "absolute top-2 end-2 w-7 h-7 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center text-destructive hover:bg-destructive hover:text-destructive-foreground transition-smooth shadow-sm",
              "aria-label": "Remove from wishlist",
              "data-ocid": "wishlist-remove-btn",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-2 start-2 flex flex-col gap-1", children: [
            product.isNew && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "text-[10px] px-1.5 py-0.5 bg-primary text-primary-foreground", children: "New" }),
            product.isBestseller && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "text-[10px] px-1.5 py-0.5 bg-secondary text-secondary-foreground", children: "⭐ Best" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/products/$slug",
              params: { slug: ((_b = product.seo) == null ? void 0 : _b.slug) ?? String(product.id) },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground line-clamp-2 hover:text-primary transition-colors leading-tight mb-1.5", children: product.name })
            }
          ),
          product.rating > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3 fill-amber-400 text-amber-400" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
              product.rating.toFixed(1),
              Number(product.reviewCount) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                " (",
                String(product.reviewCount),
                ")"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-foreground text-base", children: formatPKR(product.price) }),
            Number(product.totalStock) === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "text-[10px] text-destructive border-destructive/40",
                children: "Out of Stock"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              className: "w-full rounded-full h-8 text-xs font-medium gap-1.5",
              onClick: handleAddToCart,
              disabled: Number(product.totalStock) === 0,
              "data-ocid": "wishlist-add-cart-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-3.5 h-3.5" }),
                addedToCart ? "Added!" : t("wishlist_add_cart")
              ]
            }
          )
        ] })
      ]
    }
  );
}
function AccountWishlist() {
  const { t } = useTranslation();
  useDocumentMeta(t("account_wishlist"), "Your PakTrendz wishlist");
  const { ids, toggle } = useWishlistStore();
  const { getProduct } = useListProducts();
  const getProductRef = reactExports.useRef(getProduct);
  getProductRef.current = getProduct;
  const [products, setProducts] = reactExports.useState([]);
  const [isLoading, setIsLoading] = reactExports.useState(true);
  reactExports.useEffect(() => {
    if (ids.length === 0) {
      setProducts([]);
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    const fn = getProductRef.current;
    Promise.all(ids.map((id) => fn(id))).then(
      (results) => setProducts(results.filter((p) => p !== null))
    ).catch(() => setProducts([])).finally(() => setIsLoading(false));
  }, [ids]);
  function handleRemove(id) {
    toggle(id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    ue.success("Removed from wishlist");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 sm:px-6 py-8", children: [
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
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground", children: t("account_wishlist") }),
      products.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground ms-auto", children: [
        products.length,
        " item",
        products.length !== 1 ? "s" : ""
      ] })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "product-grid", count: 4 }) : products.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "w-10 h-10 text-muted-foreground" }),
        title: "Your wishlist is empty",
        description: "Save products you love and come back to them anytime.",
        action: {
          label: "Browse Products",
          onClick: () => window.location.assign("/products")
        }
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4", children: products.map((product) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      WishlistCard,
      {
        product,
        onRemove: handleRemove,
        t
      },
      String(product.id)
    )) })
  ] });
}
export {
  AccountWishlist as default
};
