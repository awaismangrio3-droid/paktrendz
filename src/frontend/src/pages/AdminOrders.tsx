import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Link } from "@tanstack/react-router";
import { ChevronRight, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import AdminLayout from "../components/layout/AdminLayout";
import LoadingSkeleton from "../components/ui/LoadingSkeleton";
import { formatPKR } from "../components/ui/PriceDisplay";
import { useDocumentMeta } from "../hooks/use-document-meta";
import { useOrders } from "../hooks/use-queries";
import { useTranslation } from "../hooks/use-translation";
import type { Order } from "../types";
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

const ALL_STATUSES = ["all", ...Object.values(OrderStatus)];

function statusLabel(s: string): string {
  const map: Record<string, string> = {
    all: "All Statuses",
    Confirmed: "Confirmed",
    Packed: "Packed",
    Shipped: "Shipped",
    OutForDelivery: "Out for Delivery",
    Delivered: "Delivered",
    Cancelled: "Cancelled",
  };
  return map[s] ?? s;
}

function formatDate(ts: bigint): string {
  return new Date(Number(ts / 1_000_000n)).toLocaleDateString("en-PK", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function AdminOrders() {
  useDocumentMeta("Admin – Orders", "Manage PakTrendz orders");
  const { t } = useTranslation();
  const { listAllOrders } = useOrders();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "all">("all");
  const listRef = useRef(listAllOrders);
  listRef.current = listAllOrders;

  useEffect(() => {
    const fn = listRef.current;
    fn(0n, 100n)
      .then(setOrders)
      .catch(() => setOrders([]))
      .finally(() => setIsLoading(false));
  }, []);

  const filtered = orders.filter((o) => {
    const matchSearch =
      !search ||
      String(o.id).includes(search) ||
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o.customerPhone.includes(search);
    const matchStatus = statusFilter === "all" || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <AdminLayout>
      <div className="px-4 sm:px-6 py-6 space-y-5">
        <h1 className="text-xl font-bold text-foreground">
          {t("admin_orders")}
        </h1>

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute start-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
            <Input
              className="ps-9 max-w-xs text-sm h-9"
              placeholder="Search by ID, name or phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              data-ocid="admin-orders-search"
            />
          </div>
          <Select
            value={statusFilter}
            onValueChange={(v) => setStatusFilter(v as OrderStatus | "all")}
          >
            <SelectTrigger
              className="w-48 h-9 text-sm"
              data-ocid="admin-orders-status-filter"
            >
              <SelectValue placeholder={t("admin_filter_status")} />
            </SelectTrigger>
            <SelectContent>
              {ALL_STATUSES.map((s) => (
                <SelectItem key={s} value={s}>
                  {statusLabel(s)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Count */}
        {!isLoading && (
          <p className="text-xs text-muted-foreground">
            {filtered.length} of {orders.length} orders
          </p>
        )}

        {/* Table */}
        {isLoading ? (
          <LoadingSkeleton variant="list" count={5} />
        ) : (
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="hidden sm:grid grid-cols-[1fr_2fr_1.5fr_1fr_1fr_auto] text-xs font-semibold uppercase tracking-wide text-muted-foreground bg-muted/50 px-4 py-3 gap-2">
              <span>{t("admin_order_id")}</span>
              <span>{t("admin_customer_name")}</span>
              <span>{t("admin_order_date")}</span>
              <span>{t("admin_order_status")}</span>
              <span className="text-end">{t("admin_order_total")}</span>
              <span />
            </div>
            <div className="divide-y divide-border">
              {filtered.length === 0 ? (
                <p className="px-4 py-12 text-center text-sm text-muted-foreground">
                  {t("admin_no_orders")}
                </p>
              ) : (
                filtered.map((order) => (
                  <div
                    key={String(order.id)}
                    data-ocid="admin-order-row"
                    className="flex sm:grid sm:grid-cols-[1fr_2fr_1.5fr_1fr_1fr_auto] items-center gap-2 px-4 py-3.5 hover:bg-muted/30 transition-colors"
                  >
                    <span className="text-sm font-mono text-muted-foreground shrink-0">
                      #{String(order.id)}
                    </span>
                    <div className="flex-1 min-w-0 sm:min-w-auto">
                      <p className="text-sm font-medium text-foreground truncate">
                        {order.customerName}
                      </p>
                      <p className="text-xs text-muted-foreground sm:hidden">
                        {formatPKR(order.totalAmount)}
                      </p>
                    </div>
                    <span className="hidden sm:block text-sm text-muted-foreground">
                      {formatDate(order.createdAt)}
                    </span>
                    <Badge
                      className={`text-xs shrink-0 border-0 ${statusColors[order.status]}`}
                    >
                      {statusLabel(order.status)}
                    </Badge>
                    <span className="hidden sm:block text-sm font-semibold text-foreground text-end">
                      {formatPKR(order.totalAmount)}
                    </span>
                    <Link
                      to="/admin/orders/$orderId"
                      params={{ orderId: String(order.id) }}
                      data-ocid="admin-view-order-btn"
                    >
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 w-7 p-0 rounded-full"
                        aria-label="View order"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
