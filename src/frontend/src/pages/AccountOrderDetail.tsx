import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Clock,
  MapPin,
  Package,
  Truck,
  Wallet,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import LoadingSkeleton from "../components/ui/LoadingSkeleton";
import { formatPKR } from "../components/ui/PriceDisplay";
import { useDocumentMeta } from "../hooks/use-document-meta";
import { useOrders } from "../hooks/use-queries";
import { useTranslation } from "../hooks/use-translation";
import type { Order } from "../types";
import { OrderStatus, PaymentMethod } from "../types";

const TIMELINE: { status: OrderStatus; label: string; icon: typeof Package }[] =
  [
    { status: OrderStatus.Confirmed, label: "Confirmed", icon: CheckCircle2 },
    { status: OrderStatus.Packed, label: "Packed", icon: Package },
    { status: OrderStatus.Shipped, label: "Shipped", icon: Truck },
    {
      status: OrderStatus.OutForDelivery,
      label: "Out for Delivery",
      icon: Truck,
    },
    { status: OrderStatus.Delivered, label: "Delivered", icon: CheckCircle2 },
  ];

const statusBadgeClasses: Record<OrderStatus, string> = {
  [OrderStatus.Confirmed]:
    "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  [OrderStatus.Packed]:
    "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  [OrderStatus.Shipped]:
    "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  [OrderStatus.OutForDelivery]:
    "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
  [OrderStatus.Delivered]:
    "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  [OrderStatus.Cancelled]:
    "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400",
};

const paymentLabels: Record<PaymentMethod, string> = {
  [PaymentMethod.CashOnDelivery]: "Cash on Delivery",
  [PaymentMethod.JazzCash]: "JazzCash",
  [PaymentMethod.EasyPaisa]: "EasyPaisa",
  [PaymentMethod.Card]: "Credit / Debit Card",
  [PaymentMethod.BankTransfer]: "Bank Transfer",
};

