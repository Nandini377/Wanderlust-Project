const express = require('express');
const router = express.Router();
const {
  getHotelReviews,
  createReview,
  getMyReviews,
  deleteReview,
} = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');

router.get('/hotel/:hotelId', getHotelReviews);
router.get('/my', protect, getMyReviews);
router.post('/', protect, createReview);
router.post('/hotel/:hotelId', protect, createReview);
router.delete('/:id', protect, deleteReview);

module.exports = router;
