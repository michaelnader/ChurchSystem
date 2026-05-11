// Import mongoose to create the model
const mongoose = require('mongoose');

// Define the User schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 6
  },
  role: {
    type: String,
    enum: ['servant', 'admin'],
    default: 'servant'
  },
  service: {
    type: String,
    enum: [
      'ابتدائى',
      'اعدادى',
      'ثانوى',
      'افراشى',
      'اعداد خدمة جامعة',
      'اعداد خدمة كبار',
      'اخوة الرب',
      'مدرسة القديس ونس',
      'اجتماع الخريجيين',
      'اجتماع الشباب',
      'الاجتماع العام',
      'مسرح العرائس',
      'بورفوريوس',
      'باجوم',
      'الكشافة',
      'عرس قانا الجليل',
      'خدمة اخرى'
    ],
    required: [true, 'Service is required']
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  }
}, {
  timestamps: true // Automatically adds createdAt and updatedAt fields
});

// Export the User model
module.exports = mongoose.model('User', userSchema);