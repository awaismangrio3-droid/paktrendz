import { Separator } from "@/components/ui/separator";
import { Link } from "@tanstack/react-router";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useTranslation } from "../../hooks/use-translation";
import { Category } from "../../types";

const quickLinks = [
  { labelKey: "nav_home", to: "/" },
  { labelKey: "nav_products", to: "/products" },
  { labelKey: "footer_about", to: "/" },
  { labelKey: "nav_orders", to: "/account/orders" },
  { labelKey: "footer_contact_us", to: "/" },
  { labelKey: "footer_blog", to: "/" },
] as const;

const categoryLinks = [
  { key: "cat_fashion", cat: Category.Fashion },
  { key: "cat_electronics", cat: Category.Electronics },
  { key: "cat_home", cat: Category.HomeAndLiving },
  { key: "cat_beauty", cat: Category.Beauty },
  { key: "cat_kids", cat: Category.Kids },
  { key: "cat_sports", cat: Category.Sports },
] as const;

const supportLinks = [
  { labelKey: "footer_faq", to: "/" },
  { labelKey: "footer_returns", to: "/" },
  { labelKey: "footer_track", to: "/account/orders" },
] as const;

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border mt-auto">
      {/* Trust badges */}
      <div className="bg-primary/5 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                icon: "🚚",
                title: t("hero_trust_delivery"),
                sub: "2–5 business days",
              },
              {
                icon: "💳",
                title: t("hero_trust_cod"),
                sub: "Pay when you receive",
              },
              {
                icon: "🔄",
                title: t("hero_trust_returns"),
                sub: "7-day hassle-free returns",
              },
              {
                icon: "🔒",
                title: "Secure Shopping",
                sub: "SSL-protected checkout",
              },
            ].map((badge) => (
              <div key={badge.title} className="flex items-center gap-3">
                <span className="text-2xl">{badge.icon}</span>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {badge.title}
                  </p>
                  <p className="text-xs text-muted-foreground">{badge.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand column */}
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-bold text-foreground font-display">
                Pak<span className="text-secondary">Trendz</span>
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                {t("footer_tagline")}
              </p>
            </div>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 flex-shrink-0 text-primary" />
                <span>Lahore, Punjab, Pakistan</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 flex-shrink-0 text-primary" />
                <a
                  href="tel:+923001234567"
                  className="hover:text-foreground transition-colors"
                >
                  +92 300 1234567
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 flex-shrink-0 text-primary" />
                <a
                  href="mailto:support@paktrendz.pk"
                  className="hover:text-foreground transition-colors"
                >
                  support@paktrendz.pk
                </a>
              </div>
            </div>
            {/* Social */}
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-smooth"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-smooth"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-smooth"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/923001234567"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-green-600 hover:text-white transition-smooth"
              >
                <FaWhatsapp className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
              {t("footer_quick_links")}
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.to + link.labelKey}>
                  <Link
                    to={link.to}
                    className="text-sm text-muted-foreground hover:text-foreground hover:translate-x-1 transition-all inline-block"
                  >
                    {t(link.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
              {t("footer_categories")}
            </h4>
            <ul className="space-y-2">
              {categoryLinks.map((item) => (
                <li key={item.cat}>
                  <Link
                    to="/products"
                    search={{ category: item.cat } as Record<string, string>}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {t(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Payment & Support */}
          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
                {t("footer_payment_title")}
              </h4>
              <div className="flex flex-wrap gap-2">
                {[
                  {
                    label: "COD",
                    bg: "bg-primary/10 text-primary border-primary/20",
                  },
                  {
                    label: "JazzCash",
                    bg: "bg-[hsl(var(--accent)/0.15)] text-accent-foreground border-border",
                  },
                  {
                    label: "EasyPaisa",
                    bg: "bg-emerald-500/10 text-foreground border-border",
                  },
                  {
                    label: "Card",
                    bg: "bg-muted text-muted-foreground border-border",
                  },
                ].map((p) => (
                  <span
                    key={p.label}
                    className={`text-xs font-medium px-2.5 py-1 rounded-md border ${p.bg}`}
                  >
                    {p.label}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
                {t("footer_support")}
              </h4>
              <ul className="space-y-2">
                {supportLinks.map((link) => (
                  <li key={link.to + link.labelKey}>
                    <Link
                      to={link.to}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {t(link.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <Separator />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>{t("footer_copyright", { year })}</p>
          <p>
            {t("footer_built_with")}{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "paktrendz.pk")}`}
              target="_blank"
              rel="noreferrer"
              className="text-primary hover:underline font-medium"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
