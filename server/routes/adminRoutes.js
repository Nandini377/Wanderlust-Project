const express = require('express');
const router = express.Router();
const {
  getAdminStats,
  getAdminBookings,
  updateBookingStatus,
  getAdminUsers,
  updateUserRole,
  getAdminReviews,
  getAdminTravelLists,
  getAdminSettings,
  updateAdminSettings,
} = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

router.use(protect);
router.use(admin);

router.get('/stats', getAdminStats);
router.get('/bookings', getAdminBookings);
router.put('/bookings/:id/status', updateBookingStatus);
router.get('/users', getAdminUsers);
router.put('/users/:id/role', updateUserRole);
router.get('/reviews', getAdminReviews);
router.get('/travel-lists', getAdminTravelLists);
router.route('/settings').get(getAdminSettings).put(updateAdminSettings);

module.exports = router;
