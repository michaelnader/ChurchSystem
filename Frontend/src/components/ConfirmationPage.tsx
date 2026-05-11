import { useState } from "react";
import { CheckCircle2, Calendar, Clock, Users, MapPin, Edit, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Alert, AlertDescription } from "./ui/alert";
import { motion } from "framer-motion";
import { API_ENDPOINTS } from "../config/api";
import { useLanguage } from "../i18n/LanguageContext";

interface ConfirmationPageProps {
  reservation: {
    room: {
      _id?: string;
      name: string;
      type?: string;
      capacity?: number;
      features?: string[];
    };
    date: Date | string;
    startTime: string;
    endTime: string;
    isPermanent?: boolean;
  };
  onEdit: () => void;
  onNavigate: (page: string) => void;
  token?: string;
}

export function ConfirmationPage({ reservation, onEdit, onNavigate, token }: ConfirmationPageProps) {
  const [confirmed, setConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { t, lang } = useLanguage();

  // Helper function to convert 12-hour time to 24-hour format
  const convertTo24Hour = (time12h: string): string => {
    const [time, period] = time12h.split(' ');
    if (!period) return time12h; // Already in 24-hour format
    let [hours, minutes] = time.split(':');

    if (period === 'PM' && hours !== '12') {
      hours = String(parseInt(hours) + 12);
    } else if (period === 'AM' && hours === '12') {
      hours = '00';
    }

    return `${hours.padStart(2, '0')}:${minutes}`;
  };

  const handleConfirm = async () => {
    console.log("ConfirmationPage: handleConfirm called");
    console.log("Token:", token);
    console.log("Reservation:", reservation);

    setLoading(true);
    setError("");

    try {
      const dateObj = typeof reservation.date === 'string' ? new Date(reservation.date) : reservation.date;
      const start24 = convertTo24Hour(reservation.startTime);
      const end24 = convertTo24Hour(reservation.endTime);

      const requestBody = {
        room: reservation.room._id,
        date: dateObj.toISOString(),
        startTime: start24,
        endTime: end24,
        isPermanent: reservation.isPermanent || false,
        recurringDay: reservation.isPermanent ? dateObj.toLocaleDateString('en-US', { weekday: 'long' }) : ''
      };

      console.log("Sending to API:", requestBody);

      const response = await fetch(API_ENDPOINTS.reservations, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(requestBody)
      });

      const data = await response.json();
      console.log("API Response:", response.status, data);

      if (!response.ok) {
        throw new Error(data.message || t("conf.failed"));
      }

      // For permanent reservations OR specific rooms (Om El Nour Hall), redirect to pending page
      const requiresApproval = reservation.isPermanent || reservation.room.name === 'قاعة ام النور';

      if (requiresApproval) {
        onNavigate("pendingReservation");
      } else {
        setConfirmed(true);
      }
    } catch (err: any) {
      console.error("Reservation error:", err);
      setError(err.message || t("conf.failed"));
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date: Date | string) => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj.toLocaleDateString(lang === "ar" ? "ar-EG" : "en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  };

  if (confirmed) {
    return (
      <motion.div
        className="min-h-screen bg-gradient-to-b from-slate-50 to-white flex items-center justify-center py-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <motion.div
              className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 15,
                delay: 0.2
              }}
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 200,
                  damping: 10,
                  delay: 0.4
                }}
              >
                <CheckCircle2 className="w-14 h-14 text-white" />
              </motion.div>
            </motion.div>
            <motion.h1
              className="text-4xl text-slate-800 mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              {t("conf.successTitle")}
            </motion.h1>
            <motion.p
              className="text-slate-600 text-lg mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              {t("conf.successSub")}
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <Card className="p-8 bg-white rounded-2xl shadow-lg border-amber-100 mb-8">
              <div className="space-y-4 text-start">
                <div className="flex items-start gap-4 pb-4 border-b border-slate-100">
                  <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 mb-1">{t("conf.room")}</div>
                    <div className="text-slate-800">{reservation.room.name}</div>
                    <div className="text-sm text-slate-500 mt-1">{reservation.room.type}</div>
                  </div>
                </div>

                <div className="flex items-start gap-4 pb-4 border-b border-slate-100">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 mb-1">{t("conf.date")}</div>
                    <div className="text-slate-800">{formatDate(reservation.date)}</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 mb-1">{t("conf.time")}</div>
                    <div className="text-slate-800">
                      {reservation.startTime} - {reservation.endTime}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <Alert className="mb-8 bg-blue-50 border-blue-200 rounded-xl">
              <AlertDescription className="text-blue-800 text-sm">
                {t("conf.saveDetails")}
              </AlertDescription>
            </Alert>
          </motion.div>

          <motion.div
            className="flex flex-wrap gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.9 }}
          >
            <Button
              onClick={() => onNavigate("reservations")}
              className="bg-amber-600 hover:bg-amber-700 text-white rounded-full px-8"
            >
              {t("conf.another")}
            </Button>
            <Button
              onClick={() => onNavigate("home")}
              variant="outline"
              className="border-slate-300 text-slate-700 hover:bg-slate-50 rounded-full px-8"
            >
              {t("conf.returnHome")}
            </Button>
          </motion.div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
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
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
            <div className="h-px w-12 bg-amber-400"></div>
          </motion.div>
          <h1 className="text-4xl text-slate-800 mb-4">
            {t("conf.title")}
          </h1>
          <p className="text-slate-600">
            {t("conf.subtitle")}
          </p>
        </motion.div>

        {/* Reservation Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Card className="p-8 mb-8 bg-white rounded-2xl shadow-lg border-amber-100">
            <h2 className="text-2xl text-slate-800 mb-6">
              {t("conf.summary")}
            </h2>

            <div className="space-y-6">
              <motion.div
                className="flex items-start gap-4 pb-6 border-b border-slate-100"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-amber-600" />
                </div>
                <div className="flex-1">
                  <div className="text-sm text-slate-500 mb-1">{t("conf.room")}</div>
                  <div className="text-xl text-slate-800 mb-2">{reservation.room.name}</div>
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-sm">
                      {reservation.room.type}
                    </span>

                  </div>
                </div>
              </motion.div>

              <motion.div
                className="flex items-start gap-4 pb-6 border-b border-slate-100"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <div className="text-sm text-slate-500 mb-1">{t("conf.date")}</div>
                  <div className="text-xl text-slate-800">{formatDate(reservation.date)}</div>
                </div>
              </motion.div>

              <motion.div
                className="flex items-start gap-4 pb-6 border-b border-slate-100"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-emerald-600" />
                </div>
                <div className="flex-1">
                  <div className="text-sm text-slate-500 mb-1">{t("conf.time")}</div>
                  <div className="text-xl text-slate-800">
                    {reservation.startTime} - {reservation.endTime}
                  </div>
                </div>
              </motion.div>

              {reservation.room.features && reservation.room.features.length > 0 && (
                <motion.div
                  className="bg-slate-50 rounded-xl p-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                >
                  <div className="text-sm text-slate-600 mb-2">{t("conf.features")}</div>
                  <div className="flex flex-wrap gap-2">
                    {reservation.room.features.map((feature, index) => (
                      <motion.span
                        key={index}
                        className="px-3 py-1 bg-white text-slate-700 rounded-full text-sm border border-slate-200"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: 0.8 + (index * 0.1) }}
                      >
                        {feature}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </Card>
        </motion.div>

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

        {/* Action Buttons */}
        <motion.div
          className="flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9 }}
        >
          <Button
            onClick={handleConfirm}
            disabled={loading}
            className="flex-1 bg-amber-600 hover:bg-amber-700 text-white rounded-full h-12 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 me-2 animate-spin" />
                {t("conf.confirming")}
              </>
            ) : (
              <>
                <CheckCircle2 className="w-5 h-5 me-2" />
                {t("conf.confirm")}
              </>
            )}
          </Button>
          <Button
            onClick={onEdit}
            variant="outline"
            disabled={loading}
            className="flex-1 border-slate-300 text-slate-700 hover:bg-slate-50 rounded-full h-12"
          >
            <Edit className="w-5 h-5 me-2" />
            {t("conf.edit")}
          </Button>
        </motion.div>

        <motion.p
          className="text-center text-sm text-slate-500 mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.0 }}
        >
          {t("conf.agreement")}
        </motion.p>
      </div>
    </motion.div>
  );
}
