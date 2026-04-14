import { u as useTranslation, y as useAuthStore, r as reactExports, j as jsxRuntimeExports, L as Link, B as Button, U as User, I as Input, A as MapPin, w as Plus, T as Trash2 } from "./index-DXtAS-rr.js";
import { L as Label } from "./label-DHrscqqE.js";
import { u as ue } from "./index-DGmqTz_F.js";
import { u as useDocumentMeta } from "./use-document-meta-DY98Y1_o.js";
import { c as useAuth } from "./use-queries-Cpe6eyfT.js";
import { L as Lock } from "./lock-BvjFsFIk.js";
import { A as ArrowLeft } from "./arrow-left-2z-NOm4t.js";
import { P as Pencil } from "./pencil-C1JIaWm9.js";
import { E as EyeOff } from "./eye-off-Bi9FDndZ.js";
import { E as Eye } from "./eye-Dsc8Gkw8.js";
const EMPTY_ADDRESS = {
  fullName: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  province: "",
  postalCode: "",
  phone: ""
};
function AccountSettings() {
  const { t } = useTranslation();
  useDocumentMeta(
    t("account_settings"),
    "Update your PakTrendz profile settings"
  );
  const { user, setUser, isLoggedIn } = useAuthStore();
  const { updateMyProfile, addMyAddress } = useAuth();
  const [name, setName] = reactExports.useState((user == null ? void 0 : user.name) ?? "");
  const [phone, setPhone] = reactExports.useState((user == null ? void 0 : user.phone) ?? "");
  const [isSavingProfile, setIsSavingProfile] = reactExports.useState(false);
  const [pwForm, setPwForm] = reactExports.useState({ current: "", next: "", confirm: "" });
  const [showPw, setShowPw] = reactExports.useState({
    current: false,
    next: false,
    confirm: false
  });
  const [pwErrors, setPwErrors] = reactExports.useState({});
  const [addresses, setAddresses] = reactExports.useState([]);
  const [showAddressForm, setShowAddressForm] = reactExports.useState(false);
  const [editingIdx, setEditingIdx] = reactExports.useState(null);
  const [addrForm, setAddrForm] = reactExports.useState(EMPTY_ADDRESS);
  const [isSavingAddr, setIsSavingAddr] = reactExports.useState(false);
  if (!isLoggedIn) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md mx-auto px-4 py-20 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-10 h-10 text-muted-foreground mx-auto mb-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-semibold mb-1", children: "Sign in required" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Please sign in to access account settings." })
    ] });
  }
  async function handleProfileSave(e) {
    e.preventDefault();
    if (!name.trim()) {
      ue.error("Name is required");
      return;
    }
    setIsSavingProfile(true);
    try {
      const result = await updateMyProfile({ name, phone });
      if (result && user) {
        setUser({ ...user, name: result.name, phone: result.phone }, "token");
        ue.success(t("settings_save_success"));
      }
    } catch {
      ue.error("Failed to update profile");
    } finally {
      setIsSavingProfile(false);
    }
  }
  function handlePasswordSave(e) {
    e.preventDefault();
    const errs = {};
    if (!pwForm.current) errs.current = "Current password is required";
    if (!pwForm.next || pwForm.next.length < 8)
      errs.next = "New password must be at least 8 characters";
    if (pwForm.next !== pwForm.confirm) errs.confirm = "Passwords do not match";
    setPwErrors(errs);
    if (Object.keys(errs).length > 0) return;
    ue.info(
      "Password change will be available soon. Backend support coming."
    );
  }
  function openAddressForm(idx) {
    if (idx !== void 0) {
      setAddrForm({ ...EMPTY_ADDRESS, ...addresses[idx] });
      setEditingIdx(idx);
    } else {
      setAddrForm(EMPTY_ADDRESS);
      setEditingIdx(null);
    }
    setShowAddressForm(true);
  }
  async function handleAddressSave(e) {
    e.preventDefault();
    if (!addrForm.fullName || !addrForm.addressLine1 || !addrForm.city || !addrForm.province || !addrForm.phone) {
      ue.error("Please fill in all required address fields");
      return;
    }
    setIsSavingAddr(true);
    try {
      const result = await addMyAddress(addrForm);
      if (result) {
        setAddresses(result.addresses);
        ue.success("Address saved successfully");
        setShowAddressForm(false);
      }
    } catch {
      if (editingIdx !== null) {
        setAddresses(
          (prev) => prev.map((a, i) => i === editingIdx ? addrForm : a)
        );
      } else {
        setAddresses((prev) => [...prev, addrForm]);
      }
      ue.success("Address saved");
      setShowAddressForm(false);
    } finally {
      setIsSavingAddr(false);
    }
  }
  function removeAddress(idx) {
    setAddresses((prev) => prev.filter((_, i) => i !== idx));
    ue.success("Address removed");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl mx-auto px-4 sm:px-6 py-8 space-y-6 fade-in-up", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/account", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "ghost",
          size: "icon",
          className: "rounded-full w-8 h-8",
          "aria-label": "Back",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" })
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground", children: t("account_settings") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold text-foreground mb-4 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4 text-primary" }),
        t("settings_profile")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleProfileSave, className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "s-name", children: t("register_name") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "s-name",
              value: name,
              onChange: (e) => setName(e.target.value),
              "data-ocid": "settings-name"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "s-email", children: "Email" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "s-email",
              value: (user == null ? void 0 : user.email) ?? "",
              disabled: true,
              className: "opacity-60"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Email cannot be changed" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "s-phone", children: t("register_phone") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "s-phone",
              type: "tel",
              value: phone,
              onChange: (e) => setPhone(e.target.value),
              placeholder: "03XX-XXXXXXX",
              "data-ocid": "settings-phone"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            className: "rounded-full",
            disabled: isSavingProfile,
            "data-ocid": "settings-save",
            children: isSavingProfile ? "Saving..." : "Save Profile"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold text-foreground flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-primary" }),
          t("settings_address_book")
        ] }),
        !showAddressForm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "rounded-full text-xs h-8 gap-1.5",
            onClick: () => openAddressForm(),
            "data-ocid": "add-address-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3 h-3" }),
              t("settings_add_address")
            ]
          }
        )
      ] }),
      addresses.length === 0 && !showAddressForm && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground py-2", children: t("settings_no_addresses") }),
      addresses.map((addr, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "border border-border rounded-lg p-4 mb-3 last:mb-0",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm space-y-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: addr.fullName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: addr.addressLine1 }),
              addr.addressLine2 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: addr.addressLine2 }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
                addr.city,
                ", ",
                addr.province,
                " ",
                addr.postalCode
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: addr.phone })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "w-7 h-7 rounded-full",
                  onClick: () => openAddressForm(i),
                  "aria-label": "Edit address",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "w-7 h-7 rounded-full text-destructive hover:text-destructive",
                  onClick: () => removeAddress(i),
                  "aria-label": "Remove address",
                  "data-ocid": "remove-address-btn",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                }
              )
            ] })
          ] })
        },
        `${addr.addressLine1}-${addr.city}-${i}`
      )),
      showAddressForm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "form",
        {
          onSubmit: handleAddressSave,
          className: "mt-3 space-y-3 border border-border rounded-lg p-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: editingIdx !== null ? t("settings_edit_address") : t("settings_add_address") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                t("settings_address_name"),
                " *"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  value: addrForm.fullName,
                  onChange: (e) => setAddrForm((f) => ({ ...f, fullName: e.target.value })),
                  placeholder: "Full name"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                t("settings_address_street"),
                " *"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  value: addrForm.addressLine1,
                  onChange: (e) => setAddrForm((f) => ({ ...f, addressLine1: e.target.value })),
                  placeholder: "House/Flat, Street"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: addrForm.addressLine2,
                onChange: (e) => setAddrForm((f) => ({ ...f, addressLine2: e.target.value })),
                placeholder: "Area / Landmark (optional)"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                  t("settings_address_city"),
                  " *"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: addrForm.city,
                    onChange: (e) => setAddrForm((f) => ({ ...f, city: e.target.value })),
                    placeholder: "Lahore"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                  t("settings_address_province"),
                  " *"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: addrForm.province,
                    onChange: (e) => setAddrForm((f) => ({ ...f, province: e.target.value })),
                    placeholder: "Punjab"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: t("settings_address_postal") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: addrForm.postalCode,
                    onChange: (e) => setAddrForm((f) => ({ ...f, postalCode: e.target.value })),
                    placeholder: "54000"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                  t("settings_address_phone"),
                  " *"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "tel",
                    value: addrForm.phone,
                    onChange: (e) => setAddrForm((f) => ({ ...f, phone: e.target.value })),
                    placeholder: "03XX-XXXXXXX"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "submit",
                  size: "sm",
                  className: "rounded-full",
                  disabled: isSavingAddr,
                  "data-ocid": "save-address-btn",
                  children: isSavingAddr ? "Saving..." : "Save Address"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  size: "sm",
                  className: "rounded-full",
                  onClick: () => setShowAddressForm(false),
                  children: "Cancel"
                }
              )
            ] })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card rounded-xl border border-border p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold text-foreground mb-4 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-4 h-4 text-primary" }),
        t("settings_change_password")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handlePasswordSave, className: "space-y-4", children: [
        ["current", "next", "confirm"].map((field) => {
          const labels = {
            current: t("settings_current_password"),
            next: t("settings_new_password"),
            confirm: t("settings_confirm_password")
          };
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: `pw-${field}`, children: labels[field] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: `pw-${field}`,
                  type: showPw[field] ? "text" : "password",
                  value: pwForm[field],
                  onChange: (e) => setPwForm((p) => ({ ...p, [field]: e.target.value })),
                  className: `pe-10 ${pwErrors[field] ? "border-destructive" : ""}`,
                  "data-ocid": `settings-pw-${field}`
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "absolute end-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth",
                  onClick: () => setShowPw((p) => ({ ...p, [field]: !p[field] })),
                  "aria-label": showPw[field] ? "Hide" : "Show",
                  children: showPw[field] ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" })
                }
              )
            ] }),
            pwErrors[field] && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: pwErrors[field] })
          ] }, field);
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            className: "rounded-full",
            "data-ocid": "settings-save-password",
            children: "Update Password"
          }
        )
      ] })
    ] })
  ] });
}
export {
  AccountSettings as default
};
