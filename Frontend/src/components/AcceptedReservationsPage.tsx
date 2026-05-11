import { useState, useEffect } from "react";
import { API_ENDPOINTS } from "../config/api";
import { User, Building, Loader2, ArrowLeft, Calendar, Clock, CheckCircle, Search } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { useLanguage } from "../i18n/LanguageContext";
import { LanguageToggle } from "../i18n/LanguageToggle";

interface Reservation {
    _id: string;
    roomName: string;
    userName: string;
    userService: string;
    date: string;
    startTime: string;
    endTime: string;
    status: string;
}

interface AcceptedReservationsPageProps {
    onNavigate: (page: string) => void;
}

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
};

const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
};

export default function AcceptedReservationsPage({ onNavigate }: AcceptedReservationsPageProps) {
    const [isLoading, setIsLoading] = useState(true);
    const [acceptedReservationsByRoom, setAcceptedReservationsByRoom] = useState<Record<string, Reservation[]>>({});
    const [searchQuery, setSearchQuery] = useState("");
    const { t, lang } = useLanguage();

    useEffect(() => { fetchData(); }, []);

    const fetchData = async () => {
        setIsLoading(true);
        try {
            const token = localStorage.getItem("token");
            const headers = { "Authorization": `Bearer ${token}`, "Content-Type": "application/json" };
            const res = await fetch(`${API_ENDPOINTS.reservations}?status=approved`, { headers });
            const data = await res.json();
            if (res.ok) {
                const reservations: Reservation[] = data.reservations || [];
                const grouped = reservations.reduce((acc, curr) => {
                    const room = curr.roomName || t("rooms.unknown");
                    if (!acc[room]) acc[room] = [];
                    acc[room].push(curr);
                    return acc;
                }, {} as Record<string, Reservation[]>);
                Object.keys(grouped).forEach(room => {
                    grouped[room].sort((a, b) => {
                        const dateA = new Date(a.date).getTime();
                        const dateB = new Date(b.date).getTime();
                        if (dateA !== dateB) return dateA - dateB;
                        return a.startTime.localeCompare(b.startTime);
                    });
                });
                setAcceptedReservationsByRoom(grouped);
            }
        } catch {
            toast.error(t("rooms.failed"));
        } finally {
            setIsLoading(false);
        }
    };

    const formatDate = (d: string) =>
        new Date(d).toLocaleDateString(lang === "ar" ? "ar-EG" : "en-US", { weekday: 'short', month: 'short', day: 'numeric' });

    const totalCount = Object.values(acceptedReservationsByRoom).reduce((s, r) => s + r.length, 0);

    const filteredRooms = Object.entries(acceptedReservationsByRoom).filter(([roomName, reservations]) => {
        if (!searchQuery.trim()) return true;
        const query = searchQuery.toLowerCase();
        if (roomName.toLowerCase().includes(query)) return true;
        return reservations.some(
            res => res.userName.toLowerCase().includes(query) || res.userService.toLowerCase().includes(query)
        );
    });

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 to-white">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-13 h-13 rounded-full border-[3px] border-amber-200 border-t-amber-500 animate-spin" />
                    <p className="text-amber-700 font-semibold text-[15px]">{t("rooms.loading")}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white font-['Inter',system-ui,sans-serif]">
            {/* Header */}
            <div className="relative px-8 pt-8 pb-7 overflow-hidden">
                <div className="max-w-[1280px] mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="flex items-center justify-between flex-wrap gap-4"
                    >
                        <div className="flex items-center gap-5">
                            <button
                                className="flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-200 rounded-xl text-amber-700 text-sm font-semibold hover:bg-amber-100 transition-all cursor-pointer"
                                onClick={() => onNavigate('dashboard')}
                            >
                                <ArrowLeft size={16} className="rtl:rotate-180" />
                                {t("rooms.back")}
                            </button>
                            <div className="w-px h-8 bg-amber-200" />
                            <div className="flex items-center gap-3.5">
                                <div className="w-[52px] h-[52px] rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/25">
                                    <Building size={24} className="text-white" />
                                </div>
                                <div>
                                    <h1 className="text-slate-800 text-2xl font-extrabold tracking-tight">{t("rooms.title")}</h1>
                                    <p className="text-slate-500 text-[13px] mt-0.5 font-medium">{t("rooms.sub")}</p>
                                </div>
                            </div>
                        </div>

                        {/* Summary chips + lang */}
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.05 }}
                            className="flex gap-2.5 items-center"
                        >
                            <LanguageToggle />
                            <div className="px-4 py-2 bg-amber-50 border border-amber-200 rounded-xl flex items-center gap-2">
                                <Building size={14} className="text-amber-600" />
                                <span className="text-amber-700 text-[13px] font-bold">
                                    {t("rooms.chip.rooms", { n: Object.keys(acceptedReservationsByRoom).length })}
                                </span>
                            </div>
                            <div className="px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2">
                                <CheckCircle size={14} className="text-emerald-500" />
                                <span className="text-emerald-600 text-[13px] font-bold">
                                    {t("rooms.chip.approved", { n: totalCount })}
                                </span>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Room Cards Grid */}
            <div className="max-w-[1280px] mx-auto px-8 pb-12">
                {/* Search Input */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                    className="mb-6"
                >
                    <div className="relative max-w-md">
                        <Search size={18} className="absolute start-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            placeholder={t("rooms.search")}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full ps-10 pe-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-200 focus:border-amber-300 transition-all"
                        />
                    </div>
                </motion.div>

                {filteredRooms.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.12 }}
                        className="py-16 px-6 text-center bg-white border-2 border-dashed border-amber-200 rounded-2xl flex flex-col items-center"
                    >
                        <Building size={40} className="text-amber-300 mb-3.5" />
                        <p className="text-slate-600 text-base font-semibold">{t("rooms.emptyTitle")}</p>
                        <p className="text-slate-500 text-[13px] mt-1.5">{t("rooms.emptySub")}</p>
                    </motion.div>
                ) : (
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
                    >
                        {filteredRooms.map(([roomName, reservations]) => (
                            <motion.div
                                key={roomName}
                                variants={itemVariants}
                                className="bg-white rounded-2xl border border-amber-100 shadow-sm overflow-hidden hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                            >
                                {/* Room header */}
                                <div className="px-5 py-4 bg-gradient-to-r from-amber-50 to-amber-100/50 border-b border-amber-100 flex items-center justify-between">
                                    <div className="flex items-center gap-2.5">
                                        <div className="w-8 h-8 rounded-[10px] bg-amber-100 flex items-center justify-center">
                                            <Building size={16} className="text-amber-600" />
                                        </div>
                                        <span className="text-slate-800 font-bold text-sm uppercase tracking-wide">{roomName}</span>
                                    </div>
                                    <span className="bg-amber-100 text-amber-700 text-xs font-bold px-2.5 py-0.5 rounded-full">
                                        {reservations.length}
                                    </span>
                                </div>

                                {/* Reservations list */}
                                <div className="max-h-[380px] overflow-y-auto">
                                    {reservations.map(res => (
                                        <div key={res._id} className="px-4 py-3 border-b border-slate-100 last:border-b-0 hover:bg-amber-50/50 transition-colors">
                                            <div className="flex items-center justify-between mb-2">
                                                <div className="flex items-center gap-1.5">
                                                    <Calendar size={13} className="text-amber-500" />
                                                    <span className="text-slate-700 font-semibold text-sm">{formatDate(res.date)}</span>
                                                </div>
                                                <div className="flex items-center gap-1.5 bg-slate-100 text-slate-600 px-2 py-0.5 rounded-lg">
                                                    <Clock size={11} className="text-slate-500" />
                                                    <span className="text-xs font-bold">{res.startTime} – {res.endTime}</span>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="w-[22px] h-[22px] rounded-full bg-gradient-to-br from-amber-200 to-amber-400 flex items-center justify-center text-[10px] font-extrabold text-amber-800 shrink-0">
                                                    {res.userName.charAt(0).toUpperCase()}
                                                </div>
                                                <span className="text-slate-600 text-sm font-medium truncate">{res.userName}</span>
                                                {res.userService && (
                                                    <>
                                                        <span className="text-slate-400 text-[11px]">·</span>
                                                        <span className="bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded text-xs font-semibold whitespace-nowrap">{res.userService}</span>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </div>
        </div>
    );
}
