import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  MapPin,
  Phone,
  User,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import AdminLayout from "../components/layout/AdminLayout";
import LoadingSkeleton from "../components/ui/LoadingSkeleton";
import { formatPKR } from "../components/ui/PriceDisplay";
import { useDocumentMeta } from "../hooks/use-document-meta";
import { useOrders } from "../hooks/use-queries";
import { useTranslation } from "../hooks/use-translation";
import type { Order } from "../types";
import { OrderStatus } from "../types";

const STATUS_FLOW: OrderStatus[] = [
  OrderStatus.Confirmed,
  OrderStatus.Packed,
  OrderStatus.Shipped,
  OrderStatus.OutForDelivery,
  OrderStatus.Delivered,
];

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

function statusLabel(s: OrderStatus): string {
  const map: Record<OrderStatus, string> = {
    [OrderStatus.Confirmed]: "Confirmed",
    [OrderStatus.Packed]: "Packed",
    [OrderStatus.Shipped]: "Shipped",
    [OrderStatus.OutForDelivery]: "Out for Delivery",
    [OrderStatus.Delivered]: "Delivered",
    [OrderStatus.Cancelled]: "Cancelled",
  };
  return map[s] ?? s;
}

function formatDate(ts: bigint): string {
  return new Date(Number(ts / 1_000_000n)).toLocaleString("en-PK", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function AdminOrderDetail() {
  const { orderId } = useParams({ from: "/admin/orders/$orderId" });
  useDocumentMeta(`Admin – Order #${orderId}`, "Order detail");
  const { t } = useTranslation();
  const { getOrder, updateOrderStatus } = useOrders();

  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<OrderStatus | "">("");
  const [adminNote, setAdminNote] = useState("");

  const getOrderRef = useRef(getOrder);
  const updateRef = useRef(updateOrderStatus);
  getOrderRef.current = getOrder;
  updateRef.current = updateOrderStatus;

  useEffect(() => {
    getOrderRef
      .current(BigInt(orderId))
      .then((o) => {
        setOrder(o);
        if (o) setSelectedStatus(o.status);
      })
      .catch(() => setOrder(null))
      .finally(() => setIsLoading(false));
  }, [orderId]);

  async function handleStatusUpdate() {
    if (!order || !selectedStatus || selectedStatus === order.status) return;
    setIsUpdating(true);
    try {
      const updated = await updateRef.current({
        orderId: order.id,
        status: selectedStatus,
        note:
          adminNote.trim() ||
          `Status updated to ${statusLabel(selectedStatus)}`,
      });
      if (updated) {
        setOrder(updated);
        setAdminNote("");
        toast.success("Order status updated");
      }
    } catch {
      toast.error("Failed to update status");
    } finally {
      setIsUpdating(false);
    }
  }

  return (
    <AdminLayout>
      <div className="px-4 sm:px-6 py-6 space-y-5 max-w-3xl">
        {/* Back */}
        <Link
          to="/admin/orders"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          data-ocid="admin-back-orders"
        >
          <ArrowLeft className="w-4 h-4" />
          {t("admin_back_to_orders")}
        </Link>

        {isLoading ? (
          <LoadingSkeleton variant="detail" />
        ) : !order ? (
          <div className="py-16 text-center">
            <p className="text-muted-foreground">Order not found</p>
          </div>
        ) : (
          <>
            {/* Title */}
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <h1 className="text-xl font-bold text-foreground">
                  Order #{String(order.id)}
                </h1>
                <p className="text-sm text-muted-foreground mt-0.5">
                  {formatDate(order.createdAt)}
                </p>
              </div>
              <Badge
                className={`text-sm px-3 py-1 border-0 ${statusColors[order.status]}`}
              >
                {statusLabel(order.status)}
              </Badge>
            </div>

            {/* Status Timeline */}
            <section className="bg-card rounded-xl border border-border p-5">
              <h2 className="font-semibold text-foreground mb-4">
                Order Progress
              </h2>
              <div className="flex items-center gap-0.5">
                {STATUS_FLOW.map((s, i) => {
                  const idx = STATUS_FLOW.indexOf(order.status);
                  const done = i <= idx;
                  const isLast = i === STATUS_FLOW.length - 1;
                  return (
                    <div
                      key={s}
                      className={`flex items-center ${!isLast ? "flex-1" : ""}`}
                    >
                      <div className="flex flex-col items-center gap-1">
                        {done ? (
                          <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                        ) : (
                          <Circle className="w-5 h-5 text-border shrink-0" />
                        )}
                        <span
                          className={`text-[10px] text-center leading-tight ${done ? "text-primary font-medium" : "text-muted-foreground"}`}
                        >
                          {statusLabel(s)}
                        </span>
                      </div>
                      {!isLast && (
                        <div
                          className={`h-0.5 flex-1 mx-1 mb-4 rounded-full ${done && i < idx ? "bg-primary" : "bg-border"}`}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Customer Info */}
              <section className="bg-card rounded-xl border border-border p-5 space-y-3">
                <h2 className="font-semibold text-foreground">Customer Info</h2>
                <div className="flex items-center gap-2 text-sm">
                  <User className="w-4 h-4 text-muted-foreground shrink-0" />
                  <span className="text-foreground">{order.customerName}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-muted-foreground shrink-0" />
                  <span className="text-foreground">{order.customerPhone}</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                  <div className="text-foreground">
                    <p>{order.shippingAddress.addressLine1}</p>
                    {order.shippingAddress.addressLine2 && (
                      <p>{order.shippingAddress.addressLine2}</p>
                    )}
                    <p>
                      {order.shippingAddress.city},{" "}
                      {order.shippingAddress.province}
                    </p>
                  </div>
                </div>
                {order.customerEmail && (
                  <p className="text-xs text-muted-foreground">
                    {order.customerEmail}
                  </p>
                )}
              </section>

              {/* Order Summary */}
              <section className="bg-card rounded-xl border border-border p-5 space-y-3">
                <h2 className="font-semibold text-foreground">Order Summary</h2>
                <div className="space-y-2">
                  {order.items.map((item) => (
                    <div
                      key={`${String(item.productId)}-${String(item.variantId ?? "")}`}
                      className="flex items-center gap-2"
                    >
                      <img
                        src={
                          item.productImage || "/assets/images/placeholder.svg"
                        }
                        alt={item.productName}
                        className="w-8 h-8 rounded object-cover bg-muted shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-foreground truncate">
                          {item.productName}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          × {String(item.quantity)}
                          {item.variantDesc && ` • ${item.variantDesc}`}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-foreground shrink-0">
                        {formatPKR(item.totalPrice)}
                      </span>
                    </div>
                  ))}
                </div>
                <Separator />
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>{formatPKR(order.subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span>
                      {Number(order.shippingFee) === 0
                        ? "Free"
                        : formatPKR(order.shippingFee)}
                    </span>
                  </div>
                  <div className="flex justify-between font-bold text-foreground text-base">
                    <span>Total</span>
                    <span>{formatPKR(order.totalAmount)}</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Payment: {order.paymentMethod}
                </p>
              </section>
            </div>

            {/* Update Status */}
            <section
              className="bg-card rounded-xl border border-border p-5 space-y-4"
              data-ocid="admin-update-status-section"
            >
              <h2 className="font-semibold text-foreground">
                {t("admin_update_status")}
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                <Select
                  value={selectedStatus}
                  onValueChange={(v) => setSelectedStatus(v as OrderStatus)}
                >
                  <SelectTrigger data-ocid="admin-status-select">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.values(OrderStatus).map((s) => (
                      <SelectItem key={s} value={s}>
                        {statusLabel(s)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button
                  className="rounded-full"
                  disabled={
                    isUpdating ||
                    !selectedStatus ||
                    selectedStatus === order.status
                  }
                  onClick={handleStatusUpdate}
                  data-ocid="admin-status-update-btn"
                >
                  {isUpdating ? "Updating..." : t("admin_update_status")}
                </Button>
              </div>
              <div className="space-y-1.5">
                <p className="text-sm font-medium text-foreground">
                  {t("admin_order_notes")}
                </p>
                <Textarea
                  rows={2}
                  placeholder="Add a note for this status update..."
                  value={adminNote}
                  onChange={(e) => setAdminNote(e.target.value)}
                  data-ocid="admin-order-note-input"
                />
              </div>
            </section>

            {/* Tracking Timeline */}
            {order.trackingTimeline.length > 0 && (
              <section className="bg-card rounded-xl border border-border p-5">
                <h2 className="font-semibold text-foreground mb-4">History</h2>
                <div className="space-y-3">
                  {[...order.trackingTimeline].reverse().map((event) => (
                    <div
                      key={`${event.status}-${String(event.timestamp)}`}
                      className="flex items-start gap-3 text-sm"
                    >
                      <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" />
                      <div className="flex-1">
                        <p className="font-medium text-foreground">
                          {statusLabel(event.status)}
                        </p>
                        {event.note && (
                          <p className="text-muted-foreground text-xs">
                            {event.note}
                          </p>
                        )}
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {formatDate(event.timestamp)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </AdminLayout>
  );
}
