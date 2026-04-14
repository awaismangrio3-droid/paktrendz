import { j as jsxRuntimeExports, i as cn, u as useTranslation, s as useCartStore, t as useWishlistStore, r as reactExports, L as Link, a as Badge, H as Heart, B as Button, x as ShoppingCart } from "./index-DXtAS-rr.js";
import { E as Eye } from "./eye-Dsc8Gkw8.js";
import { S as Star } from "./star-D4K1NDQ_.js";
function Card({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card",
      className: cn(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
        className
      ),
      ...props
    }
  );
}
function CardContent({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card-content",
      className: cn("px-6", className),
      ...props
    }
  );
}
const CATEGORY_DISPLAY_NAMES = {
  Fashion: "Fashion",
  Electronics: "Electronics",
  HomeAndLiving: "Home & Living",
  Beauty: "Beauty",
  PetSupplies: "Pet Supplies",
  Kids: "Kids",
  Sports: "Sports",
  Food: "Food"
};
function formatPKR(amount) {
  const num = typeof amount === "bigint" ? Number(amount) : amount;
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0
  }).format(num);
}
function ProductCard({
  product,
  onAddToCart
}) {
  const { t } = useTranslation();
  const { addItem, openCart } = useCartStore();
  const { toggle: toggleWishlist, has: inWishlist } = useWishlistStore();
  const [isAdding, setIsAdding] = reactExports.useState(false);
  const isWishlisted = inWishlist(product.id);
  const image = product.images[0] ?? "/assets/images/placeholder.svg";
  const inStock = product.totalStock > 0n;
  async function handleAddToCart() {
    if (!inStock) return;
    setIsAdding(true);
    addItem({
      productId: product.id,
      productName: product.name,
      productImage: image,
      quantity: 1,
      unitPrice: Number(product.price)
    });
    openCart();
    await new Promise((r) => setTimeout(r, 600));
    setIsAdding(false);
    onAddToCart == null ? void 0 : onAddToCart();
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      className: "group relative overflow-hidden border border-border hover:border-primary/30 hover:shadow-md transition-smooth bg-card",
      "data-ocid": "product-card",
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
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card rounded-full p-2 shadow-md", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4 text-foreground" }) }) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-2 start-2 flex flex-col gap-1", children: [
          product.isNew && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary text-primary-foreground text-[10px] px-2 py-0.5", children: t("badge_new") }),
          product.isBestseller && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-secondary text-secondary-foreground text-[10px] px-2 py-0.5", children: t("badge_bestseller") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "aria-label": "Toggle wishlist",
            "data-ocid": "wishlist-toggle",
            className: "absolute top-2 end-2 w-8 h-8 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center shadow-sm hover:bg-card transition-smooth opacity-0 group-hover:opacity-100",
            onClick: () => toggleWishlist(product.id),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Heart,
              {
                className: `w-4 h-4 transition-colors ${isWishlisted ? "fill-destructive text-destructive" : "text-muted-foreground"}`
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground uppercase tracking-wider mb-1 font-medium", children: CATEGORY_DISPLAY_NAMES[product.category] ?? product.category }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products/$slug", params: { slug: product.seo.slug }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground leading-snug line-clamp-2 hover:text-primary transition-colors mb-2", children: product.name }) }),
          product.rating > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0.5", children: Array.from({ length: 5 }, (_, i) => i + 1).map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Star,
              {
                className: `w-3 h-3 ${i - 1 < Math.round(product.rating) ? "fill-secondary text-secondary" : "text-muted-foreground/30"}`
              },
              i
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] text-muted-foreground", children: [
              "(",
              Number(product.reviewCount),
              ")"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 mt-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-bold text-foreground", children: formatPKR(product.price) }),
              !inStock && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-destructive font-medium", children: t("label_out_of_stock") })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                "data-ocid": "add-to-cart-btn",
                disabled: !inStock || isAdding,
                className: "h-7 text-xs rounded-full px-3 shrink-0",
                onClick: handleAddToCart,
                children: isAdding ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-3 h-3 me-1" }),
                  t("btn_add_cart")
                ] })
              }
            )
          ] })
        ] })
      ]
    }
  );
}
export {
  Card as C,
  ProductCard as P,
  CardContent as a
};
