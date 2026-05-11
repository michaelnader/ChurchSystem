// Import required packages
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

// Import routes
const authRoutes = require('./routes/authRoutes');
const roomRoutes = require('./routes/roomRoutes');
const reservationRoutes = require('./routes/reservationRoutes');
const userRoutes = require('./routes/userRoutes');

// Import utilities
const { startCleanupJob } = require('./utils/cleanupExpiredReservations');

// Load environment variables from .env file
dotenv.config();

// Initialize express app
const app = express();

// Connect to MongoDB
connectDB().then(() => {
  // Start cleanup job after database is connected
  startCleanupJob();
});

// Middleware
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    // Allow same-origin / curl / server-to-server (no Origin header)
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error(`CORS: origin ${origin} not allowed`));
  },
  credentials: true
}));
app.use(express.json()); // Parse JSON request body
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded data

// Welcome route
app.get('/', (req, res) => {
  res.json({ message: '🙏 Church Service Building Reservation System API' });
});

// API Routes
app.use('/api/auth', authRoutes); // Authentication routes
app.use('/api/rooms', roomRoutes); // Room routes
app.use('/api/reservations', reservationRoutes); // Reservation routes
app.use('/api/users', userRoutes);

// Handle 404 - Route not found
app.use((req, res, next) => {
  res.status(404);
  next(new Error('Route not found'));
});

// Global Error Handler
app.use((err, req, res, next) => {
  const statusCode = res.statusCode !== 200 ? res.statusCode : 500;
  console.error(`[ERROR] ${req.method} ${req.originalUrl} -> ${statusCode}: ${err.message}`);
  if (err.stack) console.error(err.stack);
  res.status(statusCode).json({ message: err.message });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server is running on port ${PORT} (listening on all interfaces)`);
});