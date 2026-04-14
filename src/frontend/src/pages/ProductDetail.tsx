import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link, useParams } from "@tanstack/react-router";
import {
  ChevronRight,
  Heart,
  Minus,
  Package,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { formatPKR } from "../components/ui/PriceDisplay";
import ProductCard from "../components/ui/ProductCard";
import StarRating from "../components/ui/StarRating";
import { useDocumentMeta } from "../hooks/use-document-meta";
import { useListProducts, useReviews } from "../hooks/use-queries";
import { useTranslation } from "../hooks/use-translation";
import { useCartStore, useWishlistStore } from "../store";
import type { Product, ProductVariant, Review } from "../types";

/* ─────────────── Zoom-on-hover image ─────────────── */
function ZoomImage({ src, alt }: { src: string; alt: string }) {
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [zoomed, setZoomed] = useState(false);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPos({ x, y });
  }

  return (
    <div
      className="relative aspect-square rounded-2xl overflow-hidden bg-muted cursor-zoom-in select-none"
      onMouseEnter={() => setZoomed(true)}
      onMouseLeave={() => setZoomed(false)}
      onMouseMove={handleMouseMove}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-200"
        style={{
          transform: zoomed ? "scale(1.6)" : "scale(1)",
          transformOrigin: zoomed ? `${pos.x}% ${pos.y}%` : "center",
        }}
        draggable={false}
      />
    </div>
  );
}

/* ─────────────── Variant selector button ─────────────── */
function VariantButton({
  label,
  selected,
  onClick,
  disabled,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`px-3 py-1.5 rounded-lg border text-sm font-medium transition-smooth min-w-[2.5rem]
        ${
          selected
            ? "border-primary bg-primary/10 text-primary"
            : "border-border text-foreground hover:border-primary/50"
        }
        ${disabled ? "opacity-40 cursor-not-allowed line-through" : ""}`}
    >
      {label}
    </button>
  );
}

/* ─────────────── Color swatch ─────────────── */
const CSS_COLORS: Record<string, string> = {
  red: "#ef4444",
  blue: "#3b82f6",
  green: "#22c55e",
  black: "#1f2937",
  white: "#f9fafb",
  yellow: "#eab308",
  pink: "#ec4899",
  purple: "#a855f7",
  navy: "#1e3a5f",
  gray: "#6b7280",
  grey: "#6b7280",
  brown: "#92400e",
  orange: "#f97316",
  maroon: "#7f1d1d",
  gold: "#d97706",
  beige: "#d4c9b0",
};

function ColorSwatch({
  color,
  selected,
  onClick,
}: {
  color: string;
  selected: boolean;
  onClick: () => void;
}) {
  const displayColor = CSS_COLORS[color.toLowerCase()] ?? color;
  return (
    <button
      type="button"
      aria-label={color}
      onClick={onClick}
      className={`w-8 h-8 rounded-full border-2 transition-smooth relative
        ${selected ? "border-primary shadow-md scale-110" : "border-border hover:border-primary/60"}`}
      style={{ backgroundColor: displayColor }}
    >
      {selected && (
        <span className="absolute inset-0 rounded-full ring-2 ring-primary ring-offset-1" />
      )}
    </button>
  );
}

/* ─────────────── Rating bar ─────────────── */
function RatingBar({
  stars,
  count,
  total,
}: { stars: number; count: number; total: number }) {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="w-6 text-right text-muted-foreground tabular-nums">
        {stars}
      </span>
      <Star className="w-3.5 h-3.5 fill-secondary text-secondary shrink-0" />
      <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-secondary"
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
            delay: (5 - stars) * 0.05,
          }}
        />
      </div>
      <span className="w-7 text-xs text-muted-foreground tabular-nums">
        {count}
      </span>
    </div>
  );
}

