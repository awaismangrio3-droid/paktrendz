import { c as createLucideIcon, u as useTranslation, r as reactExports, C as Category, j as jsxRuntimeExports, L as Link, B as Button, S as ScrollArea, a as Badge } from "./index-DXtAS-rr.js";
import { P as ProductCard, C as Card, a as CardContent } from "./ProductCard-2GGeajGs.js";
import { u as useDocumentMeta } from "./use-document-meta-DY98Y1_o.js";
import { C as ChevronLeft } from "./chevron-left-C2ZK2bKG.js";
import { C as ChevronRight } from "./chevron-right-CktHZ9wd.js";
import { S as Star } from "./star-D4K1NDQ_.js";
import { L as Lock } from "./lock-BvjFsFIk.js";
import { S as ShieldCheck } from "./shield-check-BiTLl6wt.js";
import { R as RotateCcw } from "./rotate-ccw-DG9VWWhi.js";
import "./eye-Dsc8Gkw8.js";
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
      d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",
      key: "1xhozi"
    }
  ]
];
const Headphones = createLucideIcon("headphones", __iconNode);
const mkSeo = (slug) => ({ slug, metaTitle: "", metaDesc: "" });
const MOCK_PRODUCTS = [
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
    seo: mkSeo("premium-lawn-suit-printed")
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
    seo: mkSeo("wireless-earbuds-pro")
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
    seo: mkSeo("argan-oil-hair-serum")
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
    seo: mkSeo("kids-educational-tablet")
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
    seo: mkSeo("stainless-steel-cookware-set")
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
    seo: mkSeo("sports-running-shoes")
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
    seo: mkSeo("organic-desi-ghee-1kg")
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
    seo: mkSeo("pet-grooming-kit")
  }
];
const HERO_SLIDES = [
  {
    image: "/assets/generated/hero-slide-1.dim_1200x600.jpg",
    badge: "🇵🇰 Pakistan's #1 Trending Store",
    titleEn: "Fashion That",
    accentEn: "Defines You",
    titleUr: "فیشن جو",
    accentUr: "آپ کو متعارف کرائے",
    subEn: "Explore premium Pakistani lawn suits, kurtas & accessories delivered to your door.",
    subUr: "بہترین پاکستانی لان سوٹ، کرتے اور لوازمات آپ کے دروازے پر۔",
    cta: "/products"
  },
  {
    image: "/assets/generated/hero-slide-2.dim_1200x600.jpg",
    badge: "⚡ New Tech Arrivals",
    titleEn: "Smarter Living",
    accentEn: "Starts Here",
    titleUr: "ذہین زندگی",
    accentUr: "یہاں سے شروع",
    subEn: "From earbuds to smart home — top electronics at unbeatable Pakistani prices.",
    subUr: "ایئربڈز سے اسمارٹ ہوم تک — بہترین الیکٹرانکس سستی قیمتوں پر۔",
    cta: "/products"
  },
  {
    image: "/assets/generated/hero-slide-3.dim_1200x600.jpg",
    badge: "✨ Beauty & Wellness",
    titleEn: "Glow With",
    accentEn: "Confidence",
    titleUr: "اعتماد سے",
    accentUr: "چمکیں",
    subEn: "Premium skincare and beauty products handpicked for Pakistani skin tones.",
    subUr: "پاکستانی رنگت کے لیے بہترین اسکن کیئر اور بیوٹی پروڈکٹس۔",
    cta: "/products"
  }
];
const TESTIMONIALS = [
  {
    name: "Ayesha Malik",
    city: "Lahore",
    initials: "AM",
    rating: 5,
    color: "bg-primary/10",
    comment: "Absolutely love the quality! The lawn suit I ordered arrived in 2 days and the fabric is gorgeous. Will definitely order again.",
    commentUr: "معیار سے بہت خوش ہوں! لان سوٹ 2 دن میں آیا اور کپڑا بہت خوبصورت ہے۔ دوبارہ ضرور آرڈر کروں گی۔"
  },
  {
    name: "Bilal Ahmed",
    city: "Karachi",
    initials: "BA",
    rating: 5,
    color: "bg-secondary/10",
    comment: "Best earbuds at this price in Pakistan. Fast delivery, genuine product. PakTrendz is my go-to store now.",
    commentUr: "پاکستان میں اس قیمت پر بہترین ایئربڈز۔ تیز ڈیلیوری، اصلی پروڈکٹ۔ پاک ٹرینڈز اب میری پسندیدہ دکان ہے۔"
  },
  {
    name: "Fatima Zaidi",
    city: "Islamabad",
    initials: "FZ",
    rating: 4,
    color: "bg-accent/10",
    comment: "Great experience overall. The cookware set is top-notch and customer support was very helpful. Highly recommended!",
    commentUr: "مجموعی طور پر بہترین تجربہ۔ کک ویئر سیٹ بہت اچھا ہے اور کسٹمر سپورٹ نے بہت مدد کی۔"
  }
];
const CATEGORIES = [
  {
    key: "cat_fashion",
    emoji: "👗",
    cat: "Fashion",
    gradient: "from-pink-500/20 to-rose-500/10 hover:from-pink-500/30 hover:to-rose-500/20"
  },
  {
    key: "cat_electronics",
    emoji: "📱",
    cat: "Electronics",
    gradient: "from-blue-500/20 to-indigo-500/10 hover:from-blue-500/30 hover:to-indigo-500/20"
  },
  {
    key: "cat_home",
    emoji: "🏠",
    cat: "HomeAndLiving",
    gradient: "from-amber-500/20 to-yellow-500/10 hover:from-amber-500/30 hover:to-yellow-500/20"
  },
  {
    key: "cat_beauty",
    emoji: "💄",
    cat: "Beauty",
    gradient: "from-rose-500/20 to-pink-400/10 hover:from-rose-500/30 hover:to-pink-400/20"
  },
  {
    key: "cat_kids",
    emoji: "🧸",
    cat: "Kids",
    gradient: "from-yellow-500/20 to-orange-400/10 hover:from-yellow-500/30 hover:to-orange-400/20"
  },
  {
    key: "cat_food",
    emoji: "🍜",
    cat: "Food",
    gradient: "from-orange-500/20 to-amber-400/10 hover:from-orange-500/30 hover:to-amber-400/20"
  },
  {
    key: "cat_sports",
    emoji: "⚽",
    cat: "Sports",
    gradient: "from-green-500/20 to-emerald-400/10 hover:from-green-500/30 hover:to-emerald-400/20"
  },
  {
    key: "cat_pets",
    emoji: "🐾",
    cat: "PetSupplies",
    gradient: "from-purple-500/20 to-violet-400/10 hover:from-purple-500/30 hover:to-violet-400/20"
  }
];
const TRUST_BADGES = [
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-6 h-6 text-primary" }),
    titleEn: "SSL Secured",
    titleUr: "محفوظ ادائیگی",
    descEn: "256-bit encryption on all transactions",
    descUr: "تمام لین دین پر 256-بٹ انکرپشن"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-6 h-6 text-secondary" }),
    titleEn: "Authentic Products",
    titleUr: "اصلی مصنوعات",
    descEn: "100% verified & genuine products only",
    descUr: "100٪ تصدیق شدہ اور اصلی مصنوعات"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "w-6 h-6 text-primary" }),
    titleEn: "Easy Returns",
    titleUr: "آسان واپسی",
    descEn: "7-day hassle-free return policy",
    descUr: "7 دن کی آسان واپسی کی پالیسی"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Headphones, { className: "w-6 h-6 text-secondary" }),
    titleEn: "24/7 Support",
    titleUr: "24/7 مدد",
    descEn: "Always here to help you on WhatsApp",
    descUr: "واٹس ایپ پر ہمیشہ آپ کی مدد کے لیے"
  }
];
function Home() {
  const { t, language } = useTranslation();
  const isUr = language === "ur";
  useDocumentMeta(
    "PakTrendz – Premium Online Shopping in Pakistan",
    "Shop trending products in Pakistan – fashion, electronics, home living, kids, beauty & more. Fast delivery, Cash on Delivery available."
  );
  const [activeSlide, setActiveSlide] = reactExports.useState(0);
  const [isTransitioning, setIsTransitioning] = reactExports.useState(false);
  const [subscribed, setSubscribed] = reactExports.useState(false);
  const [subscribing, setSubscribing] = reactExports.useState(false);
  const [testimonialIdx, setTestimonialIdx] = reactExports.useState(0);
  const intervalRef = reactExports.useRef(null);
  function goToSlide(idx) {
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
  reactExports.useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4e3);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);
  function handleSubscribe(e) {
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
    8
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative bg-card overflow-hidden",
        "aria-label": "Hero banner",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "relative h-[420px] sm:h-[520px] md:h-[600px] overflow-hidden",
              "data-ocid": "hero-carousel",
              children: [
                HERO_SLIDES.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: `absolute inset-0 transition-opacity duration-500 ${i === activeSlide ? isTransitioning ? "opacity-0" : "opacity-100" : "opacity-0 pointer-events-none"}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src: s.image,
                          alt: `Slide ${i + 1}`,
                          className: "w-full h-full object-cover",
                          loading: i === 0 ? "eager" : "lazy"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/40 to-transparent" })
                    ]
                  },
                  s.titleEn
                )),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 h-full flex items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-6 sm:px-8 w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center gap-2 bg-secondary/90 text-secondary-foreground rounded-full px-4 py-1.5 text-sm font-semibold mb-4 fade-in-up", children: slide.badge }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-3xl sm:text-5xl md:text-6xl font-bold text-primary-foreground font-display leading-tight mb-3 fade-in-up", children: [
                    isUr ? slide.titleUr : slide.titleEn,
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-secondary", children: isUr ? slide.accentUr : slide.accentEn })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base sm:text-lg text-primary-foreground/85 mb-6 leading-relaxed fade-in-up", children: isUr ? slide.subUr : slide.subEn }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap fade-in-up", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        size: "lg",
                        className: "rounded-full px-8 bg-primary hover:bg-primary/90 shadow-lg",
                        "data-ocid": "hero-cta-primary",
                        children: t("hero_cta_primary")
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        variant: "outline",
                        size: "lg",
                        className: "rounded-full px-8 border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10",
                        "data-ocid": "hero-cta-secondary",
                        children: t("hero_cta_secondary")
                      }
                    ) })
                  ] })
                ] }) }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "aria-label": "Previous slide",
                    onClick: prevSlide,
                    "data-ocid": "hero-prev",
                    className: "absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center shadow-md hover:bg-card transition-smooth",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-5 h-5 text-foreground" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "aria-label": "Next slide",
                    onClick: nextSlide,
                    "data-ocid": "hero-next",
                    className: "absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center shadow-md hover:bg-card transition-smooth",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-5 h-5 text-foreground" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2", children: HERO_SLIDES.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "aria-label": `Go to slide ${i + 1}`,
                    onClick: () => goToSlide(i),
                    "data-ocid": `hero-dot-${i}`,
                    className: `rounded-full transition-smooth ${i === activeSlide ? "w-6 h-2.5 bg-secondary" : "w-2.5 h-2.5 bg-primary-foreground/50 hover:bg-primary-foreground/80"}`
                  },
                  s.titleEn
                )) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-primary/5 border-t border-border py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-6 flex items-center justify-center gap-8 flex-wrap", children: [
            { icon: "🚚", label: t("hero_trust_delivery") },
            { icon: "💵", label: t("hero_trust_cod") },
            { icon: "🔄", label: t("hero_trust_returns") }
          ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-2 text-sm text-muted-foreground font-medium",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: item.icon }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: item.label })
              ]
            },
            item.label
          )) }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10 fade-in-up", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl md:text-3xl font-bold text-foreground font-display", children: t("section_categories") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-2", children: t("section_categories_sub") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4", children: CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/products",
          search: { category: cat.cat },
          "data-ocid": "category-card",
          className: `bg-gradient-to-br ${cat.gradient} rounded-2xl p-5 flex flex-col items-center gap-3 transition-smooth hover:scale-[1.03] hover:shadow-md cursor-pointer border border-border/50`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl drop-shadow-sm", children: cat.emoji }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground text-center leading-tight", children: t(cat.key) })
          ]
        },
        cat.cat
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 py-16 border-y border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-8 fade-in-up", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-2xl font-bold text-foreground font-display", children: [
            t("section_bestsellers"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-normal text-lg", children: "/ بیسٹ سیلرز" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: t("section_bestsellers_sub") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "rounded-full",
            "data-ocid": "bestsellers-view-all",
            children: t("btn_view_all")
          }
        ) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex gap-4 pb-4",
          style: { width: "max-content" },
          "data-ocid": "bestsellers-scroll",
          children: bestsellers.map((product) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-56 sm:w-64 flex-shrink-0",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product })
            },
            String(product.id)
          ))
        }
      ) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-8 fade-in-up", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-2xl font-bold text-foreground font-display", children: [
            t("section_trending"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-normal text-lg", children: "/ ٹرینڈنگ" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: t("section_trending_sub") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "rounded-full",
            "data-ocid": "trending-view-all",
            children: t("btn_view_all")
          }
        ) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4",
          "data-ocid": "trending-grid",
          children: trending.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "fade-in-up",
              style: { animationDelay: `${i * 0.07}s` },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product })
            },
            String(product.id)
          ))
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-y border-border py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-5", children: TRUST_BADGES.map((badge) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center text-center gap-3 p-5 rounded-2xl bg-background border border-border hover:border-primary/30 hover:shadow-sm transition-smooth fade-in-up",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-muted flex items-center justify-center", children: badge.icon }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: isUr ? badge.titleUr : badge.titleEn }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 leading-snug", children: isUr ? badge.descUr : badge.descEn })
          ] })
        ]
      },
      badge.titleEn
    )) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 py-16 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 sm:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10 fade-in-up", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-3 bg-secondary/20 text-secondary-foreground border-secondary/30", children: "⭐ Customer Reviews" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-2xl md:text-3xl font-bold text-foreground font-display", children: [
          "What Our Customers Say",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-normal text-xl", children: "/ گاہک کے جائزے" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", "data-ocid": "testimonials-carousel", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border border-border bg-card shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-8 md:p-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `w-12 h-12 rounded-full ${TESTIMONIALS[testimonialIdx].color} flex items-center justify-center text-foreground font-bold text-sm border border-border`,
                children: TESTIMONIALS[testimonialIdx].initials
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: TESTIMONIALS[testimonialIdx].name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: TESTIMONIALS[testimonialIdx].city })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ms-auto flex items-center gap-0.5", children: [1, 2, 3, 4, 5].map((star) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Star,
              {
                className: `w-4 h-4 ${star - 1 < TESTIMONIALS[testimonialIdx].rating ? "fill-secondary text-secondary" : "text-muted-foreground/30"}`
              },
              star
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("blockquote", { className: "text-foreground text-base md:text-lg leading-relaxed italic", children: [
            "“",
            isUr ? TESTIMONIALS[testimonialIdx].commentUr : TESTIMONIALS[testimonialIdx].comment,
            "”"
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-3 mt-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Previous testimonial",
              onClick: () => setTestimonialIdx(
                (p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
              ),
              "data-ocid": "testimonial-prev",
              className: "w-9 h-9 rounded-full border border-border bg-card flex items-center justify-center hover:bg-muted transition-smooth",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4 text-foreground" })
            }
          ),
          TESTIMONIALS.map((tm, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "aria-label": `Testimonial ${i + 1}`,
              onClick: () => setTestimonialIdx(i),
              "data-ocid": `testimonial-dot-${i}`,
              className: `rounded-full transition-smooth ${i === testimonialIdx ? "w-5 h-2.5 bg-primary" : "w-2.5 h-2.5 bg-border hover:bg-muted-foreground"}`
            },
            tm.name
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Next testimonial",
              onClick: () => setTestimonialIdx((p) => (p + 1) % TESTIMONIALS.length),
              "data-ocid": "testimonial-next",
              className: "w-9 h-9 rounded-full border border-border bg-card flex items-center justify-center hover:bg-muted transition-smooth",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 text-foreground" })
            }
          )
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-primary py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-4 sm:px-6 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/70 text-sm font-medium mb-2 uppercase tracking-wider", children: isUr ? "نیوز لیٹر" : "Newsletter" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl md:text-3xl font-bold text-primary-foreground font-display mb-2", children: t("newsletter_title") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 mb-8", children: t("newsletter_sub") }),
      subscribed ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary-foreground/10 border border-primary-foreground/20 rounded-2xl px-6 py-5 text-primary-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xl mb-1", children: [
          "🎉 ",
          isUr ? "شکریہ!" : "Thank you!"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-primary-foreground/80", children: isUr ? "آپ کو جلد ہی خصوصی پیشکشیں ملیں گی۔" : "You'll receive exclusive deals soon." })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "form",
        {
          className: "flex flex-col sm:flex-row gap-3 max-w-md mx-auto",
          onSubmit: handleSubscribe,
          "data-ocid": "newsletter-form",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "email",
                required: true,
                placeholder: t("newsletter_placeholder"),
                "data-ocid": "newsletter-email",
                className: "flex-1 h-12 px-5 rounded-full bg-primary-foreground/10 border border-primary-foreground/25 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary-foreground/40 text-sm"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                disabled: subscribing,
                "data-ocid": "newsletter-submit",
                className: "h-12 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/90 px-7 font-semibold shrink-0",
                children: subscribing ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 border-2 border-secondary-foreground border-t-transparent rounded-full animate-spin" }) : t("newsletter_btn")
              }
            )
          ]
        }
      )
    ] }) })
  ] });
}
export {
  Home as default
};
