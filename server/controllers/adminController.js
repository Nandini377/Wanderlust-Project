const User = require('../models/User');
const Hotel = require('../models/Hotel');
const Booking = require('../models/Booking');
const Review = require('../models/Review');
const Destination = require('../models/Destination');
const TravelList = require('../models/TravelList');

// In-memory or persisted admin system settings
let systemSettings = {
  platformName: 'WanderLust',
  tagline: 'Smart Vacation & Hotel Booking Platform',
  supportEmail: 'support@wanderlust.com',
  supportPhone: '+91 (800) 456-7890',
  taxPercentage: 12,
  serviceFeeFlat: 500,
  currency: 'INR',
  currencySymbol: '₹',
  maintenanceMode: false,
  allowNewRegistrations: true,
};

// @desc    Get Admin Dashboard Stats & Metrics
// @route   GET /api/admin/stats
// @access  Private/Admin
const getAdminStats = async (req, res) => {
  try {
    const currentYear = new Date().getFullYear();
    const startOfYear = new Date(currentYear, 0, 1);
    const endOfYear = new Date(currentYear, 11, 31, 23, 59, 59, 999);

    const [
      totalHotels,
      totalBookings,
      totalUsers,
      totalDestinations,
      totalReviews,
      recentBookings,
      recentReviews,
    ] = await Promise.all([
      Hotel.countDocuments().catch((e) => {
        console.warn('[Admin Stats] Hotel count error:', e.message);
        return 0;
      }),
      Booking.countDocuments().catch((e) => {
        console.warn('[Admin Stats] Booking count error:', e.message);
        return 0;
      }),
      User.countDocuments().catch((e) => {
        console.warn('[Admin Stats] User count error:', e.message);
        return 0;
      }),
      Destination.countDocuments().catch((e) => {
        console.warn('[Admin Stats] Destination count error:', e.message);
        return 0;
      }),
      Review.countDocuments().catch((e) => {
        console.warn('[Admin Stats] Review count error:', e.message);
        return 0;
      }),
      Booking.find()
        .populate('user', 'name email phone avatar')
        .populate('hotel', 'name destination location images')
        .sort({ createdAt: -1 })
        .limit(10)
        .catch((e) => {
          console.warn('[Admin Stats] Recent bookings error:', e.message);
          return [];
        }),
      Review.find()
        .populate('user', 'name email avatar')
        .populate('hotel', 'name destination location')
        .sort({ createdAt: -1 })
        .limit(5)
        .catch((e) => {
          console.warn('[Admin Stats] Recent reviews error:', e.message);
          return [];
        }),
    ]);

    // Calculate total revenue safely with fallback
    let totalRevenue = 0;
    try {
      const revenueAggregation = await Booking.aggregate([
        {
          $match: {
            status: { $in: ['confirmed', 'completed'] },
          },
        },
        {
          $project: {
            amount: {
              $ifNull: [
                '$pricing.totalPrice',
                {
                  $ifNull: [
                    '$totalPrice',
                    { $ifNull: ['$totalAmount', { $ifNull: ['$pricing.totalAmount', 0] }] },
                  ],
                },
              ],
            },
          },
        },
        {
          $group: {
            _id: null,
            totalRevenue: { $sum: '$amount' },
          },
        },
      ]);

      if (revenueAggregation.length > 0 && typeof revenueAggregation[0].totalRevenue === 'number') {
        totalRevenue = revenueAggregation[0].totalRevenue;
      }
    } catch (aggErr) {
      console.warn('[Admin Stats] Revenue aggregation fallback:', aggErr.message);
      try {
        const bookingsList = await Booking.find({ status: { $in: ['confirmed', 'completed'] } });
        totalRevenue = bookingsList.reduce((sum, b) => {
          const val = b.pricing?.totalPrice || b.totalPrice || b.totalAmount || 0;
          return sum + (Number(val) || 0);
        }, 0);
      } catch (fErr) {
        totalRevenue = 0;
      }
    }

    // Monthly revenue distribution safely
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthlyRevenueMap = {};

    try {
      const monthlyRevenueAgg = await Booking.aggregate([
        {
          $match: {
            status: { $in: ['confirmed', 'completed'] },
            createdAt: {
              $gte: startOfYear,
              $lte: endOfYear,
            },
          },
        },
        {
          $project: {
            month: { $month: '$createdAt' },
            amount: {
              $ifNull: [
                '$pricing.totalPrice',
                {
                  $ifNull: [
                    '$totalPrice',
                    { $ifNull: ['$totalAmount', { $ifNull: ['$pricing.totalAmount', 0] }] },
                  ],
                },
              ],
            },
          },
        },
        {
          $group: {
            _id: '$month',
            revenue: { $sum: '$amount' },
          },
        },
        {
          $sort: { _id: 1 },
        },
      ]);

      monthlyRevenueAgg.forEach((item) => {
        if (item._id && typeof item._id === 'number') {
          monthlyRevenueMap[item._id] = item.revenue;
        }
      });
    } catch (mErr) {
      console.warn('[Admin Stats] Monthly revenue aggregation fallback:', mErr.message);
    }

    const revenueChartData = months.map((month, idx) => ({
      month,
      revenue: monthlyRevenueMap[idx + 1] || 0,
    }));

    console.log(`[Admin Stats] Users: ${totalUsers} | Hotels: ${totalHotels} | Bookings: ${totalBookings} | Revenue: ₹${totalRevenue}`);

    res.json({
      success: true,
      totalUsers,
      totalHotels,
      totalBookings,
      totalRevenue,
      totalDestinations,
      totalReviews,
      recentBookings,
      recentReviews,
      revenueChartData,
      data: {
        totalUsers,
        totalHotels,
        totalBookings,
        totalRevenue,
        totalDestinations,
        totalReviews,
        recentBookings,
        recentReviews,
        revenueChartData,
        kpis: {
          totalUsers: { value: totalUsers },
          totalHotels: { value: totalHotels },
          totalBookings: { value: totalBookings },
          totalRevenue: { value: totalRevenue },
          totalDestinations: { value: totalDestinations },
          totalReviews: { value: totalReviews },
        },
      },
    });
  } catch (error) {
    console.error('[Admin Stats Fatal Error]:', error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all bookings for admin
// @route   GET /api/admin/bookings
// @access  Private/Admin
const getAdminBookings = async (req, res) => {
  try {
    const { status, q, page = 1, limit = 20 } = req.query;
    const query = {};

    if (status && status !== 'all') {
      query.status = status;
    }

    if (q) {
      query.$or = [
        { bookingId: new RegExp(q.trim(), 'i') },
        { 'guestInfo.fullName': new RegExp(q.trim(), 'i') },
        { 'guestInfo.email': new RegExp(q.trim(), 'i') },
      ];
    }

    const pageNum = Math.max(1, parseInt(page, 10));
    const limitNum = Math.max(1, parseInt(limit, 10));
    const skip = (pageNum - 1) * limitNum;

    const total = await Booking.countDocuments(query);
    const bookings = await Booking.find(query)
      .populate('user', 'name email avatar phone')
      .populate('hotel', 'name destination location images')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    res.json({
      success: true,
      count: bookings.length,
      total,
      totalPages: Math.ceil(total / limitNum),
      currentPage: pageNum,
      data: bookings,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update booking status (Admin)
// @route   PUT /api/admin/bookings/:id/status
// @access  Private/Admin
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    booking.status = status;
    if (status === 'cancelled') {
      booking.cancelledAt = new Date();
      booking.cancellationReason = req.body.reason || 'Cancelled by Administrator';
    }

    await booking.save();
    const updated = await Booking.findById(booking._id)
      .populate('user', 'name email')
      .populate('hotel', 'name');

    res.json({
      success: true,
      message: `Booking status updated to ${status}`,
      data: updated,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete booking (Admin)
// @route   DELETE /api/admin/bookings/:id
// @access  Private/Admin
const deleteAdminBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    await Booking.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Booking deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all users for admin
// @route   GET /api/admin/users
// @access  Private/Admin
const getAdminUsers = async (req, res) => {
  try {
    const { q } = req.query;
    const query = {};

    if (q) {
      const searchRegex = new RegExp(q.trim(), 'i');
      query.$or = [{ name: searchRegex }, { email: searchRegex }];
    }

    const users = await User.find(query).select('-password').sort({ createdAt: -1 });

    // Attach bookings count to each user
    const usersWithStats = await Promise.all(
      users.map(async (u) => {
        const bookingsCount = await Booking.countDocuments({ user: u._id });
        return {
          ...u.toObject(),
          bookingsCount,
        };
      })
    );

    res.json({
      success: true,
      count: usersWithStats.length,
      data: usersWithStats,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create a new user/admin (Admin)
// @route   POST /api/admin/users
// @access  Private/Admin
const createAdminUser = async (req, res) => {
  try {
    const { name, email, password, phone, role = 'admin' } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, and password',
      });
    }

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'A user with this email address already exists',
      });
    }

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password,
      phone: phone || '',
      role: role === 'admin' ? 'admin' : 'user',
    });

    res.status(201).json({
      success: true,
      message: `${role === 'admin' ? 'Administrator' : 'User'} account created successfully`,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update user role (Admin)
// @route   PUT /api/admin/users/:id/role
// @access  Private/Admin
const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;
    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({ success: false, message: 'Invalid role specified. Allowed: user, admin' });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({
      success: true,
      message: `User role changed to ${role}`,
      data: user,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete user (Admin)
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
const deleteAdminUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    await User.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'User account removed successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all reviews for admin moderation
// @route   GET /api/admin/reviews
// @access  Private/Admin
const getAdminReviews = async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate('user', 'name email avatar')
      .populate('hotel', 'name destination location')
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

// @desc    Delete review (Admin)
// @route   DELETE /api/admin/reviews/:id
// @access  Private/Admin
const deleteAdminReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) {
      return res.status(404).json({ success: false, message: 'Review not found' });
    }

    await Review.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Review deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all public travel lists for admin oversight
// @route   GET /api/admin/travel-lists
// @access  Private/Admin
const getAdminTravelLists = async (req, res) => {
  try {
    const lists = await TravelList.find()
      .populate('user', 'name email avatar')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: lists.length,
      data: lists,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get admin platform settings
// @route   GET /api/admin/settings
// @access  Private/Admin
const getAdminSettings = async (req, res) => {
  try {
    res.json({
      success: true,
      data: systemSettings,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update admin platform settings
// @route   PUT /api/admin/settings
// @access  Private/Admin
const updateAdminSettings = async (req, res) => {
  try {
    systemSettings = {
      ...systemSettings,
      ...req.body,
    };

    res.json({
      success: true,
      message: 'Platform settings saved successfully',
      data: systemSettings,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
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
};
