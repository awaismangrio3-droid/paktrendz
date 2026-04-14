import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Heart, ShoppingCart, Star, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import EmptyState from "../components/ui/EmptyState";
import LoadingSkeleton from "../components/ui/LoadingSkeleton";
import { formatPKR } from "../components/ui/PriceDisplay";
import { useDocumentMeta } from "../hooks/use-document-meta";
import { useListProducts } from "../hooks/use-queries";
import { useTranslation } from "../hooks/use-translation";
import type { TranslationKey } from "../locales/en";
import { useCartStore, useWishlistStore } from "../store";
import type { Product } from "../types";

function WishlistCard({
  product,
  onRemove,
  t,
}: {
  product: Product;
  onRemove: (id: bigint) => void;
  t: (key: TranslationKey) => string;
}) {
  const { addItem } = useCartStore();
  const [addedToCart, setAddedToCart] = useState(false);

  function handleAddToCart() {
    addItem({
      productId: product.id,
      productName: product.name,
      productImage: product.images[0] ?? "",
      quantity: 1,
      unitPrice: Number(product.price),
    });
    setAddedToCart(true);
    toast.success(`${product.name} added to cart!`);
    setTimeout(() => setAddedToCart(false), 2000);
  }

  return (
    <div
      className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-md transition-smooth group"
      data-ocid="wishlist-item"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Link
          to="/products/$slug"
          params={{ slug: product.seo?.slug ?? String(product.id) }}
        >
          <img
            src={product.images[0] || "/assets/images/placeholder.svg"}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
          />
        </Link>

        {/* Remove button */}
        <button
          type="button"
          onClick={() => onRemove(product.id)}
          className="absolute top-2 end-2 w-7 h-7 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center text-destructive hover:bg-destructive hover:text-destructive-foreground transition-smooth shadow-sm"
          aria-label="Remove from wishlist"
          data-ocid="wishlist-remove-btn"
        >
          <X className="w-3.5 h-3.5" />
        </button>

        {/* Badges */}
        <div className="absolute top-2 start-2 flex flex-col gap-1">
          {product.isNew && (
            <Badge className="text-[10px] px-1.5 py-0.5 bg-primary text-primary-foreground">
              New
            </Badge>
          )}
          {product.isBestseller && (
            <Badge className="text-[10px] px-1.5 py-0.5 bg-secondary text-secondary-foreground">
              ⭐ Best
            </Badge>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-3">
        <Link
          to="/products/$slug"
          params={{ slug: product.seo?.slug ?? String(product.id) }}
        >
          <h3 className="text-sm font-semibold text-foreground line-clamp-2 hover:text-primary transition-colors leading-tight mb-1.5">
            {product.name}
          </h3>
        </Link>

        {product.rating > 0 && (
          <div className="flex items-center gap-1 mb-2">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            <span className="text-xs text-muted-foreground">
              {product.rating.toFixed(1)}
              {Number(product.reviewCount) > 0 && (
                <span> ({String(product.reviewCount)})</span>
              )}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between mb-3">
          <span className="font-bold text-foreground text-base">
            {formatPKR(product.price)}
          </span>
          {Number(product.totalStock) === 0 && (
            <Badge
              variant="outline"
              className="text-[10px] text-destructive border-destructive/40"
            >
              Out of Stock
            </Badge>
          )}
        </div>

        <Button
          size="sm"
          className="w-full rounded-full h-8 text-xs font-medium gap-1.5"
          onClick={handleAddToCart}
          disabled={Number(product.totalStock) === 0}
          data-ocid="wishlist-add-cart-btn"
        >
          <ShoppingCart className="w-3.5 h-3.5" />
          {addedToCart ? "Added!" : t("wishlist_add_cart")}
        </Button>
      </div>
    </div>
  );
}

export default function AccountWishlist() {
  const { t } = useTranslation();
  useDocumentMeta(t("account_wishlist"), "Your PakTrendz wishlist");

  const { ids, toggle } = useWishlistStore();
  const { getProduct } = useListProducts();
  const getProductRef = useRef(getProduct);
  getProductRef.current = getProduct;

  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (ids.length === 0) {
      setProducts([]);
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    const fn = getProductRef.current;
    Promise.all(ids.map((id) => fn(id)))
      .then((results) =>
        setProducts(results.filter((p): p is Product => p !== null)),
      )
      .catch(() => setProducts([]))
      .finally(() => setIsLoading(false));
  }, [ids]);

  function handleRemove(id: bigint) {
    toggle(id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    toast.success("Removed from wishlist");
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Link to="/account">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full w-8 h-8"
            aria-label="Back"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <h1 className="text-2xl font-bold text-foreground">
          {t("account_wishlist")}
        </h1>
        {products.length > 0 && (
          <span className="text-sm text-muted-foreground ms-auto">
            {products.length} item{products.length !== 1 ? "s" : ""}
          </span>
        )}
      </div>

      {isLoading ? (
        <LoadingSkeleton variant="product-grid" count={4} />
      ) : products.length === 0 ? (
        <EmptyState
          icon={<Heart className="w-10 h-10 text-muted-foreground" />}
          title="Your wishlist is empty"
          description="Save products you love and come back to them anytime."
          action={{
            label: "Browse Products",
            onClick: () => window.location.assign("/products"),
          }}
        />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <WishlistCard
              key={String(product.id)}
              product={product}
              onRemove={handleRemove}
              t={t}
            />
          ))}
        </div>
      )}
    </div>
  );
}
