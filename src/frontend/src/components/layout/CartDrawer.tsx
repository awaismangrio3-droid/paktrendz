import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingCart, Trash2, X } from "lucide-react";
import { useTranslation } from "../../hooks/use-translation";
import { useCartStore } from "../../store";

const FREE_SHIPPING_THRESHOLD = 2000;
const STANDARD_SHIPPING_FEE = 150;

function formatPKR(amount: number): string {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function CartDrawer() {
  const { t } = useTranslation();
  const { items, isOpen, closeCart, removeItem, updateQty, total } =
    useCartStore();

  const subtotal = total();
  const shippingFee =
    subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const grandTotal = subtotal + shippingFee;

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md flex flex-col p-0 bg-card border-s border-border"
        data-ocid="cart-drawer"
      >
        {/* Header */}
        <SheetHeader className="px-5 py-4 border-b border-border bg-card flex-shrink-0">
          <div className="flex items-center justify-between">
            <SheetTitle className="flex items-center gap-2 text-foreground font-display text-lg">
              <ShoppingCart className="w-5 h-5 text-primary" />
              {t("cart_title")}
              {items.length > 0 && (
                <span className="text-xs bg-primary text-primary-foreground rounded-full w-5 h-5 flex items-center justify-center font-semibold">
                  {items.length}
                </span>
              )}
            </SheetTitle>
            <button
              type="button"
              aria-label="Close cart"
              onClick={closeCart}
              className="rounded-full w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </SheetHeader>

        {/* Items */}
        {items.length === 0 ? (
          <div
            className="flex-1 flex flex-col items-center justify-center gap-4 px-5 py-12 text-center"
            data-ocid="cart-empty-state"
          >
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
              <ShoppingCart className="w-9 h-9 text-muted-foreground/40" />
            </div>
            <div>
              <p className="font-semibold text-foreground text-base">
                {t("cart_empty")}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                {t("cart_empty_sub")}
              </p>
            </div>
            <Button
              variant="outline"
              className="rounded-full mt-2"
              onClick={closeCart}
            >
              {t("cart_continue")}
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 px-5">
              <div className="py-4 space-y-4">
                {items.map((item) => (
                  <div
                    key={`${item.productId}-${item.variantId ?? "default"}`}
                    className="flex gap-3 items-start"
                    data-ocid="cart-item-row"
                  >
                    {/* Image */}
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted flex-shrink-0 border border-border">
                      <img
                        src={
                          item.productImage || "/assets/images/placeholder.svg"
                        }
                        alt={item.productName}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground line-clamp-1">
                        {item.productName}
                      </p>
                      {item.variantDesc && (
                        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                          {item.variantDesc}
                        </p>
                      )}
                      <p className="text-sm font-bold text-primary mt-1">
                        {formatPKR(item.unitPrice * item.quantity)}
                      </p>

                      {/* Qty stepper */}
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex items-center border border-border rounded-full overflow-hidden">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            data-ocid="cart-qty-decrease"
                            onClick={() =>
                              updateQty(
                                item.productId,
                                item.variantId,
                                item.quantity - 1,
                              )
                            }
                            className="w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-sm font-semibold text-foreground">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            data-ocid="cart-qty-increase"
                            onClick={() =>
                              updateQty(
                                item.productId,
                                item.variantId,
                                item.quantity + 1,
                              )
                            }
                            className="w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          type="button"
                          aria-label="Remove item"
                          data-ocid="cart-item-remove"
                          onClick={() =>
                            removeItem(item.productId, item.variantId)
                          }
                          className="w-7 h-7 rounded-full flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Summary */}
            <div className="flex-shrink-0 border-t border-border px-5 py-4 bg-muted/30 space-y-3">
              {/* Free shipping nudge */}
              {shippingFee > 0 && (
                <div className="text-xs text-center text-muted-foreground bg-secondary/20 border border-secondary/30 rounded-lg px-3 py-2">
                  Add{" "}
                  <span className="font-bold text-foreground">
                    {formatPKR(FREE_SHIPPING_THRESHOLD - subtotal)}
                  </span>{" "}
                  more for{" "}
                  <span className="font-semibold text-primary">
                    FREE shipping
                  </span>
                </div>
              )}

              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>{t("cart_subtotal")}</span>
                  <span className="font-medium text-foreground">
                    {formatPKR(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>{t("cart_shipping")}</span>
                  <span
                    className={
                      shippingFee === 0
                        ? "font-semibold text-primary"
                        : "font-medium text-foreground"
                    }
                  >
                    {shippingFee === 0
                      ? t("cart_free_shipping")
                      : formatPKR(shippingFee)}
                  </span>
                </div>
              </div>

              <Separator />

              <div className="flex justify-between font-bold text-base text-foreground">
                <span>{t("cart_total")}</span>
                <span className="text-primary text-lg">
                  {formatPKR(grandTotal)}
                </span>
              </div>

              <Link to="/checkout" onClick={closeCart}>
                <Button
                  size="lg"
                  className="w-full rounded-full font-semibold"
                  data-ocid="cart-checkout-btn"
                >
                  {t("cart_checkout")}
                </Button>
              </Link>
              <Button
                variant="ghost"
                className="w-full rounded-full text-muted-foreground hover:text-foreground"
                onClick={closeCart}
              >
                {t("cart_continue")}
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
