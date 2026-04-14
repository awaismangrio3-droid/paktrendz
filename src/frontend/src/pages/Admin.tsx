import { Badge } from "@/components/ui/badge";
import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Package,
  ShoppingBag,
  TrendingUp,
  Users,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import AdminLayout from "../components/layout/AdminLayout";
import { formatPKR } from "../components/ui/PriceDisplay";
import { useDocumentMeta } from "../hooks/use-document-meta";
import { useAuth, useListProducts, useOrders } from "../hooks/use-queries";
import { useTranslation } from "../hooks/use-translation";
import type { Order, PublicUser } from "../types";
import { OrderStatus } from "../types";

const statusColors: Record<OrderStatus, string> = {
  [OrderStatus.Confirmed]: "bg-blue-500/10 text-blue-700 dark:text-blue-400",
  [OrderStatus.Packed]: "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400",
  [OrderStatus.Shipped]:
    "bg-purple-500/10 text-purple-700 dark:text-purple-400",
  [OrderStatus.OutForDelivery]:
    "bg-orange-500/10 text-orange-700 dark:text-orange-400",
  [OrderStatus.Delivered]: "bg-green-500/10 text-green-700 dark:text-green-400",
  [OrderStatus.Cancelled]: "bg-destructive/10 text-destructive",
};

function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  color,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  sub?: string;
  color: string;
}) {
  return (
    <div className="bg-card rounded-xl border border-border p-5">
      <div className="flex items-start justify-between mb-3">
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}
        >
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <p className="text-2xl font-bold text-foreground">{value}</p>
      <p className="text-sm font-medium text-foreground mt-0.5">{label}</p>
      {sub && <p className="text-xs text-muted-foreground mt-1">{sub}</p>}
    </div>
  );
}

export default function Admin() {
  useDocumentMeta("Admin Dashboard", "PakTrendz admin panel");
  const { t } = useTranslation();
  const { listAllOrders } = useOrders();
  const { listAllUsers } = useAuth();
  const { listProducts } = useListProducts();
  const [orders, setOrders] = useState<Order[]>([]);
  const [customers, setCustomers] = useState<PublicUser[]>([]);
  const [productCount, setProductCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const ordersRef = useRef(listAllOrders);
  const usersRef = useRef(listAllUsers);
  const productsRef = useRef(listProducts);
  ordersRef.current = listAllOrders;
  usersRef.current = listAllUsers;
  productsRef.current = listProducts;

  useEffect(() => {
    Promise.all([
      ordersRef.current(0n, 50n),
      usersRef.current(0n, 50n),
      productsRef.current(null, 0n, 200n),
    ])
      .then(([o, u, p]) => {
        setOrders(o);
        setCustomers(u);
        setProductCount(p.length);
      })
      .catch(() => {})
      .finally(() => setIsLoading(false));
  }, []);

  const totalRevenue = orders.reduce(
    (sum, o) =>
      sum + (o.status !== OrderStatus.Cancelled ? Number(o.totalAmount) : 0),
    0,
  );
  const recentOrders = orders.slice(0, 5);
  const recentCustomers = customers.slice(0, 5);

  return (
    <AdminLayout>
      <div className="px-4 sm:px-6 py-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {t("admin_overview")}
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Welcome back — here's what's happening today
          </p>
        </div>

        {/* Stats */}
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bg-card rounded-xl border border-border p-5 h-28 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div
            className="grid grid-cols-2 sm:grid-cols-4 gap-4"
            data-ocid="admin-stats-grid"
          >
            <StatCard
              icon={TrendingUp}
              label={t("admin_total_sales")}
              value={formatPKR(totalRevenue)}
              color="bg-primary/10 text-primary"
            />
            <StatCard
              icon={ShoppingBag}
              label={t("admin_total_orders")}
              value={String(orders.length)}
              color="bg-secondary/10 text-secondary-foreground"
            />
            <StatCard
              icon={Users}
              label={t("admin_total_customers")}
              value={String(customers.length)}
              color="bg-accent/20 text-accent-foreground"
            />
            <StatCard
              icon={Package}
              label={t("admin_total_products")}
              value={String(productCount)}
              color="bg-muted text-muted-foreground"
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Orders */}
          <section className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <h2 className="font-semibold text-foreground">
                {t("admin_recent_orders")}
              </h2>
              <Link
                to="/admin/orders"
                className="text-xs text-primary hover:underline flex items-center gap-1"
                data-ocid="admin-view-all-orders"
              >
                View all <ArrowUpRight className="w-3 h-3" />
              </Link>
            </div>
            {isLoading ? (
              <div className="divide-y divide-border">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex gap-3 px-5 py-3 animate-pulse">
                    <div className="flex-1 h-4 bg-muted rounded" />
                    <div className="w-16 h-4 bg-muted rounded" />
                  </div>
                ))}
              </div>
            ) : recentOrders.length === 0 ? (
              <p className="px-5 py-8 text-center text-sm text-muted-foreground">
                {t("admin_no_orders")}
              </p>
            ) : (
              <div className="divide-y divide-border">
                {recentOrders.map((order) => (
                  <Link
                    key={String(order.id)}
                    to="/admin/orders/$orderId"
                    params={{ orderId: String(order.id) }}
                    className="flex items-center gap-3 px-5 py-3 hover:bg-muted/50 transition-colors"
                    data-ocid="admin-recent-order-row"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        #{String(order.id)} — {order.customerName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatPKR(order.totalAmount)}
                      </p>
                    </div>
                    <Badge
                      className={`text-xs shrink-0 border-0 ${statusColors[order.status]}`}
                    >
                      {order.status}
                    </Badge>
                  </Link>
                ))}
              </div>
            )}
          </section>

          {/* Recent Customers */}
          <section className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <h2 className="font-semibold text-foreground">
                {t("admin_recent_customers")}
              </h2>
              <Link
                to="/admin/customers"
                className="text-xs text-primary hover:underline flex items-center gap-1"
                data-ocid="admin-view-all-customers"
              >
                View all <ArrowUpRight className="w-3 h-3" />
              </Link>
            </div>
            {isLoading ? (
              <div className="divide-y divide-border">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex gap-3 px-5 py-3 animate-pulse">
                    <div className="w-8 h-8 rounded-full bg-muted shrink-0" />
                    <div className="flex-1 h-4 bg-muted rounded" />
                  </div>
                ))}
              </div>
            ) : recentCustomers.length === 0 ? (
              <p className="px-5 py-8 text-center text-sm text-muted-foreground">
                {t("admin_no_customers")}
              </p>
            ) : (
              <div className="divide-y divide-border">
                {recentCustomers.map((customer) => (
                  <div
                    key={customer.id.toText()}
                    className="flex items-center gap-3 px-5 py-3"
                    data-ocid="admin-recent-customer-row"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary shrink-0">
                      {customer.name?.[0]?.toUpperCase() ?? "?"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {customer.name}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {customer.email}
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground shrink-0">
                      {customer.orderIds.length} orders
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </AdminLayout>
  );
}
