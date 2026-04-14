import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useDocumentMeta } from "../hooks/use-document-meta";
import { useListProducts } from "../hooks/use-queries";
import { useTranslation } from "../hooks/use-translation";
import { useCartStore, useWishlistStore } from "../store";
import type { LocalCartItem, Product } from "../types";

const FREE_SHIPPING_THRESHOLD = 2000;
const STANDARD_SHIPPING_FEE = 150;

function formatPKR(amount: number | bigint): string {
  const num = typeof amount === "bigint" ? Number(amount) : amount;
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(num);
}

function WishlistSection() {
  const { t } = useTranslation();
  const { ids, toggle } = useWishlistStore();
  const { getProduct } = useListProducts();
  const { addItem, openCart } = useCartStore();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchWishlist = useCallback(() => {
    if (ids.length === 0) {
      setLoading(false);
      setProducts([]);
      return;
    }
    setLoading(true);
    Promise.all(ids.map((id) => getProduct(id)))
      .then((results) =>
        setProducts(results.filter((p): p is Product => p !== null)),
      )
      .finally(() => setLoading(false));
  }, [ids, getProduct]);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {(["a", "b", "c", "d"] as const).map((k) => (
          <Skeleton key={k} className="aspect-[3/4] rounded-xl" />
        ))}
      </div>
    );
  }

  if (ids.length === 0 || products.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center gap-4 py-16 text-center"
        data-ocid="wishlist-empty-state"
      >
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
          <Heart className="w-7 h-7 text-muted-foreground/40" />
        </div>
        <p className="text-base font-semibold text-foreground">
          {t("account_wishlist")} is empty
        </p>
        <p className="text-sm text-muted-foreground">
          Save products you love here
        </p>
        <Link to="/products">
          <Button variant="outline" className="rounded-full">
            {t("btn_view_all")}
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {products.map((product) => {
        const image = product.images[0] ?? "/assets/images/placeholder.svg";
        const inStock = product.totalStock > 0n;
        return (
          <div
            key={String(product.id)}
            className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-md hover:border-primary/20 transition-smooth"
            data-ocid="wishlist-item-card"
          >
            <Link to="/products/$slug" params={{ slug: product.seo.slug }}>
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                {!inStock && (
                  <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
                    <Badge variant="secondary" className="text-xs">
                      {t("label_out_of_stock")}
                    </Badge>
                  </div>
                )}
              </div>
            </Link>
            <div className="p-3 space-y-2">
              <p className="text-xs text-muted-foreground uppercase tracking-wide">
                {product.category}
              </p>
              <Link to="/products/$slug" params={{ slug: product.seo.slug }}>
                <p className="text-sm font-semibold text-foreground line-clamp-2 hover:text-primary transition-colors">
                  {product.name}
                </p>
              </Link>
              <p className="text-base font-bold text-primary">
                {formatPKR(product.price)}
              </p>
              <div className="flex gap-2 pt-1">
                <Button
                  size="sm"
                  className="flex-1 rounded-full text-xs h-8"
                  disabled={!inStock}
                  data-ocid="wishlist-add-to-cart"
                  onClick={() => {
                    addItem({
                      productId: product.id,
                      productName: product.name,
                      productImage: image,
                      quantity: 1,
                      unitPrice: Number(product.price),
                    });
                    openCart();
                  }}
                >
                  <ShoppingCart className="w-3 h-3 me-1" />
                  {t("btn_add_cart")}
                </Button>
                <button
                  type="button"
                  aria-label="Remove from wishlist"
                  data-ocid="wishlist-remove-btn"
                  onClick={() => toggle(product.id)}
                  className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-destructive hover:border-destructive/40 transition-smooth"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function Cart() {
  const { t } = useTranslation();
  const { items, removeItem, updateQty, total } = useCartStore();
  const [activeTab, setActiveTab] = useState<"cart" | "wishlist">("cart");
  useDocumentMeta(
    "Cart & Wishlist",
    "View your cart items and wishlist on PakTrendz",
  );

  const subtotal = total();
  const shippingFee =
    subtotal === 0
      ? 0
      : subtotal >= FREE_SHIPPING_THRESHOLD
        ? 0
        : STANDARD_SHIPPING_FEE;
  const grandTotal = subtotal + shippingFee;

  const tabs: { key: "cart" | "wishlist"; label: string }[] = [
    { key: "cart", label: t("cart_title") },
    { key: "wishlist", label: t("account_wishlist") },
  ];

  function renderCartItem(item: LocalCartItem) {
    return (
      <div
        key={`${String(item.productId)}-${String(item.variantId ?? "default")}`}
        className="flex gap-4 items-start py-5 border-b border-border last:border-0"
        data-ocid="cart-page-item-row"
      >
        <div className="w-20 h-20 md:w-24 md:h-24 rounded-xl overflow-hidden bg-muted border border-border flex-shrink-0">
          <img
            src={item.productImage || "/assets/images/placeholder.svg"}
            alt={item.productName}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-foreground text-sm md:text-base line-clamp-2">
            {item.productName}
          </p>
          {item.variantDesc && (
            <p className="text-xs text-muted-foreground mt-0.5">
              {item.variantDesc}
            </p>
          )}
          <p className="text-lg font-bold text-primary mt-1">
            {formatPKR(item.unitPrice * item.quantity)}
          </p>
          <p className="text-xs text-muted-foreground">
            {formatPKR(item.unitPrice)} each
          </p>
          <div className="flex items-center gap-3 mt-3">
            <div className="flex items-center border border-border rounded-full overflow-hidden">
              <button
                type="button"
                aria-label="Decrease quantity"
                data-ocid="cart-page-qty-decrease"
                onClick={() =>
                  updateQty(item.productId, item.variantId, item.quantity - 1)
                }
                className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
              >
                −
              </button>
              <span className="w-8 text-center text-sm font-semibold text-foreground">
                {item.quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                data-ocid="cart-page-qty-increase"
                onClick={() =>
                  updateQty(item.productId, item.variantId, item.quantity + 1)
                }
                className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
              >
                +
              </button>
            </div>
            <button
              type="button"
              aria-label="Remove item"
              data-ocid="cart-page-item-remove"
              onClick={() => removeItem(item.productId, item.variantId)}
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-destructive transition-smooth font-medium"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {t("cart_remove")}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/20">
      {/* Page header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-6">
          <h1 className="text-2xl font-display font-bold text-foreground">
            {t("nav_cart")} &amp; {t("account_wishlist")}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage your items and saved products
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 py-6 md:py-10">
        {/* Tab switcher */}
        <div
          className="inline-flex bg-card border border-border rounded-xl p-1 mb-8"
          data-ocid="cart-page-tabs"
        >
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`px-5 py-2 rounded-lg text-sm font-semibold transition-smooth ${
                activeTab === tab.key
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "cart" ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Items list */}
            <div className="lg:col-span-2">
              {items.length === 0 ? (
                <div
                  className="bg-card border border-border rounded-2xl flex flex-col items-center justify-center gap-4 py-20 text-center"
                  data-ocid="cart-page-empty-state"
                >
                  <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
                    <ShoppingCart className="w-9 h-9 text-muted-foreground/40" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-foreground">
                      {t("cart_empty")}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {t("cart_empty_sub")}
                    </p>
                  </div>
                  <Link to="/products">
                    <Button className="rounded-full mt-2">
                      {t("btn_view_all")}
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="bg-card border border-border rounded-2xl px-5 md:px-6">
                  {items.map(renderCartItem)}
                </div>
              )}
            </div>

            {/* Order summary */}
            {items.length > 0 && (
              <div className="lg:col-span-1">
                <div className="bg-card border border-border rounded-2xl p-5 sticky top-24 space-y-4">
                  <h2 className="font-display font-bold text-foreground text-lg">
                    Order Summary
                  </h2>

                  {shippingFee > 0 && (
                    <div className="text-xs text-center bg-secondary/20 border border-secondary/30 rounded-xl px-3 py-2 text-muted-foreground">
                      Add{" "}
                      <span className="font-bold text-foreground">
                        {formatPKR(FREE_SHIPPING_THRESHOLD - subtotal)}
                      </span>{" "}
                      more for{" "}
                      <span className="font-semibold text-primary">
                        FREE shipping
                      </span>
                    </div>
                  )}

                  <div className="space-y-2 text-sm border-t border-border pt-4">
                    <div className="flex justify-between text-muted-foreground">
                      <span>{t("cart_subtotal")}</span>
                      <span className="font-medium text-foreground">
                        {formatPKR(subtotal)}
                      </span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>{t("cart_shipping")}</span>
                      <span
                        className={
                          shippingFee === 0
                            ? "font-semibold text-primary"
                            : "font-medium text-foreground"
                        }
                      >
                        {shippingFee === 0
                          ? t("cart_free_shipping")
                          : formatPKR(shippingFee)}
                      </span>
                    </div>
                    <div className="flex justify-between font-bold text-base text-foreground border-t border-border pt-3 mt-2">
                      <span>{t("cart_total")}</span>
                      <span className="text-primary text-xl">
                        {formatPKR(grandTotal)}
                      </span>
                    </div>
                  </div>

                  <Link to="/checkout">
                    <Button
                      size="lg"
                      className="w-full rounded-full font-semibold mt-2"
                      data-ocid="cart-page-checkout-btn"
                    >
                      {t("cart_checkout")}
                    </Button>
                  </Link>

                  <div className="flex flex-col gap-1 pt-2">
                    {[
                      "✓ Cash on Delivery available",
                      "✓ Free returns within 7 days",
                      "✓ Secure checkout",
                    ].map((trust) => (
                      <p
                        key={trust}
                        className="text-xs text-muted-foreground text-center"
                      >
                        {trust}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <WishlistSection />
        )}
      </div>
    </div>
  );
}