export default function AccountOrderDetail() {
  const { orderId } = useParams({ from: "/account/orders/$orderId" });
  const { t } = useTranslation();
  useDocumentMeta(`Order #${orderId}`, "Track your PakTrendz order");

  const { getOrder } = useOrders();
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const getOrderRef = useRef(getOrder);
  getOrderRef.current = getOrder;

  useEffect(() => {
    getOrderRef
      .current(BigInt(orderId))
      .then(setOrder)
      .catch(() => setOrder(null))
      .finally(() => setIsLoading(false));
  }, [orderId]);

  if (isLoading) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <LoadingSkeleton variant="detail" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <p className="text-foreground font-semibold mb-1">Order not found</p>
        <p className="text-muted-foreground text-sm mb-6">
          Order #{orderId} could not be found.
        </p>
        <Link to="/account/orders">
          <Button variant="outline" className="rounded-full">
            Back to Orders
          </Button>
        </Link>
      </div>
    );
  }

  const timelineStatuses = TIMELINE.map((t) => t.status);
  const currentStep = timelineStatuses.indexOf(order.status);
  const isCancelled = order.status === OrderStatus.Cancelled;

  const orderDate = new Date(
    Number(order.createdAt) / 1_000_000,
  ).toLocaleDateString("en-PK", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-5 fade-in-up">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link to="/account/orders">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full w-8 h-8"
            aria-label="Back"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-bold text-foreground truncate">
            {t("order_number")} #{String(order.id)}
          </h1>
          <p className="text-xs text-muted-foreground">{orderDate}</p>
        </div>
        <Badge
          className={`text-xs font-medium ${statusBadgeClasses[order.status]}`}
        >
          {order.status === OrderStatus.OutForDelivery
            ? "Out for Delivery"
            : order.status}
        </Badge>
      </div>

      {/* Tracking timeline */}
      {!isCancelled && (
        <div className="bg-card rounded-xl border border-border p-5">
          <h2 className="font-semibold text-foreground mb-5 flex items-center gap-2">
            <Truck className="w-4 h-4 text-primary" />
            {t("order_tracking_timeline")}
          </h2>

          <div className="relative">
            {/* Connecting line */}
            <div className="absolute start-4 top-4 bottom-4 w-0.5 bg-border" />

            <div className="space-y-0">
              {TIMELINE.map((step, i) => {
                const isCompleted = i < currentStep;
                const isCurrent = i === currentStep;
                const isPending = i > currentStep;
                const trackingEvent = order.trackingTimeline.find(
                  (e) => e.status === step.status,
                );

                return (
                  <div
                    key={step.status}
                    className="flex items-start gap-4 relative pb-5 last:pb-0"
                  >
                    <div
                      className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-smooth ${
                        isCompleted
                          ? "bg-primary text-primary-foreground"
                          : isCurrent
                            ? "bg-primary text-primary-foreground ring-4 ring-primary/20"
                            : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : isCurrent ? (
                        <Clock className="w-4 h-4" />
                      ) : (
                        <Circle className="w-4 h-4" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0 pt-1">
                      <p
                        className={`text-sm font-medium ${
                          isPending
                            ? "text-muted-foreground"
                            : "text-foreground"
                        }`}
                      >
                        {step.label}
                        {isCurrent && (
                          <span className="ms-2 text-xs font-normal text-primary">
                            Current
                          </span>
                        )}
                      </p>
                      {trackingEvent && (
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {new Date(
                            Number(trackingEvent.timestamp) / 1_000_000,
                          ).toLocaleString("en-PK", {
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                          {trackingEvent.note && ` · ${trackingEvent.note}`}
                        </p>
                      )}
                      {!trackingEvent && !isPending && (
                        <p className="text-xs text-muted-foreground mt-0.5">
                          In progress
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Items */}
      <div className="bg-card rounded-xl border border-border p-5">
        <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <Package className="w-4 h-4 text-primary" />
          {t("order_items")} ({order.items.length})
        </h2>
        <div className="space-y-3">
          {order.items.map((item) => (
            <div
              key={`${String(item.productId)}-${String(item.variantId ?? "")}`}
              className="flex items-center gap-3"
            >
              <img
                src={item.productImage || "/assets/images/placeholder.svg"}
                alt={item.productName}
                className="w-14 h-14 rounded-lg object-cover bg-muted flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {item.productName}
                </p>
                {item.variantDesc && (
                  <p className="text-xs text-muted-foreground">
                    {item.variantDesc}
                  </p>
                )}
                <p className="text-xs text-muted-foreground">
                  Qty: {String(item.quantity)} × {formatPKR(item.unitPrice)}
                </p>
              </div>
              <p className="font-semibold text-foreground text-sm flex-shrink-0">
                {formatPKR(item.totalPrice)}
              </p>
            </div>
          ))}
        </div>

        <div className="border-t border-border mt-4 pt-4 space-y-1.5">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Subtotal</span>
            <span>{formatPKR(order.subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Shipping</span>
            <span>
              {Number(order.shippingFee) === 0
                ? "Free"
                : formatPKR(order.shippingFee)}
            </span>
          </div>
          <div className="flex justify-between font-bold text-foreground text-base pt-1 border-t border-border">
            <span>{t("cart_total")}</span>
            <span>{formatPKR(order.totalAmount)}</span>
          </div>
        </div>
      </div>

      {/* Shipping & Payment */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-card rounded-xl border border-border p-5">
          <h2 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            {t("order_shipping_address")}
          </h2>
          <address className="not-italic text-sm space-y-0.5">
            <p className="font-medium text-foreground">
              {order.shippingAddress.fullName}
            </p>
            <p className="text-muted-foreground">
              {order.shippingAddress.addressLine1}
            </p>
            {order.shippingAddress.addressLine2 && (
              <p className="text-muted-foreground">
                {order.shippingAddress.addressLine2}
              </p>
            )}
            <p className="text-muted-foreground">
              {order.shippingAddress.city}, {order.shippingAddress.province}
            </p>
            {order.shippingAddress.postalCode && (
              <p className="text-muted-foreground">
                {order.shippingAddress.postalCode}
              </p>
            )}
            <p className="text-muted-foreground">
              {order.shippingAddress.phone}
            </p>
          </address>
        </div>

        <div className="bg-card rounded-xl border border-border p-5">
          <h2 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <Wallet className="w-4 h-4 text-primary" />
            {t("order_payment_method")}
          </h2>
          <p className="text-sm font-medium text-foreground">
            {paymentLabels[order.paymentMethod]}
          </p>
          {order.notes && (
            <div className="mt-3 pt-3 border-t border-border">
              <p className="text-xs text-muted-foreground font-medium mb-1">
                {t("order_notes")}
              </p>
              <p className="text-sm text-muted-foreground">{order.notes}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
