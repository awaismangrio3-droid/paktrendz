import { u as useTranslation, y as useAuthStore, l as useNavigate, r as reactExports, j as jsxRuntimeExports, L as Link, v as Package, I as Input, B as Button } from "./index-DXtAS-rr.js";
import { C as Checkbox } from "./checkbox-DAgNvu2Z.js";
import { L as Label } from "./label-DHrscqqE.js";
import { u as ue } from "./index-DGmqTz_F.js";
import { u as useDocumentMeta } from "./use-document-meta-DY98Y1_o.js";
import { c as useAuth } from "./use-queries-Cpe6eyfT.js";
import { E as EyeOff } from "./eye-off-Bi9FDndZ.js";
import { E as Eye } from "./eye-Dsc8Gkw8.js";
import "./index-_dWp5Yx2.js";
function getPasswordStrength(pw) {
  if (pw.length === 0) return { level: 0, labelKey: "" };
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const map = [
    { level: 1, labelKey: "register_strength_weak" },
    { level: 1, labelKey: "register_strength_weak" },
    { level: 2, labelKey: "register_strength_fair" },
    { level: 3, labelKey: "register_strength_good" },
    { level: 4, labelKey: "register_strength_strong" }
  ];
  return map[score];
}
const strengthColors = [
  "",
  "bg-destructive",
  "bg-yellow-500",
  "bg-primary/60",
  "bg-primary"
];
function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "err_required";
  if (!form.email) errors.email = "err_required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = "err_email_invalid";
  if (form.phone && !/^(\+92|0)?[3][0-9]{9}$/.test(form.phone.replace(/\s/g, "")))
    errors.phone = "err_phone_invalid";
  if (!form.password) errors.password = "err_required";
  else if (form.password.length < 8) errors.password = "err_password_short";
  if (!form.confirmPassword) errors.confirmPassword = "err_required";
  else if (form.password !== form.confirmPassword)
    errors.confirmPassword = "err_passwords_mismatch";
  if (!form.terms) errors.terms = "err_terms_required";
  return errors;
}
function Register() {
  const { t } = useTranslation();
  useDocumentMeta(t("register_title"), "Create your PakTrendz account");
  const { register } = useAuth();
  const { setUser } = useAuthStore();
  const navigate = useNavigate();
  const [form, setForm] = reactExports.useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    terms: false
  });
  const [showPassword, setShowPassword] = reactExports.useState(false);
  const [showConfirm, setShowConfirm] = reactExports.useState(false);
  const [errors, setErrors] = reactExports.useState({});
  const [touched, setTouched] = reactExports.useState({});
  const [isLoading, setIsLoading] = reactExports.useState(false);
  const update = (k, v) => {
    const next = { ...form, [k]: v };
    setForm(next);
    if (touched[k]) setErrors(validate(next));
  };
  function blur(field) {
    setTouched((p) => ({ ...p, [field]: true }));
    setErrors(validate(form));
  }
  const strength = getPasswordStrength(form.password);
  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    setTouched({
      name: true,
      email: true,
      phone: true,
      password: true,
      confirmPassword: true,
      terms: true
    });
    if (Object.keys(errs).length > 0) return;
    setIsLoading(true);
    try {
      const result = await register({
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password
      });
      if (result.__kind__ === "ok") {
        const u = result.ok;
        const session = {
          id: u.id.toText(),
          name: u.name,
          email: u.email,
          phone: u.phone,
          role: u.role,
          wishlist: u.wishlist
        };
        setUser(session, "token");
        ue.success(`Welcome to PakTrendz, ${u.name}! 🎉`);
        void navigate({ to: "/account" });
      } else if (result.__kind__ === "emailTaken") {
        setErrors({ email: "This email is already registered." });
        ue.error("This email is already registered.");
      } else if (result.__kind__ === "invalidInput") {
        ue.error(result.invalidInput);
      }
    } catch {
      ue.error("Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[85vh] flex items-center justify-center px-4 py-12 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-sm fade-in-up", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "inline-flex items-center gap-2.5 mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-5 h-5 text-primary-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-2xl font-bold font-display tracking-tight", children: [
          "Pak",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-secondary", children: "Trendz" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground", children: t("register_title") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1.5", children: t("register_subtitle") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card rounded-2xl border border-border shadow-sm p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", noValidate: true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "reg-name", children: t("register_name") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "reg-name",
            autoComplete: "name",
            value: form.name,
            onChange: (e) => update("name", e.target.value),
            onBlur: () => blur("name"),
            placeholder: "Ahmed Khan",
            className: touched.name && errors.name ? "border-destructive" : "",
            "data-ocid": "register-name"
          }
        ),
        touched.name && errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: t(errors.name) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "reg-email", children: t("register_email") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "reg-email",
            type: "email",
            autoComplete: "email",
            value: form.email,
            onChange: (e) => update("email", e.target.value),
            onBlur: () => blur("email"),
            placeholder: "you@example.com",
            className: touched.email && errors.email ? "border-destructive" : "",
            "data-ocid": "register-email"
          }
        ),
        touched.email && errors.email && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: t(errors.email) || errors.email })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "reg-phone", children: [
          t("register_phone"),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-normal", children: "(optional)" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "reg-phone",
            type: "tel",
            autoComplete: "tel",
            value: form.phone,
            onChange: (e) => update("phone", e.target.value),
            onBlur: () => blur("phone"),
            placeholder: "03XX-XXXXXXX",
            className: touched.phone && errors.phone ? "border-destructive" : "",
            "data-ocid": "register-phone"
          }
        ),
        touched.phone && errors.phone && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: t(errors.phone) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "reg-password", children: t("register_password") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "reg-password",
              type: showPassword ? "text" : "password",
              autoComplete: "new-password",
              value: form.password,
              onChange: (e) => update("password", e.target.value),
              onBlur: () => blur("password"),
              className: `pe-10 ${touched.password && errors.password ? "border-destructive" : ""}`,
              "data-ocid": "register-password"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "absolute end-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth",
              onClick: () => setShowPassword((p) => !p),
              "aria-label": showPassword ? "Hide password" : "Show password",
              children: showPassword ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" })
            }
          )
        ] }),
        form.password.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: [1, 2, 3, 4].map((lvl) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `h-1 flex-1 rounded-full transition-all duration-300 ${lvl <= strength.level ? strengthColors[strength.level] : "bg-border"}`
            },
            lvl
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            t("register_password_strength"),
            ":",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `font-medium ${strength.level <= 1 ? "text-destructive" : strength.level === 2 ? "text-yellow-600" : "text-primary"}`,
                children: t(strength.labelKey)
              }
            )
          ] })
        ] }),
        touched.password && errors.password && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: t(errors.password) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "reg-confirm", children: t("register_confirm_password") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "reg-confirm",
              type: showConfirm ? "text" : "password",
              autoComplete: "new-password",
              value: form.confirmPassword,
              onChange: (e) => update("confirmPassword", e.target.value),
              onBlur: () => blur("confirmPassword"),
              className: `pe-10 ${touched.confirmPassword && errors.confirmPassword ? "border-destructive" : ""}`,
              "data-ocid": "register-confirm-password"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "absolute end-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth",
              onClick: () => setShowConfirm((p) => !p),
              "aria-label": showConfirm ? "Hide password" : "Show password",
              children: showConfirm ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" })
            }
          )
        ] }),
        touched.confirmPassword && errors.confirmPassword && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: t(errors.confirmPassword) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Checkbox,
            {
              id: "reg-terms",
              checked: form.terms,
              onCheckedChange: (v) => update("terms", !!v),
              className: "mt-0.5",
              "data-ocid": "register-terms"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Label,
            {
              htmlFor: "reg-terms",
              className: "text-sm font-normal cursor-pointer leading-relaxed",
              children: [
                t("register_terms"),
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    className: "text-primary hover:underline transition-smooth font-medium",
                    children: t("register_terms_link")
                  }
                )
              ]
            }
          )
        ] }),
        touched.terms && errors.terms && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: t(errors.terms) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "submit",
          className: "w-full rounded-full h-11 text-sm font-semibold",
          disabled: isLoading,
          "data-ocid": "register-submit",
          children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin" }),
            "Creating..."
          ] }) : t("register_btn")
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-sm text-muted-foreground mt-5", children: [
      t("register_have_account"),
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/login",
          className: "text-primary font-semibold hover:underline transition-smooth",
          children: t("register_signin")
        }
      )
    ] })
  ] }) });
}
export {
  Register as default
};
