import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Award,
  ChevronRight,
  Heart,
  LogOut,
  Package,
  Settings,
  ShoppingBag,
  User,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { formatPKR } from "../components/ui/PriceDisplay";
import { useDocumentMeta } from "../hooks/use-document-meta";
import { useOrders } from "../hooks/use-queries";
import { useTranslation } from "../hooks/use-translation";
import type { TranslationKey } from "../locales/en";
import { useAuthStore } from "../store";
import type { Order } from "../types";

const menuItems = [
  { icon: Package, labelKey: "account_orders", to: "/account/orders" },
  { icon: Heart, labelKey: "account_wishlist", to: "/account/wishlist" },
  { icon: Settings, labelKey: "account_settings", to: "/account/settings" },
] as const;

function AccountNotLoggedIn({ t }: { t: (key: TranslationKey) => string }) {
  return (
    <div className="max-w-md mx-auto px-4 py-20 text-center fade-in-up">
      <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-5">
        <User className="w-9 h-9 text-muted-foreground" />
      </div>
      <h1 className="text-2xl font-bold text-foreground mb-2">
        {t("nav_account")}
      </h1>
      <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
        Sign in to view your orders, wishlist, and profile settings.
      </p>
      <div className="flex gap-3 justify-center">
        <Link to="/login">
          <Button className="rounded-full px-6">{t("nav_login")}</Button>
        </Link>
        <Link to="/register">
          <Button variant="outline" className="rounded-full px-6">
            {t("nav_register")}
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default function Account() {
  const { t } = useTranslation();
  useDocumentMeta(t("account_title"), "Manage your PakTrendz account");
  const { user, isLoggedIn, logout } = useAuthStore();
  const navigate = useNavigate();
  const { getMyOrders } = useOrders();
  const getOrdersRef = useRef(getMyOrders);
  getOrdersRef.current = getMyOrders;

  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (!isLoggedIn) return;
    getOrdersRef
      .current()
      .then(setOrders)
      .catch(() => setOrders([]));
  }, [isLoggedIn]);

  if (!isLoggedIn) return <AccountNotLoggedIn t={t} />;

  const totalSpent = orders.reduce((sum, o) => sum + Number(o.totalAmount), 0);
  const loyaltyPoints = Math.floor(totalSpent / 100);
  const memberSince = user?.id
    ? new Date().toLocaleDateString("en-PK", { month: "long", year: "numeric" })
    : "";

  const stats = [
    {
      icon: ShoppingBag,
      label: t("account_total_orders"),
      value: String(orders.length),
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      icon: Package,
      label: t("account_total_spent"),
      value: formatPKR(totalSpent),
      color: "text-secondary-foreground",
      bg: "bg-secondary/30",
    },
    {
      icon: Award,
      label: t("account_loyalty_points"),
      value: loyaltyPoints.toLocaleString(),
      color: "text-amber-600 dark:text-amber-400",
      bg: "bg-amber-100/60 dark:bg-amber-900/20",
    },
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-5 fade-in-up">
      {/* Profile header */}
      <div className="bg-card rounded-2xl border border-border p-6 flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary flex-shrink-0">
          {user?.name?.[0]?.toUpperCase() ?? "U"}
        </div>
        <div className="min-w-0">
          <h1 className="text-xl font-bold text-foreground truncate">
            {user?.name}
          </h1>
          <p className="text-sm text-muted-foreground truncate">
            {user?.email}
          </p>
          {user?.phone && (
            <p className="text-sm text-muted-foreground">{user.phone}</p>
          )}
          {memberSince && (
            <p className="text-xs text-muted-foreground mt-0.5">
              {t("account_member_since")} {memberSince}
            </p>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {stats.map(({ icon: Icon, label, value, color, bg }) => (
          <div
            key={label}
            className="bg-card rounded-xl border border-border p-4 text-center"
          >
            <div
              className={`w-9 h-9 rounded-full ${bg} flex items-center justify-center mx-auto mb-2`}
            >
              <Icon className={`w-4 h-4 ${color}`} />
            </div>
            <p className="text-xs text-muted-foreground mb-0.5 leading-tight">
              {label}
            </p>
            <p className="font-bold text-foreground text-sm truncate">
              {value}
            </p>
          </div>
        ))}
      </div>

      {/* Navigation menu */}
      <div className="bg-card rounded-2xl border border-border divide-y divide-border overflow-hidden">
        {menuItems.map(({ icon: Icon, labelKey, to }) => (
          <Link key={to} to={to} data-ocid={`account-menu-${labelKey}`}>
            <div className="flex items-center gap-3 px-5 py-4 hover:bg-muted/50 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                <Icon className="w-4 h-4 text-muted-foreground" />
              </div>
              <span className="flex-1 text-sm font-medium text-foreground">
                {t(labelKey)}
              </span>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </div>
          </Link>
        ))}
        <button
          type="button"
          className="w-full flex items-center gap-3 px-5 py-4 hover:bg-destructive/5 transition-colors"
          onClick={() => {
            logout();
            void navigate({ to: "/" });
          }}
          data-ocid="logout-btn"
        >
          <div className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center">
            <LogOut className="w-4 h-4 text-destructive" />
          </div>
          <span className="text-sm font-medium text-destructive">
            {t("nav_logout")}
          </span>
        </button>
      </div>
    </div>
  );
}
