const Booking = require('../models/Booking');
const Hotel = require('../models/Hotel');

// Utility to generate readable booking reference
const generateBookingReference = () => {
  const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let result = 'WL-';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

// @desc    Create a new hotel booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res) => {
  try {
    const {
      hotelId,
      checkIn,
      checkOut,
      guests = 2,
      rooms = 1,
      selectedRoom,
      guestInfo,
      paymentMethod = 'Credit Card (Visa/Mastercard)',
    } = req.body;

    if (!hotelId || !checkIn || !checkOut || !guestInfo) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required booking details',
      });
    }

    const hotel = await Hotel.findById(hotelId);
    if (!hotel) {
      return res.status(404).json({ success: false, message: 'Hotel not found' });
    }

    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);

    if (isNaN(checkInDate.getTime()) || isNaN(checkOutDate.getTime())) {
      return res.status(400).json({ success: false, message: 'Invalid check-in or check-out date' });
    }

    const diffTime = checkOutDate.getTime() - checkInDate.getTime();
    const nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (nights <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Check-out date must be strictly after check-in date',
      });
    }

    const nightlyPrice = selectedRoom && selectedRoom.price ? selectedRoom.price : hotel.price;
    const basePrice = nightlyPrice * nights * Number(rooms || 1);
    const taxes = Math.round(basePrice * 0.12);
    const serviceFee = 500;
    const totalPrice = basePrice + taxes + serviceFee;

    const bookingId = generateBookingReference();

    const booking = await Booking.create({
      bookingId,
      user: req.user._id,
      hotel: hotel._id,
      checkIn: checkInDate,
      checkOut: checkOutDate,
      nights,
      guests: Number(guests || 2),
      rooms: Number(rooms || 1),
      selectedRoom: selectedRoom || {
        name: hotel.rooms && hotel.rooms.length > 0 ? hotel.rooms[0].name : 'Deluxe Ocean View Room',
        type: 'Deluxe',
        price: nightlyPrice,
      },
      guestInfo: {
        fullName: guestInfo.fullName || req.user.name,
        email: guestInfo.email || req.user.email,
        phone: guestInfo.phone || req.user.phone || '',
        specialRequests: guestInfo.specialRequests || '',
      },
      pricing: {
        nightlyPrice,
        basePrice,
        taxes,
        serviceFee,
        discount: 0,
        totalPrice,
      },
      paymentMethod,
      paymentStatus: 'paid',
      status: 'confirmed',
    });

    const populatedBooking = await Booking.findById(booking._id).populate('hotel');

    res.status(201).json({
      success: true,
      message: 'Booking confirmed successfully!',
      data: populatedBooking,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get current user's bookings
// @route   GET /api/bookings
// @access  Private
const getMyBookings = async (req, res) => {
  try {
    const { status } = req.query;
    const query = { user: req.user._id };

    if (status && status !== 'all') {
      query.status = status;
    }

    const bookings = await Booking.find(query)
      .populate('hotel', 'name location destination images address rating reviewCount')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get booking by ID or reference code
// @route   GET /api/bookings/:id
// @access  Private
const getBookingById = async (req, res) => {
  try {
    let booking;

    if (req.params.id.startsWith('WL-')) {
      booking = await Booking.findOne({ bookingId: req.params.id })
        .populate('hotel')
        .populate('user', 'name email phone avatar');
    } else {
      booking = await Booking.findById(req.params.id)
        .populate('hotel')
        .populate('user', 'name email phone avatar');
    }

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Verify ownership or admin role
    if (
      booking.user._id.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this booking',
      });
    }

    res.json({
      success: true,
      data: booking,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Cancel a booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Verify ownership or admin
    if (
      booking.user.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to cancel this booking',
      });
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'This booking is already cancelled',
      });
    }

    booking.status = 'cancelled';
    booking.cancellationReason = req.body.reason || 'Requested by customer';
    booking.cancelledAt = new Date();

    const updated = await booking.save();
    const populated = await Booking.findById(updated._id).populate('hotel');

    res.json({
      success: true,
      message: 'Booking cancelled successfully. Refund will be processed.',
      data: populated,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getBookingById,
  cancelBooking,
};
