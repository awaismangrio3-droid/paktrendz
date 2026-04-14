import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, Package } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useDocumentMeta } from "../hooks/use-document-meta";
import { useAuth } from "../hooks/use-queries";
import { useTranslation } from "../hooks/use-translation";
import { useAuthStore } from "../store";
import type { UserSession } from "../types";

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
  terms?: string;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
}

function getPasswordStrength(pw: string): {
  level: 0 | 1 | 2 | 3 | 4;
  labelKey: string;
} {
  if (pw.length === 0) return { level: 0, labelKey: "" };
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const map: Array<{ level: 0 | 1 | 2 | 3 | 4; labelKey: string }> = [
    { level: 1, labelKey: "register_strength_weak" },
    { level: 1, labelKey: "register_strength_weak" },
    { level: 2, labelKey: "register_strength_fair" },
    { level: 3, labelKey: "register_strength_good" },
    { level: 4, labelKey: "register_strength_strong" },
  ];
  return map[score];
}

const strengthColors = [
  "",
  "bg-destructive",
  "bg-yellow-500",
  "bg-primary/60",
  "bg-primary",
];

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim()) errors.name = "err_required";
  if (!form.email) errors.email = "err_required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = "err_email_invalid";
  if (
    form.phone &&
    !/^(\+92|0)?[3][0-9]{9}$/.test(form.phone.replace(/\s/g, ""))
  )
    errors.phone = "err_phone_invalid";
  if (!form.password) errors.password = "err_required";
  else if (form.password.length < 8) errors.password = "err_password_short";
  if (!form.confirmPassword) errors.confirmPassword = "err_required";
  else if (form.password !== form.confirmPassword)
    errors.confirmPassword = "err_passwords_mismatch";
  if (!form.terms) errors.terms = "err_terms_required";
  return errors;
}

