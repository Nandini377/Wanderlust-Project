const Review = require('../models/Review');
const Hotel = require('../models/Hotel');

// Helper to recalculate hotel rating & reviewCount
const updateHotelRating = async (hotelId) => {
  const reviews = await Review.find({ hotel: hotelId });
  const reviewCount = reviews.length;
  let avgRating = 4.8;

  if (reviewCount > 0) {
    const totalScore = reviews.reduce((acc, item) => acc + item.rating, 0);
    avgRating = Math.round((totalScore / reviewCount) * 10) / 10;
  }

  await Hotel.findByIdAndUpdate(hotelId, {
    rating: avgRating,
    reviewCount,
  });
};

// @desc    Get reviews for a hotel with distribution
// @route   GET /api/reviews/hotel/:hotelId
// @access  Public
const getHotelReviews = async (req, res) => {
  try {
    const { hotelId } = req.params;
    const reviews = await Review.find({ hotel: hotelId })
      .populate('user', 'name avatar email')
      .sort({ createdAt: -1 });

    const total = reviews.length;
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };

    reviews.forEach((r) => {
      if (distribution[r.rating] !== undefined) {
        distribution[r.rating]++;
      }
    });

    const percentages = {
      5: total ? Math.round((distribution[5] / total) * 100) : 0,
      4: total ? Math.round((distribution[4] / total) * 100) : 0,
      3: total ? Math.round((distribution[3] / total) * 100) : 0,
      2: total ? Math.round((distribution[2] / total) * 100) : 0,
      1: total ? Math.round((distribution[1] / total) * 100) : 0,
    };

    res.json({
      success: true,
      total,
      distribution,
      percentages,
      data: reviews,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create or update hotel review
// @route   POST /api/reviews
// @access  Private
const createReview = async (req, res) => {
  try {
    const { hotelId, rating, comment, title } = req.body;

    if (!hotelId || !rating || !comment) {
      return res.status(400).json({
        success: false,
        message: 'Please provide hotel ID, rating, and review text',
      });
    }

    const hotel = await Hotel.findById(hotelId);
    if (!hotel) {
      return res.status(404).json({ success: false, message: 'Hotel not found' });
    }

    // Check if user already reviewed this hotel
    let review = await Review.findOne({ user: req.user._id, hotel: hotelId });

    if (review) {
      review.rating = Number(rating);
      review.comment = comment;
      review.title = title || review.title;
      await review.save();
    } else {
      review = await Review.create({
        user: req.user._id,
        hotel: hotelId,
        rating: Number(rating),
        title: title || 'Exceptional Vacation Experience',
        comment,
      });
    }

    // Update aggregate stats on hotel
    await updateHotelRating(hotelId);

    const populated = await Review.findById(review._id).populate('user', 'name avatar');

    res.status(201).json({
      success: true,
      message: 'Thank you for your feedback! Review published.',
      data: populated,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get reviews written by logged-in user
// @route   GET /api/reviews/my
// @access  Private
const getMyReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ user: req.user._id })
      .populate('hotel', 'name location destination images address rating')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: reviews.length,
      data: reviews,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a review
// @route   DELETE /api/reviews/:id
// @access  Private
const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ success: false, message: 'Review not found' });
    }

    if (
      review.user.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this review',
      });
    }

    const hotelId = review.hotel;
    await Review.findByIdAndDelete(req.params.id);

    await updateHotelRating(hotelId);

    res.json({
      success: true,
      message: 'Review deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getHotelReviews,
  createReview,
  getMyReviews,
  deleteReview,
};