/* ─────────────── Review card ─────────────── */
function ReviewCard({
  review,
  onHelpful,
}: {
  review: Review;
  onHelpful: (id: bigint) => void;
}) {
  const { t } = useTranslation();
  const date = new Date(
    Number(review.createdAt / 1_000_000n),
  ).toLocaleDateString("en-PK", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="py-4 border-b border-border last:border-0"
    >
      <div className="flex items-start justify-between gap-4 mb-2">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
            <span className="text-sm font-bold text-primary">
              {review.userName.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">
              {review.userName}
            </p>
            <p className="text-xs text-muted-foreground">{date}</p>
          </div>
        </div>
        <StarRating rating={Number(review.rating)} size="sm" />
      </div>
      {review.isVerifiedPurchase && (
        <span className="inline-flex items-center gap-1 text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-full mb-2">
          <ShieldCheck className="w-3 h-3" />
          {t("pd_verified")}
        </span>
      )}
      <p className="text-sm text-foreground/80 leading-relaxed mb-3">
        {review.comment}
      </p>
      <button
        type="button"
        onClick={() => onHelpful(review.id)}
        className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
      >
        <span className="text-base leading-none">👍</span>
        {t("pd_helpful")} ({Number(review.helpfulCount)})
      </button>
    </motion.div>
  );
}

/* ─────────────── Trust badge ─────────────── */
function TrustBadge({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-xl bg-muted/50 border border-border/60">
      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 text-primary">
        {icon}
      </div>
      <div>
        <p className="text-sm font-semibold text-foreground">{title}</p>
        <p className="text-xs text-muted-foreground">{desc}</p>
      </div>
    </div>
  );
}

/* ─────────────── Detail skeleton ─────────────── */
function ProductDetailSkeleton() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14">
        <div className="space-y-3">
          <Skeleton className="aspect-square rounded-2xl w-full" />
          <div className="flex gap-2">
            {["a", "b", "c"].map((k) => (
              <Skeleton key={k} className="w-16 h-16 rounded-lg" />
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-9 w-full" />
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-8 w-28" />
          <Skeleton className="h-20 w-full" />
          <div className="flex gap-3 pt-2">
            <Skeleton className="h-12 flex-1 rounded-full" />
            <Skeleton className="h-12 w-12 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────── Derive active variant ─────────────── */
function findActiveVariant(
  variants: ProductVariant[],
  size: string,
  color: string,
  material: string,
): ProductVariant | null {
  if (!size && !color && !material) return null;
  return (
    variants.find(
      (v) =>
        (!size || v.size === size) &&
        (!color || v.color === color) &&
        (!material || v.material === material),
    ) ?? null
  );
}

/* ─────────────── Main component ─────────────── */
export default function ProductDetail() {
  const { slug } = useParams({ from: "/products/$slug" });
  const { t } = useTranslation();

  // ALL state hooks at top — never conditionally
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [selectedMaterial, setSelectedMaterial] = useState<string>("");
  const [quantity, setQuantity] = useState(1);

  const { getProductBySlug, getProductsByCategory } = useListProducts();
  const { getProductReviews, markReviewHelpful } = useReviews();
  const { addItem, openCart } = useCartStore();
  const { toggle: toggleWishlist, has: inWishlist } = useWishlistStore();

  const fetchRef = useRef(getProductBySlug);
  const catFetchRef = useRef(getProductsByCategory);
  const reviewsFetchRef = useRef(getProductReviews);
  fetchRef.current = getProductBySlug;
  catFetchRef.current = getProductsByCategory;
  reviewsFetchRef.current = getProductReviews;

  const metaTitle = product?.seo?.metaTitle ?? product?.name ?? "Product";
  const metaDesc = product?.seo?.metaDesc;
  useDocumentMeta(metaTitle, metaDesc);

  useEffect(() => {
    setIsLoading(true);
    setSelectedSize("");
    setSelectedColor("");
    setSelectedMaterial("");
    setQuantity(1);
    setSelectedImage(0);
    setReviews([]);
    setRelated([]);

    fetchRef
      .current(slug)
      .then((p) => {
        setProduct(p);
        setIsLoading(false);
        if (p) {
          catFetchRef
            .current(p.category)
            .then((cats) =>
              setRelated(cats.filter((c) => c.id !== p.id).slice(0, 6)),
            );
          reviewsFetchRef.current(p.id).then(setReviews);
        }
      })
      .catch(() => {
        setProduct(null);
        setIsLoading(false);
      });
  }, [slug]);

  if (isLoading) return <ProductDetailSkeleton />;

  if (!product) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <p className="text-5xl mb-4">😕</p>
        <h1 className="text-2xl font-bold text-foreground mb-2 font-display">
          Product not found
        </h1>
        <p className="text-muted-foreground mb-6">
          This product may have been removed or the link is incorrect.
        </p>
        <Link to="/products">
          <Button variant="outline">{t("btn_view_all")}</Button>
        </Link>
      </div>
    );
  }

  // Capture non-null product for closures
  const p = product;
  const images =
    p.images.length > 0 ? p.images : ["/assets/images/placeholder.svg"];

  // Derive unique variant options
  const allSizes = [
    ...new Set(p.variants.flatMap((v) => (v.size ? [v.size] : []))),
  ];
  const allColors = [
    ...new Set(p.variants.flatMap((v) => (v.color ? [v.color] : []))),
  ];
  const allMaterials = [
    ...new Set(p.variants.flatMap((v) => (v.material ? [v.material] : []))),
  ];

  const activeVariant = findActiveVariant(
    p.variants,
    selectedSize,
    selectedColor,
    selectedMaterial,
  );
  const activeStock = activeVariant
    ? Number(activeVariant.stock)
    : Number(p.totalStock);
  const effectivePrice = activeVariant
    ? Number(p.price) + Number(activeVariant.priceDelta)
    : Number(p.price);

  const wishlisted = inWishlist(p.id);

  // Rating breakdown
  const totalReviews = reviews.length;
  const starCounts: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  for (const r of reviews) {
    const s = Math.min(5, Math.max(1, Number(r.rating)));
    starCounts[s] = (starCounts[s] ?? 0) + 1;
  }
  const avgRating = totalReviews
    ? reviews.reduce((s, r) => s + Number(r.rating), 0) / totalReviews
    : p.rating;

  const specs = [
    {
      label: t("pd_specs_material"),
      value: allMaterials[0] ?? "Premium Quality",
    },
    { label: "Category", value: p.category },
    { label: "SKU", value: `PT-${p.id.toString().padStart(5, "0")}` },
    { label: t("pd_specs_origin"), value: "Pakistan" },
    ...p.tags.map((tag) => ({ label: "Tag", value: tag })),
  ].slice(0, 6);

  function handleAddToCart() {
    addItem({
      productId: p.id,
      productName: p.name,
      productImage: images[0],
      variantId: activeVariant?.id,
      variantDesc: activeVariant
        ? [activeVariant.size, activeVariant.color, activeVariant.material]
            .filter(Boolean)
            .join(", ")
        : undefined,
      quantity,
      unitPrice: effectivePrice,
    });
    openCart();
    toast.success(t("pd_toast_added"), { duration: 3000 });
  }

  function handleToggleWishlist() {
    toggleWishlist(p.id);
    toast(
      wishlisted ? t("pd_toast_wishlist_remove") : t("pd_toast_wishlist_add"),
      { duration: 2500 },
    );
  }

  function handleHelpful(reviewId: bigint) {
    markReviewHelpful(reviewId).then((updated) => {
      if (updated) {
        setReviews((prev) =>
          prev.map((r) => (r.id === reviewId ? updated : r)),
        );
      }
    });
  }

  const shippingItems = [
    {
      key: "free",
      icon: <Truck className="w-5 h-5" />,
      title: t("pd_shipping_free_title"),
      desc: t("pd_shipping_free_desc"),
    },
    {
      key: "time",
      icon: <Package className="w-5 h-5" />,
      title: t("pd_shipping_time_title"),
      desc: t("pd_shipping_time_desc"),
    },
    {
      key: "return",
      icon: <RotateCcw className="w-5 h-5" />,
      title: t("pd_shipping_return_title"),
      desc: t("pd_shipping_return_desc"),
    },
  ];

  const qaItems = [
    { key: "q1", q: t("pd_qa_q1"), a: t("pd_qa_a1") },
    { key: "q2", q: t("pd_qa_q2"), a: t("pd_qa_a2") },
    { key: "q3", q: t("pd_qa_q3"), a: t("pd_qa_a3") },
  ];

  return (
    <div className="bg-background min-h-screen pb-16">
      {/* Breadcrumb */}
      <div className="bg-muted/40 border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-1.5 text-xs text-muted-foreground flex-wrap">
          <Link to="/" className="hover:text-foreground transition-colors">
            {t("pd_breadcrumb_home")}
          </Link>
          <ChevronRight className="w-3 h-3 shrink-0" />
          <Link
            to="/products"
            className="hover:text-foreground transition-colors"
          >
            {t("pd_breadcrumb_products")}
          </Link>
          <ChevronRight className="w-3 h-3 shrink-0" />
          <span className="capitalize">{product.category}</span>
          <ChevronRight className="w-3 h-3 shrink-0" />
          <span className="text-foreground font-medium truncate max-w-[160px]">
            {product.name}
          </span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Top: image + details grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14">
          {/* ── Images ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            className="space-y-3"
          >
            <ZoomImage src={images[selectedImage]} alt={product.name} />
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {images.map((img, i) => (
                  <button
                    type="button"
                    key={img}
                    onClick={() => setSelectedImage(i)}
                    aria-label={`View image ${i + 1}`}
                    className={`w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-smooth
                      ${selectedImage === i ? "border-primary shadow-sm" : "border-transparent hover:border-primary/40"}`}
                  >
                    <img
                      src={img}
                      alt={`View ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* ── Info panel ── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            className="space-y-5"
          >
            {/* Category + badges */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs text-primary font-semibold uppercase tracking-wider">
                {product.category}
              </span>
              {product.isNew && (
                <Badge className="bg-primary text-primary-foreground text-[10px]">
                  {t("badge_new")}
                </Badge>
              )}
              {product.isBestseller && (
                <Badge className="bg-secondary text-secondary-foreground text-[10px]">
                  {t("badge_bestseller")}
                </Badge>
              )}
            </div>

            {/* Name */}
            <h1 className="text-2xl md:text-3xl font-bold text-foreground font-display leading-tight">
              {product.name}
            </h1>

            {/* Rating summary */}
            {(product.rating > 0 || totalReviews > 0) && (
              <div className="flex items-center gap-3 flex-wrap">
                <StarRating
                  rating={avgRating || product.rating}
                  showValue
                  reviewCount={totalReviews || Number(product.reviewCount)}
                  size="md"
                />
                <Separator orientation="vertical" className="h-4" />
                <span className="text-xs text-muted-foreground">
                  {totalReviews || Number(product.reviewCount)}{" "}
                  {t("review_title").toLowerCase()}
                </span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <p className="text-3xl font-bold text-foreground tabular-nums">
                {formatPKR(effectivePrice)}
              </p>
              {activeVariant && activeVariant.priceDelta !== 0n && (
                <p className="text-base text-muted-foreground line-through">
                  {formatPKR(Number(product.price))}
                </p>
              )}
            </div>

            {/* Stock */}
            <div className="flex items-center gap-2">
              <div
                className={`w-2 h-2 rounded-full ${activeStock > 0 ? "bg-green-500" : "bg-destructive"}`}
              />
              <span
                className={`text-sm font-medium ${activeStock > 0 ? "text-foreground" : "text-destructive"}`}
              >
                {activeStock > 0
                  ? activeStock <= 10
                    ? t("pd_stock_left", { count: activeStock })
                    : t("label_in_stock")
                  : t("label_out_of_stock")}
              </span>
            </div>

            {/* Size */}
            {allSizes.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm font-semibold text-foreground">
                  {t("pd_variant_size")}
                </p>
                <div className="flex flex-wrap gap-2">
                  {allSizes.map((size) => (
                    <VariantButton
                      key={size}
                      label={size}
                      selected={selectedSize === size}
                      onClick={() =>
                        setSelectedSize(selectedSize === size ? "" : size)
                      }
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Color */}
            {allColors.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm font-semibold text-foreground">
                  {t("pd_variant_color")}
                  {selectedColor && (
                    <span className="ms-2 font-normal text-muted-foreground capitalize">
                      {selectedColor}
                    </span>
                  )}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {allColors.map((color) => (
                    <ColorSwatch
                      key={color}
                      color={color}
                      selected={selectedColor === color}
                      onClick={() =>
                        setSelectedColor(selectedColor === color ? "" : color)
                      }
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Material */}
            {allMaterials.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm font-semibold text-foreground">
                  {t("pd_variant_material")}
                </p>
                <div className="flex flex-wrap gap-2">
                  {allMaterials.map((mat) => (
                    <VariantButton
                      key={mat}
                      label={mat}
                      selected={selectedMaterial === mat}
                      onClick={() =>
                        setSelectedMaterial(selectedMaterial === mat ? "" : mat)
                      }
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Quantity stepper */}
            <div className="space-y-2">
              <p className="text-sm font-semibold text-foreground">
                {t("pd_qty_label")}
              </p>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  disabled={quantity <= 1}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-9 h-9 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-smooth disabled:opacity-40"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span
                  className="w-12 h-9 rounded-lg border border-border flex items-center justify-center font-semibold text-sm"
                  data-ocid="product-qty-display"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  disabled={quantity >= activeStock}
                  onClick={() =>
                    setQuantity((q) => Math.min(activeStock, q + 1))
                  }
                  className="w-9 h-9 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-smooth disabled:opacity-40"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* CTA */}
            <div className="flex items-center gap-3 pt-1">
              <Button
                size="lg"
                className="flex-1 rounded-full gap-2"
                data-ocid="product-add-to-cart"
                disabled={activeStock === 0}
                onClick={handleAddToCart}
              >
                <ShoppingCart className="w-4 h-4" />
                {t("btn_add_cart")}
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="w-12 h-12 p-0 rounded-full shrink-0"
                aria-label={
                  wishlisted ? t("pd_remove_wishlist") : t("pd_add_wishlist")
                }
                data-ocid="product-wishlist"
                onClick={handleToggleWishlist}
              >
                <Heart
                  className={`w-5 h-5 transition-colors ${wishlisted ? "fill-destructive text-destructive" : ""}`}
                />
              </Button>
            </div>

            {/* Tags */}
            {product.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {product.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="text-xs rounded-full"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        {/* ── Trust indicators ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3"
        >
          <TrustBadge
            icon={<ShieldCheck className="w-5 h-5" />}
            title={t("pd_trust_moneyback")}
            desc={t("pd_trust_moneyback_desc")}
          />
          <TrustBadge
            icon={<Truck className="w-5 h-5" />}
            title={t("pd_trust_freeship")}
            desc={t("pd_trust_freeship_desc")}
          />
          <TrustBadge
            icon={<Zap className="w-5 h-5" />}
            title={t("pd_trust_delivery")}
            desc={t("pd_trust_delivery_desc")}
          />
        </motion.div>

        {/* ── Tabs ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mt-10"
        >
          <Tabs defaultValue="description">
            <TabsList className="w-full justify-start overflow-x-auto h-auto p-1 bg-muted/50 rounded-xl border border-border gap-0.5">
              {(["description", "specs", "shipping", "qa"] as const).map(
                (tab) => (
                  <TabsTrigger
                    key={tab}
                    value={tab}
                    className="text-sm whitespace-nowrap rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm"
                    data-ocid={`tab-${tab}`}
                  >
                    {tab === "description" && t("pd_tab_description")}
                    {tab === "specs" && t("pd_tab_specs")}
                    {tab === "shipping" && t("pd_tab_shipping")}
                    {tab === "qa" && t("pd_tab_qa")}
                  </TabsTrigger>
                ),
              )}
            </TabsList>

            <TabsContent value="description" className="mt-6 space-y-4">
              <p className="text-base text-foreground/80 leading-relaxed">
                {product.description}
              </p>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                <li>
                  Authentic quality, carefully curated for Pakistani customers
                </li>
                <li>Premium materials with attention to detail</li>
                <li>Tested and verified before dispatch</li>
                <li>Pakistan-wide delivery with fast turnaround</li>
              </ul>
            </TabsContent>

            <TabsContent value="specs" className="mt-6">
              <div className="rounded-xl border border-border overflow-hidden">
                {specs.map((spec, i) => (
                  <div
                    key={`${spec.label}-${spec.value}`}
                    className={`flex items-start gap-4 px-4 py-3 text-sm ${i % 2 === 0 ? "bg-muted/30" : "bg-card"}`}
                  >
                    <span className="font-medium text-muted-foreground w-32 shrink-0">
                      {spec.label}
                    </span>
                    <span className="text-foreground">{spec.value}</span>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="shipping" className="mt-6 space-y-4">
              {shippingItems.map((item) => (
                <div
                  key={item.key}
                  className="flex items-start gap-4 p-4 rounded-xl bg-muted/30 border border-border/60"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">
                      {item.title}
                    </p>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </TabsContent>

            <TabsContent value="qa" className="mt-6 space-y-3">
              {qaItems.map((item) => (
                <details
                  key={item.key}
                  className="group rounded-xl border border-border overflow-hidden"
                >
                  <summary className="flex items-center justify-between gap-3 px-4 py-3.5 cursor-pointer text-sm font-semibold text-foreground bg-card hover:bg-muted/40 transition-colors list-none select-none">
                    {item.q}
                    <span className="shrink-0 text-muted-foreground group-open:rotate-180 transition-transform">
                      ▾
                    </span>
                  </summary>
                  <div className="px-4 py-3 text-sm text-muted-foreground bg-muted/20 border-t border-border leading-relaxed">
                    {item.a}
                  </div>
                </details>
              ))}
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* ── Reviews ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mt-12"
        >
          <h2 className="text-xl font-bold font-display text-foreground mb-6">
            {t("pd_reviews_section")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Rating summary card */}
            <div className="md:col-span-1 bg-card border border-border rounded-2xl p-5 h-fit">
              <p className="text-5xl font-bold text-foreground text-center mb-1 tabular-nums">
                {avgRating.toFixed(1)}
              </p>
              <div className="flex justify-center mb-2">
                <StarRating rating={avgRating} size="md" />
              </div>
              <p className="text-xs text-muted-foreground text-center mb-5">
                {totalReviews || Number(product.reviewCount)}{" "}
                {t("review_title").toLowerCase()}
              </p>
              <div className="space-y-1.5">
                {[5, 4, 3, 2, 1].map((s) => (
                  <RatingBar
                    key={s}
                    stars={s}
                    count={starCounts[s] ?? 0}
                    total={totalReviews || 1}
                  />
                ))}
              </div>
            </div>

            {/* Review list */}
            <div className="md:col-span-2">
              {reviews.length === 0 ? (
                <div
                  className="text-center py-12 text-muted-foreground"
                  data-ocid="reviews-empty"
                >
                  <Star className="w-8 h-8 mx-auto mb-3 opacity-30" />
                  <p className="text-sm">{t("pd_reviews_empty")}</p>
                </div>
              ) : (
                <div data-ocid="reviews-list">
                  {reviews.map((review) => (
                    <ReviewCard
                      key={String(review.id)}
                      review={review}
                      onHelpful={handleHelpful}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* ── Related products ── */}
        {related.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mt-14"
          >
            <h2 className="text-xl font-bold font-display text-foreground mb-6">
              {t("pd_related")}
            </h2>
            <div
              className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory"
              data-ocid="related-products-carousel"
            >
              {related.map((p) => (
                <div key={String(p.id)} className="w-56 shrink-0 snap-start">
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
