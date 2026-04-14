import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import { Eye, Heart, ShoppingCart, Star } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "../../hooks/use-translation";
import { useCartStore, useWishlistStore } from "../../store";
import type { Product } from "../../types";

const CATEGORY_DISPLAY_NAMES: Record<string, string> = {
  Fashion: "Fashion",
  Electronics: "Electronics",
  HomeAndLiving: "Home & Living",
  Beauty: "Beauty",
  PetSupplies: "Pet Supplies",
  Kids: "Kids",
  Sports: "Sports",
  Food: "Food",
};

interface ProductCardProps {
  product: Product;
  onAddToCart?: () => void;
}

function formatPKR(amount: bigint | number): string {
  const num = typeof amount === "bigint" ? Number(amount) : amount;
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(num);
}

export default function ProductCard({
  product,
  onAddToCart,
}: ProductCardProps) {
  const { t } = useTranslation();
  const { addItem, openCart } = useCartStore();
  const { toggle: toggleWishlist, has: inWishlist } = useWishlistStore();
  const [isAdding, setIsAdding] = useState(false);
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
      unitPrice: Number(product.price),
    });
    openCart();
    await new Promise((r) => setTimeout(r, 600));
    setIsAdding(false);
    onAddToCart?.();
  }

  return (
    <Card
      className="group relative overflow-hidden border border-border hover:border-primary/30 hover:shadow-md transition-smooth bg-card"
      data-ocid="product-card"
    >
      {/* Image */}
      <Link to="/products/$slug" params={{ slug: product.seo.slug }}>
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {/* Quick view overlay */}
          <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className="bg-card rounded-full p-2 shadow-md">
              <Eye className="w-4 h-4 text-foreground" />
            </div>
          </div>
        </div>
      </Link>

      {/* Badges */}
      <div className="absolute top-2 start-2 flex flex-col gap-1">
        {product.isNew && (
          <Badge className="bg-primary text-primary-foreground text-[10px] px-2 py-0.5">
            {t("badge_new")}
          </Badge>
        )}
        {product.isBestseller && (
          <Badge className="bg-secondary text-secondary-foreground text-[10px] px-2 py-0.5">
            {t("badge_bestseller")}
          </Badge>
        )}
      </div>

      {/* Wishlist */}
      <button
        type="button"
        aria-label="Toggle wishlist"
        data-ocid="wishlist-toggle"
        className="absolute top-2 end-2 w-8 h-8 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center shadow-sm hover:bg-card transition-smooth opacity-0 group-hover:opacity-100"
        onClick={() => toggleWishlist(product.id)}
      >
        <Heart
          className={`w-4 h-4 transition-colors ${isWishlisted ? "fill-destructive text-destructive" : "text-muted-foreground"}`}
        />
      </button>

      <CardContent className="p-3">
        {/* Category */}
        <p className="text-[11px] text-muted-foreground uppercase tracking-wider mb-1 font-medium">
          {CATEGORY_DISPLAY_NAMES[product.category] ?? product.category}
        </p>

        {/* Name */}
        <Link to="/products/$slug" params={{ slug: product.seo.slug }}>
          <h3 className="text-sm font-semibold text-foreground leading-snug line-clamp-2 hover:text-primary transition-colors mb-2">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        {product.rating > 0 && (
          <div className="flex items-center gap-1.5 mb-2">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }, (_, i) => i + 1).map((i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${i - 1 < Math.round(product.rating) ? "fill-secondary text-secondary" : "text-muted-foreground/30"}`}
                />
              ))}
            </div>
            <span className="text-[11px] text-muted-foreground">
              ({Number(product.reviewCount)})
            </span>
          </div>
        )}

        {/* Price & CTA */}
        <div className="flex items-center justify-between gap-2 mt-auto">
          <div>
            <p className="text-base font-bold text-foreground">
              {formatPKR(product.price)}
            </p>
            {!inStock && (
              <p className="text-[11px] text-destructive font-medium">
                {t("label_out_of_stock")}
              </p>
            )}
          </div>
          <Button
            size="sm"
            data-ocid="add-to-cart-btn"
            disabled={!inStock || isAdding}
            className="h-7 text-xs rounded-full px-3 shrink-0"
            onClick={handleAddToCart}
          >
            {isAdding ? (
              <span className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <ShoppingCart className="w-3 h-3 me-1" />
                {t("btn_add_cart")}
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export { formatPKR };
