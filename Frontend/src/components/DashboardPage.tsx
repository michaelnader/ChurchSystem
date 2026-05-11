import { useState, useEffect, useRef, useCallback } from "react";
import { API_ENDPOINTS } from "../config/api";
import {
  Calendar, Clock, User, CheckCircle, AlertCircle, Users, Building,
  Loader2, Check, X, Search, Activity, FileText,
  Bell, TrendingUp, TrendingDown, RefreshCw, UserPlus, CalendarCheck, XCircle,
  Sun, Sunrise, Moon, CloudMoon, Minus, Sparkles, BarChart3, ChevronRight, ChevronLeft,
  LayoutDashboard, CalendarDays, UserCog, Home, MapPin, Church, ArrowUpRight, Menu
} from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell
} from "recharts";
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
  createdAt?: string;
  updatedAt?: string;
}

interface UserData {
  _id: string;
  name: string;
  email: string;
  service: string;
  createdAt: string;
  status: string;
}

interface RoomData {
  _id: string;
  name: string;
  description?: string;
}

interface ActivityItem {
  id: string;
  type: 'reservation_pending' | 'user_pending' | 'reservation_approved' | 'reservation_rejected';
  title: string;
  subtitle: string;
  timestamp: Date;
  icon: 'calendar' | 'user' | 'check' | 'x';
  color: 'amber' | 'blue' | 'emerald' | 'red';
}

interface DashboardPageProps {
  onNavigate: (page: string) => void;
  user?: { name: string; email: string; role: string };
}

const AUTO_REFRESH_INTERVAL = 60_000;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
};

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function timeToMinutes(t: string): number {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + (m || 0);
}

