import { useState } from "react";
import { ArrowLeft, Church, Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card } from "./ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "./ui/select";
import { toast } from "sonner";
import { API_ENDPOINTS } from "../config/api";
import { brand } from "../config/brand";
import { useLanguage } from "../i18n/LanguageContext";
import { LanguageToggle } from "../i18n/LanguageToggle";

interface RegisterPageProps {
    onRegister: () => void;
    onNavigate: (page: string) => void;
}

export function RegisterPage({ onRegister, onNavigate }: RegisterPageProps) {
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        service: "",
        password: "",
        confirmPassword: "",
    });
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const { t } = useLanguage();

    const handleChange = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validation
        if (
            !formData.fullName ||
            !formData.email ||
            !formData.phone ||
            !formData.service ||
            !formData.password ||
            !formData.confirmPassword
        ) {
            toast.error(t("register.fillAll"));
            return;
        }

        if (!/^01[0-9]{9}$/.test(formData.phone)) {
            toast.error(t("register.phoneInvalid"));
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            toast.error(t("register.passwordsMismatch"));
            return;
        }

        if (formData.password.length < 8) {
            toast.error(t("register.passwordShort"));
            return;
        }

        setIsLoading(true);

        try {
            const response = await fetch(API_ENDPOINTS.register, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: formData.fullName,
                    email: formData.email,
                    phone: formData.phone,
                    service: formData.service,
                    password: formData.password,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || t("register.failed"));
            }

            toast.success(t("register.success"));
            onNavigate("pending");
        } catch (error: unknown) {
            if (error instanceof Error) {
                toast.error(error.message);
            } else {
                toast.error(t("register.failed"));
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-amber-50/40 px-4 py-12">
            <div className="max-w-2xl mx-auto">
                {/* Top: language toggle */}
                <div className="flex justify-end mb-2">
                    <LanguageToggle />
                </div>
                {/* Logo and Header */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl mb-4 shadow-lg">
                        <Church className="w-9 h-9 text-white" />
                    </div>
                    <h1 className="text-slate-900 mb-2">{t("register.title")}</h1>
                    <p className="text-slate-600">
                        {t("register.subtitle")}
                    </p>
                </div>

                {/* Registration Card */}
                <Card className="p-8 bg-white shadow-xl border-slate-200">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Personal Information Section */}
                        <div>
                            <h3 className="text-slate-900 mb-4 pb-2 border-b border-slate-200">
                                {t("register.personal")}
                            </h3>
                            <div className="space-y-4">
                                {/* Full Name */}
                                <div className="space-y-2">
                                    <Label htmlFor="fullName" className="text-slate-700">
                                        {t("register.fullName")} *
                                    </Label>
                                    <div>
                                        <Input
                                            id="fullName"
                                            type="text"
                                            placeholder={t("register.fullNamePlaceholder")}
                                            value={formData.fullName}
                                            onChange={(e) => handleChange("fullName", e.target.value)}
                                            className="h-12 border-slate-200 focus:border-amber-400 focus:ring-amber-400"
                                            disabled={isLoading}
                                        />
                                    </div>
                                </div>

                                {/* Email and Phone */}
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="email" className="text-slate-700">
                                            {t("register.email")} *
                                        </Label>
                                        <div>
                                            <Input
                                                id="email"
                                                type="email"
                                                placeholder={t("register.emailPlaceholder")}
                                                value={formData.email}
                                                onChange={(e) => handleChange("email", e.target.value)}
                                                className="h-12 border-slate-200 focus:border-amber-400 focus:ring-amber-400"
                                                disabled={isLoading}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="phone" className="text-slate-700">
                                            {t("register.phone")} *
                                        </Label>
                                        <div>
                                            <Input
                                                id="phone"
                                                type="tel"
                                                inputMode="numeric"
                                                pattern="01[0-9]{9}"
                                                placeholder={t("register.phonePlaceholder")}
                                                value={formData.phone}
                                                onChange={(e) => handleChange("phone", e.target.value)}
                                                className="h-12 border-slate-200 focus:border-amber-400 focus:ring-amber-400"
                                                disabled={isLoading}
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Service Dropdown */}
                                <div className="space-y-2">
                                    <Label htmlFor="service" className="text-slate-700">
                                        {t("register.service")} *
                                    </Label>
                                    <Select
                                        value={formData.service}
                                        onValueChange={(value) => handleChange("service", value)}
                                        disabled={isLoading}
                                    >
                                        <SelectTrigger className="h-12 border-slate-200 focus:border-amber-400 focus:ring-amber-400">
                                            <SelectValue placeholder={t("register.servicePlaceholder")} />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="ابتدائى"><span lang="ar" dir="rtl">ابتدائى</span></SelectItem>
                                            <SelectItem value="اعدادى"><span lang="ar" dir="rtl">اعدادى</span></SelectItem>
                                            <SelectItem value="ثانوى"><span lang="ar" dir="rtl">ثانوى</span></SelectItem>
                                            <SelectItem value="افراشى"><span lang="ar" dir="rtl">افراشى</span></SelectItem>
                                            <SelectItem value="اعداد خدمة جامعة"><span lang="ar" dir="rtl">اعداد خدمة جامعة</span></SelectItem>
                                            <SelectItem value="اعداد خدمة كبار"><span lang="ar" dir="rtl">اعداد خدمة كبار</span></SelectItem>
                                            <SelectItem value="اخوة الرب"><span lang="ar" dir="rtl">اخوة الرب</span></SelectItem>
                                            <SelectItem value="مدرسة القديس ونس"><span lang="ar" dir="rtl">مدرسة القديس ونس</span></SelectItem>
                                            <SelectItem value="اجتماع الخريجيين"><span lang="ar" dir="rtl">اجتماع الخريجيين</span></SelectItem>
                                            <SelectItem value="اجتماع الشباب"><span lang="ar" dir="rtl">اجتماع الشباب</span></SelectItem>
                                            <SelectItem value="الاجتماع العام"><span lang="ar" dir="rtl">الاجتماع العام</span></SelectItem>
                                            <SelectItem value="مسرح العرائس"><span lang="ar" dir="rtl">مسرح العرائس</span></SelectItem>
                                            <SelectItem value="بورفوريوس"><span lang="ar" dir="rtl">بورفوريوس</span></SelectItem>
                                            <SelectItem value="باجوم"><span lang="ar" dir="rtl">باجوم</span></SelectItem>
                                            <SelectItem value="الكشافة"><span lang="ar" dir="rtl">الكشافة</span></SelectItem>
                                            <SelectItem value="عرس قانا الجليل"><span lang="ar" dir="rtl">عرس قانا الجليل</span></SelectItem>
                                            <SelectItem value="خدمة اخرى"><span lang="ar" dir="rtl">خدمة اخرى</span></SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </div>



                        {/* Security Section */}
                        <div>
                            <h3 className="text-slate-900 mb-4 pb-2 border-b border-slate-200">
                                {t("register.security")}
                            </h3>
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="password" className="text-slate-700">
                                        {t("register.password")} *
                                    </Label>
                                    <div className="relative">
                                        <Input
                                            id="password"
                                            type={showPassword ? "text" : "password"}
                                            placeholder={t("register.passwordPlaceholder")}
                                            value={formData.password}
                                            onChange={(e) => handleChange("password", e.target.value)}
                                            className="h-12 w-full border-slate-200 focus:border-amber-400 focus:ring-amber-400 pe-10"
                                            disabled={isLoading}
                                        />
                                        <button
                                            type="button"
                                            aria-label={showPassword ? t("login.hidePassword") : t("login.showPassword")}
                                            onClick={() => setShowPassword((v) => !v)}
                                            className="absolute end-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2 rounded-md"
                                        >
                                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="confirmPassword" className="text-slate-700">
                                        {t("register.confirmPassword")} *
                                    </Label>
                                    <div className="relative">
                                        <Input
                                            id="confirmPassword"
                                            type={showConfirmPassword ? "text" : "password"}
                                            placeholder={t("register.confirmPasswordPlaceholder")}
                                            value={formData.confirmPassword}
                                            onChange={(e) => handleChange("confirmPassword", e.target.value)}
                                            className="h-12 w-full border-slate-200 focus:border-amber-400 focus:ring-amber-400 pe-10"
                                            disabled={isLoading}
                                        />
                                        <button
                                            type="button"
                                            aria-label={showConfirmPassword ? t("login.hidePassword") : t("login.showPassword")}
                                            onClick={() => setShowConfirmPassword((v) => !v)}
                                            className="absolute end-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2 rounded-md"
                                        >
                                            {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Terms and Conditions */}


                        {/* Submit Button */}
                        <Button
                            type="submit"
                            className="w-full h-12 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white rounded-xl shadow-md hover:shadow-lg transition-all focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <span className="inline-flex items-center gap-2">
                                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                                    {t("register.creating")}
                                </span>
                            ) : (
                                t("register.create")
                            )}
                        </Button>
                    </form>

                    {/* Divider */}
                    <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-200"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-4 bg-white text-slate-500">
                                {t("register.haveAccount")}
                            </span>
                        </div>
                    </div>

                    {/* Login Link */}
                    <Button
                        type="button"
                        variant="outline"
                        className="w-full h-12 border-slate-200 text-slate-700 hover:bg-amber-50 hover:text-amber-700 hover:border-amber-300 rounded-xl transition-all"
                        onClick={() => onNavigate("login")}
                    >
                        {t("register.signIn")}
                    </Button>
                </Card>

                {/* Back to Home */}
                <div className="text-center mt-6">
                    <button
                        onClick={() => onNavigate("home")}
                        className="inline-flex items-center gap-1.5 text-slate-600 hover:text-amber-600 transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2 px-2 py-1"
                    >
                        <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                        {t("register.backHome")}
                    </button>
                </div>

                {/* Footer Note */}
                <p className="text-center text-sm text-slate-500 mt-8">
                    {brand.systemName}
                    <br />
                    {brand.tagline}
                </p>
            </div>
        </div>
    );
}
