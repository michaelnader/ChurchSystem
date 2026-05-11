import { useState, useEffect, ReactNode } from "react";
import { HomePage } from "./components/HomePage";
import { ReservationPage } from "./components/ReservationPage";
import { ConfirmationPage } from "./components/ConfirmationPage";
import LoginPage from "./components/LoginPage";
import { Toaster } from "./components/ui/sonner";
import { RegisterPage } from "./components/RegisterPage";
import { PendingApprovalPage } from "./components/PendingApprovalPage";
import { PendingReservationPage } from "./components/PendingReservationPage";
import DashboardPage from "./components/DashboardPage";
import AcceptedReservationsPage from "./components/AcceptedReservationsPage";
import UsersPage from "./components/UsersPage";
import { PublicLayout } from "./components/layouts/PublicLayout";
import { BareLayout } from "./components/layouts/BareLayout";

type Page =
  | "home"
  | "reservations"
  | "confirmation"
  | "login"
  | "register"
  | "pending"
  | "pendingReservation"
  | "dashboard"
  | "accepted-reservations"
  | "users";

type LayoutKind = "public" | "bare";

const PAGE_LAYOUT: Record<Page, LayoutKind> = {
  home: "public",
  reservations: "public",
  confirmation: "public",
  pendingReservation: "public",
  login: "bare",
  register: "bare",
  pending: "bare",
  dashboard: "bare",
  "accepted-reservations": "bare",
  users: "bare",
};

interface Reservation {
  room: {
    name: string;
    type: string;
    capacity: number;
    features: string[];
  };
  date: Date;
  startTime: string;
  endTime: string;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [reservation, setReservation] = useState<Reservation | null>(null);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReserve = (reservationData: Reservation) => {
    setReservation(reservationData);
    setCurrentPage("confirmation");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleEdit = () => {
    setCurrentPage("reservations");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogin = (userData?: any) => {
    setUser(
      userData || {
        name: "Demo User",
        email: "demo@example.com",
        role: "user",
      }
    );
  };

  const handleRegister = () => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setCurrentPage("home");
  };

  const renderPage = (): ReactNode => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={handleNavigate} />;

      case "reservations":
        if (!user) {
          setCurrentPage("login");
          return null;
        }
        return (
          <ReservationPage
            onReserve={handleReserve}
            user={user}
            token={localStorage.getItem("token") || ""}
          />
        );

      case "confirmation":
        return reservation ? (
          <ConfirmationPage
            reservation={reservation}
            onEdit={handleEdit}
            onNavigate={handleNavigate}
            token={localStorage.getItem("token") || ""}
          />
        ) : null;

      case "login":
        return <LoginPage onLogin={handleLogin} onNavigate={handleNavigate} />;

      case "register":
        return <RegisterPage onRegister={handleRegister} onNavigate={handleNavigate} />;

      case "pending":
        return <PendingApprovalPage onNavigate={handleNavigate} />;

      case "pendingReservation":
        return (
          <PendingReservationPage
            onNavigate={handleNavigate}
            reservationDetails={
              reservation
                ? {
                    roomName: reservation.room.name,
                    date:
                      reservation.date instanceof Date
                        ? reservation.date.toLocaleDateString()
                        : reservation.date,
                    startTime: reservation.startTime,
                    endTime: reservation.endTime,
                  }
                : undefined
            }
          />
        );

      case "dashboard":
        return <DashboardPage onNavigate={handleNavigate} user={user} />;

      case "accepted-reservations":
        return <AcceptedReservationsPage onNavigate={handleNavigate} />;

      case "users":
        return <UsersPage onNavigate={handleNavigate} />;
    }
  };

  const layout = PAGE_LAYOUT[currentPage];
  const pageContent = renderPage();

  return (
    <>
      {layout === "public" ? (
        <PublicLayout
          currentPage={currentPage}
          onNavigate={handleNavigate}
          user={user}
          onLogout={handleLogout}
        >
          {pageContent}
        </PublicLayout>
      ) : (
        <BareLayout>{pageContent}</BareLayout>
      )}

      <Toaster />
    </>
  );
}
