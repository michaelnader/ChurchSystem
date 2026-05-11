const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Room name is required'],
    trim: true
  },
  description: {
    type: String,
    required: false,
    trim: true
  },
  images: {
    type: [String], // Array of strings
    // If no images are provided, it initializes with this array
    default: ['https://via.placeholder.com/400x300?text=Room+Image']
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Room', roomSchema);