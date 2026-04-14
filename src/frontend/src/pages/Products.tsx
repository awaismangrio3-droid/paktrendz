import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { useNavigate, useSearch } from "@tanstack/react-router";
import {
  ChevronLeft,
  ChevronRight,
  Filter,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import EmptyState from "../components/ui/EmptyState";
import LoadingSkeleton from "../components/ui/LoadingSkeleton";
import ProductCard from "../components/ui/ProductCard";
import { useDocumentMeta } from "../hooks/use-document-meta";
import { useListProducts } from "../hooks/use-queries";
import { useTranslation } from "../hooks/use-translation";
import type { FrontendFilter, Product } from "../types";
import { Category } from "../types";

const CATEGORIES = Object.values(Category);
const PAGE_SIZE = 20;
const MAX_PRICE = 50000;
const MIN_PRICE = 0;

type SortKey =
  | "relevance"
  | "price_low"
  | "price_high"
  | "newest"
  | "rating"
  | "most_reviewed";

function categoryLabel(
  cat: Category,
  t: ReturnType<typeof useTranslation>["t"],
): string {
  const map: Record<string, Parameters<typeof t>[0]> = {
    HomeAndLiving: "cat_home",
    PetSupplies: "cat_pets",
    Fashion: "cat_fashion",
    Electronics: "cat_electronics",
    Beauty: "cat_beauty",
    Kids: "cat_kids",
    Food: "cat_food",
    Sports: "cat_sports",
  };
  const key =
    map[cat] ?? (`cat_${cat.toLowerCase()}` as Parameters<typeof t>[0]);
  return t(key);
}

function sortProducts(products: Product[], sort: SortKey): Product[] {
  const arr = [...products];
  switch (sort) {
    case "price_low":
      return arr.sort((a, b) => Number(a.price) - Number(b.price));
    case "price_high":
      return arr.sort((a, b) => Number(b.price) - Number(a.price));
    case "newest":
      return arr.sort((a, b) => Number(b.createdAt) - Number(a.createdAt));
    case "rating":
      return arr.sort((a, b) => b.rating - a.rating);
    case "most_reviewed":
      return arr.sort((a, b) => Number(b.reviewCount) - Number(a.reviewCount));
    default:
      return arr;
  }
}

function applyFrontendFilters(
  products: Product[],
  filter: FrontendFilter,
): Product[] {
  return products.filter((p) => {
    if (filter.searchTerm) {
      const q = filter.searchTerm.toLowerCase();
      if (
        !p.name.toLowerCase().includes(q) &&
        !p.description.toLowerCase().includes(q) &&
        !p.tags.some((t) => t.toLowerCase().includes(q))
      )
        return false;
    }
    if (filter.category && p.category !== filter.category) return false;
    if (filter.minPrice !== undefined && Number(p.price) < filter.minPrice)
      return false;
    if (filter.maxPrice !== undefined && Number(p.price) > filter.maxPrice)
      return false;
    if (filter.minRating !== undefined && p.rating < filter.minRating)
      return false;
    if (filter.isBestseller && !p.isBestseller) return false;
    if (filter.isNew && !p.isNew) return false;
    return true;
  });
}

type SearchParams = {
  q?: string;
  category?: string;
  minPrice?: string;
  maxPrice?: string;
  minRating?: string;
  bestseller?: string;
  newArrivals?: string;
  sort?: string;
  page?: string;
};

export default function Products() {
  const { t } = useTranslation();
  useDocumentMeta(
    "Products – PakTrendz | Shop Fashion, Electronics & More in Pakistan",
    "Browse all PakTrendz products – fashion, electronics, home & living, beauty, pet supplies & more. Filter by price, rating, and category.",
  );

  const rawSearch = useSearch({ strict: false }) as SearchParams;
  const navigate = useNavigate();

  // Parse URL params
  const urlQ = rawSearch.q ?? "";
  const urlCategory = (rawSearch.category as Category) || null;
  const urlMinPrice = rawSearch.minPrice
    ? Number(rawSearch.minPrice)
    : MIN_PRICE;
  const urlMaxPrice = rawSearch.maxPrice
    ? Number(rawSearch.maxPrice)
    : MAX_PRICE;
  const urlMinRating = rawSearch.minRating ? Number(rawSearch.minRating) : 0;
  const urlBestseller = rawSearch.bestseller === "1";
  const urlNew = rawSearch.newArrivals === "1";
  const urlSort = (rawSearch.sort as SortKey) || "relevance";
  const urlPage = rawSearch.page ? Number(rawSearch.page) : 1;

  // Local filter state
  const [searchTerm, setSearchTerm] = useState(urlQ);
  const [selectedCategories, setSelectedCategories] = useState<Category[]>(
    urlCategory ? [urlCategory] : [],
  );
  const [priceRange, setPriceRange] = useState<[number, number]>([
    urlMinPrice,
    urlMaxPrice,
  ]);
  const [minRating, setMinRating] = useState(urlMinRating);
  const [isBestseller, setIsBestseller] = useState(urlBestseller);
  const [isNew, setIsNew] = useState(urlNew);
  const [sortKey, setSortKey] = useState<SortKey>(urlSort);
  const [currentPage, setCurrentPage] = useState(urlPage);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // All products from backend (load all, filter on frontend for auto-suggestions)
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { listProducts, seedInitialProducts, isFetching } = useListProducts();
  const listProductsRef = useRef(listProducts);
  const seedRef = useRef(seedInitialProducts);
  listProductsRef.current = listProducts;
  seedRef.current = seedInitialProducts;

  useEffect(() => {
    if (isFetching) return;
    setIsLoading(true);
    const fn = listProductsRef.current;
    const seed = seedRef.current;
    fn(null, 0n, 200n)
      .then((data) => {
        if (data.length === 0) {
          return seed().then(() => fn(null, 0n, 200n));
        }
        return data;
      })
      .then(setAllProducts)
      .catch(() => setAllProducts([]))
      .finally(() => setIsLoading(false));
  }, [isFetching]);

  // Sync URL on filter change
  const syncURL = useCallback(
    (
      overrides: Partial<{
        q: string;
        cats: Category[];
        minP: number;
        maxP: number;
        rating: number;
        bestseller: boolean;
        newArrivals: boolean;
        sort: SortKey;
        page: number;
      }>,
    ) => {
      const q = overrides.q !== undefined ? overrides.q : searchTerm;
      const cats =
        overrides.cats !== undefined ? overrides.cats : selectedCategories;
      const minP =
        overrides.minP !== undefined ? overrides.minP : priceRange[0];
      const maxP =
        overrides.maxP !== undefined ? overrides.maxP : priceRange[1];
      const rating =
        overrides.rating !== undefined ? overrides.rating : minRating;
      const bs =
        overrides.bestseller !== undefined
          ? overrides.bestseller
          : isBestseller;
      const nw =
        overrides.newArrivals !== undefined ? overrides.newArrivals : isNew;
      const srt = overrides.sort !== undefined ? overrides.sort : sortKey;
      const pg = overrides.page !== undefined ? overrides.page : 1;

      const params: Record<string, string> = {};
      if (q) params.q = q;
      if (cats.length === 1) params.category = cats[0];
      if (minP > MIN_PRICE) params.minPrice = String(minP);
      if (maxP < MAX_PRICE) params.maxPrice = String(maxP);
      if (rating > 0) params.minRating = String(rating);
      if (bs) params.bestseller = "1";
      if (nw) params.newArrivals = "1";
      if (srt !== "relevance") params.sort = srt;
      if (pg > 1) params.page = String(pg);

      navigate({ to: "/products", search: params });
    },
    [
      searchTerm,
      selectedCategories,
      priceRange,
      minRating,
      isBestseller,
      isNew,
      sortKey,
      navigate,
    ],
  );

  // Auto-suggestions
  useEffect(() => {
    if (!searchTerm || searchTerm.length < 2 || allProducts.length === 0) {
      setSuggestions([]);
      return;
    }
    const q = searchTerm.toLowerCase();
    const names = allProducts
      .filter((p) => p.name.toLowerCase().includes(q))
      .map((p) => p.name)
      .slice(0, 6);
    const tagSuggestions = allProducts
      .flatMap((p) => p.tags)
      .filter((tag) => tag.toLowerCase().includes(q))
      .filter((tag, i, a) => a.indexOf(tag) === i)
      .slice(0, 3);
    setSuggestions([...new Set([...names, ...tagSuggestions])].slice(0, 6));
  }, [searchTerm, allProducts]);

  // Filter + sort + paginate
  const filtered = useMemo(() => {
    const activeFilter: FrontendFilter = {
      searchTerm: searchTerm || undefined,
      category:
        selectedCategories.length === 1 ? selectedCategories[0] : undefined,
      minPrice: priceRange[0] > MIN_PRICE ? priceRange[0] : undefined,
      maxPrice: priceRange[1] < MAX_PRICE ? priceRange[1] : undefined,
      minRating: minRating > 0 ? minRating : undefined,
      isBestseller: isBestseller || undefined,
      isNew: isNew || undefined,
    };
    return applyFrontendFilters(allProducts, activeFilter);
  }, [
    allProducts,
    searchTerm,
    selectedCategories,
    priceRange,
    minRating,
    isBestseller,
    isNew,
  ]);

  const sorted = useMemo(
    () => sortProducts(filtered, sortKey),
    [filtered, sortKey],
  );

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginated = sorted.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const hasActiveFilters =
    !!searchTerm ||
    selectedCategories.length > 0 ||
    priceRange[0] > MIN_PRICE ||
    priceRange[1] < MAX_PRICE ||
    minRating > 0 ||
    isBestseller ||
    isNew;

  function clearAllFilters() {
    setSearchTerm("");
    setSelectedCategories([]);
    setPriceRange([MIN_PRICE, MAX_PRICE]);
    setMinRating(0);
    setIsBestseller(false);
    setIsNew(false);
    setSortKey("relevance");
    setCurrentPage(1);
    navigate({ to: "/products", search: {} });
  }

  function handleSearchSubmit(term: string) {
    setSearchTerm(term);
    setCurrentPage(1);
    setShowSuggestions(false);
    syncURL({ q: term, page: 1 });
  }

  function handleCategoryToggle(cat: Category) {
    const next = selectedCategories.includes(cat)
      ? selectedCategories.filter((c) => c !== cat)
      : [...selectedCategories, cat];
    setSelectedCategories(next);
    setCurrentPage(1);
    syncURL({ cats: next, page: 1 });
  }

  function handlePriceCommit(val: [number, number]) {
    setPriceRange(val);
    setCurrentPage(1);
    syncURL({ minP: val[0], maxP: val[1], page: 1 });
  }

  function handleRating(r: number) {
    const next = minRating === r ? 0 : r;
    setMinRating(next);
    setCurrentPage(1);
    syncURL({ rating: next, page: 1 });
  }

  function handleBestsellerToggle(v: boolean) {
    setIsBestseller(v);
    setCurrentPage(1);
    syncURL({ bestseller: v, page: 1 });
  }

  function handleNewToggle(v: boolean) {
    setIsNew(v);
    setCurrentPage(1);
    syncURL({ newArrivals: v, page: 1 });
  }

  function handleSort(s: SortKey) {
    setSortKey(s);
    setCurrentPage(1);
    syncURL({ sort: s, page: 1 });
  }

  function handlePage(p: number) {
    setCurrentPage(p);
    syncURL({ page: p });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Heading
  const headingText =
    selectedCategories.length === 1
      ? categoryLabel(selectedCategories[0], t)
      : searchTerm
        ? `${t("search_results")} "${searchTerm}"`
        : t("nav_products");

  // Filter Sidebar JSX extracted for reuse
  function FilterPanel() {
    return (
      <aside className="space-y-6">
        {/* Price Range */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
            <Filter className="w-4 h-4 text-primary" />
            {t("filter_price_range")}
          </h3>
          <div className="px-1">
            <Slider
              min={MIN_PRICE}
              max={MAX_PRICE}
              step={500}
              value={priceRange}
              onValueChange={(v) => setPriceRange(v as [number, number])}
              onValueCommit={(v) => handlePriceCommit(v as [number, number])}
              className="mb-3"
              data-ocid="price-range-slider"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>PKR {priceRange[0].toLocaleString()}</span>
              <span>PKR {priceRange[1].toLocaleString()}</span>
            </div>
          </div>
        </div>

        <Separator />

        {/* Star Rating */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">
            {t("filter_rating")}
          </h3>
          <div className="space-y-1.5" data-ocid="rating-filter">
            {[5, 4, 3, 2, 1].map((r) => (
              <button
                type="button"
                key={r}
                onClick={() => handleRating(r)}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-smooth border ${
                  minRating === r
                    ? "bg-primary/10 border-primary/30 text-primary"
                    : "border-transparent hover:bg-muted text-foreground"
                }`}
                data-ocid={`rating-${r}`}
              >
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }, (_, i) => i + 1).map((i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 ${i <= r ? "fill-secondary text-secondary" : "text-muted-foreground/30"}`}
                    />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">& up</span>
              </button>
            ))}
          </div>
        </div>

        <Separator />

        {/* Categories */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">
            {t("filter_category")}
          </h3>
          <div className="space-y-2" data-ocid="category-checkboxes">
            {CATEGORIES.map((cat) => (
              <div key={cat} className="flex items-center gap-2">
                <Checkbox
                  id={`cat-${cat}`}
                  checked={selectedCategories.includes(cat)}
                  onCheckedChange={() => handleCategoryToggle(cat)}
                  data-ocid={`cat-check-${cat.toLowerCase()}`}
                />
                <Label
                  htmlFor={`cat-${cat}`}
                  className="text-sm text-foreground cursor-pointer"
                >
                  {categoryLabel(cat, t)}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Toggles */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-sm text-foreground">
              {t("badge_bestseller")}
            </Label>
            <Switch
              checked={isBestseller}
              onCheckedChange={handleBestsellerToggle}
              data-ocid="bestseller-toggle"
            />
          </div>
          <div className="flex items-center justify-between">
            <Label className="text-sm text-foreground">
              {t("section_new")}
            </Label>
            <Switch
              checked={isNew}
              onCheckedChange={handleNewToggle}
              data-ocid="new-arrivals-toggle"
            />
          </div>
        </div>

        {hasActiveFilters && (
          <>
            <Separator />
            <Button
              variant="outline"
              size="sm"
              className="w-full rounded-full"
              onClick={clearAllFilters}
              data-ocid="clear-all-filters"
            >
              <X className="w-3.5 h-3.5 me-1.5" />
              {t("filter_clear")}
            </Button>
          </>
        )}
      </aside>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Page header band */}
      <div className="bg-card border-b border-border sticky top-0 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Search */}
            <div className="relative flex-1 max-w-xl">
              <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              <Input
                ref={searchInputRef}
                className="ps-9 h-10 rounded-full bg-muted/60 border-input focus:bg-background"
                placeholder={t("nav_search_placeholder")}
                value={searchTerm}
                data-ocid="products-search"
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setShowSuggestions(true);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSearchSubmit(searchTerm);
                  if (e.key === "Escape") setShowSuggestions(false);
                }}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                autoComplete="off"
              />
              {searchTerm && (
                <button
                  type="button"
                  className="absolute end-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  onClick={() => {
                    setSearchTerm("");
                    syncURL({ q: "", page: 1 });
                  }}
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              {/* Suggestions dropdown */}
              {showSuggestions && suggestions.length > 0 && (
                <div className="absolute top-full mt-1 start-0 end-0 bg-popover border border-border rounded-xl shadow-lg z-30 overflow-hidden">
                  {suggestions.map((s) => (
                    <button
                      type="button"
                      key={s}
                      className="w-full text-start px-4 py-2.5 text-sm text-foreground hover:bg-muted transition-colors flex items-center gap-2"
                      onMouseDown={() => handleSearchSubmit(s)}
                      data-ocid="suggestion-item"
                    >
                      <Search className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                      <span className="truncate">{s}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {/* Sort */}
              <Select
                value={sortKey}
                onValueChange={(v) => handleSort(v as SortKey)}
              >
                <SelectTrigger
                  className="h-10 rounded-full text-sm w-44 bg-muted/60 border-input"
                  data-ocid="sort-select"
                >
                  <SelectValue placeholder={t("sort_by")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Relevance</SelectItem>
                  <SelectItem value="price_low">
                    {t("sort_price_low")}
                  </SelectItem>
                  <SelectItem value="price_high">
                    {t("sort_price_high")}
                  </SelectItem>
                  <SelectItem value="newest">{t("sort_newest")}</SelectItem>
                  <SelectItem value="rating">{t("sort_rating")}</SelectItem>
                  <SelectItem value="most_reviewed">Most Reviewed</SelectItem>
                </SelectContent>
              </Select>

              {/* Mobile filter toggle */}
              <Button
                variant="outline"
                size="icon"
                className="h-10 w-10 rounded-full lg:hidden border-input bg-muted/60"
                onClick={() => setShowMobileFilters(!showMobileFilters)}
                data-ocid="mobile-filters-toggle"
                aria-label="Toggle filters"
              >
                <SlidersHorizontal className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Active filter chips */}
          {hasActiveFilters && (
            <div
              className="flex items-center gap-2 mt-2 flex-wrap overflow-x-auto pb-0.5"
              data-ocid="active-filters"
            >
              <span className="text-xs text-muted-foreground shrink-0">
                Active:
              </span>
              {searchTerm && (
                <Badge
                  variant="secondary"
                  className="gap-1 text-xs rounded-full shrink-0"
                >
                  🔍 {searchTerm}
                  <button
                    type="button"
                    aria-label="Remove search filter"
                    onClick={() => {
                      setSearchTerm("");
                      syncURL({ q: "", page: 1 });
                    }}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              )}
              {selectedCategories.map((cat) => (
                <Badge
                  key={cat}
                  variant="secondary"
                  className="gap-1 text-xs rounded-full shrink-0"
                >
                  {categoryLabel(cat, t)}
                  <button
                    type="button"
                    aria-label={`Remove ${cat} filter`}
                    onClick={() => handleCategoryToggle(cat)}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
              {(priceRange[0] > MIN_PRICE || priceRange[1] < MAX_PRICE) && (
                <Badge
                  variant="secondary"
                  className="gap-1 text-xs rounded-full shrink-0"
                >
                  PKR {priceRange[0].toLocaleString()} –{" "}
                  {priceRange[1].toLocaleString()}
                  <button
                    type="button"
                    aria-label="Remove price filter"
                    onClick={() => {
                      setPriceRange([MIN_PRICE, MAX_PRICE]);
                      syncURL({ minP: MIN_PRICE, maxP: MAX_PRICE, page: 1 });
                    }}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              )}
              {minRating > 0 && (
                <Badge
                  variant="secondary"
                  className="gap-1 text-xs rounded-full shrink-0"
                >
                  ⭐ {minRating}+ stars
                  <button
                    type="button"
                    aria-label="Remove rating filter"
                    onClick={() => {
                      setMinRating(0);
                      syncURL({ rating: 0, page: 1 });
                    }}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              )}
              {isBestseller && (
                <Badge
                  variant="secondary"
                  className="gap-1 text-xs rounded-full shrink-0"
                >
                  🏆 {t("badge_bestseller")}
                  <button
                    type="button"
                    aria-label="Remove bestseller filter"
                    onClick={() => handleBestsellerToggle(false)}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              )}
              {isNew && (
                <Badge
                  variant="secondary"
                  className="gap-1 text-xs rounded-full shrink-0"
                >
                  ✨ {t("badge_new")}
                  <button
                    type="button"
                    aria-label="Remove new arrivals filter"
                    onClick={() => handleNewToggle(false)}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              )}
              <button
                type="button"
                className="text-xs text-muted-foreground hover:text-destructive transition-colors underline shrink-0 ms-1"
                onClick={clearAllFilters}
                data-ocid="clear-filters-inline"
              >
                {t("filter_clear")}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      {showMobileFilters && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <button
            type="button"
            className="absolute inset-0 bg-foreground/40"
            onClick={() => setShowMobileFilters(false)}
            aria-label="Close filters"
          />
          <div className="relative ms-auto w-80 max-w-full bg-card h-full overflow-y-auto p-5 shadow-xl animate-in slide-in-from-right">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-semibold text-foreground">
                {t("filter_title")}
              </h2>
              <button
                type="button"
                onClick={() => setShowMobileFilters(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-muted transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <FilterPanel />
            <div className="pt-4">
              <Button
                className="w-full rounded-full"
                onClick={() => setShowMobileFilters(false)}
                data-ocid="apply-filters-mobile"
              >
                {t("filter_apply")} ({filtered.length})
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex gap-6">
          {/* Desktop sidebar */}
          <div className="hidden lg:block w-60 shrink-0">
            <div className="bg-card border border-border rounded-xl p-5 sticky top-[73px]">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-foreground">
                  {t("filter_title")}
                </h2>
                {hasActiveFilters && (
                  <button
                    type="button"
                    className="text-xs text-muted-foreground hover:text-destructive transition-colors"
                    onClick={clearAllFilters}
                  >
                    {t("filter_clear")}
                  </button>
                )}
              </div>
              <FilterPanel />
            </div>
          </div>

          {/* Product list */}
          <div className="flex-1 min-w-0">
            {/* Category heading + count */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-xl font-bold text-foreground font-display">
                  {headingText}
                </h1>
                {!isLoading && (
                  <p className="text-sm text-muted-foreground mt-0.5">
                    {filtered.length} product{filtered.length !== 1 ? "s" : ""}{" "}
                    found
                    {totalPages > 1 && ` · Page ${safePage} of ${totalPages}`}
                  </p>
                )}
              </div>
            </div>

            {/* Grid */}
            {isLoading ? (
              <LoadingSkeleton variant="product-grid" count={12} />
            ) : paginated.length === 0 ? (
              <EmptyState
                icon="🔍"
                title={t("no_results")}
                description={
                  hasActiveFilters
                    ? "No products match your current filters. Try adjusting your criteria."
                    : "No products available at the moment. Check back soon!"
                }
                action={
                  hasActiveFilters
                    ? { label: t("filter_clear"), onClick: clearAllFilters }
                    : undefined
                }
              />
            ) : (
              <>
                <div
                  className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4"
                  data-ocid="products-grid"
                >
                  {paginated.map((product) => (
                    <ProductCard key={String(product.id)} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div
                    className="flex items-center justify-center gap-1.5 mt-8"
                    data-ocid="pagination"
                  >
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-9 w-9 rounded-full"
                      disabled={safePage <= 1}
                      onClick={() => handlePage(safePage - 1)}
                      aria-label="Previous page"
                      data-ocid="pagination-prev"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </Button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1)
                      .filter((p) => Math.abs(p - safePage) <= 2)
                      .map((p) => (
                        <Button
                          key={p}
                          variant={p === safePage ? "default" : "outline"}
                          size="sm"
                          className="h-9 min-w-9 rounded-full text-sm"
                          onClick={() => handlePage(p)}
                          aria-label={`Page ${p}`}
                          data-ocid={`pagination-page-${p}`}
                        >
                          {p}
                        </Button>
                      ))}

                    <Button
                      variant="outline"
                      size="icon"
                      className="h-9 w-9 rounded-full"
                      disabled={safePage >= totalPages}
                      onClick={() => handlePage(safePage + 1)}
                      aria-label="Next page"
                      data-ocid="pagination-next"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
