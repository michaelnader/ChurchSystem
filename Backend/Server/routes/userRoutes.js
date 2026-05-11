// Import express and controller
const express = require('express');
const {
  registerUser,
  loginUser,
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  approveUser,
  rejectUser,
  getPendingUsers
} = require('../controllers/userController');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

// Public routes (no authentication required)
router.post('/register', registerUser);
router.post('/login', loginUser);

// Apply admin protection to all user management routes
router.use(protect, admin);

// Pending users route (must be before /:id to avoid conflict)
router.get('/pending', getPendingUsers);

router.route('/').post(createUser).get(getUsers);
router.route('/:id').get(getUserById).put(updateUser).delete(deleteUser);
router.put('/:id/approve', approveUser);
router.put('/:id/reject', rejectUser);

module.exports = router;

