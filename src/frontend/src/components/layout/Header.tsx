import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ChevronDown,
  Globe,
  Heart,
  Menu,
  Moon,
  Package,
  Search,
  ShoppingCart,
  Sun,
  User,
  X,
} from "lucide-react";
import { useState } from "react";
import { useTranslation } from "../../hooks/use-translation";
import {
  useAuthStore,
  useCartStore,
  useLangStore,
  useThemeStore,
} from "../../store";
import { useWishlistStore } from "../../store";
import { Category } from "../../types";

const categoryLinks = [
  { key: "cat_fashion", category: Category.Fashion },
  { key: "cat_electronics", category: Category.Electronics },
  { key: "cat_home", category: Category.HomeAndLiving },
  { key: "cat_beauty", category: Category.Beauty },
  { key: "cat_kids", category: Category.Kids },
  { key: "cat_food", category: Category.Food },
  { key: "cat_sports", category: Category.Sports },
  { key: "cat_pets", category: Category.PetSupplies },
] as const;

export default function Header() {
  const { t, language, setLanguage } = useTranslation();
  const { toggle: toggleTheme, theme } = useThemeStore();
  const { itemCount, openCart } = useCartStore();
  const { ids: wishlistIds } = useWishlistStore();
  const { isLoggedIn, user } = useAuthStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [showCategories, setShowCategories] = useState(false);
  const navigate = useNavigate();

  const cartCount = itemCount();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (searchQuery.trim()) {
      void navigate({
        to: "/products",
        search: { q: searchQuery } as Record<string, string>,
      });
      setSearchQuery("");
      setIsMobileOpen(false);
    }
  }

  return (
    <header className="bg-card border-b border-border shadow-sm sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground text-xs py-1.5 text-center font-medium">
        🇵🇰 {t("hero_trust_cod")} &nbsp;•&nbsp; {t("hero_trust_delivery")}{" "}
        &nbsp;•&nbsp; {t("hero_trust_returns")}
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
        <div className="flex items-center gap-3">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 flex-shrink-0 transition-smooth hover:opacity-80"
          >
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Package className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground font-display tracking-tight">
              Pak<span className="text-secondary">Trendz</span>
            </span>
          </Link>

          {/* Search bar (desktop) */}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-1 max-w-xl mx-4"
          >
            <div className="relative w-full">
              <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                data-ocid="header-search"
                className="ps-9 pe-4 h-9 rounded-full bg-muted border-transparent focus:bg-background focus:border-input"
                placeholder={t("nav_search_placeholder")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </form>

          {/* Desktop actions */}
          <div className="hidden md:flex items-center gap-1 ms-auto">
            {/* Language toggle */}
            <Button
              variant="ghost"
              size="sm"
              data-ocid="lang-toggle"
              className="gap-1.5 text-xs font-medium"
              onClick={() => setLanguage(language === "en" ? "ur" : "en")}
            >
              <Globe className="w-3.5 h-3.5" />
              {language === "en" ? "اردو" : "EN"}
            </Button>

            {/* Theme toggle */}
            <Button
              variant="ghost"
              size="icon"
              data-ocid="theme-toggle"
              className="w-8 h-8"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Light mode" : "Dark mode"}
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </Button>

            {/* Wishlist */}
            <Link to="/account/wishlist" data-ocid="wishlist-btn">
              <Button variant="ghost" size="icon" className="w-8 h-8 relative">
                <Heart className="w-4 h-4" />
                {wishlistIds.length > 0 && (
                  <span className="absolute -top-0.5 -end-0.5 w-3.5 h-3.5 bg-destructive text-destructive-foreground rounded-full text-[9px] flex items-center justify-center font-bold">
                    {wishlistIds.length}
                  </span>
                )}
              </Button>
            </Link>

            {/* Cart */}
            <Button
              variant="ghost"
              size="icon"
              className="w-8 h-8 relative"
              data-ocid="cart-btn"
              onClick={openCart}
              aria-label={t("nav_cart")}
            >
              <ShoppingCart className="w-4 h-4" />
              {cartCount > 0 && (
                <Badge className="absolute -top-1 -end-1 w-4 h-4 p-0 flex items-center justify-center text-[9px] rounded-full bg-secondary text-secondary-foreground">
                  {cartCount}
                </Badge>
              )}
            </Button>

            {/* User */}
            {isLoggedIn ? (
              <Link to="/account" data-ocid="account-btn">
                <Button variant="ghost" size="sm" className="gap-1.5 text-sm">
                  <User className="w-4 h-4" />
                  <span className="max-w-[80px] truncate">
                    {user?.name?.split(" ")[0]}
                  </span>
                </Button>
              </Link>
            ) : (
              <Link to="/login" data-ocid="login-btn">
                <Button size="sm" className="text-sm h-8 rounded-full px-4">
                  {t("nav_login")}
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile: cart + hamburger */}
          <div className="md:hidden flex items-center gap-1 ms-auto">
            <Button
              variant="ghost"
              size="icon"
              className="w-9 h-9 relative"
              data-ocid="cart-btn-mobile"
              onClick={openCart}
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <Badge className="absolute -top-1 -end-1 w-4 h-4 p-0 flex items-center justify-center text-[9px] rounded-full bg-secondary text-secondary-foreground">
                  {cartCount}
                </Badge>
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="w-9 h-9"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              aria-label="Menu"
            >
              {isMobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6 mt-2 pb-1">
          <Link
            to="/"
            className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
          >
            {t("nav_home")}
          </Link>
          <Link
            to="/products"
            className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
          >
            {t("nav_products")}
          </Link>

          {/* Categories dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setShowCategories(true)}
            onMouseLeave={() => setShowCategories(false)}
          >
            <button
              type="button"
              className="flex items-center gap-1 text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
            >
              {t("nav_categories")}
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {showCategories && (
              <div className="absolute top-full start-0 mt-1 w-48 bg-card border border-border rounded-xl shadow-lg py-1 z-50">
                {categoryLinks.map((item) => (
                  <Link
                    key={item.category}
                    to="/products"
                    search={
                      { category: item.category } as Record<string, string>
                    }
                    className="block px-4 py-2 text-sm text-foreground/70 hover:text-foreground hover:bg-muted transition-colors"
                    onClick={() => setShowCategories(false)}
                  >
                    {t(item.key)}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/account/orders"
            className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
          >
            {t("nav_orders")}
          </Link>
        </nav>
      </div>

      {/* Mobile menu */}
      {isMobileOpen && (
        <div className="md:hidden bg-card border-t border-border px-4 py-4 space-y-4">
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                className="ps-9 h-9 rounded-full"
                placeholder={t("nav_search_placeholder")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button type="submit" size="sm" className="rounded-full">
              <Search className="w-4 h-4" />
            </Button>
          </form>

          <nav className="space-y-1">
            {[
              { to: "/", label: t("nav_home") },
              { to: "/products", label: t("nav_products") },
              { to: "/account/orders", label: t("nav_orders") },
              { to: "/account", label: t("nav_account") },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="block py-2 text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
                onClick={() => setIsMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 pt-2 border-t border-border">
            <Button
              variant="outline"
              size="sm"
              className="flex-1 gap-1.5"
              onClick={() => setLanguage(language === "en" ? "ur" : "en")}
            >
              <Globe className="w-3.5 h-3.5" />
              {language === "en" ? "اردو" : "English"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex-1 gap-1.5"
              onClick={toggleTheme}
            >
              {theme === "dark" ? (
                <Sun className="w-3.5 h-3.5" />
              ) : (
                <Moon className="w-3.5 h-3.5" />
              )}
              {theme === "dark" ? "Light" : "Dark"}
            </Button>
          </div>

          {isLoggedIn ? (
            <Link to="/account" onClick={() => setIsMobileOpen(false)}>
              <Button className="w-full" size="sm">
                <User className="w-4 h-4 me-2" />
                {user?.name ?? t("nav_account")}
              </Button>
            </Link>
          ) : (
            <div className="flex gap-2">
              <Link
                to="/login"
                className="flex-1"
                onClick={() => setIsMobileOpen(false)}
              >
                <Button variant="outline" size="sm" className="w-full">
                  {t("nav_login")}
                </Button>
              </Link>
              <Link
                to="/register"
                className="flex-1"
                onClick={() => setIsMobileOpen(false)}
              >
                <Button size="sm" className="w-full">
                  {t("nav_register")}
                </Button>
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
