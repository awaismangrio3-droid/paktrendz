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
  email?: string;
  password?: string;
}

function validate(email: string, password: string): FormErrors {
  const errors: FormErrors = {};
  if (!email) errors.email = "err_required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = "err_email_invalid";
  if (!password) errors.password = "err_required";
  return errors;
}

export default function Login() {
  const { t } = useTranslation();
  useDocumentMeta(t("login_title"), "Sign in to your PakTrendz account");

  const { login, isFetching } = useAuth();
  const { setUser } = useAuthStore();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isLoading, setIsLoading] = useState(false);

  function blur(field: string) {
    setTouched((p) => ({ ...p, [field]: true }));
    setErrors(validate(email, password));
  }

  async function handleSubmit(e: React.FormEvent) {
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
        const session: UserSession = {
          id: u.id.toText(),
          name: u.name,
          email: u.email,
          phone: u.phone,
          role: u.role,
          wishlist: u.wishlist,
        };
        setUser(session, rememberMe ? "remember" : "token");
        toast.success(`Welcome back, ${u.name}! 🎉`);
        void navigate({ to: "/account" });
      } else {
        toast.error("Invalid email or password. Please try again.");
        setErrors({ email: " ", password: " " });
      }
    } catch {
      toast.error("Login failed. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  }

  const isDisabled = isLoading || isFetching;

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
            {t("login_title")}
          </h1>
          <p className="text-muted-foreground text-sm mt-1.5">
            {t("login_subtitle")}
          </p>
        </div>

        {/* Form card */}
        <div className="bg-card rounded-2xl border border-border shadow-sm p-6">
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {/* Email */}
            <div className="space-y-1.5">
              <Label htmlFor="login-email">{t("login_email")}</Label>
              <Input
                id="login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (touched.email)
                    setErrors(validate(e.target.value, password));
                }}
                onBlur={() => blur("email")}
                placeholder="you@example.com"
                className={
                  touched.email && errors.email ? "border-destructive" : ""
                }
                data-ocid="login-email"
              />
              {touched.email && errors.email?.trim() && (
                <p className="text-xs text-destructive">
                  {t(errors.email as Parameters<typeof t>[0])}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="login-password">{t("login_password")}</Label>
                <button
                  type="button"
                  className="text-xs text-primary hover:underline transition-smooth"
                >
                  {t("login_forgot")}
                </button>
              </div>
              <div className="relative">
                <Input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (touched.password)
                      setErrors(validate(email, e.target.value));
                  }}
                  onBlur={() => blur("password")}
                  className={`pe-10 ${touched.password && errors.password ? "border-destructive" : ""}`}
                  data-ocid="login-password"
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
              {touched.password && errors.password?.trim() && (
                <p className="text-xs text-destructive">
                  {t(errors.password as Parameters<typeof t>[0])}
                </p>
              )}
            </div>

            {/* Remember me */}
            <div className="flex items-center gap-2.5">
              <Checkbox
                id="remember-me"
                checked={rememberMe}
                onCheckedChange={(v) => setRememberMe(!!v)}
                data-ocid="login-remember"
              />
              <Label
                htmlFor="remember-me"
                className="text-sm font-normal cursor-pointer text-muted-foreground"
              >
                {t("login_remember_me")}
              </Label>
            </div>

            <Button
              type="submit"
              className="w-full rounded-full h-11 text-sm font-semibold mt-1"
              disabled={isDisabled}
              data-ocid="login-submit"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin" />
                  Signing in...
                </span>
              ) : (
                t("login_btn")
              )}
            </Button>
          </form>
        </div>

        <p className="text-center text-sm text-muted-foreground mt-5">
          {t("login_no_account")}{" "}
          <Link
            to="/register"
            className="text-primary font-semibold hover:underline transition-smooth"
          >
            {t("login_signup")}
          </Link>
        </p>
      </div>
    </div>
  );
}
