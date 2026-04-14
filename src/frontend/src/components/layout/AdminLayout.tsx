import { Link, useRouterState } from "@tanstack/react-router";
import {
  BarChart3,
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
} from "lucide-react";
import type { ReactNode } from "react";
import { useTranslation } from "../../hooks/use-translation";
import { useAuthStore } from "../../store";

const navItems = [
  {
    icon: LayoutDashboard,
    labelKey: "admin_dashboard" as const,
    to: "/admin",
    exact: true,
  },
  {
    icon: Package,
    labelKey: "admin_products" as const,
    to: "/admin/products",
    exact: false,
  },
  {
    icon: ShoppingBag,
    labelKey: "admin_orders" as const,
    to: "/admin/orders",
    exact: false,
  },
  {
    icon: Users,
    labelKey: "admin_customers" as const,
    to: "/admin/customers",
    exact: false,
  },
];

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const { t } = useTranslation();
  const { user, isLoggedIn } = useAuthStore();
  const location = useRouterState({ select: (s) => s.location });
  const pathname = location.pathname;

  if (!isLoggedIn || user?.role !== "Admin") {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center mx-auto mb-4">
          <BarChart3 className="w-8 h-8 text-destructive" />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2">
          {t("admin_access_denied")}
        </h1>
        <p className="text-muted-foreground mb-6">
          {t("admin_access_denied_sub")}
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center px-6 py-2.5 bg-primary text-primary-foreground rounded-full font-medium text-sm hover:bg-primary/90 transition-colors"
        >
          {t("admin_go_home")}
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex">
      {/* Sidebar */}
      <aside className="w-56 shrink-0 hidden md:flex flex-col bg-card border-e border-border">
        <div className="px-4 py-5 border-b border-border">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Admin Panel
          </p>
          <p className="text-sm font-semibold text-foreground mt-1 truncate">
            {user?.name}
          </p>
        </div>
        <nav className="flex-1 py-3 space-y-0.5 px-2" aria-label="Admin nav">
          {navItems.map(({ icon: Icon, labelKey, to, exact }) => {
            const isActive = exact
              ? pathname === to
              : pathname.startsWith(to) && !(exact && pathname !== to);
            return (
              <Link
                key={to}
                to={to}
                data-ocid={`admin-sidebar-${labelKey}`}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {t(labelKey)}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Mobile top nav */}
      <div className="md:hidden fixed bottom-0 start-0 end-0 z-50 bg-card border-t border-border flex items-center justify-around px-2 py-1.5">
        {navItems.map(({ icon: Icon, labelKey, to, exact }) => {
          const isActive = exact
            ? pathname === to
            : pathname.startsWith(to) && !(exact && pathname !== to);
          return (
            <Link
              key={to}
              to={to}
              className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-colors ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{t(labelKey)}</span>
            </Link>
          );
        })}
      </div>

      {/* Main content */}
      <main className="flex-1 min-w-0 overflow-auto pb-20 md:pb-0">
        {children}
      </main>
    </div>
  );
}