export default function DashboardPage({ onNavigate, user }: DashboardPageProps) {
  const { t, lang } = useLanguage();
  const [isLoading, setIsLoading] = useState(true);
  const [pendingReservations, setPendingReservations] = useState<Reservation[]>([]);
  const [pendingUsers, setPendingUsers] = useState<UserData[]>([]);
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [reservationSearch, setReservationSearch] = useState("");
  const [userSearch, setUserSearch] = useState("");
  const [reservationSort, setReservationSort] = useState<'newest' | 'oldest'>('oldest');
  const [userSort, setUserSort] = useState<'newest' | 'oldest'>('oldest');
  const [stats, setStats] = useState({ totalUsers: 0, totalReservations: 0, todayReservations: 0, yesterdayReservations: 0 });
  const [allReservationsCache, setAllReservationsCache] = useState<Reservation[]>([]);
  const [, setRooms] = useState<RoomData[]>([]);
  const [confirmAction, setConfirmAction] = useState<{ id: string; itemType: 'reservation' | 'user'; actionType: 'approve' | 'reject'; itemName: string } | null>(null);
  const [lastRefreshed, setLastRefreshed] = useState<Date>(new Date());
  const refreshTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [secondsUntilRefresh, setSecondsUntilRefresh] = useState(AUTO_REFRESH_INTERVAL / 1000);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'reservations' | 'users'>('overview');

  // Lock body scroll while mobile drawer is open
  useEffect(() => {
    if (!mobileSidebarOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = original; };
  }, [mobileSidebarOpen]);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileSidebarOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileSidebarOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileSidebarOpen]);

  const getGreeting = () => {
    const h = new Date().getHours();
    if (h >= 5 && h < 12) return { text: t("dash.greeting.morning"), icon: Sunrise };
    if (h >= 12 && h < 17) return { text: t("dash.greeting.afternoon"), icon: Sun };
    if (h >= 17 && h < 21) return { text: t("dash.greeting.evening"), icon: CloudMoon };
    return { text: t("dash.greeting.night"), icon: Moon };
  };

  const greeting = getGreeting();
  const GreetingIcon = greeting.icon;
  const userName = user?.name || t("dash.adminFallback");

  const fetchDashboardData = useCallback(async (silent = false) => {
    if (!silent) setIsLoading(true);
    try {
      const token = localStorage.getItem("token");
      const headers = { "Authorization": `Bearer ${token}`, "Content-Type": "application/json" };
      const [pendingResData, pendingUsersData, allResData, allUsersData, roomsData] = await Promise.all([
        fetch(`${API_ENDPOINTS.reservations}?status=pending`, { headers }).then(r => r.json()).catch(() => ({})),
        fetch(API_ENDPOINTS.pendingUsers, { headers }).then(r => r.json()).catch(() => []),
        fetch(API_ENDPOINTS.reservations, { headers }).then(r => r.json()).catch(() => ({})),
        fetch(API_ENDPOINTS.users, { headers }).then(r => r.json()).catch(() => []),
        fetch(API_ENDPOINTS.rooms, { headers }).then(r => r.json()).catch(() => [])
      ]);
      setPendingReservations(pendingResData.reservations || []);
      setPendingUsers(Array.isArray(pendingUsersData) ? pendingUsersData : []);
      const allReservations: Reservation[] = allResData.reservations || [];
      const allUsers = Array.isArray(allUsersData) ? allUsersData : (allUsersData.users || []);
      setAllReservationsCache(allReservations);
      setRooms(Array.isArray(roomsData) ? roomsData : (roomsData.rooms || []));
      const now = new Date();
      const todayStr = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
      const yest = new Date(now); yest.setDate(yest.getDate()-1);
      const yestStr = `${yest.getFullYear()}-${String(yest.getMonth()+1).padStart(2,'0')}-${String(yest.getDate()).padStart(2,'0')}`;
      setStats({
        totalUsers: allUsers.length,
        totalReservations: allReservations.length,
        todayReservations: allReservations.filter(r => r.date?.startsWith(todayStr) && r.status === 'approved').length,
        yesterdayReservations: allReservations.filter(r => r.date?.startsWith(yestStr) && r.status === 'approved').length,
      });
      setLastRefreshed(new Date());
      setSecondsUntilRefresh(AUTO_REFRESH_INTERVAL / 1000);
    } catch (error) {
      if (!silent) toast.error(t("dash.toast.failedLoad"));
    } finally {
      setIsLoading(false);
    }
  }, [t]);

  useEffect(() => { fetchDashboardData(); }, [fetchDashboardData]);

  useEffect(() => {
    refreshTimerRef.current = setInterval(() => fetchDashboardData(true), AUTO_REFRESH_INTERVAL);
    const countdown = setInterval(() => setSecondsUntilRefresh(p => p <= 1 ? AUTO_REFRESH_INTERVAL / 1000 : p - 1), 1000);
    return () => { if (refreshTimerRef.current) clearInterval(refreshTimerRef.current); clearInterval(countdown); };
  }, [fetchDashboardData]);

  const handleReservationAction = async (id: string, status: 'approved' | 'rejected') => {
    setProcessingId(id);
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(API_ENDPOINTS.updateReservationStatus(id), {
        method: 'PATCH',
        headers: { "Authorization": `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
      if (!response.ok) throw new Error();
      toast.success(status === 'approved' ? t("dash.toast.resApproved") : t("dash.toast.resRejected"));
      fetchDashboardData(true);
    } catch { toast.error(t("dash.toast.failedRes")); }
    finally { setProcessingId(null); }
  };

  const handleUserAction = async (id: string, action: 'approve' | 'reject') => {
    setProcessingId(id);
    try {
      const token = localStorage.getItem("token");
      const url = action === 'approve' ? API_ENDPOINTS.approveUser(id) : API_ENDPOINTS.rejectUser(id);
      const response = await fetch(url, { method: 'PUT', headers: { "Authorization": `Bearer ${token}`, "Content-Type": "application/json" } });
      if (!response.ok) throw new Error();
      toast.success(action === 'approve' ? t("dash.toast.userApproved") : t("dash.toast.userRejected"));
      fetchDashboardData(true);
    } catch { toast.error(t("dash.toast.failedUser")); }
    finally { setProcessingId(null); }
  };

  const confirmAndExecute = async () => {
    if (!confirmAction) return;
    const { id, itemType, actionType } = confirmAction;
    setConfirmAction(null);
    if (itemType === 'reservation') await handleReservationAction(id, actionType === 'approve' ? 'approved' : 'rejected');
    else await handleUserAction(id, actionType);
  };

  const dateLocale = lang === "ar" ? "ar-EG" : "en-US";
  const formatDate = (d: string) => new Date(d).toLocaleDateString(dateLocale, { weekday: 'short', month: 'short', day: 'numeric' });
  const formatDateTime = (d: string) => new Date(d).toLocaleString(dateLocale, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
  const timeAgo = (date: Date) => {
    const s = Math.floor((Date.now() - date.getTime()) / 1000);
    if (s < 60) return t("dash.timeAgo.now");
    const m = Math.floor(s / 60); if (m < 60) return t("dash.timeAgo.m", { n: m });
    const h = Math.floor(m / 60); if (h < 24) return t("dash.timeAgo.h", { n: h });
    return t("dash.timeAgo.d", { n: Math.floor(h / 24) });
  };

  const buildActivityFeed = (): ActivityItem[] => {
    const items: ActivityItem[] = [];
    pendingReservations.forEach(r => items.push({ id: `res-p-${r._id}`, type: 'reservation_pending', title: t("dash.activity.requested", { u: r.userName, r: r.roomName }), subtitle: `${formatDate(r.date)} • ${r.startTime}–${r.endTime}`, timestamp: new Date(r.createdAt || r.date), icon: 'calendar', color: 'amber' }));
    pendingUsers.forEach(u => items.push({ id: `user-p-${u._id}`, type: 'user_pending', title: t("dash.activity.registered", { u: u.name }), subtitle: u.service, timestamp: new Date(u.createdAt), icon: 'user', color: 'blue' }));
    allReservationsCache.filter(r => r.status === 'approved' || r.status === 'rejected').forEach(r => {
      const isApproved = r.status === 'approved';
      items.push({ id: `res-${r.status}-${r._id}`, type: isApproved ? 'reservation_approved' : 'reservation_rejected', title: isApproved ? t("dash.activity.approved", { r: r.roomName }) : t("dash.activity.rejected", { r: r.roomName }), subtitle: `${r.userName} • ${formatDate(r.date)}`, timestamp: new Date(r.updatedAt || r.createdAt || r.date), icon: isApproved ? 'check' : 'x', color: isApproved ? 'emerald' : 'red' });
    });
    return items.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime()).slice(0, 8);
  };

  const buildWeeklyChart = () => {
    const now = new Date();
    const dayOfWeek = now.getDay();
    return DAYS.map((label, i) => {
      const d = new Date(now);
      d.setDate(d.getDate() - dayOfWeek + i);
      const dateStr = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
      const count = allReservationsCache.filter(r => r.date?.startsWith(dateStr) && r.status === 'approved').length;
      const isToday = i === dayOfWeek;
      return { label, count, isToday };
    });
  };

  const buildTodaySchedule = () => {
    const now = new Date();
    const todayStr = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
    return allReservationsCache
      .filter(r => r.date?.startsWith(todayStr) && r.status === 'approved')
      .sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime));
  };

  const buildRoomUtilization = () => {
    const roomCounts: Record<string, number> = {};
    allReservationsCache.filter(r => r.status === 'approved').forEach(r => {
      roomCounts[r.roomName] = (roomCounts[r.roomName] || 0) + 1;
    });
    return Object.entries(roomCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  };

  const activityFeed = buildActivityFeed();
  const activityIconMap = { calendar: Calendar, user: UserPlus, check: CalendarCheck, x: XCircle };
  const activityColorMap: Record<string, { bg: string; icon: string; ring: string }> = {
    amber: { bg: 'bg-amber-50', icon: 'text-amber-600', ring: 'ring-amber-100' },
    blue: { bg: 'bg-orange-50', icon: 'text-orange-600', ring: 'ring-orange-100' },
    emerald: { bg: 'bg-emerald-50', icon: 'text-emerald-600', ring: 'ring-emerald-100' },
    red: { bg: 'bg-rose-50', icon: 'text-rose-600', ring: 'ring-rose-100' },
  };
  const totalPending = pendingReservations.length + pendingUsers.length;
  const trendDiff = stats.todayReservations - stats.yesterdayReservations;
  const weeklyData = buildWeeklyChart();
  const todaySchedule = buildTodaySchedule();
  const roomUtilization = buildRoomUtilization();

  const filteredReservations = pendingReservations
    .filter(r => r.roomName.toLowerCase().includes(reservationSearch.toLowerCase()) || r.userName.toLowerCase().includes(reservationSearch.toLowerCase()))
    .sort((a, b) => { const ta = new Date(`${a.date}T${a.startTime}`).getTime(), tb = new Date(`${b.date}T${b.startTime}`).getTime(); return reservationSort === 'newest' ? tb - ta : ta - tb; });

  const filteredUsers = pendingUsers
    .filter(u => u.name.toLowerCase().includes(userSearch.toLowerCase()) || u.service.toLowerCase().includes(userSearch.toLowerCase()))
    .sort((a, b) => { const ta = new Date(a.createdAt).getTime(), tb = new Date(b.createdAt).getTime(); return userSort === 'newest' ? tb - ta : ta - tb; });

  if (isLoading && pendingReservations.length === 0 && pendingUsers.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50/40 via-white to-slate-50">
        <div className="flex flex-col items-center gap-5">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-200/60">
              <Church size={28} className="text-white" />
            </div>
            <div className="absolute -inset-2 rounded-2xl border-2 border-amber-300/60 border-t-transparent animate-spin" />
          </div>
          <p className="text-slate-500 font-semibold text-sm tracking-wide">{t("dash.preparing")}</p>
        </div>
      </div>
    );
  }

  const sidebarItems = [
    { id: 'overview' as const, label: t("dash.tab.overview"), shortLabel: t("dash.tab.overview.short"), icon: LayoutDashboard },
    { id: 'reservations' as const, label: t("dash.tab.reservations"), shortLabel: t("dash.tab.reservations.short"), icon: CalendarDays, badge: pendingReservations.length },
    { id: 'users' as const, label: t("dash.tab.users"), shortLabel: t("dash.tab.users.short"), icon: UserCog, badge: pendingUsers.length },
  ];

  const sidebarNav = [
    { label: t("dash.link.schedules"), icon: Building, page: 'accepted-reservations' },
    { label: t("dash.link.directory"), icon: Users, page: 'users' },
    { label: t("dash.link.backToSite"), icon: Home, page: 'home' },
  ];

  const todayDate = new Date().toLocaleDateString(dateLocale, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/40 via-white to-slate-50/50 flex">
      {/* Confirmation Modal */}
      <AnimatePresence>
        {confirmAction && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl ring-1 ring-slate-200/60"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.2 }}
            >
              <div className={`px-6 py-5 flex items-center gap-4 ${confirmAction.actionType === 'reject' ? 'bg-gradient-to-r from-rose-50 to-rose-100/50' : 'bg-gradient-to-r from-emerald-50 to-emerald-100/50'}`}>
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm ${confirmAction.actionType === 'reject' ? 'bg-white text-rose-600' : 'bg-white text-emerald-600'}`}>
                  {confirmAction.actionType === 'reject' ? <AlertCircle size={22} /> : <CheckCircle size={22} />}
                </div>
                <div>
                  <p className="font-bold text-base text-slate-900">{confirmAction.actionType === 'reject' ? t("dash.confirm.rejectTitle") : t("dash.confirm.approveTitle")}</p>
                  <p className="text-[13px] text-slate-500 mt-0.5">{t("dash.confirm.warning")}</p>
                </div>
              </div>
              <div className="p-6">
                <div className="px-4 py-3.5 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center text-amber-800 font-bold text-sm">
                    {confirmAction.itemName.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm font-semibold text-slate-800 truncate">{confirmAction.itemName}</span>
                </div>
                <div className="flex gap-2.5 justify-end">
                  <button onClick={() => setConfirmAction(null)} className="px-5 py-2.5 border border-slate-200 rounded-xl bg-white font-semibold text-sm cursor-pointer text-slate-600 hover:bg-slate-50 transition-colors">{t("dash.confirm.cancel")}</button>
                  <button
                    onClick={confirmAndExecute}
                    className={`px-5 py-2.5 border-none rounded-xl text-white font-bold text-sm cursor-pointer transition-all ${
                      confirmAction.actionType === 'reject'
                        ? 'bg-gradient-to-br from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 shadow-lg shadow-rose-200/70'
                        : 'bg-gradient-to-br from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 shadow-lg shadow-emerald-200/70'
                    }`}
                  >
                    {confirmAction.actionType === 'reject' ? t("dash.confirm.yesReject") : t("dash.confirm.yesApprove")}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SIDEBAR */}
      <aside className={`hidden lg:flex flex-col bg-white/80 backdrop-blur-xl border-r border-slate-200/70 transition-all duration-300 sticky top-0 h-screen ${sidebarCollapsed ? 'w-[76px]' : 'w-[260px]'}`}>
        <div className={`flex items-center h-[72px] border-b border-slate-100 shrink-0 ${sidebarCollapsed ? 'justify-center px-2' : 'px-5 gap-3'}`}>
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-md shadow-amber-200/60">
              <Church size={20} className="text-white" />
            </div>
            {totalPending > 0 && (
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-rose-500 ring-2 ring-white animate-pulse" />
            )}
          </div>
          {!sidebarCollapsed && (
            <div className="min-w-0">
              <p className="text-slate-900 font-bold text-[15px] truncate leading-tight">{t("dash.brand.short")}</p>
              <p className="text-amber-600 font-medium text-[11px] tracking-wide">{t("dash.brand.tagline")}</p>
            </div>
          )}
        </div>

        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {!sidebarCollapsed && (
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400 mb-2 px-3">{t("dash.workspace")}</p>
          )}
          {sidebarItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative w-full flex items-center gap-3 rounded-xl transition-all cursor-pointer border-none group ${
                  sidebarCollapsed ? 'justify-center p-3' : 'px-3 py-2.5'
                } ${isActive
                  ? 'bg-gradient-to-r from-amber-50 to-amber-50/30 text-amber-700'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                }`}
                title={sidebarCollapsed ? item.label : undefined}
              >
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-[3px] rounded-r-full bg-gradient-to-b from-amber-400 to-amber-600" />
                )}
                <Icon size={18} className={isActive ? 'text-amber-600' : 'text-slate-400 group-hover:text-slate-600'} />
                {!sidebarCollapsed && (
                  <>
                    <span className="text-[13px] font-semibold flex-1 text-start">{item.label}</span>
                    {item.badge !== undefined && item.badge > 0 && (
                      <span className={`min-w-[22px] h-[22px] flex items-center justify-center rounded-full text-[11px] font-bold px-1.5 ${
                        isActive ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-600 group-hover:bg-amber-100 group-hover:text-amber-700'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
                {sidebarCollapsed && item.badge !== undefined && item.badge > 0 && (
                  <span className="absolute top-1 right-1 min-w-[16px] h-[16px] flex items-center justify-center px-1 rounded-full text-[9px] font-bold bg-amber-500 text-white">{item.badge}</span>
                )}
              </button>
            );
          })}

          <div className={`my-4 border-t border-slate-100 ${sidebarCollapsed ? 'mx-2' : 'mx-3'}`} />

          {!sidebarCollapsed && (
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400 mb-2 px-3">{t("dash.quickLinks")}</p>
          )}
          {sidebarNav.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.page}
                onClick={() => onNavigate(item.page)}
                className={`w-full flex items-center gap-3 rounded-xl transition-all cursor-pointer border-none text-slate-500 hover:bg-slate-50 hover:text-slate-800 group ${
                  sidebarCollapsed ? 'justify-center p-3' : 'px-3 py-2.5'
                }`}
                title={sidebarCollapsed ? item.label : undefined}
              >
                <Icon size={18} className="text-slate-400 group-hover:text-slate-600" />
                {!sidebarCollapsed && <span className="text-[13px] font-medium">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* User card + collapse */}
        <div className="p-3 border-t border-slate-100 space-y-2">
          {!sidebarCollapsed && (
            <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-gradient-to-br from-amber-50/60 to-white border border-amber-100/60">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center font-bold text-white text-sm shrink-0 shadow-sm">
                {userName.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[12px] font-bold text-slate-800 truncate leading-tight">{userName}</p>
                <p className="text-[10px] text-amber-600 font-semibold uppercase tracking-wide">{t("dash.administrator")}</p>
              </div>
            </div>
          )}
          {!sidebarCollapsed && (
            <LanguageToggle variant="drawer" className="!h-9" />
          )}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className={`w-full py-2 rounded-xl text-slate-400 text-xs font-semibold cursor-pointer hover:bg-slate-50 hover:text-slate-600 transition-all flex items-center justify-center gap-1.5`}
          >
            {sidebarCollapsed ? <ChevronRight size={14} /> : <><ChevronLeft size={14} /> {t("dash.collapse")}</>}
          </button>
        </div>
      </aside>

      {/* MOBILE SIDEBAR DRAWER */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <motion.div
            key="dashboard-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileSidebarOpen(false)}
            className="lg:hidden fixed inset-0 z-[60] bg-slate-900/50 backdrop-blur-sm"
            aria-hidden="true"
          />
        )}
        {mobileSidebarOpen && (
          <motion.aside
            id="dashboard-mobile-drawer"
            key="dashboard-drawer-panel"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", ease: [0.32, 0.72, 0, 1], duration: 0.32 }}
            className="lg:hidden fixed inset-y-0 left-0 z-[70] w-[85%] max-w-[300px] bg-white shadow-2xl flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label={t("dash.menuLabel")}
          >
            {/* Drawer header */}
            <div className="flex items-center justify-between h-[72px] px-5 border-b border-slate-100 flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-md shadow-amber-200/60">
                    <Church size={20} className="text-white" />
                  </div>
                  {totalPending > 0 && (
                    <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-rose-500 ring-2 ring-white animate-pulse" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-slate-900 font-bold text-[15px] truncate leading-tight">{t("dash.brand.short")}</p>
                  <p className="text-amber-600 font-medium text-[11px] tracking-wide">{t("dash.brand.tagline")}</p>
                </div>
              </div>
              <button
                onClick={() => setMobileSidebarOpen(false)}
                className="w-9 h-9 flex items-center justify-center rounded-full text-slate-500 hover:text-amber-700 hover:bg-amber-50/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                aria-label={t("dash.closeMenu")}
              >
                <X size={18} />
              </button>
            </div>

            {/* User card */}
            <div className="px-3 pt-4 pb-2 flex-shrink-0">
              <div className="flex items-center gap-3 px-3 py-3 rounded-xl bg-gradient-to-br from-amber-50/70 to-white border border-amber-100/60">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center font-bold text-white text-sm shrink-0 shadow-sm">
                  {userName.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-bold text-slate-800 truncate leading-tight">{userName}</p>
                  <p className="text-[10px] text-amber-600 font-semibold uppercase tracking-wide">{t("dash.administrator")}</p>
                </div>
              </div>
            </div>

            {/* Nav body */}
            <nav className="flex-1 overflow-y-auto px-3 pb-4 pt-2 space-y-1" aria-label={t("dash.menuLabel")}>
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400 mb-2 px-3 mt-2">{t("dash.workspace")}</p>
              {sidebarItems.map(item => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileSidebarOpen(false);
                    }}
                    className={`relative w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all border-none group ${
                      isActive
                        ? 'bg-gradient-to-r from-amber-50 to-amber-50/30 text-amber-700'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                    }`}
                  >
                    {isActive && (
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-[3px] rounded-r-full bg-gradient-to-b from-amber-400 to-amber-600" />
                    )}
                    <Icon size={18} className={isActive ? 'text-amber-600' : 'text-slate-400 group-hover:text-slate-600'} />
                    <span className="text-[14px] font-semibold flex-1 text-start">{item.label}</span>
                    {item.badge !== undefined && item.badge > 0 && (
                      <span className={`min-w-[22px] h-[22px] flex items-center justify-center rounded-full text-[11px] font-bold px-1.5 ${
                        isActive ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-600 group-hover:bg-amber-100 group-hover:text-amber-700'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}

              <div className="my-3 border-t border-slate-100 mx-2" />

              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400 mb-2 px-3">{t("dash.quickLinks")}</p>
              {sidebarNav.map(item => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.page}
                    onClick={() => {
                      onNavigate(item.page);
                      setMobileSidebarOpen(false);
                    }}
                    className="w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all border-none text-slate-600 hover:bg-slate-50 hover:text-slate-800 group"
                  >
                    <Icon size={18} className="text-slate-400 group-hover:text-slate-600" />
                    <span className="text-[14px] font-medium">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Language toggle + footer note */}
            <div className="px-3 py-3 border-t border-slate-100 flex-shrink-0 space-y-2">
              <LanguageToggle variant="drawer" />
              <p className="text-[10px] text-slate-400 text-center">
                {t("dash.activity.updated", { t: timeAgo(lastRefreshed) })}
              </p>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* MAIN CONTENT */}
      <main className="flex-1 min-w-0">
        <motion.div
          className="min-h-screen"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          key={activeTab}
        >
          {/* Top bar */}
          <motion.div className="bg-white/70 backdrop-blur-xl border-b border-slate-200/70 px-4 sm:px-8 py-4 sticky top-0 z-30" variants={itemVariants}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 sm:gap-4">
                <button
                  onClick={() => setMobileSidebarOpen(true)}
                  className="lg:hidden w-11 h-11 flex items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-amber-300 hover:text-amber-700 hover:bg-amber-50/40 active:scale-95 transition-all shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 cursor-pointer relative"
                  aria-label={t("dash.openMenu")}
                  aria-expanded={mobileSidebarOpen}
                  aria-controls="dashboard-mobile-drawer"
                >
                  <Menu size={20} />
                  {totalPending > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white" aria-hidden="true" />
                  )}
                </button>
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-200/60">
                  <GreetingIcon size={22} className="text-white" />
                </div>
                <div>
                  <h1 className="text-xl sm:text-[22px] font-extrabold text-slate-900 tracking-tight leading-tight">
                    {greeting.text}, {userName}
                  </h1>
                  <p className="text-slate-500 text-[12px] sm:text-[13px] font-medium mt-0.5 flex items-center gap-1.5">
                    <Calendar size={11} className="text-amber-500" />
                    {todayDate}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <LanguageToggle />
                {totalPending > 0 && (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-amber-600 text-white text-xs font-bold px-3 py-2 rounded-xl shadow-md shadow-amber-200/60"
                  >
                    <Bell size={12} className="animate-pulse" />
                    {t("dash.pendingChip", { n: totalPending })}
                  </motion.div>
                )}
                <button
                  onClick={() => { fetchDashboardData(); setSecondsUntilRefresh(AUTO_REFRESH_INTERVAL / 1000); }}
                  className="flex items-center gap-1.5 px-3 py-2 bg-white border border-slate-200 rounded-xl text-slate-600 text-xs font-semibold cursor-pointer hover:border-amber-300 hover:text-amber-600 hover:shadow-sm transition-all"
                  title={t("dash.refresh")}
                >
                  <RefreshCw size={13} className={isLoading ? 'animate-spin' : ''} />
                  <span className="tabular-nums">{secondsUntilRefresh}s</span>
                </button>
              </div>
            </div>

            {/* Mobile tab switcher */}
            <div className="flex lg:hidden gap-1 mt-4 bg-slate-100/80 rounded-xl p-1">
              {sidebarItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer border-none ${
                    activeTab === item.id ? 'bg-white text-amber-700 shadow-sm' : 'text-slate-500'
                  }`}
                >
                  {item.shortLabel}
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="ms-1 bg-amber-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{item.badge}</span>
                  )}
                </button>
              ))}
            </div>
          </motion.div>

          {/* TAB: Overview */}
          {activeTab === 'overview' && (
            <div className="p-4 sm:p-6 lg:p-8 space-y-6">
              {/* Welcome banner */}
              <motion.div
                variants={itemVariants}
                className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-500 via-amber-500 to-orange-500 p-6 sm:p-8 shadow-xl shadow-amber-200/40"
              >
                <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
                <div className="absolute -bottom-20 -left-10 w-72 h-72 rounded-full bg-orange-300/20 blur-3xl" />
                <div className="relative flex flex-wrap items-center justify-between gap-4">
                  <div className="flex-1 min-w-[260px]">
                    <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-sm text-white text-[11px] font-bold px-2.5 py-1 rounded-full mb-3">
                      <Sparkles size={11} /> {t("dash.banner.kicker")}
                    </div>
                    <h2 className="text-white text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                      {totalPending > 0
                        ? t("dash.banner.headlineSome", {
                            n: totalPending,
                            item: totalPending === 1 ? t("dash.banner.itemSingular") : t("dash.banner.itemPlural"),
                          })
                        : t("dash.banner.headlineNone")
                      }
                    </h2>
                    <p className="text-amber-50 text-[13px] sm:text-sm mt-1.5 max-w-xl">
                      {totalPending > 0
                        ? t("dash.banner.subSome", { r: pendingReservations.length, u: pendingUsers.length })
                        : t("dash.banner.subNone")
                      }
                    </p>
                  </div>
                  {totalPending > 0 && (
                    <button
                      onClick={() => setActiveTab(pendingReservations.length >= pendingUsers.length ? 'reservations' : 'users')}
                      className="group inline-flex items-center gap-2 bg-white text-amber-700 font-bold text-sm px-5 py-3 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5 cursor-pointer"
                    >
                      {t("dash.banner.review")}
                      <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform rtl:rotate-90" />
                    </button>
                  )}
                </div>
              </motion.div>

              {/* KPI Cards */}
              <motion.div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4" variants={itemVariants}>
                {/* Pending */}
                <div className="group relative overflow-hidden bg-white rounded-2xl border border-slate-200/70 p-5 transition-all hover:shadow-xl hover:shadow-amber-100/60 hover:-translate-y-0.5 hover:border-amber-200">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-amber-50 rounded-full -translate-y-8 translate-x-8 opacity-60" />
                  <div className="relative">
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center">
                        <Bell size={18} className="text-amber-700" />
                      </div>
                      {totalPending > 0 && <div className="w-2.5 h-2.5 rounded-full bg-amber-500 ring-4 ring-amber-100 animate-pulse" />}
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-400">{t("dash.kpi.pending")}</p>
                    <p className="text-slate-900 text-3xl sm:text-4xl font-extrabold tracking-tight leading-none mt-1">{totalPending}</p>
                    <p className="text-[11px] font-medium text-slate-500 mt-2">
                      {t("dash.kpi.pendingSub", { r: pendingReservations.length, u: pendingUsers.length })}
                    </p>
                  </div>
                </div>

                {/* Users */}
                <div className="group relative overflow-hidden bg-white rounded-2xl border border-slate-200/70 p-5 transition-all hover:shadow-xl hover:shadow-orange-100/60 hover:-translate-y-0.5 hover:border-orange-200">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-orange-50 rounded-full -translate-y-8 translate-x-8 opacity-60" />
                  <div className="relative">
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center">
                        <Users size={18} className="text-orange-700" />
                      </div>
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-400">{t("dash.kpi.users")}</p>
                    <p className="text-slate-900 text-3xl sm:text-4xl font-extrabold tracking-tight leading-none mt-1">{stats.totalUsers}</p>
                    <p className="text-[11px] font-medium text-slate-500 mt-2">{t("dash.kpi.usersSub")}</p>
                  </div>
                </div>

                {/* Bookings */}
                <div className="group relative overflow-hidden bg-white rounded-2xl border border-slate-200/70 p-5 transition-all hover:shadow-xl hover:shadow-emerald-100/60 hover:-translate-y-0.5 hover:border-emerald-200">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-full -translate-y-8 translate-x-8 opacity-60" />
                  <div className="relative">
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center">
                        <FileText size={18} className="text-emerald-700" />
                      </div>
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-400">{t("dash.kpi.bookings")}</p>
                    <p className="text-slate-900 text-3xl sm:text-4xl font-extrabold tracking-tight leading-none mt-1">{stats.totalReservations}</p>
                    <p className="text-[11px] font-medium text-slate-500 mt-2">{t("dash.kpi.bookingsSub")}</p>
                  </div>
                </div>

                {/* Today */}
                <div className="group relative overflow-hidden bg-white rounded-2xl border border-slate-200/70 p-5 transition-all hover:shadow-xl hover:shadow-amber-100/60 hover:-translate-y-0.5 hover:border-amber-200">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-amber-50 rounded-full -translate-y-8 translate-x-8 opacity-60" />
                  <div className="relative">
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center">
                        <Activity size={18} className="text-amber-700" />
                      </div>
                      <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-md ${
                        trendDiff > 0 ? 'bg-emerald-50 text-emerald-700' : trendDiff < 0 ? 'bg-rose-50 text-rose-600' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {trendDiff > 0 ? <TrendingUp size={10} /> : trendDiff < 0 ? <TrendingDown size={10} /> : <Minus size={10} />}
                        {trendDiff > 0 ? `+${trendDiff}` : trendDiff === 0 ? '0' : trendDiff}
                      </span>
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-400">{t("dash.kpi.today")}</p>
                    <p className="text-slate-900 text-3xl sm:text-4xl font-extrabold tracking-tight leading-none mt-1">{stats.todayReservations}</p>
                    <p className="text-[11px] font-medium text-slate-500 mt-2">{t("dash.kpi.todaySub", { n: stats.yesterdayReservations })}</p>
                  </div>
                </div>
              </motion.div>

              {/* Charts row */}
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-5">
                {/* Weekly Chart */}
                <motion.div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/70 overflow-hidden shadow-sm" variants={itemVariants}>
                  <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center">
                        <BarChart3 size={17} className="text-amber-700" />
                      </div>
                      <div>
                        <p className="text-slate-900 font-bold text-[14px] leading-tight">{t("dash.weekly.title")}</p>
                        <p className="text-slate-400 text-[11px] font-medium mt-0.5">{t("dash.weekly.sub")}</p>
                      </div>
                    </div>
                    <span className="text-slate-500 text-[11px] font-semibold bg-slate-50 px-2.5 py-1 rounded-md">{t("dash.weekly.total", { n: allReservationsCache.filter(r => r.status === 'approved').length })}</span>
                  </div>
                  <div className="px-4 py-5 h-[220px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={weeklyData} barCategoryGap="22%">
                        <defs>
                          <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#f59e0b" stopOpacity={1} />
                            <stop offset="100%" stopColor="#fbbf24" stopOpacity={0.85} />
                          </linearGradient>
                          <linearGradient id="barGradientLight" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#fde68a" stopOpacity={1} />
                            <stop offset="100%" stopColor="#fef3c7" stopOpacity={0.9} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="label" tick={{ fontSize: 12, fill: '#94a3b8', fontWeight: 600 }} axisLine={false} tickLine={false} />
                        <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={28} />
                        <Tooltip
                          cursor={{ fill: 'rgba(245,158,11,0.06)' }}
                          contentStyle={{ borderRadius: 14, border: '1px solid #f1f5f9', boxShadow: '0 8px 24px rgba(0,0,0,0.08)', fontSize: 13, fontWeight: 600, padding: '8px 12px' }}
                          labelStyle={{ color: '#475569', fontWeight: 700, marginBottom: 2 }}
                        />
                        <Bar dataKey="count" radius={[8, 8, 0, 0]} name="Bookings">
                          {weeklyData.map((entry, index) => (
                            <Cell key={index} fill={entry.isToday ? 'url(#barGradient)' : 'url(#barGradientLight)'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </motion.div>

                {/* Room utilization */}
                <motion.div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/70 overflow-hidden shadow-sm" variants={itemVariants}>
                  <div className="px-6 py-5 border-b border-slate-100 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center">
                      <Building size={17} className="text-orange-700" />
                    </div>
                    <div>
                      <p className="text-slate-900 font-bold text-[14px] leading-tight">{t("dash.rooms.title")}</p>
                      <p className="text-slate-400 text-[11px] font-medium mt-0.5">{t("dash.rooms.sub")}</p>
                    </div>
                  </div>
                  <div className="p-5 space-y-3.5">
                    {roomUtilization.length === 0 ? (
                      <div className="py-8 text-center">
                        <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center mx-auto mb-2">
                          <Building size={20} className="text-slate-300" />
                        </div>
                        <p className="text-slate-400 text-sm">{t("dash.rooms.empty")}</p>
                      </div>
                    ) : roomUtilization.map((room, i) => {
                      const maxCount = roomUtilization[0]?.count || 1;
                      const pct = Math.round((room.count / maxCount) * 100);
                      return (
                        <div key={room.name} className="flex items-center gap-3">
                          <span className={`w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-extrabold shrink-0 ${
                            i === 0 ? 'bg-gradient-to-br from-amber-400 to-amber-500 text-white shadow-sm shadow-amber-200' :
                            i === 1 ? 'bg-amber-100 text-amber-700' :
                            i === 2 ? 'bg-orange-100 text-orange-700' :
                            'bg-slate-100 text-slate-500'
                          }`}>{i+1}</span>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="text-[12px] font-semibold text-slate-700 truncate">{room.name}</span>
                              <span className="text-[12px] font-bold text-slate-700 tabular-nums shrink-0 ml-2">{room.count}</span>
                            </div>
                            <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-500 transition-all duration-700"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              </div>

              {/* Today's Schedule + Activity Feed */}
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-5">
                <motion.div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/70 overflow-hidden shadow-sm" variants={itemVariants}>
                  <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center">
                        <CalendarDays size={17} className="text-emerald-700" />
                      </div>
                      <div>
                        <p className="text-slate-900 font-bold text-[14px] leading-tight">{t("dash.today.title")}</p>
                        <p className="text-slate-400 text-[11px] font-medium mt-0.5">{t("dash.today.sub")}</p>
                      </div>
                    </div>
                    <span className="text-emerald-700 bg-emerald-50 text-[11px] font-bold px-2.5 py-1 rounded-md">{todaySchedule.length}</span>
                  </div>
                  <div className="max-h-[320px] overflow-y-auto">
                    {todaySchedule.length === 0 ? (
                      <div className="py-12 px-6 text-center">
                        <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mx-auto mb-3">
                          <CalendarDays size={24} className="text-slate-300" />
                        </div>
                        <p className="text-slate-700 font-bold text-sm">{t("dash.today.freeTitle")}</p>
                        <p className="text-slate-400 text-[12px] mt-1">{t("dash.today.freeSub")}</p>
                      </div>
                    ) : todaySchedule.map((res, i) => (
                      <div key={res._id} className={`px-6 py-4 flex items-center gap-4 hover:bg-amber-50/30 transition-colors ${i < todaySchedule.length - 1 ? 'border-b border-slate-100' : ''}`}>
                        <div className="text-center shrink-0 w-[68px] py-1.5 px-2 rounded-xl bg-gradient-to-br from-amber-50 to-amber-100/60 border border-amber-100">
                          <p className="text-amber-700 text-[13px] font-extrabold leading-tight tabular-nums">{res.startTime}</p>
                          <p className="text-amber-600/70 text-[10px] font-semibold mt-0.5">{t("dash.today.to")} {res.endTime}</p>
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <MapPin size={12} className="text-amber-500 shrink-0" />
                            <span className="text-slate-900 text-[14px] font-bold truncate">{res.roomName}</span>
                          </div>
                          <p className="text-slate-500 text-[12px] mt-1 truncate flex items-center gap-1.5">
                            <span className="w-1 h-1 rounded-full bg-slate-300" />
                            {res.userName}
                            <span className="text-slate-300">·</span>
                            <span className="bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded-md text-[10px] font-semibold">{res.userService}</span>
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>

                <motion.div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/70 overflow-hidden shadow-sm" variants={itemVariants}>
                  <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center">
                        <Sparkles size={17} className="text-amber-700" />
                      </div>
                      <div>
                        <p className="text-slate-900 font-bold text-[14px] leading-tight">{t("dash.activity.title")}</p>
                        <p className="text-slate-400 text-[11px] font-medium mt-0.5">{t("dash.activity.updated", { t: timeAgo(lastRefreshed) })}</p>
                      </div>
                    </div>
                  </div>
                  <div className="max-h-[320px] overflow-y-auto">
                    {activityFeed.length === 0 ? (
                      <div className="py-12 px-6 text-center">
                        <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mx-auto mb-3">
                          <Activity size={24} className="text-slate-300" />
                        </div>
                        <p className="text-slate-700 font-bold text-sm">{t("dash.activity.quietTitle")}</p>
                        <p className="text-slate-400 text-[12px] mt-1">{t("dash.activity.quietSub")}</p>
                      </div>
                    ) : activityFeed.map((item, i) => {
                      const IconComp = activityIconMap[item.icon];
                      const c = activityColorMap[item.color];
                      return (
                        <div key={item.id} className={`px-5 py-3.5 flex items-start gap-3 hover:bg-slate-50/60 transition-colors ${i < activityFeed.length - 1 ? 'border-b border-slate-100' : ''}`}>
                          <div className={`w-8 h-8 rounded-xl ${c.bg} ring-4 ${c.ring} flex items-center justify-center shrink-0 mt-0.5`}>
                            <IconComp size={13} className={c.icon} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-slate-800 font-semibold text-[12px] leading-snug truncate">{item.title}</p>
                            <p className="text-slate-400 text-[11px] mt-0.5 truncate">{item.subtitle}</p>
                          </div>
                          <span className="text-slate-400 text-[10px] font-medium shrink-0 mt-1">{timeAgo(item.timestamp)}</span>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              </div>
            </div>
          )}

          {/* TAB: Pending Reservations */}
          {activeTab === 'reservations' && (
            <div className="p-4 sm:p-6 lg:p-8">
              <motion.div className="bg-white rounded-2xl border border-slate-200/70 shadow-sm overflow-hidden flex flex-col max-h-[calc(100vh-160px)]" variants={itemVariants}>
                <div className="px-6 py-5 border-b border-slate-100 bg-gradient-to-r from-amber-50/80 via-amber-50/40 to-white flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-md shadow-amber-200">
                      <Clock size={20} className="text-white" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-slate-900 font-bold text-[15px]">{t("dash.pendres.title")}</span>
                        <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full text-[11px] font-bold bg-amber-500 text-white">{pendingReservations.length}</span>
                      </div>
                      <p className="text-slate-500 text-[12px] font-medium mt-0.5">{t("dash.pendres.sub")}</p>
                    </div>
                  </div>
                </div>
                <div className="px-5 py-4 border-b border-slate-100 flex gap-2 bg-slate-50/40">
                  <div className="relative flex-1">
                    <Search size={15} className="absolute start-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    <input className="w-full ps-10 pe-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium outline-none transition-all focus:border-amber-400 focus:ring-2 focus:ring-amber-100 placeholder:text-slate-400" placeholder={t("dash.pendres.search")} value={reservationSearch} onChange={e => setReservationSearch(e.target.value)} />
                  </div>
                  <select className="px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-[13px] font-semibold text-slate-600 outline-none cursor-pointer focus:border-amber-400 hover:border-amber-300 transition-colors" value={reservationSort} onChange={e => setReservationSort(e.target.value as 'newest' | 'oldest')} aria-label={t("dash.sort.reservations")}>
                    <option value="oldest">{t("dash.sort.oldest")}</option>
                    <option value="newest">{t("dash.sort.newest")}</option>
                  </select>
                </div>
                <div className="flex-1 overflow-y-auto">
                  {filteredReservations.length === 0 ? (
                    <div className="py-20 px-6 text-center">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-50 to-emerald-100 flex items-center justify-center mx-auto mb-4">
                        <CheckCircle size={28} className="text-emerald-500" />
                      </div>
                      <p className="text-slate-900 font-bold text-base">{t("dash.pendres.emptyTitle")}</p>
                      <p className="text-slate-500 text-[13px] mt-1.5">{t("dash.pendres.emptySub")}</p>
                    </div>
                  ) : filteredReservations.map(res => (
                    <div key={res._id} className="px-6 py-4 border-b border-slate-100 last:border-b-0 hover:bg-amber-50/20 transition-colors">
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <MapPin size={14} className="text-amber-500 shrink-0" />
                            <p className="text-slate-900 font-bold text-[15px] truncate">{res.roomName}</p>
                          </div>
                          <div className="flex items-center gap-2 mt-2">
                            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center text-[11px] font-bold text-amber-800 shrink-0">{res.userName.charAt(0).toUpperCase()}</div>
                            <span className="text-slate-700 text-[13px] font-semibold truncate">{res.userName}</span>
                            <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-md shrink-0">{res.userService}</span>
                          </div>
                        </div>
                        <div className="flex gap-1.5 shrink-0">
                          <button onClick={() => setConfirmAction({ id: res._id, itemType: 'reservation', actionType: 'approve', itemName: `${res.roomName} — ${res.userName}` })} disabled={processingId === res._id} aria-label={t("dash.pendres.approve")} className="w-9 h-9 rounded-xl flex items-center justify-center bg-emerald-50 text-emerald-600 hover:bg-gradient-to-br hover:from-emerald-500 hover:to-emerald-600 hover:text-white hover:shadow-lg hover:shadow-emerald-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer">
                            {processingId === res._id ? <Loader2 size={15} className="animate-spin" /> : <Check size={15} />}
                          </button>
                          <button onClick={() => setConfirmAction({ id: res._id, itemType: 'reservation', actionType: 'reject', itemName: `${res.roomName} — ${res.userName}` })} disabled={processingId === res._id} aria-label={t("dash.pendres.reject")} className="w-9 h-9 rounded-xl flex items-center justify-center bg-rose-50 text-rose-500 hover:bg-gradient-to-br hover:from-rose-500 hover:to-rose-600 hover:text-white hover:shadow-lg hover:shadow-rose-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer">
                            {processingId === res._id ? <Loader2 size={15} className="animate-spin" /> : <X size={15} />}
                          </button>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100">
                          <Calendar size={13} className="text-emerald-500 shrink-0" />
                          <span className="text-slate-700 text-[12px] font-semibold truncate">{formatDate(res.date)}</span>
                        </div>
                        <div className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100">
                          <Clock size={13} className="text-amber-500 shrink-0" />
                          <span className="text-slate-700 text-[12px] font-semibold truncate tabular-nums">{res.startTime} – {res.endTime}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          )}

          {/* TAB: Pending Users */}
          {activeTab === 'users' && (
            <div className="p-4 sm:p-6 lg:p-8">
              <motion.div className="bg-white rounded-2xl border border-slate-200/70 shadow-sm overflow-hidden flex flex-col max-h-[calc(100vh-160px)]" variants={itemVariants}>
                <div className="px-6 py-5 border-b border-slate-100 bg-gradient-to-r from-orange-50/80 via-orange-50/40 to-white flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center shadow-md shadow-orange-200">
                      <UserPlus size={20} className="text-white" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-slate-900 font-bold text-[15px]">{t("dash.pendusers.title")}</span>
                        <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full text-[11px] font-bold bg-orange-500 text-white">{pendingUsers.length}</span>
                      </div>
                      <p className="text-slate-500 text-[12px] font-medium mt-0.5">{t("dash.pendusers.sub")}</p>
                    </div>
                  </div>
                </div>
                <div className="px-5 py-4 border-b border-slate-100 flex gap-2 bg-slate-50/40">
                  <div className="relative flex-1">
                    <Search size={15} className="absolute start-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    <input className="w-full ps-10 pe-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium outline-none transition-all focus:border-amber-400 focus:ring-2 focus:ring-amber-100 placeholder:text-slate-400" placeholder={t("dash.pendusers.search")} value={userSearch} onChange={e => setUserSearch(e.target.value)} />
                  </div>
                  <select className="px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-[13px] font-semibold text-slate-600 outline-none cursor-pointer focus:border-amber-400 hover:border-amber-300 transition-colors" value={userSort} onChange={e => setUserSort(e.target.value as 'newest' | 'oldest')} aria-label={t("dash.sort.users")}>
                    <option value="oldest">{t("dash.sort.oldest")}</option>
                    <option value="newest">{t("dash.sort.newest")}</option>
                  </select>
                </div>
                <div className="flex-1 overflow-y-auto">
                  {filteredUsers.length === 0 ? (
                    <div className="py-20 px-6 text-center">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-50 to-orange-100 flex items-center justify-center mx-auto mb-4">
                        <Users size={28} className="text-orange-400" />
                      </div>
                      <p className="text-slate-900 font-bold text-base">{t("dash.pendusers.emptyTitle")}</p>
                      <p className="text-slate-500 text-[13px] mt-1.5">{t("dash.pendusers.emptySub")}</p>
                    </div>
                  ) : filteredUsers.map(u => (
                    <div key={u._id} className="px-6 py-4 border-b border-slate-100 last:border-b-0 hover:bg-orange-50/20 transition-colors flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center font-extrabold text-[17px] text-white shrink-0 shadow-sm shadow-amber-200/60">
                          {u.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <p className="text-slate-900 font-bold text-sm truncate">{u.name}</p>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                            <span className="text-slate-600 text-[12px] font-semibold truncate">{u.service}</span>
                          </div>
                          <div className="flex items-center gap-1 mt-1">
                            <Clock size={11} className="text-slate-400" />
                            <span className="text-slate-400 text-[11px] font-medium">{formatDateTime(u.createdAt)}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-1.5 shrink-0">
                        <button onClick={() => setConfirmAction({ id: u._id, itemType: 'user', actionType: 'approve', itemName: u.name })} disabled={processingId === u._id} aria-label={t("dash.pendusers.approveUser")} className="w-9 h-9 rounded-xl flex items-center justify-center bg-emerald-50 text-emerald-600 hover:bg-gradient-to-br hover:from-emerald-500 hover:to-emerald-600 hover:text-white hover:shadow-lg hover:shadow-emerald-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer">
                          {processingId === u._id ? <Loader2 size={15} className="animate-spin" /> : <Check size={15} />}
                        </button>
                        <button onClick={() => setConfirmAction({ id: u._id, itemType: 'user', actionType: 'reject', itemName: u.name })} disabled={processingId === u._id} aria-label={t("dash.pendusers.rejectUser")} className="w-9 h-9 rounded-xl flex items-center justify-center bg-rose-50 text-rose-500 hover:bg-gradient-to-br hover:from-rose-500 hover:to-rose-600 hover:text-white hover:shadow-lg hover:shadow-rose-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer">
                          {processingId === u._id ? <Loader2 size={15} className="animate-spin" /> : <X size={15} />}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
}
