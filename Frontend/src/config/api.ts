// API Configuration
// Set VITE_API_BASE_URL in your .env file for production deployment
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

// API Endpoints
export const API_ENDPOINTS = {
    // Auth
    login: `${API_BASE_URL}/api/auth/login`,
    register: `${API_BASE_URL}/api/auth/register`,
    me: `${API_BASE_URL}/api/auth/me`,

    // Users
    users: `${API_BASE_URL}/api/users`,
    pendingUsers: `${API_BASE_URL}/api/users/pending`,
    approveUser: (id: string) => `${API_BASE_URL}/api/users/${id}/approve`,
    rejectUser: (id: string) => `${API_BASE_URL}/api/users/${id}/reject`,

    // Rooms
    rooms: `${API_BASE_URL}/api/rooms`,
    availableRooms: `${API_BASE_URL}/api/rooms/available`,

    // Reservations
    reservations: `${API_BASE_URL}/api/reservations`,
    updateReservationStatus: (id: string) => `${API_BASE_URL}/api/reservations/${id}/status`,
};
