import { useState, useEffect } from "react";
import { API_ENDPOINTS } from "../config/api";
import { Users, Loader2, ArrowLeft, RefreshCw, Search, X, Phone, Calendar, Shield, BookOpen } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../i18n/LanguageContext";
import { LanguageToggle } from "../i18n/LanguageToggle";

interface UserData {
    _id: string;
    name: string;
    email: string;
    phone: string;
    service: string;
    createdAt: string;
    status: string;
    role: string;
}

interface UsersPageProps {
    onNavigate: (page: string) => void;
}

export default function UsersPage({ onNavigate }: UsersPageProps) {
    const [isLoading, setIsLoading] = useState(true);
    const [allUsers, setAllUsers] = useState<UserData[]>([]);
    const [selectedUser, setSelectedUser] = useState<UserData | null>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const { t, lang } = useLanguage();

    useEffect(() => { fetchData(); }, []);

    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => { if (e.key === 'Escape') setSelectedUser(null); };
        window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, []);

    const fetchData = async () => {
        setIsLoading(true);
        try {
            const token = localStorage.getItem("token");
            const headers = { "Authorization": `Bearer ${token}`, "Content-Type": "application/json" };
            const res = await fetch(API_ENDPOINTS.users, { headers });
            const data = await res.json();
            if (res.ok) {
                setAllUsers(data.filter((u: UserData) => u.status === 'approved') || []);
            } else {
                toast.error(data.message || t("udir.failed"));
            }
        } catch {
            toast.error(t("udir.failed"));
        } finally {
            setIsLoading(false);
        }
    };

    const serviceColors: Record<string, string> = {
        'ابتدائى':              'bg-amber-50 text-amber-700 border-amber-200',
        'اعدادى':              'bg-orange-50 text-orange-700 border-orange-200',
        'ثانوى':               'bg-yellow-50 text-yellow-700 border-yellow-200',
        'افراشى':              'bg-emerald-50 text-emerald-700 border-emerald-200',
        'اعداد خدمة جامعة':    'bg-blue-50 text-blue-700 border-blue-200',
        'اعداد خدمة كبار':     'bg-indigo-50 text-indigo-700 border-indigo-200',
        'اخوة الرب':            'bg-purple-50 text-purple-700 border-purple-200',
        'مدرسة القديس ونس':    'bg-pink-50 text-pink-700 border-pink-200',
        'اجتماع الخريجيين':    'bg-teal-50 text-teal-700 border-teal-200',
        'اجتماع الشباب':       'bg-cyan-50 text-cyan-700 border-cyan-200',
        'الاجتماع العام':      'bg-rose-50 text-rose-700 border-rose-200',
        'مسرح العرائس':        'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200',
        'بورفوريوس':           'bg-violet-50 text-violet-700 border-violet-200',
        'باجوم':               'bg-lime-50 text-lime-700 border-lime-200',
        'الكشافة':             'bg-sky-50 text-sky-700 border-sky-200',
        'عرس قانا الجليل':     'bg-stone-50 text-stone-700 border-stone-200',
        'خدمة اخرى':           'bg-slate-100 text-slate-600 border-slate-200',
    };

    const getServiceBadge = (service: string) => {
        const classes = serviceColors[service] || 'bg-amber-50 text-amber-700 border-amber-200';
        return <span className={`${classes} border px-2.5 py-0.5 rounded-full text-xs font-bold whitespace-nowrap`}>{service}</span>;
    };

    const getRoleBadge = (role: string) => {
        if (role === 'admin') {
            return <span className="bg-red-50 text-red-600 border border-red-200 px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider">{t("udir.role.admin")}</span>;
        }
        return <span className="bg-amber-50 text-amber-600 border border-amber-200 px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider">{t("udir.role.servant")}</span>;
    };

    const formatDate = (d: string) =>
        new Date(d).toLocaleDateString(lang === "ar" ? "ar-EG" : "en-US", { year: 'numeric', month: 'short', day: 'numeric' });

    const filteredUsers = allUsers.filter(u =>
        u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.service.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 to-white">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-13 h-13 rounded-full border-[3px] border-amber-200 border-t-amber-500 animate-spin" />
                    <p className="text-amber-700 font-semibold text-sm">{t("udir.loading")}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white font-['Inter',system-ui,sans-serif]">

            {/* User Detail Modal */}
            <AnimatePresence>
                {selectedUser && (
                    <motion.div
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedUser(null)}
                    >
                        <motion.div
                            className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                            onClick={e => e.stopPropagation()}
                            role="dialog"
                            aria-modal="true"
                        >
                            {/* Modal Header */}
                            <div className="bg-gradient-to-br from-amber-50 to-amber-100 px-6 pt-6 pb-5 border-b border-amber-200/50">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3.5">
                                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-200 to-amber-400 flex items-center justify-center font-extrabold text-xl text-amber-900 shadow-lg shadow-amber-200/50 shrink-0">
                                            {selectedUser.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <h2 className="text-slate-800 font-extrabold text-lg">{selectedUser.name}</h2>
                                            <p className="text-slate-500 text-sm mt-0.5 font-medium">{selectedUser.phone || t("udir.noPhone")}</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => setSelectedUser(null)}
                                        className="w-8 h-8 rounded-full bg-white/80 border border-amber-200 flex items-center justify-center cursor-pointer text-slate-400 hover:text-slate-600 hover:bg-white transition-all"
                                        aria-label={t("common.close")}
                                    >
                                        <X size={16} />
                                    </button>
                                </div>
                            </div>

                            {/* Modal Body */}
                            <div className="p-6 overflow-y-auto flex-1">
                                <div className="grid grid-cols-2 gap-5">
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1">
                                            <BookOpen size={9} />{t("udir.modal.serviceLevel")}
                                        </p>
                                        {getServiceBadge(selectedUser.service)}
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1">
                                            <Shield size={9} />{t("udir.modal.systemRole")}
                                        </p>
                                        {getRoleBadge(selectedUser.role)}
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1">
                                            <Phone size={9} />{t("udir.modal.phone")}
                                        </p>
                                        <p className="text-sm font-semibold text-slate-800">{selectedUser.phone || '—'}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1">
                                            <Calendar size={9} />{t("udir.modal.joined")}
                                        </p>
                                        <p className="text-sm font-semibold text-slate-800">{formatDate(selectedUser.createdAt)}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">{t("udir.modal.status")}</p>
                                        <span className="bg-emerald-50 text-emerald-600 border border-emerald-200 px-2.5 py-0.5 rounded-full text-xs font-bold">
                                            ● {selectedUser.status === 'approved' ? t("udir.status.approved") : selectedUser.status}
                                        </span>
                                    </div>
                                    <div className="col-span-2">
                                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">{t("udir.modal.memberId")}</p>
                                        <p className="text-slate-500 text-[11px] font-mono bg-slate-50 px-3 py-2 rounded-lg border border-slate-100 break-all">
                                            {selectedUser._id}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Modal Footer */}
                            <div className="px-6 py-4 border-t border-slate-100 flex justify-end">
                                <button
                                    onClick={() => setSelectedUser(null)}
                                    className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold text-sm cursor-pointer transition-colors"
                                >
                                    {t("udir.modal.close")}
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Hero Header */}
            <div className="relative px-8 pt-8 pb-7 overflow-hidden">
                <div className="absolute -top-10 -right-10 w-[250px] h-[250px] rounded-full bg-[radial-gradient(circle,_rgba(245,158,11,0.08)_0%,_transparent_70%)] pointer-events-none" />
                <div className="max-w-[1280px] mx-auto">
                    <motion.div
                        className="flex items-center justify-between flex-wrap gap-4"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45 }}
                    >
                        <div className="flex items-center gap-5">
                            <button
                                className="flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-200 rounded-xl text-amber-700 text-sm font-semibold hover:bg-amber-100 transition-all cursor-pointer"
                                onClick={() => onNavigate('dashboard')}
                            >
                                <ArrowLeft size={16} className="rtl:rotate-180" />
                                {t("rooms.back")}
                            </button>
                            <div className="w-px h-8 bg-amber-200/50" />
                            <div className="flex items-center gap-3.5">
                                <div className="w-13 h-13 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl shadow-lg flex items-center justify-center">
                                    <Users size={24} className="text-white" />
                                </div>
                                <div>
                                    <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">{t("udir.title")}</h1>
                                    <p className="text-sm text-slate-500 mt-0.5 font-medium">{t("udir.sub", { n: allUsers.length })}</p>
                                </div>
                            </div>
                        </div>
                        <motion.div
                            className="flex gap-2.5 items-center"
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, delay: 0.05 }}
                        >
                            <LanguageToggle />
                            <div className="px-4 py-2 bg-amber-50 border border-amber-200 rounded-xl flex items-center gap-2">
                                <Users size={14} className="text-amber-600" />
                                <span className="text-amber-700 text-sm font-bold">{t("udir.chip.members", { n: filteredUsers.length })}</span>
                            </div>
                            <button
                                className="flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-200 rounded-xl text-amber-700 text-sm font-semibold hover:bg-amber-100 transition-all cursor-pointer disabled:opacity-50"
                                onClick={fetchData}
                                disabled={isLoading}
                            >
                                <RefreshCw size={14} className={isLoading ? 'animate-spin' : ''} />
                                {t("udir.refresh")}
                            </button>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-[1280px] mx-auto px-8 pb-12">
                {/* Search */}
                <motion.div
                    className="relative mb-5"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.1 }}
                >
                    <Search size={16} className="absolute start-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    <input
                        type="text"
                        placeholder={t("udir.search")}
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        className="w-full ps-10 pe-4 py-2.5 bg-white border border-amber-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:border-amber-400 focus:ring-2 focus:ring-amber-100 outline-none transition-all"
                    />
                    {searchQuery && (
                        <button
                            onClick={() => setSearchQuery("")}
                            className="absolute end-3.5 top-1/2 -translate-y-1/2 bg-transparent border-none cursor-pointer text-slate-400 hover:text-slate-600"
                        >
                            <X size={15} />
                        </button>
                    )}
                </motion.div>

                {/* Table */}
                {filteredUsers.length === 0 ? (
                    <motion.div
                        className="py-16 px-6 text-center bg-white rounded-2xl border border-dashed border-amber-200 shadow-sm"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: 0.15 }}
                    >
                        <Users size={40} className="text-slate-300 mx-auto mb-3.5" />
                        <p className="text-slate-600 text-base font-semibold">
                            {searchQuery ? t("udir.emptyResults", { q: searchQuery }) : t("udir.emptyAll")}
                        </p>
                        {searchQuery && (
                            <button
                                onClick={() => setSearchQuery("")}
                                className="mt-3.5 px-5 py-2 bg-amber-50 border border-amber-200 rounded-xl text-amber-700 font-semibold text-sm cursor-pointer hover:bg-amber-100 transition-all"
                            >
                                {t("udir.clear")}
                            </button>
                        )}
                    </motion.div>
                ) : (
                    <motion.div
                        className="bg-white rounded-2xl border border-amber-100 shadow-sm overflow-hidden"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: 0.15 }}
                    >
                        {/* Table header - visible on lg+ */}
                        <div className="hidden lg:grid grid-cols-[2fr_1.6fr_1fr_1.2fr_1.2fr_80px] px-5 py-3 bg-slate-50 border-b border-slate-100">
                            {[t("udir.col.name"), t("udir.col.service"), t("udir.col.role"), t("udir.col.phone"), t("udir.col.registered"), ''].map((h, i) => (
                                <span key={i} className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">{h}</span>
                            ))}
                        </div>

                        {/* Rows */}
                        <div>
                            {filteredUsers.map((user, index) => (
                                <motion.div
                                    key={user._id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3, delay: index * 0.03 }}
                                    className="px-4 py-4 border-b border-slate-100 last:border-b-0 hover:bg-amber-50/30 transition-colors cursor-pointer lg:grid lg:grid-cols-[2fr_1.6fr_1fr_1.2fr_1.2fr_80px] lg:items-center flex flex-col gap-3"
                                    onClick={() => setSelectedUser(user)}
                                >
                                    {/* Name */}
                                    <div className="flex items-center gap-3">
                                        <div className="w-[38px] h-[38px] rounded-full bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center font-extrabold text-[15px] text-amber-800 shrink-0">
                                            {user.name.charAt(0).toUpperCase()}
                                        </div>
                                        <span className="text-slate-800 font-bold text-sm">{user.name}</span>
                                    </div>

                                    {/* Service */}
                                    <div>{getServiceBadge(user.service)}</div>

                                    {/* Role */}
                                    <div>{getRoleBadge(user.role)}</div>

                                    {/* Phone */}
                                    <span className="text-slate-500 text-sm font-medium">{user.phone || '—'}</span>

                                    {/* Date */}
                                    <span className="text-slate-500 text-sm">{formatDate(user.createdAt)}</span>

                                    {/* Action */}
                                    <button
                                        className="px-3.5 py-1.5 bg-amber-50 border border-amber-200 rounded-lg text-amber-700 text-xs font-bold cursor-pointer hover:bg-amber-100 hover:border-amber-300 transition-all whitespace-nowrap"
                                        onClick={e => { e.stopPropagation(); setSelectedUser(user); }}
                                    >
                                        {t("udir.details")}
                                    </button>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
