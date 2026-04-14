import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import {
  CheckCircle2,
  MapPin,
  MessageCircle,
  Package,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useDocumentMeta } from "../hooks/use-document-meta";
import { useOrders } from "../hooks/use-queries";
import { useTranslation } from "../hooks/use-translation";
import type { Order } from "../types";

function formatPKR(amount: bigint | number): string {
  const num = typeof amount === "bigint" ? Number(amount) : amount;
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(num);
}

function formatDate(timestamp: bigint): string {
  const ms = Number(timestamp) / 1_000_000;
  return new Intl.DateTimeFormat("en-PK", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(ms));
}

function getEstimatedDelivery(): string {
  const d = new Date();
  d.setDate(d.getDate() + 4);
  return new Intl.DateTimeFormat("en-PK", { dateStyle: "long" }).format(d);
}

const WHATSAPP_NUMBER = "923001234567";

export default function OrderConfirmation() {
  const { t } = useTranslation();
  const { orderId } = useParams({ from: "/order-confirmation/$orderId" });
  useDocumentMeta(
    "Order Confirmed!",
    "Your PakTrendz order has been placed successfully",
  );

  const { getOrder } = useOrders();
  const getOrderRef = useRef(getOrder);
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!orderId) return;
    let cancelled = false;
    setLoading(true);
    getOrderRef
      .current(BigInt(orderId))
      .then((o) => {
        if (!cancelled) setOrder(o);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [orderId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-muted/20 flex items-center justify-center">
        <div className="w-full max-w-xl mx-auto px-4 py-16 space-y-4">
          <Skeleton className="h-24 w-24 rounded-full mx-auto" />
          <Skeleton className="h-8 w-64 mx-auto" />
          <Skeleton className="h-4 w-48 mx-auto" />
          <Skeleton className="h-64 w-full rounded-2xl mt-8" />
        </div>
      </div>
    );
  }

  const whatsappMsg = order
    ? `Hello! I just placed order #${String(order.id)} on PakTrendz. Can you confirm my order status?`
    : "Hello! I just placed an order on PakTrendz. Can you help me?";
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMsg)}`;

  return (
    <div className="min-h-screen bg-muted/20">
      {/* Success banner */}
      <div className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 md:px-8 py-10 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 border-4 border-primary/20 mb-5">
            <CheckCircle2 className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-2">
            Order Placed Successfully! 🎉
          </h1>
          <p className="text-muted-foreground text-base mb-4">
            Thank you{order ? `, ${order.customerName}` : ""}! Your order has
            been confirmed.
          </p>
          {order && (
            <Badge
              className="bg-primary/10 text-primary border border-primary/20 text-sm px-4 py-1.5"
              data-ocid="order-confirmation-id"
            >
              Order #{String(order.id)}
            </Badge>
          )}
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 md:px-8 py-8 space-y-6">
        {/* Estimated delivery */}
        <div
          className="bg-card border border-border rounded-2xl p-5 flex items-center gap-4 fade-in-up"
          data-ocid="order-confirmation-delivery"
        >
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Truck className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="font-semibold text-foreground text-sm">
              Estimated Delivery
            </p>
            <p className="text-lg font-bold text-primary mt-0.5">
              {getEstimatedDelivery()}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Standard Cash on Delivery (3–5 business days)
            </p>
          </div>
        </div>

        {/* Order items */}
        {order && (
          <>
            <div className="bg-card border border-border rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-primary" />
                <h2 className="font-display font-bold text-foreground">
                  Items Ordered ({order.items.length})
                </h2>
              </div>
              <div className="space-y-3">
                {order.items.map((item, idx) => (
                  <div
                    key={`${String(item.productId)}-${idx}`}
                    className="flex gap-3 items-center py-2 border-b border-border last:border-0"
                  >
                    <div className="w-14 h-14 rounded-xl overflow-hidden bg-muted border border-border flex-shrink-0">
                      <img
                        src={
                          item.productImage || "/assets/images/placeholder.svg"
                        }
                        alt={item.productName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground line-clamp-1">
                        {item.productName}
                      </p>
                      {item.variantDesc && (
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {item.variantDesc}
                        </p>
                      )}
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {formatPKR(item.unitPrice)} × {Number(item.quantity)}
                      </p>
                    </div>
                    <p className="text-sm font-bold text-foreground flex-shrink-0">
                      {formatPKR(item.totalPrice)}
                    </p>
                  </div>
                ))}
              </div>
              <Separator />
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span className="font-medium text-foreground">
                    {formatPKR(order.subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span
                    className={
                      Number(order.shippingFee) === 0
                        ? "font-semibold text-primary"
                        : "font-medium text-foreground"
                    }
                  >
                    {Number(order.shippingFee) === 0
                      ? "FREE"
                      : formatPKR(order.shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-base text-foreground border-t border-border pt-2 mt-2">
                  <span>Total</span>
                  <span className="text-primary text-xl">
                    {formatPKR(order.totalAmount)}
                  </span>
                </div>
              </div>
            </div>

            {/* Delivery address */}
            <div className="bg-card border border-border rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" />
                <h2 className="font-display font-bold text-foreground">
                  Delivery Address
                </h2>
              </div>
              <div className="text-sm text-muted-foreground space-y-0.5">
                <p className="font-semibold text-foreground">
                  {order.shippingAddress.fullName}
                </p>
                <p>{order.shippingAddress.phone}</p>
                <p>{order.shippingAddress.addressLine1}</p>
                {order.shippingAddress.addressLine2 && (
                  <p>{order.shippingAddress.addressLine2}</p>
                )}
                <p>
                  {order.shippingAddress.city}, {order.shippingAddress.province}{" "}
                  {order.shippingAddress.postalCode}
                </p>
              </div>
            </div>

            <p className="text-xs text-center text-muted-foreground">
              Order placed on {formatDate(order.createdAt)}
            </p>
          </>
        )}

        {/* Action buttons */}
        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-3"
          data-ocid="order-confirmation-actions"
        >
          {order && (
            <Link
              to="/account/orders/$orderId"
              params={{ orderId: String(order.id) }}
              className="col-span-1"
            >
              <Button
                variant="outline"
                className="w-full rounded-full gap-2"
                data-ocid="order-confirmation-track-btn"
              >
                <Truck className="w-4 h-4" />
                {t("order_track")}
              </Button>
            </Link>
          )}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-1"
          >
            <Button
              variant="outline"
              className="w-full rounded-full gap-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366]/10"
              data-ocid="order-confirmation-whatsapp-btn"
            >
              <MessageCircle className="w-4 h-4" />
              {t("whatsapp_chat")}
            </Button>
          </a>
          <Link to="/products" className="col-span-1">
            <Button
              className="w-full rounded-full gap-2"
              data-ocid="order-confirmation-shop-btn"
            >
              <ShoppingBag className="w-4 h-4" />
              Continue Shopping
            </Button>
          </Link>
        </div>

        {/* Trust badges */}
        <div className="bg-card border border-border rounded-2xl px-5 py-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            {[
              { icon: "🔒", title: "Secure Order", desc: "Your data is safe" },
              { icon: "🚚", title: "Fast Delivery", desc: "3–5 business days" },
              { icon: "↩️", title: "Easy Returns", desc: "7-day return policy" },
            ].map((badge) => (
              <div key={badge.title} className="space-y-1">
                <p className="text-2xl">{badge.icon}</p>
                <p className="text-xs font-semibold text-foreground">
                  {badge.title}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {badge.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
