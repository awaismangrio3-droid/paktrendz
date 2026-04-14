import ProductCard from "@/components/ui/ProductCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Link } from "@tanstack/react-router";
import {
  ChevronLeft,
  ChevronRight,
  Headphones,
  Lock,
  RotateCcw,
  ShieldCheck,
  Star,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useDocumentMeta } from "../hooks/use-document-meta";
import { useTranslation } from "../hooks/use-translation";
import { Category } from "../types";
import type { Product } from "../types";

// ─── Mock products ────────────────────────────────────────────────────────────
const mkSeo = (slug: string) => ({ slug, metaTitle: "", metaDesc: "" });

const MOCK_PRODUCTS: Product[] = [
  {
    id: 1n,
    name: "Premium Lawn Suit - Printed",
    category: Category.Fashion,
    price: 3499n,
    images: ["/assets/generated/hero-slide-1.dim_1200x600.jpg"],
    rating: 4.5,
    reviewCount: 128n,
    totalStock: 50n,
    isNew: false,
    isBestseller: true,
    isFeatured: true,
    description: "Premium printed lawn suit for summer",
    tags: ["lawn", "summer"],
    variants: [],
    createdAt: 0n,
    updatedAt: 0n,
    seo: mkSeo("premium-lawn-suit-printed"),
  },
  {
    id: 2n,
    name: "Wireless Earbuds Pro",
    category: Category.Electronics,
    price: 4999n,
    images: ["/assets/generated/hero-slide-2.dim_1200x600.jpg"],
    rating: 4.8,
    reviewCount: 312n,
    totalStock: 30n,
    isNew: true,
    isBestseller: true,
    isFeatured: true,
    description: "High quality wireless earbuds",
    tags: ["earbuds", "wireless"],
    variants: [],
    createdAt: 0n,
    updatedAt: 0n,
    seo: mkSeo("wireless-earbuds-pro"),
  },
  {
    id: 3n,
    name: "Argan Oil Hair Serum",
    category: Category.Beauty,
    price: 1299n,
    images: ["/assets/generated/hero-slide-3.dim_1200x600.jpg"],
    rating: 4.6,
    reviewCount: 89n,
    totalStock: 100n,
    isNew: false,
    isBestseller: true,
    isFeatured: false,
    description: "Premium argan hair serum",
    tags: ["hair", "beauty"],
    variants: [],
    createdAt: 0n,
    updatedAt: 0n,
    seo: mkSeo("argan-oil-hair-serum"),
  },
  {
    id: 4n,
    name: "Kids Educational Tablet",
    category: Category.Kids,
    price: 8999n,
    images: ["/assets/generated/hero-slide-2.dim_1200x600.jpg"],
    rating: 4.4,
    reviewCount: 56n,
    totalStock: 20n,
    isNew: true,
    isBestseller: false,
    isFeatured: true,
    description: "Educational tablet for kids",
    tags: ["kids", "education"],
    variants: [],
    createdAt: 0n,
    updatedAt: 0n,
    seo: mkSeo("kids-educational-tablet"),
  },
  {
    id: 5n,
    name: "Stainless Steel Cookware Set",
    category: Category.HomeAndLiving,
    price: 6500n,
    images: ["/assets/generated/hero-slide-1.dim_1200x600.jpg"],
    rating: 4.7,
    reviewCount: 201n,
    totalStock: 15n,
    isNew: false,
    isBestseller: true,
    isFeatured: true,
    description: "Premium cookware set",
    tags: ["cookware", "kitchen"],
    variants: [],
    createdAt: 0n,
    updatedAt: 0n,
    seo: mkSeo("stainless-steel-cookware-set"),
  },
  {
    id: 6n,
    name: "Sports Running Shoes",
    category: Category.Sports,
    price: 5200n,
    images: ["/assets/generated/hero-slide-1.dim_1200x600.jpg"],
    rating: 4.3,
    reviewCount: 74n,
    totalStock: 40n,
    isNew: true,
    isBestseller: false,
    isFeatured: false,
    description: "Lightweight running shoes",
    tags: ["sports", "shoes"],
    variants: [],
    createdAt: 0n,
    updatedAt: 0n,
    seo: mkSeo("sports-running-shoes"),
  },
  {
    id: 7n,
    name: "Organic Desi Ghee – 1kg",
    category: Category.Food,
    price: 2200n,
    images: ["/assets/generated/hero-slide-3.dim_1200x600.jpg"],
    rating: 4.9,
    reviewCount: 445n,
    totalStock: 80n,
    isNew: false,
    isBestseller: true,
    isFeatured: true,
    description: "Pure organic desi ghee",
    tags: ["food", "organic"],
    variants: [],
    createdAt: 0n,
    updatedAt: 0n,
    seo: mkSeo("organic-desi-ghee-1kg"),
  },
  {
    id: 8n,
    name: "Pet Grooming Kit",
    category: Category.PetSupplies,
    price: 1899n,
    images: ["/assets/generated/hero-slide-2.dim_1200x600.jpg"],
    rating: 4.2,
    reviewCount: 33n,
    totalStock: 25n,
    isNew: true,
    isBestseller: false,
    isFeatured: false,
    description: "Complete pet grooming kit",
    tags: ["pets", "grooming"],
    variants: [],
    createdAt: 0n,
    updatedAt: 0n,
    seo: mkSeo("pet-grooming-kit"),
  },
];

