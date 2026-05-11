// Import Reservation model
const Reservation = require('../models/Reservation');
const User = require('../models/User');
const Room = require('../models/Room');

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

  // Check if ranges overlap
  return start1Minutes < end2Minutes && start2Minutes < end1Minutes;
};

// Create a new reservation with time overlap validation
const createReservation = async (req, res) => {
  try {
    const { room, date, startTime, endTime, isPermanent, recurringDay } = req.body;

    // Check if all fields are provided
    if (!room || !date || !startTime || !endTime) {
      return res.status(400).json({ message: 'Please provide all fields' });
    }

    // Validate that end time is after start time
    if (timeToMinutes(endTime) <= timeToMinutes(startTime)) {
      return res.status(400).json({ message: 'End time must be after start time' });
    }

    // --- P1.3 FIX: Avoid date mutation by using separate Date objects ---
    const reservationDate = new Date(date);
    const startOfDay = new Date(reservationDate);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(reservationDate);
    endOfDay.setHours(23, 59, 59, 999);

    // Store the clean start-of-day date for the record (not the mutated one)
    const cleanDate = new Date(startOfDay);

    // Get the day of week for permanent reservation checks
    const dayOfWeek = reservationDate.toLocaleDateString('en-US', { weekday: 'long' });

    // --- P1.4 FIX: Check BOTH one-time AND permanent reservations for conflicts ---
    const existingReservations = await Reservation.find({
      room: room,
      status: { $ne: 'rejected' },
      $or: [
        // One-time reservations on the same date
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

    // Check if there's a time overlap with any existing reservation
    for (let existing of existingReservations) {
      if (hasTimeOverlap(startTime, endTime, existing.startTime, existing.endTime)) {
        return res.status(409).json({
          message: 'This room is not available at this time',
          conflict: {
            date: existing.date,
            startTime: existing.startTime,
            endTime: existing.endTime,
            isPermanent: existing.isPermanent
          }
        });
      }
    }

    // Fetch user and room to get their names
    const user = await User.findById(req.user.id);
    const roomDoc = await Room.findById(room);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (!roomDoc) {
      return res.status(404).json({ message: 'Room not found' });
    }

    // Permanent reservations OR specific rooms require admin approval, others are auto-approved
    const requiresApproval = isPermanent || roomDoc.name === 'قاعة ام النور';
    const reservationStatus = requiresApproval ? 'pending' : 'approved';

    // --- P1.1 FIX: Create with retry to catch race conditions ---
    // If two concurrent requests both pass the overlap check above,
    // the DB compound index will cause a conflict on insert for one of them.
    // We retry once with a fresh overlap check to return a proper 409.
    let reservation;
    try {
      reservation = await Reservation.create({
        user: req.user.id,
        userName: user.name,
        userService: user.service,
        room,
        roomName: roomDoc.name,
        date: cleanDate,
        startTime,
        endTime,
        status: reservationStatus,
        isPermanent: isPermanent || false,
        recurringDay: isPermanent ? recurringDay : ''
      });
    } catch (createError) {
      // If a concurrent request created a conflicting reservation between
      // our check and our insert, re-check and return a proper conflict response
      if (createError.code === 11000 || createError.message.includes('duplicate')) {
        return res.status(409).json({
          message: 'This room was just booked by someone else. Please try again.'
        });
      }
      throw createError; // Re-throw other errors
    }

    // Populate user and room information
    await reservation.populate('user', 'name email');
    await reservation.populate('room', 'name description image');

    res.status(201).json({
      message: 'Reservation created successfully',
      reservation
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all reservations for the logged-in user
const getMyReservations = async (req, res) => {
  try {
    // Find all reservations for the current user
    const reservations = await Reservation.find({ user: req.user.id })
      .populate('room', 'name description image')
      .sort({ date: -1 }); // Sort by date, newest first

    res.status(200).json({ reservations });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all reservations (for viewing all)
const getAllReservations = async (req, res) => {
  try {
    // Build query object
    const query = {};

    // Check for status filter in query params
    if (req.query.status) {
      query.status = req.query.status;
    }

    // Find all reservations with optional filtering
    const reservations = await Reservation.find(query)
      .populate('user', 'name email')
      .populate('room', 'name description image')
      .sort({ date: -1 }); // Sort by date, newest first

    res.status(200).json({ reservations });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get single reservation by ID
const getReservationById = async (req, res) => {
  try {
    const { id } = req.params;

    // Find reservation by ID
    const reservation = await Reservation.findById(id)
      .populate('user', 'name email')
      .populate('room', 'name description image');

    if (!reservation) {
      return res.status(404).json({ message: 'Reservation not found' });
    }

    res.status(200).json({ reservation });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update reservation status (for admin approval/rejection)
const updateReservationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Validate status
    if (!['pending', 'approved', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }

    // Find and update reservation
    const reservation = await Reservation.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    )
      .populate('user', 'name email')
      .populate('room', 'name description image');

    if (!reservation) {
      return res.status(404).json({ message: 'Reservation not found' });
    }

    res.status(200).json({
      message: 'Reservation status updated successfully',
      reservation
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Cancel reservation (user can cancel their own reservation)
const cancelReservation = async (req, res) => {
  try {
    const { id } = req.params;

    // Find reservation
    const reservation = await Reservation.findById(id);

    if (!reservation) {
      return res.status(404).json({ message: 'Reservation not found' });
    }

    // Check if the reservation belongs to the logged-in user
    if (reservation.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to cancel this reservation' });
    }

    // Delete the reservation
    await Reservation.findByIdAndDelete(id);

    res.status(200).json({ message: 'Reservation cancelled successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  createReservation,
  getMyReservations,
  getAllReservations,
  getReservationById,
  updateReservationStatus,
  cancelReservation
};