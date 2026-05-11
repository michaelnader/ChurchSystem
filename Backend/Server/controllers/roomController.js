// Import Room model
const Room = require('../models/Room');
const Reservation = require('../models/Reservation');

// Helper function to convert time string (HH:MM) to minutes for comparison
const timeToMinutes = (timeString) => {
  const [hours, minutes] = timeString.split(':').map(Number);
  return hours * 60 + minutes;
};

// Helper function to check if two time ranges overlap
const hasTimeOverlap = (start1, end1, start2, end2) => {
  const start1Minutes = timeToMinutes(start1);
  const end1Minutes = timeToMinutes(end1);
  const start2Minutes = timeToMinutes(start2);
  const end2Minutes = timeToMinutes(end2);
  return start1Minutes < end2Minutes && start2Minutes < end1Minutes;
};

// Get all rooms (Read-only - users can only view rooms)
const getAllRooms = async (req, res) => {
  try {
    // Find all rooms in the database
    const rooms = await Room.find();
    res.status(200).json({ rooms });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get single room by ID (Read-only - users can only view rooms)
const getRoomById = async (req, res) => {
  try {
    const { id } = req.params;

    // Find room by ID
    const room = await Room.findById(id);

    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }

    res.status(200).json({ room });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get available rooms for a specific date and time
const getAvailableRooms = async (req, res) => {
  try {
    const { date, startTime, endTime } = req.query;

    if (!date || !startTime || !endTime) {
      return res.status(400).json({ message: 'Please provide date, startTime, and endTime' });
    }

    // Get all rooms
    const allRooms = await Room.find();

    // Get the day of week for the requested date
    const requestedDate = new Date(date);
    const dayOfWeek = requestedDate.toLocaleDateString('en-US', { weekday: 'long' });

    // Get start and end of day for the requested date
    const startOfDay = new Date(requestedDate);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(requestedDate);
    endOfDay.setHours(23, 59, 59, 999);

    // Find all reservations that could conflict:
    // 1. One-time reservations on the same date
    // 2. Permanent reservations on the same day of week
    // Find all reservations that could conflict:
    // 1. One-time reservations on the same date
    // 2. Permanent reservations on the same day of week
    const conflictingReservations = await Reservation.find({
      status: { $ne: 'rejected' },
      $or: [
        // One-time reservations on this date
        {
          isPermanent: false,
          date: { $gte: startOfDay, $lte: endOfDay }
        },
        // Permanent reservations on the same day of week
        {
          isPermanent: true,
          recurringDay: dayOfWeek
        }
      ]
    });

    console.log(`Checking availability for Date: ${date}, Start: ${startTime}, End: ${endTime}`);
    console.log(`Found ${conflictingReservations.length} potential conflicting reservations`);

    // Filter out rooms that have conflicting reservations
    const availableRooms = allRooms.filter(room => {
      // Check if this room has any conflicting reservations
      const hasConflict = conflictingReservations.some(reservation => {
        // Check if reservation is for this room
        if (reservation.room.toString() !== room._id.toString()) {
          return false;
        }

        const overlap = hasTimeOverlap(startTime, endTime, reservation.startTime, reservation.endTime);
        if (overlap) {
          console.log(`Conflict found for room ${room.name}: Request ${startTime}-${endTime} overlaps with Reservation ${reservation.startTime}-${reservation.endTime}`);
        }
        return overlap;
      });

      // Room is available if it has no conflicts
      return !hasConflict;
    });

    console.log(`Returning ${availableRooms.length} available rooms`);

    res.status(200).json({ rooms: availableRooms });
  } catch (error) {
    console.error("Error in getAvailableRooms:", error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getAllRooms,
  getRoomById,
  getAvailableRooms
};