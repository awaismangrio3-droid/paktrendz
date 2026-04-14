import { u as useTranslation, y as useAuthStore, l as useNavigate, r as reactExports, j as jsxRuntimeExports, L as Link, v as Package, I as Input, B as Button } from "./index-DXtAS-rr.js";
import { C as Checkbox } from "./checkbox-DAgNvu2Z.js";
import { L as Label } from "./label-DHrscqqE.js";
import { u as ue } from "./index-DGmqTz_F.js";
import { u as useDocumentMeta } from "./use-document-meta-DY98Y1_o.js";
import { c as useAuth } from "./use-queries-Cpe6eyfT.js";
import { E as EyeOff } from "./eye-off-Bi9FDndZ.js";
import { E as Eye } from "./eye-Dsc8Gkw8.js";
import "./index-_dWp5Yx2.js";
function validate(email, password) {
  const errors = {};
  if (!email) errors.email = "err_required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = "err_email_invalid";
  if (!password) errors.password = "err_required";
  return errors;
}
function Login() {
  var _a, _b;
  const { t } = useTranslation();
  useDocumentMeta(t("login_title"), "Sign in to your PakTrendz account");
  const { login, isFetching } = useAuth();
  const { setUser } = useAuthStore();
  const navigate = useNavigate();
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [rememberMe, setRememberMe] = reactExports.useState(false);
  const [showPassword, setShowPassword] = reactExports.useState(false);
  const [errors, setErrors] = reactExports.useState({});
  const [touched, setTouched] = reactExports.useState({});
  const [isLoading, setIsLoading] = reactExports.useState(false);
  function blur(field) {
    setTouched((p) => ({ ...p, [field]: true }));
    setErrors(validate(email, password));
  }
  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate(email, password);
    setErrors(errs);
    setTouched({ email: true, password: true });
    if (Object.keys(errs).length > 0) return;
    setIsLoading(true);
    try {
      const result = await login({ email, password });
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
        setUser(session, rememberMe ? "remember" : "token");
        ue.success(`Welcome back, ${u.name}! 🎉`);
        void navigate({ to: "/account" });
      } else {
        ue.error("Invalid email or password. Please try again.");
        setErrors({ email: " ", password: " " });
      }
    } catch {
      ue.error("Login failed. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  }
  const isDisabled = isLoading || isFetching;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[85vh] flex items-center justify-center px-4 py-12 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-sm fade-in-up", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "inline-flex items-center gap-2.5 mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-5 h-5 text-primary-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-2xl font-bold font-display tracking-tight", children: [
          "Pak",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-secondary", children: "Trendz" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground", children: t("login_title") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1.5", children: t("login_subtitle") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card rounded-2xl border border-border shadow-sm p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", noValidate: true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "login-email", children: t("login_email") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "login-email",
            type: "email",
            autoComplete: "email",
            value: email,
            onChange: (e) => {
              setEmail(e.target.value);
              if (touched.email)
                setErrors(validate(e.target.value, password));
            },
            onBlur: () => blur("email"),
            placeholder: "you@example.com",
            className: touched.email && errors.email ? "border-destructive" : "",
            "data-ocid": "login-email"
          }
        ),
        touched.email && ((_a = errors.email) == null ? void 0 : _a.trim()) && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: t(errors.email) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "login-password", children: t("login_password") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "text-xs text-primary hover:underline transition-smooth",
              children: t("login_forgot")
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "login-password",
              type: showPassword ? "text" : "password",
              autoComplete: "current-password",
              value: password,
              onChange: (e) => {
                setPassword(e.target.value);
                if (touched.password)
                  setErrors(validate(email, e.target.value));
              },
              onBlur: () => blur("password"),
              className: `pe-10 ${touched.password && errors.password ? "border-destructive" : ""}`,
              "data-ocid": "login-password"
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
        touched.password && ((_b = errors.password) == null ? void 0 : _b.trim()) && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: t(errors.password) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Checkbox,
          {
            id: "remember-me",
            checked: rememberMe,
            onCheckedChange: (v) => setRememberMe(!!v),
            "data-ocid": "login-remember"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Label,
          {
            htmlFor: "remember-me",
            className: "text-sm font-normal cursor-pointer text-muted-foreground",
            children: t("login_remember_me")
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "submit",
          className: "w-full rounded-full h-11 text-sm font-semibold mt-1",
          disabled: isDisabled,
          "data-ocid": "login-submit",
          children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin" }),
            "Signing in..."
          ] }) : t("login_btn")
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-sm text-muted-foreground mt-5", children: [
      t("login_no_account"),
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/register",
          className: "text-primary font-semibold hover:underline transition-smooth",
          children: t("login_signup")
        }
      )
    ] })
  ] }) });
}
export {
  Login as default
};
