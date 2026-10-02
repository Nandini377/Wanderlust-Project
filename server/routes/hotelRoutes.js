const express = require('express');
const router = express.Router();
const {
  getHotels,
  getFeaturedHotels,
  getHotelById,
  getRelatedHotels,
  createHotel,
  updateHotel,
  deleteHotel,
} = require('../controllers/hotelController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

// Public Hotel Discovery Routes
router.get('/', getHotels);
router.get('/featured', getFeaturedHotels);
router.get('/:id', getHotelById);
router.get('/:id/related', getRelatedHotels);

// Hotel Creation (Admin for global, Authenticated Users for personal listings)
router.post('/', protect, createHotel);
router.post('/personal', protect, createHotel);

// Admin Management Routes
router.put('/:id', protect, admin, updateHotel);
router.delete('/:id', protect, admin, deleteHotel);

module.exports = router;
