const express = require('express');
const router = express.Router();
const {
  getAdminStats,
  getAdminBookings,
  updateBookingStatus,
  deleteAdminBooking,
  getAdminUsers,
  createAdminUser,
  updateUserRole,
  deleteAdminUser,
  getAdminReviews,
  deleteAdminReview,
  getAdminTravelLists,
  getAdminSettings,
  updateAdminSettings,
} = require('../controllers/adminController');
const {
  createHotel,
  updateHotel,
  deleteHotel,
} = require('../controllers/hotelController');
const {
  createDestination,
  updateDestination,
  deleteDestination,
} = require('../controllers/destinationController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

// Enforce authentication & admin role on all admin routes
router.use(protect);
router.use(admin);

// Executive KPIs & Stats
router.get('/stats', getAdminStats);

// Bookings
router.get('/bookings', getAdminBookings);
router.put('/bookings/:id/status', updateBookingStatus);
router.delete('/bookings/:id', deleteAdminBooking);

// Users
router.get('/users', getAdminUsers);
router.post('/users', createAdminUser);
router.put('/users/:id/role', updateUserRole);
router.delete('/users/:id', deleteAdminUser);

// Reviews
router.get('/reviews', getAdminReviews);
router.delete('/reviews/:id', deleteAdminReview);

// Hotels
router.post('/hotels', createHotel);
router.put('/hotels/:id', updateHotel);
router.delete('/hotels/:id', deleteHotel);

// Destinations
router.post('/destinations', createDestination);
router.put('/destinations/:id', updateDestination);
router.delete('/destinations/:id', deleteDestination);

// Travel Lists
router.get('/travel-lists', getAdminTravelLists);

// Settings
router.route('/settings').get(getAdminSettings).put(updateAdminSettings);

module.exports = router;
