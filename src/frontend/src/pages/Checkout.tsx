import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "@tanstack/react-router";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  MapPin,
  Package,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useDocumentMeta } from "../hooks/use-document-meta";
import { useOrders } from "../hooks/use-queries";
import { useTranslation } from "../hooks/use-translation";
import { useAuthStore, useCartStore } from "../store";
import type { Address } from "../types";
import { PaymentMethod } from "../types";

function formatPKR(amount: number): string {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(amount);
}

const FREE_SHIPPING_THRESHOLD = 2000;
const STANDARD_SHIPPING_FEE = 150;
const EXPRESS_SHIPPING_FEE = 300;

const PAKISTAN_PROVINCES = [
  "Punjab",
  "Sindh",
  "KPK",
  "Balochistan",
  "Islamabad Capital Territory",
  "Azad Kashmir",
  "Gilgit-Baltistan",
];

interface ShippingOption {
  id: string;
  label: string;
  desc: string;
  fee: number;
}

function getShippingOptions(subtotal: number): ShippingOption[] {
  const stdFee =
    subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  return [
    {
      id: "standard",
      label: "Standard COD (3–5 days)",
      desc: stdFee === 0 ? "FREE — You qualify!" : `PKR ${stdFee}`,
      fee: stdFee,
    },
    {
      id: "express",
      label: "Express COD (1–2 days)",
      desc: `PKR ${EXPRESS_SHIPPING_FEE}`,
      fee: EXPRESS_SHIPPING_FEE,
    },
  ];
}

const PAYMENT_OPTIONS = [
  {
    value: PaymentMethod.CashOnDelivery,
    label: "Cash on Delivery",
    icon: "💵",
    available: true,
  },
  {
    value: PaymentMethod.JazzCash,
    label: "JazzCash",
    icon: "🟠",
    available: false,
  },
  {
    value: PaymentMethod.EasyPaisa,
    label: "EasyPaisa",
    icon: "🟢",
    available: false,
  },
  {
    value: PaymentMethod.BankTransfer,
    label: "Bank Transfer",
    icon: "🏦",
    available: false,
  },
];

const STEPS = [
  { label: "Shipping Info", icon: MapPin },
  { label: "Shipping Method", icon: Package },
  { label: "Payment", icon: CreditCard },
  { label: "Review & Confirm", icon: ShieldCheck },
];

interface AddressForm {
  fullName: string;
  phone: string;
  email: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  province: string;
  postalCode: string;
  notes: string;
}

type FormErrors = Partial<Record<keyof AddressForm, string>>;

function validateForm(form: AddressForm): FormErrors {
  const errors: FormErrors = {};
  if (!form.fullName.trim()) errors.fullName = "Full name is required";
  if (
    !form.phone.trim() ||
    !/^(\+92|0)[0-9]{10}$/.test(form.phone.replace(/\s/g, ""))
  )
    errors.phone = "Enter a valid Pakistani number (e.g. 03001234567)";
  if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = "Enter a valid email address";
  if (!form.addressLine1.trim())
    errors.addressLine1 = "Street address is required";
  if (!form.city.trim()) errors.city = "City is required";
  if (!form.province) errors.province = "Province is required";
  return errors;
}

