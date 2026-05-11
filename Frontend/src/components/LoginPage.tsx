import { useState } from "react";
import { ArrowLeft, ChevronRight, Church, Eye, EyeOff, Loader2, Lock, Mail, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import churchImage from "/images/home.jpg";

import { API_ENDPOINTS } from "../config/api";
import { brand } from "../config/brand";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { useLanguage } from "../i18n/LanguageContext";
import { LanguageToggle } from "../i18n/LanguageToggle";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";

interface LoginPageProps {
  onLogin: (user: any) => void;
  onNavigate: (page: string) => void;
}

export default function LoginPage({ onLogin, onNavigate }: LoginPageProps) {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { t, lang } = useLanguage();

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      toast.error(t("login.fillAll"));
      return;
    }
    setIsLoading(true);
    try {
      const response = await fetch(API_ENDPOINTS.login, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (!response.ok) {
        if (response.status === 403 && data.message?.includes("pending")) {
          toast.error(t("login.pendingMsg"));
          onNavigate("pending");
          return;
        }
        throw new Error(data.message || t("login.failed"));
      }
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      toast.success(t("login.welcomeToast"));
      onLogin(data.user);
      onNavigate("home");
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : t("login.failed"));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row font-sans">
      {/* ─── Hero panel (top on mobile, left on desktop) ─── */}
      <div className="relative overflow-hidden lg:w-1/2 lg:min-h-screen lg:flex-shrink-0">
        <img
          src={churchImage}
          alt={brand.name}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/85 via-slate-900/75 to-amber-900/60 lg:bg-gradient-to-br" />

        {/* Decorative rose-window (desktop only — purely ornamental) */}
        <div className="hidden lg:block absolute top-7 right-7 opacity-10 pointer-events-none" aria-hidden="true">
          <svg width="130" height="130" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="46" fill="none" stroke="white" strokeWidth="1.2" />
            <circle cx="50" cy="50" r="30" fill="none" stroke="white" strokeWidth="0.8" />
            <circle cx="50" cy="50" r="7" fill="white" />
            <line x1="50" y1="4" x2="50" y2="96" stroke="white" strokeWidth="1.2" />
            <line x1="4" y1="50" x2="96" y2="50" stroke="white" strokeWidth="1.2" />
            <line x1="19" y1="19" x2="81" y2="81" stroke="white" strokeWidth="0.7" />
            <line x1="81" y1="19" x2="19" y2="81" stroke="white" strokeWidth="0.7" />
          </svg>
        </div>

        <div className="relative z-10 flex flex-col justify-between gap-8 px-6 py-10 sm:px-10 sm:py-12 lg:p-12 h-full">
          {/* Top row: back + logo */}
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => onNavigate("home")}
              className="inline-flex items-center gap-1.5 text-sm text-white/70 hover:text-white transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 px-1 py-0.5"
            >
              <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              {t("nav.home")}
            </button>
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 lg:w-11 lg:h-11 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center shadow-lg shadow-amber-900/40">
                <Church className="w-4 h-4 lg:w-5 lg:h-5 text-white" aria-hidden="true" />
              </div>
              <span className="text-white font-semibold text-sm lg:text-base tracking-wide">
                {t("brand.fullName")}
              </span>
            </div>
          </div>

          {/* Scripture */}
          <div lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className="text-start">
            <div className="w-9 lg:w-12 h-0.5 bg-amber-400 ms-auto mb-4 lg:mb-6" aria-hidden="true" />
            <blockquote className="text-white/95 text-base lg:text-2xl leading-loose drop-shadow-md mb-2 lg:mb-4">
              {t("home.hero.verse")}
            </blockquote>
            <p className="text-amber-300 text-xs lg:text-sm font-semibold tracking-wider drop-shadow">
              {t("home.hero.verseRef")}
            </p>
          </div>

          {/* Bottom tagline (desktop only) */}
          <p className="hidden lg:block text-white/40 text-sm">
            {t("login.tagline")}
          </p>
        </div>
      </div>

      {/* ─── Form panel ─── */}
      <div className="flex-1 bg-white flex flex-col items-center justify-center px-6 py-10 sm:px-10 sm:py-12 lg:px-10 lg:py-12">
        <motion.div
          className="w-full max-w-md"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          {/* Top: language toggle */}
          <div className="mb-4 flex justify-end">
            <LanguageToggle />
          </div>

          {/* Header */}
          <div className="mb-7 lg:mb-8">
            <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight mb-1.5">
              {t("login.welcome")}
            </h1>
            <p className="text-sm lg:text-base text-slate-500">
              {t("login.subtitle")}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="email" className="text-sm font-medium text-slate-700">
                {t("login.email")}
              </Label>
              <div className="relative">
                <Mail className="absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" aria-hidden="true" />
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder={t("login.emailPlaceholder")}
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  disabled={isLoading}
                  className="h-12 ps-10 pe-4 bg-slate-50 border-slate-200 rounded-xl focus-visible:border-amber-400 focus-visible:ring-amber-400/30"
                />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <Label htmlFor="password" className="text-sm font-medium text-slate-700">
                  {t("login.password")}
                </Label>
                <ForgotPasswordDialog />
              </div>
              <div className="relative">
                <Lock className="absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" aria-hidden="true" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder={t("login.passwordPlaceholder")}
                  value={formData.password}
                  onChange={(e) => handleChange("password", e.target.value)}
                  disabled={isLoading}
                  className="h-12 ps-10 pe-12 bg-slate-50 border-slate-200 rounded-xl focus-visible:border-amber-400 focus-visible:ring-amber-400/30"
                />
                <button
                  type="button"
                  aria-label={showPassword ? t("login.hidePassword") : t("login.showPassword")}
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute end-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2 p-0.5"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <motion.div whileTap={{ scale: 0.98 }}>
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 shadow-md shadow-amber-900/25 hover:shadow-lg hover:shadow-amber-900/30 transition-all disabled:opacity-80 focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
              >
                {isLoading ? (
                  <span className="inline-flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    {t("login.signingIn")}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2">
                    {t("login.signIn")}
                    <ChevronRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                  </span>
                )}
              </Button>
            </motion.div>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-slate-200" />
            <span className="text-[11px] uppercase tracking-widest text-slate-400">{t("login.or")}</span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          {/* Create account */}
          <Button
            type="button"
            variant="outline"
            onClick={() => onNavigate("register")}
            className="w-full h-12 rounded-xl border-slate-200 text-slate-700 hover:bg-amber-50 hover:text-amber-700 hover:border-amber-300 focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
          >
            {t("login.createAccount")}
          </Button>

          <p className="mt-4 text-center text-xs text-slate-400">
            {t("login.approvalNote")}
          </p>
        </motion.div>
      </div>
    </div>
  );
}

/* ─── Forgot-password Dialog (replaces the old dead-end toast) ─── */
function ForgotPasswordDialog() {
  const { t } = useLanguage();
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="text-xs font-medium text-amber-700 hover:text-amber-800 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2 px-1"
        >
          {t("login.forgot")}
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t("login.forgotTitle")}</DialogTitle>
          <DialogDescription>
            {t("login.forgotDesc")}
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-3 py-2">
          <a
            href={`mailto:${brand.email}`}
            className="inline-flex items-center gap-2 text-sm text-slate-700 hover:text-amber-700 transition-colors"
          >
            <Mail className="w-4 h-4 text-slate-400" aria-hidden="true" />
            {brand.email}
          </a>
          {brand.phones.map((p) => (
            <a
              key={p}
              href={`tel:${p}`}
              className="inline-flex items-center gap-2 text-sm text-slate-700 hover:text-amber-700 transition-colors"
            >
              <Phone className="w-4 h-4 text-slate-400" aria-hidden="true" />
              {p}
            </a>
          ))}
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">{t("common.close")}</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
