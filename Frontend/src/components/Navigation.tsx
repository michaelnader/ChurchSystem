import {
  Church,
  LogOut,
  Menu,
  X,
  Home,
  Calendar,
  LayoutDashboard,
  LogIn,
  UserPlus,
} from "lucide-react";
import { Button } from "./ui/button";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "../i18n/LanguageContext";
import { LanguageToggle } from "../i18n/LanguageToggle";

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  user?: any;
  onLogout?: () => void;
}

export function Navigation({
  currentPage,
  onNavigate,
  user,
  onLogout,
}: NavigationProps) {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  const handleNavigate = (page: string) => {
    onNavigate(page);
    setOpen(false);
  };

  // Lock body scroll while drawer is open (prevents background scrolling on iOS)
  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const navLinks = [
    { id: "home", label: t("nav.home"), icon: Home, show: true },
    { id: "reservations", label: t("nav.reservations"), icon: Calendar, show: true },
    {
      id: "dashboard",
      label: t("nav.dashboard"),
      icon: LayoutDashboard,
      show: user?.role === "admin",
    },
  ].filter((l) => l.show);

  return (
    <>
      <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-amber-100/70 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-3">
            {/* Brand */}
            <button
              type="button"
              onClick={() => handleNavigate("home")}
              className="flex flex-shrink-0 items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-lg"
            >
              <div className="w-9 h-9 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                <Church className="w-5 h-5 text-white" />
              </div>
              <span className="text-base sm:text-lg font-semibold text-slate-800 whitespace-nowrap">
                <span className="hidden sm:inline">{t("brand.fullName")}</span>
                <span className="sm:hidden">{t("brand.shortName")}</span>
              </span>
            </button>

            {/* Desktop nav links */}
            <div className="hidden md:flex flex-1 items-center justify-center gap-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = currentPage === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleNavigate(link.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      isActive
                        ? "text-amber-700 bg-amber-50"
                        : "text-slate-600 hover:text-amber-700 hover:bg-amber-50/60"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {link.label}
                  </button>
                );
              })}
            </div>

            {/* Right cluster */}
            <div className="flex flex-shrink-0 items-center gap-2">
              {/* Language toggle — visible on all sizes */}
              <LanguageToggle />

              {/* Desktop auth */}
              <div className="hidden md:flex items-center gap-3">
                {user ? (
                  <>
                    <span className="text-slate-600 text-sm">
                      {t("nav.welcome")}{" "}
                      <span className="text-slate-800 font-medium">
                        {user.name}
                      </span>
                    </span>
                    <Button
                      onClick={onLogout}
                      variant="outline"
                      className="border-slate-200 text-slate-700 hover:bg-slate-50 rounded-full h-9 px-4 text-sm"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      {t("nav.logout")}
                    </Button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => handleNavigate("login")}
                      className="text-slate-600 hover:text-amber-700 transition-colors text-sm font-medium px-3 py-2 rounded-full"
                    >
                      {t("nav.login")}
                    </button>
                    <Button
                      onClick={() => handleNavigate("register")}
                      className="bg-amber-600 hover:bg-amber-700 text-white rounded-full h-9 px-5 text-sm shadow-sm hover:shadow-md transition-shadow"
                    >
                      {t("nav.register")}
                    </Button>
                  </>
                )}
              </div>

              {/* Mobile hamburger — only on small screens */}
              <button
                onClick={() => setOpen(true)}
                className="md:hidden relative w-10 h-10 flex items-center justify-center text-slate-700 hover:text-amber-700 transition-colors rounded-full hover:bg-amber-50/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                aria-label={t("nav.openMenu")}
                aria-expanded={open}
                aria-controls="mobile-drawer"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(false)}
            className="md:hidden fixed inset-0 z-[60] bg-slate-900/50 backdrop-blur-sm"
            aria-hidden="true"
          />
        )}
        {open && (
          <motion.aside
            id="mobile-drawer"
            key="drawer-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", ease: [0.32, 0.72, 0, 1], duration: 0.32 }}
            className="md:hidden fixed inset-y-0 right-0 z-[70] w-[85%] max-w-sm bg-white shadow-2xl flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label={t("nav.menu")}
          >
            {/* Drawer header */}
            <div className="flex items-center justify-between px-5 h-16 border-b border-amber-100/70 flex-shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
                  <Church className="w-4 h-4 text-white" />
                </div>
                <span className="text-base font-semibold text-slate-800">
                  {t("nav.menu")}
                </span>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="w-10 h-10 flex items-center justify-center text-slate-600 hover:text-amber-700 hover:bg-amber-50/60 transition-colors rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                aria-label={t("nav.closeMenu")}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* User card / auth CTAs */}
            {user ? (
              <div className="px-5 py-5 border-b border-amber-100/70 flex-shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-300 to-amber-500 text-white flex items-center justify-center text-lg font-semibold shadow-md flex-shrink-0">
                    {(user.name || "?").trim().charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-800 truncate">
                      {user.name}
                    </p>
                    <p className="text-xs text-amber-700 capitalize">
                      {user.role === "admin" ? t("nav.role.admin") : t("nav.role.member")}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="px-5 py-5 border-b border-amber-100/70 space-y-3 flex-shrink-0">
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t("nav.signInHint")}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    onClick={() => handleNavigate("login")}
                    variant="outline"
                    className="border-amber-300 text-amber-800 hover:bg-amber-50 rounded-full"
                  >
                    <LogIn className="w-4 h-4 mr-2" />
                    {t("nav.login")}
                  </Button>
                  <Button
                    onClick={() => handleNavigate("register")}
                    className="bg-amber-600 hover:bg-amber-700 text-white rounded-full shadow-sm"
                  >
                    <UserPlus className="w-4 h-4 mr-2" />
                    {t("nav.register")}
                  </Button>
                </div>
              </div>
            )}

            {/* Nav links */}
            <nav className="flex-1 overflow-y-auto py-3" aria-label="Mobile">
              <ul className="space-y-1 px-3">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive = currentPage === link.id;
                  return (
                    <li key={link.id}>
                      <button
                        onClick={() => handleNavigate(link.id)}
                        className={`relative w-full flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                          isActive
                            ? "text-amber-700 bg-amber-50"
                            : "text-slate-700 hover:text-amber-700 hover:bg-slate-50"
                        }`}
                      >
                        {isActive && (
                          <span
                            className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-amber-500 rounded-r-full"
                            aria-hidden="true"
                          />
                        )}
                        <Icon
                          className={`w-5 h-5 flex-shrink-0 ${
                            isActive ? "text-amber-600" : "text-slate-400"
                          }`}
                        />
                        <span>{link.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Language toggle in drawer */}
            <div className="px-5 py-3 border-t border-amber-100/70 flex-shrink-0">
              <LanguageToggle variant="drawer" />
            </div>

            {/* Bottom — logout */}
            {user && (
              <div className="px-5 py-4 border-t border-amber-100/70 flex-shrink-0">
                <Button
                  onClick={() => {
                    onLogout?.();
                    setOpen(false);
                  }}
                  variant="outline"
                  className="w-full border-slate-200 text-slate-700 hover:bg-slate-50 rounded-full"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  {t("nav.logout")}
                </Button>
              </div>
            )}
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
