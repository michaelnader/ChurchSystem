// Utility to cleanup expired one-time reservations
const Reservation = require('../models/Reservation');

/**
 * Deletes expired one-time reservations from the database.
 * A reservation is considered expired if:
 * - isPermanent is false (one-time reservation)
 * - The reservation date + endTime has passed
 */
const cleanupExpiredReservations = async () => {
    try {
        const now = new Date();
        const currentDate = now.toISOString().split('T')[0]; // YYYY-MM-DD
        const currentTime = now.toTimeString().slice(0, 5); // HH:MM

        // Find and delete expired one-time reservations
        // A reservation is expired if:
        // 1. It's not permanent (isPermanent: false)
        // 2. The date has passed, OR the date is today and the endTime has passed
        const result = await Reservation.deleteMany({
            isPermanent: false,
            $or: [
                // Date is in the past (before today)
                { date: { $lt: new Date(currentDate) } },
                // Date is today and endTime has passed
                {
                    date: {
                        $gte: new Date(currentDate),
                        $lt: new Date(new Date(currentDate).getTime() + 24 * 60 * 60 * 1000)
                    },
                    endTime: { $lt: currentTime }
                }
            ]
        });

        if (result.deletedCount > 0) {
            console.log(`🧹 Cleaned up ${result.deletedCount} expired one-time reservation(s)`);
        }

        return result.deletedCount;
    } catch (error) {
        console.error('❌ Error cleaning up expired reservations:', error.message);
        return 0;
    }
};

/**
 * Starts a periodic cleanup job that runs every hour
 * to remove expired one-time reservations
 */
const startCleanupJob = () => {
    // Run cleanup immediately on server start
    cleanupExpiredReservations();

    // Run cleanup every hour (3600000 milliseconds)
    const CLEANUP_INTERVAL = 60 * 60 * 1000; // 1 hour

    setInterval(() => {
        console.log('🔄 Running scheduled cleanup for expired reservations...');
        cleanupExpiredReservations();
    }, CLEANUP_INTERVAL);

    console.log('✅ Reservation cleanup job scheduled (runs every hour)');
};

module.exports = {
    cleanupExpiredReservations,
    startCleanupJob
};
