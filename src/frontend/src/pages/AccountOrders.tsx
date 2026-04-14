import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Package } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import EmptyState from "../components/ui/EmptyState";
import LoadingSkeleton from "../components/ui/LoadingSkeleton";
import { formatPKR } from "../components/ui/PriceDisplay";
import { useDocumentMeta } from "../hooks/use-document-meta";
import { useOrders } from "../hooks/use-queries";
import { useTranslation } from "../hooks/use-translation";
import type { TranslationKey } from "../locales/en";
import { useAuthStore } from "../store";
import type { Order } from "../types";
import { OrderStatus } from "../types";

const statusConfig: Record<OrderStatus, { label: string; classes: string }> = {
  [OrderStatus.Confirmed]: {
    label: "Confirmed",
    classes:
      "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800",
  },
  [OrderStatus.Packed]: {
    label: "Packed",
    classes:
      "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border-amber-200 dark:border-amber-800",
  },
  [OrderStatus.Shipped]: {
    label: "Shipped",
    classes:
      "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 border-purple-200 dark:border-purple-800",
  },
  [OrderStatus.OutForDelivery]: {
    label: "Out for Delivery",
    classes:
      "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 border-orange-200 dark:border-orange-800",
  },
  [OrderStatus.Delivered]: {
    label: "Delivered",
    classes:
      "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800",
  },
  [OrderStatus.Cancelled]: {
    label: "Cancelled",
    classes:
      "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800",
  },
};

const PAGE_SIZE = 8;

function OrderCard({
  order,
  t,
}: { order: Order; t: (key: TranslationKey) => string }) {
  const status = statusConfig[order.status];
  const itemCount = Number(order.items.reduce((s, i) => s + i.quantity, 0n));
  const date = new Date(Number(order.createdAt) / 1_000_000).toLocaleDateString(
    "en-PK",
    {
      year: "numeric",
      month: "short",
      day: "numeric",
    },
  );

  return (
    <div
      data-ocid="order-row"
      className="bg-card rounded-xl border border-border p-5 hover:shadow-sm transition-smooth"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <p className="font-semibold text-foreground">
            {t("order_number")} #{String(order.id)}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">{date}</p>
        </div>
        <Badge
          className={`text-xs font-medium border ${status.classes}`}
          variant="outline"
        >
          {status.label}
        </Badge>
      </div>

      {/* First item preview */}
      {order.items[0] && (
        <div className="flex items-center gap-3 mb-3 py-2 border-y border-border/50">
          <img
            src={
              order.items[0].productImage || "/assets/images/placeholder.svg"
            }
            alt={order.items[0].productName}
            className="w-10 h-10 rounded-lg object-cover bg-muted flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm text-foreground truncate font-medium">
              {order.items[0].productName}
            </p>
            {order.items.length > 1 && (
              <p className="text-xs text-muted-foreground">
                +{order.items.length - 1} more item
                {order.items.length - 1 > 1 ? "s" : ""}
              </p>
            )}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {itemCount} item{itemCount !== 1 ? "s" : ""}
        </p>
        <p className="font-bold text-foreground text-base">
          {formatPKR(order.totalAmount)}
        </p>
      </div>

      <div className="mt-3 flex justify-end">
        <Link
          to="/account/orders/$orderId"
          params={{ orderId: String(order.id) }}
        >
          <Button
            variant="outline"
            size="sm"
            className="rounded-full text-xs h-8 px-4"
            data-ocid="view-order-btn"
          >
            {t("order_track")}
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default function AccountOrders() {
  const { t } = useTranslation();
  useDocumentMeta(t("orders_title"), "View your PakTrendz order history");
  const { isLoggedIn } = useAuthStore();
  const navigate = useNavigate();
  const { getMyOrders } = useOrders();
  const getOrdersRef = useRef(getMyOrders);
  getOrdersRef.current = getMyOrders;

  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(0);

  useEffect(() => {
    if (!isLoggedIn) {
      setIsLoading(false);
      return;
    }
    getOrdersRef
      .current()
      .then(setOrders)
      .catch(() => setOrders([]))
      .finally(() => setIsLoading(false));
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return (
      <EmptyState
        icon={<Package />}
        title="Please sign in"
        description="Sign in to view your order history"
        action={{
          label: t("nav_login"),
          onClick: () => void navigate({ to: "/login" }),
        }}
      />
    );
  }

  const totalPages = Math.ceil(orders.length / PAGE_SIZE);
  const pageOrders = orders.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Link to="/account">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full w-8 h-8"
            aria-label="Back"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <h1 className="text-2xl font-bold text-foreground">
          {t("orders_title")}
        </h1>
        {orders.length > 0 && (
          <span className="text-sm text-muted-foreground ms-auto">
            {orders.length} order{orders.length !== 1 ? "s" : ""}
          </span>
        )}
      </div>

      {isLoading ? (
        <LoadingSkeleton variant="list" count={4} />
      ) : orders.length === 0 ? (
        <EmptyState
          icon={<Package className="w-10 h-10 text-muted-foreground" />}
          title={t("orders_empty")}
          description={t("orders_empty_sub")}
          action={{
            label: "Start Shopping",
            onClick: () => void navigate({ to: "/products" }),
          }}
        />
      ) : (
        <>
          <div className="space-y-4">
            {pageOrders.map((order) => (
              <OrderCard key={String(order.id)} order={order} t={t} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              <Button
                variant="outline"
                size="sm"
                className="rounded-full"
                disabled={page === 0}
                onClick={() => setPage((p) => p - 1)}
                data-ocid="orders-prev-page"
              >
                Previous
              </Button>
              <span className="text-sm text-muted-foreground px-2">
                {page + 1} / {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                className="rounded-full"
                disabled={page >= totalPages - 1}
                onClick={() => setPage((p) => p + 1)}
                data-ocid="orders-next-page"
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
