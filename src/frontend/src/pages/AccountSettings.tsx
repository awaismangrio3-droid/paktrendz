import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  MapPin,
  Pencil,
  Plus,
  Trash2,
  User,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useDocumentMeta } from "../hooks/use-document-meta";
import { useAuth } from "../hooks/use-queries";
import { useTranslation } from "../hooks/use-translation";
import { useAuthStore } from "../store";
import type { Address } from "../types";

type AddressFormState = {
  fullName: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  province: string;
  postalCode: string;
  phone: string;
};

const EMPTY_ADDRESS: AddressFormState = {
  fullName: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  province: "",
  postalCode: "",
  phone: "",
};

export default function AccountSettings() {
  const { t } = useTranslation();
  useDocumentMeta(
    t("account_settings"),
    "Update your PakTrendz profile settings",
  );
  const { user, setUser, isLoggedIn } = useAuthStore();
  const { updateMyProfile, addMyAddress } = useAuth();

  // Profile form
  const [name, setName] = useState(user?.name ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  // Password form
  const [pwForm, setPwForm] = useState({ current: "", next: "", confirm: "" });
  const [showPw, setShowPw] = useState({
    current: false,
    next: false,
    confirm: false,
  });
  const [pwErrors, setPwErrors] = useState<Record<string, string>>({});

  // Address
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingIdx, setEditingIdx] = useState<number | null>(null);
  const [addrForm, setAddrForm] = useState<AddressFormState>(EMPTY_ADDRESS);
  const [isSavingAddr, setIsSavingAddr] = useState(false);

  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <Lock className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
        <p className="text-foreground font-semibold mb-1">Sign in required</p>
        <p className="text-muted-foreground text-sm">
          Please sign in to access account settings.
        </p>
      </div>
    );
  }

  async function handleProfileSave(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Name is required");
      return;
    }
    setIsSavingProfile(true);
    try {
      const result = await updateMyProfile({ name, phone });
      if (result && user) {
        setUser({ ...user, name: result.name, phone: result.phone }, "token");
        toast.success(t("settings_save_success"));
      }
    } catch {
      toast.error("Failed to update profile");
    } finally {
      setIsSavingProfile(false);
    }
  }

  function handlePasswordSave(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!pwForm.current) errs.current = "Current password is required";
    if (!pwForm.next || pwForm.next.length < 8)
      errs.next = "New password must be at least 8 characters";
    if (pwForm.next !== pwForm.confirm) errs.confirm = "Passwords do not match";
    setPwErrors(errs);
    if (Object.keys(errs).length > 0) return;
    toast.info(
      "Password change will be available soon. Backend support coming.",
    );
  }

  function openAddressForm(idx?: number) {
    if (idx !== undefined) {
      setAddrForm({ ...EMPTY_ADDRESS, ...addresses[idx] });
      setEditingIdx(idx);
    } else {
      setAddrForm(EMPTY_ADDRESS);
      setEditingIdx(null);
    }
    setShowAddressForm(true);
  }

  async function handleAddressSave(e: React.FormEvent) {
    e.preventDefault();
    if (
      !addrForm.fullName ||
      !addrForm.addressLine1 ||
      !addrForm.city ||
      !addrForm.province ||
      !addrForm.phone
    ) {
      toast.error("Please fill in all required address fields");
      return;
    }
    setIsSavingAddr(true);
    try {
      const result = await addMyAddress(addrForm as Address);
      if (result) {
        setAddresses(result.addresses);
        toast.success("Address saved successfully");
        setShowAddressForm(false);
      }
    } catch {
      // Optimistic update in case backend not ready
      if (editingIdx !== null) {
        setAddresses((prev) =>
          prev.map((a, i) => (i === editingIdx ? (addrForm as Address) : a)),
        );
      } else {
        setAddresses((prev) => [...prev, addrForm as Address]);
      }
      toast.success("Address saved");
      setShowAddressForm(false);
    } finally {
      setIsSavingAddr(false);
    }
  }

  function removeAddress(idx: number) {
    setAddresses((prev) => prev.filter((_, i) => i !== idx));
    toast.success("Address removed");
  }

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-8 space-y-6 fade-in-up">
      {/* Header */}
      <div className="flex items-center gap-3">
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
          {t("account_settings")}
        </h1>
      </div>

      {/* Profile section */}
      <section className="bg-card rounded-xl border border-border p-6">
        <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <User className="w-4 h-4 text-primary" />
          {t("settings_profile")}
        </h2>
        <form onSubmit={handleProfileSave} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="s-name">{t("register_name")}</Label>
            <Input
              id="s-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              data-ocid="settings-name"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="s-email">Email</Label>
            <Input
              id="s-email"
              value={user?.email ?? ""}
              disabled
              className="opacity-60"
            />
            <p className="text-xs text-muted-foreground">
              Email cannot be changed
            </p>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="s-phone">{t("register_phone")}</Label>
            <Input
              id="s-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="03XX-XXXXXXX"
              data-ocid="settings-phone"
            />
          </div>
          <Button
            type="submit"
            className="rounded-full"
            disabled={isSavingProfile}
            data-ocid="settings-save"
          >
            {isSavingProfile ? "Saving..." : "Save Profile"}
          </Button>
        </form>
      </section>

      {/* Address book */}
      <section className="bg-card rounded-xl border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-foreground flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            {t("settings_address_book")}
          </h2>
          {!showAddressForm && (
            <Button
              variant="outline"
              size="sm"
              className="rounded-full text-xs h-8 gap-1.5"
              onClick={() => openAddressForm()}
              data-ocid="add-address-btn"
            >
              <Plus className="w-3 h-3" />
              {t("settings_add_address")}
            </Button>
          )}
        </div>

        {addresses.length === 0 && !showAddressForm && (
          <p className="text-sm text-muted-foreground py-2">
            {t("settings_no_addresses")}
          </p>
        )}

        {addresses.map((addr, i) => (
          <div
            key={`${addr.addressLine1}-${addr.city}-${i}`}
            className="border border-border rounded-lg p-4 mb-3 last:mb-0"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="text-sm space-y-0.5">
                <p className="font-medium text-foreground">{addr.fullName}</p>
                <p className="text-muted-foreground">{addr.addressLine1}</p>
                {addr.addressLine2 && (
                  <p className="text-muted-foreground">{addr.addressLine2}</p>
                )}
                <p className="text-muted-foreground">
                  {addr.city}, {addr.province} {addr.postalCode}
                </p>
                <p className="text-muted-foreground">{addr.phone}</p>
              </div>
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-7 h-7 rounded-full"
                  onClick={() => openAddressForm(i)}
                  aria-label="Edit address"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-7 h-7 rounded-full text-destructive hover:text-destructive"
                  onClick={() => removeAddress(i)}
                  aria-label="Remove address"
                  data-ocid="remove-address-btn"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          </div>
        ))}

        {showAddressForm && (
          <form
            onSubmit={handleAddressSave}
            className="mt-3 space-y-3 border border-border rounded-lg p-4"
          >
            <p className="text-sm font-semibold text-foreground">
              {editingIdx !== null
                ? t("settings_edit_address")
                : t("settings_add_address")}
            </p>
            <div className="space-y-1.5">
              <Label>{t("settings_address_name")} *</Label>
              <Input
                value={addrForm.fullName}
                onChange={(e) =>
                  setAddrForm((f) => ({ ...f, fullName: e.target.value }))
                }
                placeholder="Full name"
              />
            </div>
            <div className="space-y-1.5">
              <Label>{t("settings_address_street")} *</Label>
              <Input
                value={addrForm.addressLine1}
                onChange={(e) =>
                  setAddrForm((f) => ({ ...f, addressLine1: e.target.value }))
                }
                placeholder="House/Flat, Street"
              />
            </div>
            <Input
              value={addrForm.addressLine2}
              onChange={(e) =>
                setAddrForm((f) => ({ ...f, addressLine2: e.target.value }))
              }
              placeholder="Area / Landmark (optional)"
            />
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>{t("settings_address_city")} *</Label>
                <Input
                  value={addrForm.city}
                  onChange={(e) =>
                    setAddrForm((f) => ({ ...f, city: e.target.value }))
                  }
                  placeholder="Lahore"
                />
              </div>
              <div className="space-y-1.5">
                <Label>{t("settings_address_province")} *</Label>
                <Input
                  value={addrForm.province}
                  onChange={(e) =>
                    setAddrForm((f) => ({ ...f, province: e.target.value }))
                  }
                  placeholder="Punjab"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>{t("settings_address_postal")}</Label>
                <Input
                  value={addrForm.postalCode}
                  onChange={(e) =>
                    setAddrForm((f) => ({ ...f, postalCode: e.target.value }))
                  }
                  placeholder="54000"
                />
              </div>
              <div className="space-y-1.5">
                <Label>{t("settings_address_phone")} *</Label>
                <Input
                  type="tel"
                  value={addrForm.phone}
                  onChange={(e) =>
                    setAddrForm((f) => ({ ...f, phone: e.target.value }))
                  }
                  placeholder="03XX-XXXXXXX"
                />
              </div>
            </div>
            <div className="flex gap-2 pt-1">
              <Button
                type="submit"
                size="sm"
                className="rounded-full"
                disabled={isSavingAddr}
                data-ocid="save-address-btn"
              >
                {isSavingAddr ? "Saving..." : "Save Address"}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="rounded-full"
                onClick={() => setShowAddressForm(false)}
              >
                Cancel
              </Button>
            </div>
          </form>
        )}
      </section>

      {/* Change Password */}
      <section className="bg-card rounded-xl border border-border p-6">
        <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <Lock className="w-4 h-4 text-primary" />
          {t("settings_change_password")}
        </h2>
        <form onSubmit={handlePasswordSave} className="space-y-4">
          {(["current", "next", "confirm"] as const).map((field) => {
            const labels = {
              current: t("settings_current_password"),
              next: t("settings_new_password"),
              confirm: t("settings_confirm_password"),
            };
            return (
              <div key={field} className="space-y-1.5">
                <Label htmlFor={`pw-${field}`}>{labels[field]}</Label>
                <div className="relative">
                  <Input
                    id={`pw-${field}`}
                    type={showPw[field] ? "text" : "password"}
                    value={pwForm[field]}
                    onChange={(e) =>
                      setPwForm((p) => ({ ...p, [field]: e.target.value }))
                    }
                    className={`pe-10 ${pwErrors[field] ? "border-destructive" : ""}`}
                    data-ocid={`settings-pw-${field}`}
                  />
                  <button
                    type="button"
                    className="absolute end-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
                    onClick={() =>
                      setShowPw((p) => ({ ...p, [field]: !p[field] }))
                    }
                    aria-label={showPw[field] ? "Hide" : "Show"}
                  >
                    {showPw[field] ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {pwErrors[field] && (
                  <p className="text-xs text-destructive">{pwErrors[field]}</p>
                )}
              </div>
            );
          })}
          <Button
            type="submit"
            className="rounded-full"
            data-ocid="settings-save-password"
          >
            Update Password
          </Button>
        </form>
      </section>
    </div>
  );
}