export default function Checkout() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  useDocumentMeta(
    "Checkout",
    "Complete your order with Cash on Delivery across Pakistan",
  );

  const { items, total, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const { createOrder } = useOrders();

  const subtotal = total();
  const shippingOptions = getShippingOptions(subtotal);

  const [step, setStep] = useState(0);
  const [isGuestCheckout, setIsGuestCheckout] = useState(!user);
  const [form, setForm] = useState<AddressForm>({
    fullName: user?.name ?? "",
    phone: user?.phone ?? "",
    email: user?.email ?? "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    province: "",
    postalCode: "",
    notes: "",
  });
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [selectedShipping, setSelectedShipping] = useState(
    shippingOptions[0].id,
  );
  const [payment, setPayment] = useState<PaymentMethod>(
    PaymentMethod.CashOnDelivery,
  );
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const currentShipping =
    shippingOptions.find((m) => m.id === selectedShipping) ??
    shippingOptions[0];
  const grandTotal = subtotal + currentShipping.fee;

  function updateField(field: keyof AddressForm, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  function handleNext() {
    if (step === 0) {
      const errors = validateForm(form);
      if (Object.keys(errors).length > 0) {
        setFormErrors(errors);
        return;
      }
    }
    setStep((s) => Math.min(s + 1, 3));
  }

  async function handlePlaceOrder() {
    if (!termsAccepted) return;
    setIsPlacingOrder(true);
    try {
      const shippingAddress: Address = {
        fullName: form.fullName,
        phone: form.phone,
        addressLine1: form.addressLine1,
        addressLine2: form.addressLine2,
        city: form.city,
        province: form.province,
        postalCode: form.postalCode,
      };
      const order = await createOrder({
        customerName: form.fullName,
        customerPhone: form.phone,
        customerEmail: form.email,
        shippingAddress,
        items: items.map((i) => ({
          productId: i.productId,
          productName: i.productName,
          productImage: i.productImage,
          variantId: i.variantId,
          variantDesc: i.variantDesc,
          quantity: BigInt(i.quantity),
          unitPrice: BigInt(i.unitPrice),
          totalPrice: BigInt(i.unitPrice * i.quantity),
        })),
        paymentMethod: payment,
        notes: form.notes,
        userId: undefined,
      });
      clearCart();
      void navigate({
        to: "/order-confirmation/$orderId",
        params: { orderId: String(order.id) },
      });
    } catch {
      toast.error("Failed to place order. Please try again.");
    } finally {
      setIsPlacingOrder(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-muted/20 flex items-center justify-center">
        <div className="text-center space-y-4 py-20">
          <p className="text-2xl font-display font-bold text-foreground">
            Your cart is empty
          </p>
          <p className="text-muted-foreground">
            Add some products before checking out.
          </p>
          <Button
            variant="outline"
            className="rounded-full"
            onClick={() => void navigate({ to: "/products" })}
          >
            Shop Now
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/20">
      {/* Page header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-5xl mx-auto px-4 md:px-8 py-5">
          <h1 className="text-xl font-display font-bold text-foreground">
            {t("checkout_title")}
          </h1>
        </div>
      </div>

      {/* Step indicator */}
      <div className="bg-card border-b border-border">
        <div className="max-w-5xl mx-auto px-4 md:px-8 py-4">
          <div className="flex items-center" data-ocid="checkout-stepper">
            {STEPS.map((s, idx) => {
              const Icon = s.icon;
              const done = idx < step;
              const active = idx === step;
              return (
                <div
                  key={s.label}
                  className="flex items-center flex-1 last:flex-none"
                >
                  <div className="flex flex-col items-center gap-1">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-smooth ${
                        done
                          ? "bg-primary text-primary-foreground"
                          : active
                            ? "bg-primary/10 text-primary border-2 border-primary"
                            : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {done ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <Icon className="w-4 h-4" />
                      )}
                    </div>
                    <span
                      className={`text-[10px] md:text-xs font-medium hidden sm:block whitespace-nowrap ${
                        active
                          ? "text-primary"
                          : done
                            ? "text-foreground"
                            : "text-muted-foreground"
                      }`}
                    >
                      {s.label}
                    </span>
                  </div>
                  {idx < STEPS.length - 1 && (
                    <div
                      className={`flex-1 h-0.5 mx-2 mt-[-14px] sm:mt-[-20px] transition-smooth ${
                        done ? "bg-primary" : "bg-border"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-8 py-6 md:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Main step content */}
          <div className="lg:col-span-3">
            <div className="bg-card border border-border rounded-2xl p-5 md:p-7 fade-in-up">
              {/* Step 0: Shipping Address */}
              {step === 0 && (
                <div className="space-y-5">
                  <div>
                    <h2 className="text-lg font-display font-bold text-foreground">
                      {t("checkout_step_shipping")}
                    </h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      Where should we deliver your order?
                    </p>
                  </div>
                  {!user && (
                    <div className="flex items-center gap-3 p-4 bg-muted/40 rounded-xl border border-border">
                      <Checkbox
                        id="guest"
                        checked={isGuestCheckout}
                        onCheckedChange={(v) => setIsGuestCheckout(!!v)}
                        data-ocid="checkout-guest-checkbox"
                      />
                      <div>
                        <Label
                          htmlFor="guest"
                          className="font-semibold text-foreground cursor-pointer"
                        >
                          Continue as Guest
                        </Label>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          No account needed for COD orders
                        </p>
                      </div>
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="fullName" className="text-sm font-medium">
                        {t("checkout_full_name")} *
                      </Label>
                      <Input
                        id="fullName"
                        value={form.fullName}
                        onChange={(e) =>
                          updateField("fullName", e.target.value)
                        }
                        placeholder="Ahmed Ali"
                        className={
                          formErrors.fullName ? "border-destructive" : ""
                        }
                        data-ocid="checkout-fullname-input"
                      />
                      {formErrors.fullName && (
                        <p className="text-xs text-destructive">
                          {formErrors.fullName}
                        </p>
                      )}
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="phone" className="text-sm font-medium">
                        {t("checkout_phone")} *
                      </Label>
                      <Input
                        id="phone"
                        value={form.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                        placeholder="03001234567"
                        className={formErrors.phone ? "border-destructive" : ""}
                        data-ocid="checkout-phone-input"
                      />
                      {formErrors.phone && (
                        <p className="text-xs text-destructive">
                          {formErrors.phone}
                        </p>
                      )}
                    </div>
                    <div className="space-y-1.5 sm:col-span-2">
                      <Label htmlFor="email" className="text-sm font-medium">
                        {t("checkout_email")}
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => updateField("email", e.target.value)}
                        placeholder="ahmed@example.com"
                        className={formErrors.email ? "border-destructive" : ""}
                        data-ocid="checkout-email-input"
                      />
                      {formErrors.email && (
                        <p className="text-xs text-destructive">
                          {formErrors.email}
                        </p>
                      )}
                    </div>
                    <div className="space-y-1.5 sm:col-span-2">
                      <Label htmlFor="addr1" className="text-sm font-medium">
                        {t("checkout_address")} *
                      </Label>
                      <Input
                        id="addr1"
                        value={form.addressLine1}
                        onChange={(e) =>
                          updateField("addressLine1", e.target.value)
                        }
                        placeholder="House #5, Street 3, DHA Phase 6"
                        className={
                          formErrors.addressLine1 ? "border-destructive" : ""
                        }
                        data-ocid="checkout-address1-input"
                      />
                      {formErrors.addressLine1 && (
                        <p className="text-xs text-destructive">
                          {formErrors.addressLine1}
                        </p>
                      )}
                    </div>
                    <div className="space-y-1.5 sm:col-span-2">
                      <Label htmlFor="addr2" className="text-sm font-medium">
                        Address Line 2 (optional)
                      </Label>
                      <Input
                        id="addr2"
                        value={form.addressLine2}
                        onChange={(e) =>
                          updateField("addressLine2", e.target.value)
                        }
                        placeholder="Apartment, floor..."
                        data-ocid="checkout-address2-input"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="city" className="text-sm font-medium">
                        {t("checkout_city")} *
                      </Label>
                      <Input
                        id="city"
                        value={form.city}
                        onChange={(e) => updateField("city", e.target.value)}
                        placeholder="Lahore"
                        className={formErrors.city ? "border-destructive" : ""}
                        data-ocid="checkout-city-input"
                      />
                      {formErrors.city && (
                        <p className="text-xs text-destructive">
                          {formErrors.city}
                        </p>
                      )}
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="province" className="text-sm font-medium">
                        {t("checkout_province")} *
                      </Label>
                      <select
                        id="province"
                        value={form.province}
                        onChange={(e) =>
                          updateField("province", e.target.value)
                        }
                        className={`w-full h-10 px-3 rounded-md border text-sm bg-background text-foreground transition-smooth focus:outline-none focus:ring-2 focus:ring-ring ${
                          formErrors.province
                            ? "border-destructive"
                            : "border-input"
                        }`}
                        data-ocid="checkout-province-select"
                      >
                        <option value="">Select Province</option>
                        {PAKISTAN_PROVINCES.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                      {formErrors.province && (
                        <p className="text-xs text-destructive">
                          {formErrors.province}
                        </p>
                      )}
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="postal" className="text-sm font-medium">
                        {t("checkout_postal")}
                      </Label>
                      <Input
                        id="postal"
                        value={form.postalCode}
                        onChange={(e) =>
                          updateField("postalCode", e.target.value)
                        }
                        placeholder="54000"
                        data-ocid="checkout-postal-input"
                      />
                    </div>
                    <div className="space-y-1.5 sm:col-span-2">
                      <Label htmlFor="notes" className="text-sm font-medium">
                        {t("checkout_notes")}
                      </Label>
                      <Textarea
                        id="notes"
                        value={form.notes}
                        onChange={(e) => updateField("notes", e.target.value)}
                        placeholder="Any special instructions for delivery..."
                        rows={2}
                        data-ocid="checkout-notes-input"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 1: Shipping Method */}
              {step === 1 && (
                <div className="space-y-5">
                  <div>
                    <h2 className="text-lg font-display font-bold text-foreground">
                      Shipping Method
                    </h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      Choose your preferred delivery speed
                    </p>
                  </div>
                  <RadioGroup
                    value={selectedShipping}
                    onValueChange={setSelectedShipping}
                    className="space-y-3"
                    data-ocid="checkout-shipping-method-group"
                  >
                    {shippingOptions.map((option) => (
                      <label
                        key={option.id}
                        htmlFor={`shipping-${option.id}`}
                        className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-smooth ${
                          selectedShipping === option.id
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/40"
                        }`}
                      >
                        <RadioGroupItem
                          value={option.id}
                          id={`shipping-${option.id}`}
                        />
                        <div className="flex-1">
                          <p className="font-semibold text-sm text-foreground">
                            {option.label}
                          </p>
                          <p
                            className={`text-sm mt-0.5 ${
                              option.fee === 0
                                ? "text-primary font-semibold"
                                : "text-muted-foreground"
                            }`}
                          >
                            {option.desc}
                          </p>
                        </div>
                        {option.fee === 0 && (
                          <Badge className="bg-primary/10 text-primary border border-primary/20 text-xs">
                            FREE
                          </Badge>
                        )}
                      </label>
                    ))}
                  </RadioGroup>
                </div>
              )}

              {/* Step 2: Payment Method */}
              {step === 2 && (
                <div className="space-y-5">
                  <div>
                    <h2 className="text-lg font-display font-bold text-foreground">
                      Payment Method
                    </h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      All orders are COD — pay on delivery
                    </p>
                  </div>
                  <RadioGroup
                    value={payment}
                    onValueChange={(v) => setPayment(v as PaymentMethod)}
                    className="space-y-3"
                    data-ocid="checkout-payment-method-group"
                  >
                    {PAYMENT_OPTIONS.map((opt) => (
                      <label
                        key={opt.value}
                        htmlFor={`payment-${opt.value}`}
                        className={`flex items-center gap-4 p-4 rounded-xl border transition-smooth ${
                          opt.available
                            ? `cursor-pointer ${
                                payment === opt.value
                                  ? "border-primary bg-primary/5"
                                  : "border-border hover:border-primary/40"
                              }`
                            : "cursor-not-allowed opacity-60 border-border bg-muted/20"
                        }`}
                      >
                        <RadioGroupItem
                          value={opt.value}
                          id={`payment-${opt.value}`}
                          disabled={!opt.available}
                        />
                        <span className="text-xl">{opt.icon}</span>
                        <span className="flex-1 font-semibold text-sm text-foreground">
                          {opt.label}
                        </span>
                        {!opt.available ? (
                          <Badge variant="secondary" className="text-xs">
                            Coming Soon
                          </Badge>
                        ) : (
                          <Badge className="bg-primary/10 text-primary border-primary/20 text-xs">
                            Recommended
                          </Badge>
                        )}
                      </label>
                    ))}
                  </RadioGroup>
                </div>
              )}

              {/* Step 3: Review & Confirm */}
              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-display font-bold text-foreground">
                      Review Your Order
                    </h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      Please verify everything before placing your order
                    </p>
                  </div>

                  {/* Items list */}
                  <div className="space-y-3">
                    <p className="text-sm font-semibold text-foreground">
                      Items ({items.length})
                    </p>
                    <div className="space-y-2">
                      {items.map((item) => (
                        <div
                          key={`${String(item.productId)}-${String(item.variantId ?? "r")}`}
                          className="flex gap-3 items-center py-2 border-b border-border last:border-0"
                        >
                          <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted border border-border flex-shrink-0">
                            <img
                              src={
                                item.productImage ||
                                "/assets/images/placeholder.svg"
                              }
                              alt={item.productName}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-foreground line-clamp-1">
                              {item.productName}
                            </p>
                            {item.variantDesc && (
                              <p className="text-xs text-muted-foreground">
                                {item.variantDesc}
                              </p>
                            )}
                            <p className="text-xs text-muted-foreground">
                              Qty: {item.quantity}
                            </p>
                          </div>
                          <p className="text-sm font-bold text-foreground flex-shrink-0">
                            {formatPKR(item.unitPrice * item.quantity)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Delivery summary cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div className="bg-muted/40 rounded-xl p-4 space-y-1">
                      <p className="font-semibold text-foreground mb-2">
                        📍 Delivery Address
                      </p>
                      <p className="text-muted-foreground">{form.fullName}</p>
                      <p className="text-muted-foreground">{form.phone}</p>
                      <p className="text-muted-foreground">
                        {form.addressLine1}
                      </p>
                      {form.addressLine2 && (
                        <p className="text-muted-foreground">
                          {form.addressLine2}
                        </p>
                      )}
                      <p className="text-muted-foreground">
                        {form.city}, {form.province} {form.postalCode}
                      </p>
                    </div>
                    <div className="bg-muted/40 rounded-xl p-4 space-y-2">
                      <p className="font-semibold text-foreground mb-2">
                        🚚 Order Details
                      </p>
                      <div className="flex justify-between text-muted-foreground">
                        <span>Shipping</span>
                        <span
                          className={
                            currentShipping.fee === 0
                              ? "text-primary font-semibold"
                              : "text-foreground"
                          }
                        >
                          {currentShipping.fee === 0
                            ? "FREE"
                            : formatPKR(currentShipping.fee)}
                        </span>
                      </div>
                      <div className="flex justify-between text-muted-foreground">
                        <span>Payment</span>
                        <span className="text-foreground font-medium">
                          {
                            PAYMENT_OPTIONS.find((p) => p.value === payment)
                              ?.label
                          }
                        </span>
                      </div>
                      <div className="flex justify-between font-bold text-foreground border-t border-border pt-2 mt-2">
                        <span>Total</span>
                        <span className="text-primary">
                          {formatPKR(grandTotal)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Terms */}
                  <div
                    className="flex items-start gap-3 p-4 bg-muted/30 rounded-xl border border-border"
                    data-ocid="checkout-terms-checkbox"
                  >
                    <Checkbox
                      id="terms"
                      checked={termsAccepted}
                      onCheckedChange={(v) => setTermsAccepted(!!v)}
                    />
                    <Label
                      htmlFor="terms"
                      className="text-sm text-muted-foreground cursor-pointer leading-relaxed"
                    >
                      I agree to the{" "}
                      <span className="text-primary font-medium cursor-pointer">
                        Terms &amp; Conditions
                      </span>{" "}
                      and{" "}
                      <span className="text-primary font-medium cursor-pointer">
                        Privacy Policy
                      </span>
                      . I understand this order will be delivered via Cash on
                      Delivery.
                    </Label>
                  </div>
                </div>
              )}

              {/* Navigation buttons */}
              <div
                className={`flex gap-3 mt-6 pt-5 border-t border-border ${
                  step > 0 ? "justify-between" : "justify-end"
                }`}
              >
                {step > 0 && (
                  <Button
                    variant="outline"
                    className="rounded-full gap-2"
                    onClick={() => setStep((s) => s - 1)}
                    data-ocid="checkout-back-btn"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    {t("checkout_back")}
                  </Button>
                )}
                {step < 3 ? (
                  <Button
                    className="rounded-full gap-2 ms-auto"
                    onClick={handleNext}
                    data-ocid="checkout-next-btn"
                  >
                    {t("checkout_next")}
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                ) : (
                  <Button
                    size="lg"
                    className="rounded-full gap-2 ms-auto"
                    disabled={!termsAccepted || isPlacingOrder}
                    onClick={() => void handlePlaceOrder()}
                    data-ocid="checkout-place-order-btn"
                  >
                    {isPlacingOrder ? (
                      <span className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4" />
                        {t("checkout_place_order")}
                      </>
                    )}
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Order summary sidebar */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border rounded-2xl p-5 sticky top-24 space-y-4">
              <h3 className="font-display font-bold text-foreground">
                Order Summary
              </h3>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div
                    key={`${String(item.productId)}-${String(item.variantId ?? "s")}`}
                    className="flex gap-2 items-center text-sm"
                  >
                    <div className="w-10 h-10 rounded-lg overflow-hidden bg-muted flex-shrink-0 border border-border">
                      <img
                        src={
                          item.productImage || "/assets/images/placeholder.svg"
                        }
                        alt={item.productName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="flex-1 text-xs text-muted-foreground line-clamp-2">
                      {item.productName} × {item.quantity}
                    </p>
                    <p className="text-xs font-semibold text-foreground flex-shrink-0">
                      {formatPKR(item.unitPrice * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>
              <Separator />
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span className="font-medium text-foreground">
                    {formatPKR(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span
                    className={
                      currentShipping.fee === 0
                        ? "font-semibold text-primary"
                        : "font-medium text-foreground"
                    }
                  >
                    {currentShipping.fee === 0
                      ? "FREE"
                      : formatPKR(currentShipping.fee)}
                  </span>
                </div>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-base">
                <span className="text-foreground">Total</span>
                <span className="text-primary text-xl">
                  {formatPKR(grandTotal)}
                </span>
              </div>
              <div className="space-y-1 pt-2">
                {[
                  "✓ Cash on Delivery",
                  "✓ Free returns 7 days",
                  "✓ Secure & private",
                ].map((badge) => (
                  <p key={badge} className="text-xs text-muted-foreground">
                    {badge}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
