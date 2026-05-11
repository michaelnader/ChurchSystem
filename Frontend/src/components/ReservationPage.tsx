import { useState, useEffect } from "react";

import { Calendar as CalendarIcon, BookOpen, Users, GraduationCap, Sparkles, AlertCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Label } from "./ui/label";
import { Alert, AlertDescription } from "./ui/alert";
import { RoomCard } from "./RoomCard";
import { motion, AnimatePresence } from "framer-motion";
import { API_ENDPOINTS, API_BASE_URL } from "../config/api";
import { useLanguage } from "../i18n/LanguageContext";

interface ReservationPageProps {
  onReserve: (reservation: any) => void;
  user: any;
  token: string;
}

export function ReservationPage({ onReserve, user, token }: ReservationPageProps) {
  const [date, setDate] = useState<Date>();
  const [startTime, setStartTime] = useState<string>("");
  const [endTime, setEndTime] = useState<string>("");
  const [availabilityChecked, setAvailabilityChecked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [rooms, setRooms] = useState<any[]>([]);
  const [roomsLoading, setRoomsLoading] = useState(true);
  const [isPermanent, setIsPermanent] = useState(false);
  const { t, lang } = useLanguage();


  const timeSlots = [
    "08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM",
    "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM",
    "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM", "08:00 PM", "09:00 PM", "10:00 PM"
  ];

  // Initial fetch of all rooms is not needed because they are only displayed
  // AFTER checking availability, which does its own fetch.
  // Removed unnecessary useEffect that fetched all rooms on mount.

  // Helper function to convert 12-hour time to 24-hour format
  const convertTo24Hour = (time12h: string): string => {
    const [time, period] = time12h.split(' ');
    let [hours, minutes] = time.split(':');

    if (period === 'PM' && hours !== '12') {
      hours = String(parseInt(hours) + 12);
    } else if (period === 'AM' && hours === '12') {
      hours = '00';
    }

    return `${hours.padStart(2, '0')}:${minutes}`;
  };

  const handleCheckAvailability = async () => {
    if (date && startTime && endTime) {
      setLoading(true);
      setError("");

      try {
        // Convert times to 24-hour format for the API
        const start24 = convertTo24Hour(startTime);
        const end24 = convertTo24Hour(endTime);

        // Fetch only available rooms for the selected date and time
        const response = await fetch(
          `${API_BASE_URL}/api/rooms/available?date=${date.toISOString()}&startTime=${start24}&endTime=${end24}`
        );
        const data = await response.json();

        if (response.ok) {
          setRooms(data.rooms || []);
          setAvailabilityChecked(true);
        } else {
          setError(data.message || t("res.failedAvail"));
        }
      } catch (err) {
        console.error("Error checking availability:", err);
        setError(t("res.failedAvail"));
      } finally {
        setLoading(false);
      }
    }
  };

  // Navigate to confirmation page when user clicks Reserve
  const handleRoomReserve = (roomId: string) => {
    const room = rooms.find(r => r._id === roomId);

    if (!room) {
      setError(t("res.errorRoomNotFound"));
      return;
    }

    if (!date || !startTime || !endTime) {
      setError(t("res.errorPickAll"));
      return;
    }

    // Navigate to confirmation page with reservation data
    onReserve({
      room: {
        _id: room._id,
        name: room.name,
        type: room.type || '',
        capacity: room.capacity || 0,
        features: room.features || []
      },
      date,
      startTime,
      endTime,
      isPermanent
    });
  };



  const formatDate = (date: Date | undefined) => {
    if (!date) return t("res.pickDate");
    return date.toLocaleDateString(lang === "ar" ? "ar-EG" : "en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  };

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <motion.div
            className="flex items-center justify-center gap-2 mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
              <CalendarIcon className="w-5 h-5 text-white" />
            </div>
            <div className="h-px w-12 bg-amber-400"></div>
          </motion.div>
          <h1 className="text-4xl text-slate-800 mb-4">
            {t("res.title")}
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            {t("res.subtitle")}
          </p>
        </motion.div>

        {/* Booking Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {/* Error Alert */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6"
            >
              <Alert className="bg-red-50 border-red-200 rounded-xl">
                <AlertCircle className="h-4 w-4 text-red-600" />
                <AlertDescription className="text-red-800">
                  {error}
                </AlertDescription>
              </Alert>
            </motion.div>
          )}

          <Card className="p-8 mb-12 bg-white rounded-2xl shadow-lg border-amber-100">
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <Label className="text-slate-700 mb-2 block">{t("res.selectDate")}</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-start rounded-xl border-slate-200 hover:border-amber-300 h-12"
                    >
                      <CalendarIcon className="me-2 h-4 w-4 text-amber-600" />
                      <span className={date ? "text-slate-800" : "text-slate-400"}>
                        {date ? formatDate(date) : t("res.pickDate")}
                      </span>
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 rounded-xl" align="start">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      initialFocus
                      className="rounded-xl"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div>
                <Label className="text-slate-700 mb-2 block">{t("res.startTime")}</Label>
                <Select value={startTime} onValueChange={setStartTime}>
                  <SelectTrigger className="w-full rounded-xl border-slate-200 hover:border-amber-300 h-12">
                    <SelectValue placeholder={t("res.startPlaceholder")} />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {timeSlots.map((time) => (
                      <SelectItem key={time} value={time}>
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-slate-700 mb-2 block">{t("res.endTime")}</Label>
                <Select value={endTime} onValueChange={setEndTime}>
                  <SelectTrigger className="w-full rounded-xl border-slate-200 hover:border-amber-300 h-12">
                    <SelectValue placeholder={t("res.endPlaceholder")} />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {timeSlots.map((time) => (
                      <SelectItem key={time} value={time}>
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Permanent Reservation Toggle */}
            <label className="mt-4 flex items-center gap-3 cursor-pointer group w-fit">
              <div className="relative flex items-center">
                <input
                  type="checkbox"
                  checked={isPermanent}
                  onChange={(e) => setIsPermanent(e.target.checked)}
                  className="peer sr-only "
                />
                <div className={`w-2 h-2 rounded border-2 flex items-center justify-center transition-all duration-200 
                  bg-white border-slate-800 group-hover:border-amber-500
                  peer-checked:bg-amber-600 peer-checked:border-amber-600
                  peer-focus:ring-2 peer-focus:ring-amber-500 peer-focus:ring-offset-2`}
                >
                  <svg
                    className={`w-3 h-3 text-white transition-opacity duration-200 ${isPermanent ? 'opacity-100' : 'opacity-0'}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
              <span className="text-slate-600 text-sm font-medium select-none group-hover:text-amber-700 transition-colors">
                {t("res.permanent")}
              </span>
            </label>

            <Button
              onClick={handleCheckAvailability}
              disabled={!date || !startTime || !endTime}
              className="w-full mt-6 bg-amber-600 hover:bg-amber-700 text-white rounded-full h-12 disabled:bg-slate-300 disabled:text-slate-500"
            >
              {t("res.checkAvailability")}
            </Button>
          </Card>
        </motion.div>

        {/* Available Rooms */}
        <AnimatePresence mode="wait">
          {availabilityChecked && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                className="mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-2xl text-slate-800 mb-2">
                  {t("res.availableRooms")}
                </h2>
                <p className="text-slate-600">
                  {t("res.showingFor")} {formatDate(date)} {t("res.from")} {startTime} {t("res.to")} {endTime}
                </p>
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rooms.map((room, index) => (
                  <motion.div
                    key={room._id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.3 + (Math.min(index, 10) * 0.1), // Cap delay limit for performance
                      ease: "easeOut"
                    }}
                  >
                    <RoomCard
                      room={room}
                      onReserve={handleRoomReserve}
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {!availabilityChecked && (
            <motion.div
              className="text-center py-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <motion.div
                className="w-20 h-20 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full flex items-center justify-center mx-auto mb-4"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{
                  duration: 0.6,
                  delay: 0.5,
                  type: "spring",
                  stiffness: 200
                }}
              >
                <CalendarIcon className="w-10 h-10 text-amber-600" />
              </motion.div>
              <p className="text-slate-500">
                {t("res.empty")}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
