import { Clock, Church, Mail, Phone } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { brand } from "../config/brand";
import { useLanguage } from "../i18n/LanguageContext";

interface PendingApprovalPageProps {
    onNavigate: (page: string) => void;
    userEmail?: string;
}

export function PendingApprovalPage({ onNavigate, userEmail }: PendingApprovalPageProps) {
    const { t, lang } = useLanguage();
    return (
        <div className="min-h-screen bg-amber-50/40 px-4 sm:px-6 pt-20 pb-10 sm:pb-12">
            <div className="max-w-4xl mx-auto w-full">
                {/* Logo and Header */}
                <div className="text-center mb-10 sm:mb-16 mt-4 sm:mt-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-amber-400 to-amber-600 rounded-3xl mb-5 shadow-lg transform hover:scale-105 transition-transform">
                        <Church className="w-8 h-8 sm:w-10 sm:h-10 text-white" aria-hidden="true" />
                    </div>
                    <h1 className="text-slate-900 pt-4 mb-2 text-xl sm:text-2xl md:text-3xl font-semibold px-4 leading-tight">
                        {t("pending.thanks")} {t("brand.fullName")}
                    </h1>
                </div>

                {/* Status Card */}
                <Card className="p-6 sm:p-8 md:p-10 bg-white shadow-2xl border-0 rounded-3xl overflow-hidden">
                    <div className="text-center">
                        {/* Animated Clock Icon */}
                        <div className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full mb-6 sm:mb-8 relative">
                            <div className="absolute inset-0 bg-amber-300 rounded-full animate-ping opacity-20" aria-hidden="true"></div>
                            <Clock className="w-10 h-10 sm:w-12 sm:h-12 text-amber-600 relative z-10" aria-hidden="true" />
                        </div>

                        <h2
                            lang={lang}
                            dir={lang === "ar" ? "rtl" : "ltr"}
                            className="text-slate-900 text-xl sm:text-2xl font-bold mb-6 px-2 leading-relaxed"
                        >
                            {t("pending.headline")}
                        </h2>

                        {userEmail && (
                            <div className="flex items-center justify-center gap-3 text-slate-600 mb-8 bg-slate-50 py-4 px-5 rounded-2xl border border-slate-100 mx-auto max-w-md">
                                <Mail className="w-5 h-5 text-slate-400 flex-shrink-0" aria-hidden="true" />
                                <span className="text-sm sm:text-base break-all">{userEmail}</span>
                            </div>
                        )}

                        <div className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 rounded-2xl p-5 sm:p-6 mb-8">
                            <p
                                lang={lang}
                                dir={lang === "ar" ? "rtl" : "ltr"}
                                className="text-amber-900 text-sm sm:text-base leading-relaxed"
                            >
                                <strong className="block mb-1">{t("home.hero.verse")}</strong>
                            </p>
                        </div>

                        <div className="space-y-4">
                            <Button
                                onClick={() => onNavigate("login")}
                                className="w-full h-12 sm:h-14 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] font-semibold text-base sm:text-lg focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
                            >
                                {t("pending.tryLogin")}
                            </Button>

                            <Button
                                type="button"
                                variant="outline"
                                asChild
                                className="w-full h-12 sm:h-14 border-2 border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 rounded-2xl transition-all font-medium text-base sm:text-lg focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
                            >
                                <a href={`tel:${brand.phones[0]}`} className="inline-flex items-center justify-center gap-2">
                                    <Phone className="w-5 h-5" aria-hidden="true" />
                                    {t("pending.contactAdmin")} ({brand.phones[0]})
                                </a>
                            </Button>

                            <Button
                                type="button"
                                variant="ghost"
                                className="w-full h-12 sm:h-14 text-slate-600 hover:text-amber-700 hover:bg-amber-50 rounded-2xl transition-all font-medium text-base sm:text-lg focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
                                onClick={() => onNavigate("home")}
                            >
                                {t("pending.returnHome")}
                            </Button>
                        </div>
                    </div>
                </Card>

                {/* Contact Info */}
                <div className="text-center mt-12 sm:mt-16">
                    <p className="text-slate-500 text-sm">
                        {t("pending.help")}
                    </p>
                    <p className="text-slate-600 text-sm font-medium mt-1">
                        {brand.phones.map((p, i) => (
                            <span key={p}>
                                <a href={`tel:${p}`} className="hover:text-amber-700 transition-colors">{p}</a>
                                {i < brand.phones.length - 1 && " • "}
                            </span>
                        ))}
                    </p>
                </div>
            </div>
        </div>
    );
}
