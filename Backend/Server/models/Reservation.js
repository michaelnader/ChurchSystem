// Import mongoose to create the model
const mongoose = require('mongoose');

// Define the Reservation schema
const reservationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Reference to User model
    required: true
  },
  userName: {
    type: String,
    required: true
  },
  userService: {
    type: String,
    required: true
  },
  room: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Room', // Reference to Room model
    required: true
  },
  roomName: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: [true, 'Reservation date is required']
  },
  startTime: {
    type: String,
    required: [true, 'Start time is required']
  },
  endTime: {
    type: String,
    required: [true, 'End time is required']
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  isPermanent: {
    type: Boolean,
    default: false
  },
  recurringDay: {
    type: String,
    enum: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', ''],
    default: ''
  }
}, {
  timestamps: true // Automatically adds createdAt and updatedAt fields
});

// Compound index for fast overlap queries (room + date + status)
reservationSchema.index({ room: 1, date: 1, status: 1 });

// Index for permanent/recurring reservation lookups
reservationSchema.index({ isPermanent: 1, recurringDay: 1, status: 1 });

// Export the Reservation model
module.exports = mongoose.model('Reservation', reservationSchema);