// ─── Hero slides ──────────────────────────────────────────────────────────────
const HERO_SLIDES = [
  {
    image: "/assets/generated/hero-slide-1.dim_1200x600.jpg",
    badge: "🇵🇰 Pakistan's #1 Trending Store",
    titleEn: "Fashion That",
    accentEn: "Defines You",
    titleUr: "فیشن جو",
    accentUr: "آپ کو متعارف کرائے",
    subEn:
      "Explore premium Pakistani lawn suits, kurtas & accessories delivered to your door.",
    subUr: "بہترین پاکستانی لان سوٹ، کرتے اور لوازمات آپ کے دروازے پر۔",
    cta: "/products",
  },
  {
    image: "/assets/generated/hero-slide-2.dim_1200x600.jpg",
    badge: "⚡ New Tech Arrivals",
    titleEn: "Smarter Living",
    accentEn: "Starts Here",
    titleUr: "ذہین زندگی",
    accentUr: "یہاں سے شروع",
    subEn:
      "From earbuds to smart home — top electronics at unbeatable Pakistani prices.",
    subUr: "ایئربڈز سے اسمارٹ ہوم تک — بہترین الیکٹرانکس سستی قیمتوں پر۔",
    cta: "/products",
  },
  {
    image: "/assets/generated/hero-slide-3.dim_1200x600.jpg",
    badge: "✨ Beauty & Wellness",
    titleEn: "Glow With",
    accentEn: "Confidence",
    titleUr: "اعتماد سے",
    accentUr: "چمکیں",
    subEn:
      "Premium skincare and beauty products handpicked for Pakistani skin tones.",
    subUr: "پاکستانی رنگت کے لیے بہترین اسکن کیئر اور بیوٹی پروڈکٹس۔",
    cta: "/products",
  },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────
const TESTIMONIALS = [
  {
    name: "Ayesha Malik",
    city: "Lahore",
    initials: "AM",
    rating: 5,
    color: "bg-primary/10",
    comment:
      "Absolutely love the quality! The lawn suit I ordered arrived in 2 days and the fabric is gorgeous. Will definitely order again.",
    commentUr:
      "معیار سے بہت خوش ہوں! لان سوٹ 2 دن میں آیا اور کپڑا بہت خوبصورت ہے۔ دوبارہ ضرور آرڈر کروں گی۔",
  },
  {
    name: "Bilal Ahmed",
    city: "Karachi",
    initials: "BA",
    rating: 5,
    color: "bg-secondary/10",
    comment:
      "Best earbuds at this price in Pakistan. Fast delivery, genuine product. PakTrendz is my go-to store now.",
    commentUr:
      "پاکستان میں اس قیمت پر بہترین ایئربڈز۔ تیز ڈیلیوری، اصلی پروڈکٹ۔ پاک ٹرینڈز اب میری پسندیدہ دکان ہے۔",
  },
  {
    name: "Fatima Zaidi",
    city: "Islamabad",
    initials: "FZ",
    rating: 4,
    color: "bg-accent/10",
    comment:
      "Great experience overall. The cookware set is top-notch and customer support was very helpful. Highly recommended!",
    commentUr:
      "مجموعی طور پر بہترین تجربہ۔ کک ویئر سیٹ بہت اچھا ہے اور کسٹمر سپورٹ نے بہت مدد کی۔",
  },
];

// ─── Categories ───────────────────────────────────────────────────────────────
const CATEGORIES = [
  {
    key: "cat_fashion" as const,
    emoji: "👗",
    cat: "Fashion",
    gradient:
      "from-pink-500/20 to-rose-500/10 hover:from-pink-500/30 hover:to-rose-500/20",
  },
  {
    key: "cat_electronics" as const,
    emoji: "📱",
    cat: "Electronics",
    gradient:
      "from-blue-500/20 to-indigo-500/10 hover:from-blue-500/30 hover:to-indigo-500/20",
  },
  {
    key: "cat_home" as const,
    emoji: "🏠",
    cat: "HomeAndLiving",
    gradient:
      "from-amber-500/20 to-yellow-500/10 hover:from-amber-500/30 hover:to-yellow-500/20",
  },
  {
    key: "cat_beauty" as const,
    emoji: "💄",
    cat: "Beauty",
    gradient:
      "from-rose-500/20 to-pink-400/10 hover:from-rose-500/30 hover:to-pink-400/20",
  },
  {
    key: "cat_kids" as const,
    emoji: "🧸",
    cat: "Kids",
    gradient:
      "from-yellow-500/20 to-orange-400/10 hover:from-yellow-500/30 hover:to-orange-400/20",
  },
  {
    key: "cat_food" as const,
    emoji: "🍜",
    cat: "Food",
    gradient:
      "from-orange-500/20 to-amber-400/10 hover:from-orange-500/30 hover:to-amber-400/20",
  },
  {
    key: "cat_sports" as const,
    emoji: "⚽",
    cat: "Sports",
    gradient:
      "from-green-500/20 to-emerald-400/10 hover:from-green-500/30 hover:to-emerald-400/20",
  },
  {
    key: "cat_pets" as const,
    emoji: "🐾",
    cat: "PetSupplies",
    gradient:
      "from-purple-500/20 to-violet-400/10 hover:from-purple-500/30 hover:to-violet-400/20",
  },
];

// ─── Trust badges ─────────────────────────────────────────────────────────────
const TRUST_BADGES = [
  {
    icon: <Lock className="w-6 h-6 text-primary" />,
    titleEn: "SSL Secured",
    titleUr: "محفوظ ادائیگی",
    descEn: "256-bit encryption on all transactions",
    descUr: "تمام لین دین پر 256-بٹ انکرپشن",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-secondary" />,
    titleEn: "Authentic Products",
    titleUr: "اصلی مصنوعات",
    descEn: "100% verified & genuine products only",
    descUr: "100٪ تصدیق شدہ اور اصلی مصنوعات",
  },
  {
    icon: <RotateCcw className="w-6 h-6 text-primary" />,
    titleEn: "Easy Returns",
    titleUr: "آسان واپسی",
    descEn: "7-day hassle-free return policy",
    descUr: "7 دن کی آسان واپسی کی پالیسی",
  },
  {
    icon: <Headphones className="w-6 h-6 text-secondary" />,
    titleEn: "24/7 Support",
    titleUr: "24/7 مدد",
    descEn: "Always here to help you on WhatsApp",
    descUr: "واٹس ایپ پر ہمیشہ آپ کی مدد کے لیے",
  },
];

// ═══════════════════════════════════════════════════════════════════════════════
export default function Home() {
  const { t, language } = useTranslation();
  const isUr = language === "ur";

  useDocumentMeta(
    "PakTrendz – Premium Online Shopping in Pakistan",
    "Shop trending products in Pakistan – fashion, electronics, home living, kids, beauty & more. Fast delivery, Cash on Delivery available.",
  );

  // ─── Hero carousel state ──────────────────────────────────────────────────
  const [activeSlide, setActiveSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [subscribing, setSubscribing] = useState(false);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  function goToSlide(idx: number) {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveSlide(idx);
      setIsTransitioning(false);
    }, 250);
  }

  function nextSlide() {
    goToSlide((activeSlide + 1) % HERO_SLIDES.length);
  }

  function prevSlide() {
    goToSlide((activeSlide - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    setSubscribing(true);
    setTimeout(() => {
      setSubscribing(false);
      setSubscribed(true);
    }, 1200);
  }

  const slide = HERO_SLIDES[activeSlide];
  const bestsellers = MOCK_PRODUCTS.filter((p) => p.isBestseller);
  const trending = MOCK_PRODUCTS.filter((p) => p.isNew || p.isFeatured).slice(
    0,
    8,
  );

  return (
    <div className="space-y-0">
      {/* ── Hero Carousel ── */}
      <section
        className="relative bg-card overflow-hidden"
        aria-label="Hero banner"
      >
        <div
          className="relative h-[420px] sm:h-[520px] md:h-[600px] overflow-hidden"
          data-ocid="hero-carousel"
        >
          {/* Slides */}
          {HERO_SLIDES.map((s, i) => (
            <div
              key={s.titleEn}
              className={`absolute inset-0 transition-opacity duration-500 ${i === activeSlide ? (isTransitioning ? "opacity-0" : "opacity-100") : "opacity-0 pointer-events-none"}`}
            >
              <img
                src={s.image}
                alt={`Slide ${i + 1}`}
                className="w-full h-full object-cover"
                loading={i === 0 ? "eager" : "lazy"}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/40 to-transparent" />
            </div>
          ))}

          {/* Overlay content */}
          <div className="relative z-10 h-full flex items-center">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 bg-secondary/90 text-secondary-foreground rounded-full px-4 py-1.5 text-sm font-semibold mb-4 fade-in-up">
                  {slide.badge}
                </div>
                <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-primary-foreground font-display leading-tight mb-3 fade-in-up">
                  {isUr ? slide.titleUr : slide.titleEn}{" "}
                  <span className="text-secondary">
                    {isUr ? slide.accentUr : slide.accentEn}
                  </span>
                </h1>
                <p className="text-base sm:text-lg text-primary-foreground/85 mb-6 leading-relaxed fade-in-up">
                  {isUr ? slide.subUr : slide.subEn}
                </p>
                <div className="flex items-center gap-3 flex-wrap fade-in-up">
                  <Link to="/products">
                    <Button
                      size="lg"
                      className="rounded-full px-8 bg-primary hover:bg-primary/90 shadow-lg"
                      data-ocid="hero-cta-primary"
                    >
                      {t("hero_cta_primary")}
                    </Button>
                  </Link>
                  <Link to="/products">
                    <Button
                      variant="outline"
                      size="lg"
                      className="rounded-full px-8 border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10"
                      data-ocid="hero-cta-secondary"
                    >
                      {t("hero_cta_secondary")}
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Prev / Next */}
          <button
            type="button"
            aria-label="Previous slide"
            onClick={prevSlide}
            data-ocid="hero-prev"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center shadow-md hover:bg-card transition-smooth"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={nextSlide}
            data-ocid="hero-next"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center shadow-md hover:bg-card transition-smooth"
          >
            <ChevronRight className="w-5 h-5 text-foreground" />
          </button>

          {/* Dot indicators */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
            {HERO_SLIDES.map((s, i) => (
              <button
                key={s.titleEn}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => goToSlide(i)}
                data-ocid={`hero-dot-${i}`}
                className={`rounded-full transition-smooth ${i === activeSlide ? "w-6 h-2.5 bg-secondary" : "w-2.5 h-2.5 bg-primary-foreground/50 hover:bg-primary-foreground/80"}`}
              />
            ))}
          </div>
        </div>

        {/* Trust strip */}
        <div className="bg-primary/5 border-t border-border py-3">
          <div className="max-w-7xl mx-auto px-6 flex items-center justify-center gap-8 flex-wrap">
            {[
              { icon: "🚚", label: t("hero_trust_delivery") },
              { icon: "💵", label: t("hero_trust_cod") },
              { icon: "🔄", label: t("hero_trust_returns") },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2 text-sm text-muted-foreground font-medium"
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="bg-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 fade-in-up">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground font-display">
              {t("section_categories")}
            </h2>
            <p className="text-muted-foreground mt-2">
              {t("section_categories_sub")}
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.cat}
                to="/products"
                search={{ category: cat.cat } as Record<string, string>}
                data-ocid="category-card"
                className={`bg-gradient-to-br ${cat.gradient} rounded-2xl p-5 flex flex-col items-center gap-3 transition-smooth hover:scale-[1.03] hover:shadow-md cursor-pointer border border-border/50`}
              >
                <span className="text-4xl drop-shadow-sm">{cat.emoji}</span>
                <span className="text-sm font-semibold text-foreground text-center leading-tight">
                  {t(cat.key)}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bestsellers ── */}
      <section className="bg-muted/30 py-16 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-8 fade-in-up">
            <div>
              <h2 className="text-2xl font-bold text-foreground font-display">
                {t("section_bestsellers")}{" "}
                <span className="text-muted-foreground font-normal text-lg">
                  / بیسٹ سیلرز
                </span>
              </h2>
              <p className="text-muted-foreground text-sm mt-1">
                {t("section_bestsellers_sub")}
              </p>
            </div>
            <Link to="/products">
              <Button
                variant="outline"
                size="sm"
                className="rounded-full"
                data-ocid="bestsellers-view-all"
              >
                {t("btn_view_all")}
              </Button>
            </Link>
          </div>
          <ScrollArea className="w-full">
            <div
              className="flex gap-4 pb-4"
              style={{ width: "max-content" }}
              data-ocid="bestsellers-scroll"
            >
              {bestsellers.map((product) => (
                <div
                  key={String(product.id)}
                  className="w-56 sm:w-64 flex-shrink-0"
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
      </section>

      {/* ── Trending Products ── */}
      <section className="bg-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-8 fade-in-up">
            <div>
              <h2 className="text-2xl font-bold text-foreground font-display">
                {t("section_trending")}{" "}
                <span className="text-muted-foreground font-normal text-lg">
                  / ٹرینڈنگ
                </span>
              </h2>
              <p className="text-muted-foreground text-sm mt-1">
                {t("section_trending_sub")}
              </p>
            </div>
            <Link to="/products">
              <Button
                variant="outline"
                size="sm"
                className="rounded-full"
                data-ocid="trending-view-all"
              >
                {t("btn_view_all")}
              </Button>
            </Link>
          </div>
          <div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
            data-ocid="trending-grid"
          >
            {trending.map((product, i) => (
              <div
                key={String(product.id)}
                className="fade-in-up"
                style={{ animationDelay: `${i * 0.07}s` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trust Badges ── */}
      <section className="bg-card border-y border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {TRUST_BADGES.map((badge) => (
              <div
                key={badge.titleEn}
                className="flex flex-col items-center text-center gap-3 p-5 rounded-2xl bg-background border border-border hover:border-primary/30 hover:shadow-sm transition-smooth fade-in-up"
              >
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                  {badge.icon}
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    {isUr ? badge.titleUr : badge.titleEn}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-snug">
                    {isUr ? badge.descUr : badge.descEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="bg-muted/30 py-16 border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 fade-in-up">
            <Badge className="mb-3 bg-secondary/20 text-secondary-foreground border-secondary/30">
              ⭐ Customer Reviews
            </Badge>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground font-display">
              What Our Customers Say{" "}
              <span className="text-muted-foreground font-normal text-xl">
                / گاہک کے جائزے
              </span>
            </h2>
          </div>

          <div className="relative" data-ocid="testimonials-carousel">
            <Card className="border border-border bg-card shadow-sm">
              <CardContent className="p-8 md:p-10">
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className={`w-12 h-12 rounded-full ${TESTIMONIALS[testimonialIdx].color} flex items-center justify-center text-foreground font-bold text-sm border border-border`}
                  >
                    {TESTIMONIALS[testimonialIdx].initials}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      {TESTIMONIALS[testimonialIdx].name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {TESTIMONIALS[testimonialIdx].city}
                    </p>
                  </div>
                  <div className="ms-auto flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${star - 1 < TESTIMONIALS[testimonialIdx].rating ? "fill-secondary text-secondary" : "text-muted-foreground/30"}`}
                      />
                    ))}
                  </div>
                </div>
                <blockquote className="text-foreground text-base md:text-lg leading-relaxed italic">
                  &ldquo;
                  {isUr
                    ? TESTIMONIALS[testimonialIdx].commentUr
                    : TESTIMONIALS[testimonialIdx].comment}
                  &rdquo;
                </blockquote>
              </CardContent>
            </Card>

            <div className="flex items-center justify-center gap-3 mt-6">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setTestimonialIdx(
                    (p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length,
                  )
                }
                data-ocid="testimonial-prev"
                className="w-9 h-9 rounded-full border border-border bg-card flex items-center justify-center hover:bg-muted transition-smooth"
              >
                <ChevronLeft className="w-4 h-4 text-foreground" />
              </button>
              {TESTIMONIALS.map((tm, i) => (
                <button
                  key={tm.name}
                  type="button"
                  aria-label={`Testimonial ${i + 1}`}
                  onClick={() => setTestimonialIdx(i)}
                  data-ocid={`testimonial-dot-${i}`}
                  className={`rounded-full transition-smooth ${i === testimonialIdx ? "w-5 h-2.5 bg-primary" : "w-2.5 h-2.5 bg-border hover:bg-muted-foreground"}`}
                />
              ))}
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() =>
                  setTestimonialIdx((p) => (p + 1) % TESTIMONIALS.length)
                }
                data-ocid="testimonial-next"
                className="w-9 h-9 rounded-full border border-border bg-card flex items-center justify-center hover:bg-muted transition-smooth"
              >
                <ChevronRight className="w-4 h-4 text-foreground" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Newsletter ── */}
      <section className="bg-primary py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-primary-foreground/70 text-sm font-medium mb-2 uppercase tracking-wider">
            {isUr ? "نیوز لیٹر" : "Newsletter"}
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground font-display mb-2">
            {t("newsletter_title")}
          </h2>
          <p className="text-primary-foreground/80 mb-8">
            {t("newsletter_sub")}
          </p>

          {subscribed ? (
            <div className="bg-primary-foreground/10 border border-primary-foreground/20 rounded-2xl px-6 py-5 text-primary-foreground">
              <p className="text-xl mb-1">
                🎉 {isUr ? "شکریہ!" : "Thank you!"}
              </p>
              <p className="text-sm text-primary-foreground/80">
                {isUr
                  ? "آپ کو جلد ہی خصوصی پیشکشیں ملیں گی۔"
                  : "You'll receive exclusive deals soon."}
              </p>
            </div>
          ) : (
            <form
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              onSubmit={handleSubscribe}
              data-ocid="newsletter-form"
            >
              <input
                type="email"
                required
                placeholder={t("newsletter_placeholder")}
                data-ocid="newsletter-email"
                className="flex-1 h-12 px-5 rounded-full bg-primary-foreground/10 border border-primary-foreground/25 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary-foreground/40 text-sm"
              />
              <Button
                type="submit"
                disabled={subscribing}
                data-ocid="newsletter-submit"
                className="h-12 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/90 px-7 font-semibold shrink-0"
              >
                {subscribing ? (
                  <span className="w-4 h-4 border-2 border-secondary-foreground border-t-transparent rounded-full animate-spin" />
                ) : (
                  t("newsletter_btn")
                )}
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
