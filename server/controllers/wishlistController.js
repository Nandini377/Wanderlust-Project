const Wishlist = require('../models/Wishlist');
const Hotel = require('../models/Hotel');

// @desc    Get user wishlist
// @route   GET /api/wishlist
// @access  Private
const getWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.find({ user: req.user._id })
      .populate({
        path: 'hotel',
        match: { status: 'active' },
        select: 'name location destination images price rating reviewCount starRating amenities badges',
      })
      .sort({ createdAt: -1 });

    // Filter out any null hotels if deleted
    const validItems = wishlist.filter((item) => item.hotel !== null);

    res.json({
      success: true,
      count: validItems.length,
      data: validItems,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Add hotel to wishlist
// @route   POST /api/wishlist/:hotelId
// @access  Private
const addToWishlist = async (req, res) => {
  try {
    const { hotelId } = req.params;

    const hotel = await Hotel.findById(hotelId);
    if (!hotel) {
      return res.status(404).json({ success: false, message: 'Hotel not found' });
    }

    const existing = await Wishlist.findOne({ user: req.user._id, hotel: hotelId });
    if (existing) {
      return res.json({
        success: true,
        message: 'Hotel is already in your wishlist',
        data: existing,
      });
    }

    const wishlistItem = await Wishlist.create({
      user: req.user._id,
      hotel: hotelId,
    });

    const populated = await Wishlist.findById(wishlistItem._id).populate('hotel');

    res.status(201).json({
      success: true,
      message: 'Hotel added to wishlist',
      data: populated,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Remove hotel from wishlist
// @route   DELETE /api/wishlist/:hotelId
// @access  Private
const removeFromWishlist = async (req, res) => {
  try {
    const { hotelId } = req.params;

    const item = await Wishlist.findOneAndDelete({
      user: req.user._id,
      hotel: hotelId,
    });

    if (!item) {
      return res.status(404).json({ success: false, message: 'Hotel not in wishlist' });
    }

    res.json({
      success: true,
      message: 'Hotel removed from wishlist',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Clear all items from wishlist
// @route   DELETE /api/wishlist
// @access  Private
const clearWishlist = async (req, res) => {
  try {
    await Wishlist.deleteMany({ user: req.user._id });

    res.json({
      success: true,
      message: 'Wishlist cleared successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
};
