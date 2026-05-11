import { Clock, Calendar, MapPin } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { useLanguage } from "../i18n/LanguageContext";

interface PendingReservationPageProps {
    onNavigate: (page: string) => void;
    reservationDetails?: {
        roomName?: string;
        date?: string;
        startTime?: string;
        endTime?: string;
    };
}

export function PendingReservationPage({ onNavigate, reservationDetails }: PendingReservationPageProps) {
    const { t, lang } = useLanguage();
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-amber-50 px-4 sm:px-6 pb-10 sm:pb-12" style={{ paddingTop: '20px' }}>
            <div className="max-w-4xl mx-auto w-full">
                {/* Status Card */}
                <Card className="p-6 sm:p-8 md:p-10 bg-white shadow-2xl border-0 rounded-3xl overflow-hidden">
                    <div className="text-center">
                        {/* Animated Clock Icon */}
                        <div className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full mb-6 sm:mb-8 relative">
                            <div className="absolute inset-0 bg-amber-300 rounded-full animate-ping opacity-20"></div>
                            <Clock className="w-10 h-10 sm:w-12 sm:h-12 text-amber-600 relative z-10" />
                        </div>

                        <h2 className="text-slate-900 text-xl sm:text-2xl font-bold mb-6 px-2 leading-relaxed">
                            {t("presv.title")}
                        </h2>

                        <p className="text-slate-600 mb-6 text-sm sm:text-base">
                            {t("presv.sub")}
                        </p>

                        {/* Reservation Details */}
                        {reservationDetails && (
                            <div className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-5 sm:p-6 mb-8 text-start border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow duration-300">
                                <div className="absolute top-0 end-0 w-24 h-24 bg-amber-100 rounded-full blur-3xl -me-12 -mt-12 opacity-50 group-hover:opacity-70 transition-opacity"></div>
                                <div className="absolute bottom-0 start-0 w-20 h-20 bg-blue-50 rounded-full blur-2xl -ms-10 -mb-10 opacity-50 group-hover:opacity-70 transition-opacity"></div>

                                <h3 className="text-slate-800 font-semibold mb-5 text-center flex items-center justify-center gap-2 relative z-10">
                                    <span className="w-8 h-px bg-gradient-to-r from-transparent to-slate-300"></span>
                                    {t("presv.details")}
                                    <span className="w-8 h-px bg-gradient-to-l from-transparent to-slate-300"></span>
                                </h3>

                                <div className="space-y-4 relative z-10">
                                    {reservationDetails.roomName && (
                                        <div className="flex items-center gap-4 group/item">
                                            <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center flex-shrink-0 border border-amber-100 group-hover/item:bg-amber-100 transition-colors">
                                                <MapPin className="w-5 h-5 text-amber-600" />
                                            </div>
                                            <div>
                                                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">{t("conf.room")}</p>
                                                <p className="text-slate-700 font-medium">{reservationDetails.roomName}</p>
                                            </div>
                                        </div>
                                    )}
                                    {reservationDetails.date && (
                                        <div className="flex items-center gap-4 group/item">
                                            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0 border border-blue-100 group-hover/item:bg-blue-100 transition-colors">
                                                <Calendar className="w-5 h-5 text-blue-600" />
                                            </div>
                                            <div>
                                                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">{t("conf.date")}</p>
                                                <p className="text-slate-700 font-medium">{reservationDetails.date}</p>
                                            </div>
                                        </div>
                                    )}
                                    {reservationDetails.startTime && reservationDetails.endTime && (
                                        <div className="flex items-center gap-4 group/item">
                                            <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0 border border-emerald-100 group-hover/item:bg-emerald-100 transition-colors">
                                                <Clock className="w-5 h-5 text-emerald-600" />
                                            </div>
                                            <div>
                                                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">{t("conf.time")}</p>
                                                <p className="text-slate-700 font-medium">{reservationDetails.startTime} - {reservationDetails.endTime}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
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
                                onClick={() => onNavigate("reservations")}
                                className="w-full h-13 sm:h-14 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] font-semibold text-base sm:text-lg"
                            >
                                {t("presv.another")}
                            </Button>

                            <Button
                                type="button"
                                variant="outline"
                                className="w-full h-13 sm:h-14 border-2 border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 rounded-2xl transition-all font-medium text-base sm:text-lg"
                                onClick={() => onNavigate("home")}
                            >
                                {t("presv.home")}
                            </Button>
                        </div>
                    </div>
                </Card>

                {/* Contact Info */}
                <div className="text-center mt-12 sm:mt-16">
                    <p className="text-slate-500 text-sm">
                        {t("presv.help")}
                    </p>
                    <p className="text-slate-600 text-sm font-medium mt-1">
                        01211890115 • 01222291476
                    </p>
                </div>
            </div>
        </div>
    );
}