export default function Register() {
  const { t } = useTranslation();
  useDocumentMeta(t("register_title"), "Create your PakTrendz account");

  const { register } = useAuth();
  const { setUser } = useAuthStore();
  const navigate = useNavigate();

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isLoading, setIsLoading] = useState(false);

  const update = (k: keyof FormState, v: string | boolean) => {
    const next = { ...form, [k]: v };
    setForm(next);
    if (touched[k]) setErrors(validate(next));
  };

  function blur(field: string) {
    setTouched((p) => ({ ...p, [field]: true }));
    setErrors(validate(form));
  }

  const strength = getPasswordStrength(form.password);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    setTouched({
      name: true,
      email: true,
      phone: true,
      password: true,
      confirmPassword: true,
      terms: true,
    });
    if (Object.keys(errs).length > 0) return;

    setIsLoading(true);
    try {
      const result = await register({
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
      });
      if (result.__kind__ === "ok") {
        const u = result.ok;
        const session: UserSession = {
          id: u.id.toText(),
          name: u.name,
          email: u.email,
          phone: u.phone,
          role: u.role,
          wishlist: u.wishlist,
        };
        setUser(session, "token");
        toast.success(`Welcome to PakTrendz, ${u.name}! 🎉`);
        void navigate({ to: "/account" });
      } else if (result.__kind__ === "emailTaken") {
        setErrors({ email: "This email is already registered." });
        toast.error("This email is already registered.");
      } else if (result.__kind__ === "invalidInput") {
        toast.error(result.invalidInput);
      }
    } catch {
      toast.error("Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 bg-background">
      <div className="w-full max-w-sm fade-in-up">
        {/* Brand */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-6">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-sm">
              <Package className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold font-display tracking-tight">
              Pak<span className="text-secondary">Trendz</span>
            </span>
          </Link>
          <h1 className="text-2xl font-bold text-foreground">
            {t("register_title")}
          </h1>
          <p className="text-muted-foreground text-sm mt-1.5">
            {t("register_subtitle")}
          </p>
        </div>

        <div className="bg-card rounded-2xl border border-border shadow-sm p-6">
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {/* Name */}
            <div className="space-y-1.5">
              <Label htmlFor="reg-name">{t("register_name")}</Label>
              <Input
                id="reg-name"
                autoComplete="name"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                onBlur={() => blur("name")}
                placeholder="Ahmed Khan"
                className={
                  touched.name && errors.name ? "border-destructive" : ""
                }
                data-ocid="register-name"
              />
              {touched.name && errors.name && (
                <p className="text-xs text-destructive">
                  {t(errors.name as Parameters<typeof t>[0])}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <Label htmlFor="reg-email">{t("register_email")}</Label>
              <Input
                id="reg-email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                onBlur={() => blur("email")}
                placeholder="you@example.com"
                className={
                  touched.email && errors.email ? "border-destructive" : ""
                }
                data-ocid="register-email"
              />
              {touched.email && errors.email && (
                <p className="text-xs text-destructive">
                  {t(errors.email as Parameters<typeof t>[0]) || errors.email}
                </p>
              )}
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <Label htmlFor="reg-phone">
                {t("register_phone")}{" "}
                <span className="text-muted-foreground font-normal">
                  (optional)
                </span>
              </Label>
              <Input
                id="reg-phone"
                type="tel"
                autoComplete="tel"
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                onBlur={() => blur("phone")}
                placeholder="03XX-XXXXXXX"
                className={
                  touched.phone && errors.phone ? "border-destructive" : ""
                }
                data-ocid="register-phone"
              />
              {touched.phone && errors.phone && (
                <p className="text-xs text-destructive">
                  {t(errors.phone as Parameters<typeof t>[0])}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <Label htmlFor="reg-password">{t("register_password")}</Label>
              <div className="relative">
                <Input
                  id="reg-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={form.password}
                  onChange={(e) => update("password", e.target.value)}
                  onBlur={() => blur("password")}
                  className={`pe-10 ${touched.password && errors.password ? "border-destructive" : ""}`}
                  data-ocid="register-password"
                />
                <button
                  type="button"
                  className="absolute end-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
                  onClick={() => setShowPassword((p) => !p)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {/* Strength indicator */}
              {form.password.length > 0 && (
                <div className="space-y-1">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map((lvl) => (
                      <div
                        key={lvl}
                        className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                          lvl <= strength.level
                            ? strengthColors[strength.level]
                            : "bg-border"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {t("register_password_strength")}:{" "}
                    <span
                      className={`font-medium ${strength.level <= 1 ? "text-destructive" : strength.level === 2 ? "text-yellow-600" : "text-primary"}`}
                    >
                      {t(strength.labelKey as Parameters<typeof t>[0])}
                    </span>
                  </p>
                </div>
              )}
              {touched.password && errors.password && (
                <p className="text-xs text-destructive">
                  {t(errors.password as Parameters<typeof t>[0])}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div className="space-y-1.5">
              <Label htmlFor="reg-confirm">
                {t("register_confirm_password")}
              </Label>
              <div className="relative">
                <Input
                  id="reg-confirm"
                  type={showConfirm ? "text" : "password"}
                  autoComplete="new-password"
                  value={form.confirmPassword}
                  onChange={(e) => update("confirmPassword", e.target.value)}
                  onBlur={() => blur("confirmPassword")}
                  className={`pe-10 ${touched.confirmPassword && errors.confirmPassword ? "border-destructive" : ""}`}
                  data-ocid="register-confirm-password"
                />
                <button
                  type="button"
                  className="absolute end-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
                  onClick={() => setShowConfirm((p) => !p)}
                  aria-label={showConfirm ? "Hide password" : "Show password"}
                >
                  {showConfirm ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {touched.confirmPassword && errors.confirmPassword && (
                <p className="text-xs text-destructive">
                  {t(errors.confirmPassword as Parameters<typeof t>[0])}
                </p>
              )}
            </div>

            {/* Terms */}
            <div className="space-y-1.5">
              <div className="flex items-start gap-2.5">
                <Checkbox
                  id="reg-terms"
                  checked={form.terms}
                  onCheckedChange={(v) => update("terms", !!v)}
                  className="mt-0.5"
                  data-ocid="register-terms"
                />
                <Label
                  htmlFor="reg-terms"
                  className="text-sm font-normal cursor-pointer leading-relaxed"
                >
                  {t("register_terms")}{" "}
                  <button
                    type="button"
                    className="text-primary hover:underline transition-smooth font-medium"
                  >
                    {t("register_terms_link")}
                  </button>
                </Label>
              </div>
              {touched.terms && errors.terms && (
                <p className="text-xs text-destructive">
                  {t(errors.terms as Parameters<typeof t>[0])}
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full rounded-full h-11 text-sm font-semibold"
              disabled={isLoading}
              data-ocid="register-submit"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin" />
                  Creating...
                </span>
              ) : (
                t("register_btn")
              )}
            </Button>
          </form>
        </div>

        <p className="text-center text-sm text-muted-foreground mt-5">
          {t("register_have_account")}{" "}
          <Link
            to="/login"
            className="text-primary font-semibold hover:underline transition-smooth"
          >
            {t("register_signin")}
          </Link>
        </p>
      </div>
    </div>
  );
}
