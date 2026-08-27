const Hotel = require('../models/Hotel');
const Destination = require('../models/Destination');
const Review = require('../models/Review');

// @desc    Get all hotels with search, filter, sort & pagination
// @route   GET /api/hotels
// @access  Public
const getHotels = async (req, res) => {
  try {
    const {
      q,
      destination,
      state,
      propertyType,
      minPrice,
      maxPrice,
      starRating,
      minRating,
      amenities,
      sort,
      page = 1,
      limit = 12,
      featured,
    } = req.query;

    const query = { status: 'active' };

    // Text search or query matching
    if (q) {
      const searchRegex = new RegExp(q.trim(), 'i');
      query.$or = [
        { name: searchRegex },
        { destination: searchRegex },
        { location: searchRegex },
        { address: searchRegex },
        { state: searchRegex },
        { description: searchRegex },
      ];
    }

    // Destination filter
    if (destination && destination !== 'All' && destination !== 'all') {
      query.destination = new RegExp(`^${destination.trim()}$`, 'i');
    }

    // State filter (Punjab, Himachal Pradesh, Other India)
    if (state && state !== 'All' && state !== 'all') {
      if (state === 'Other India') {
        query.state = { $nin: ['Punjab', 'Himachal Pradesh'] };
      } else {
        query.state = state;
      }
    }

    // Property Type filter
    if (propertyType && propertyType !== 'All' && propertyType !== 'all') {
      const types = propertyType.split(',').map((t) => t.trim()).filter(Boolean);
      if (types.length > 0) {
        query.propertyType = { $in: types };
      }
    }

    // Featured filter
    if (featured === 'true') {
      query.featured = true;
    }

    // Price range filter
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    // Star rating filter (supports comma-separated, e.g. "4,5")
    if (starRating) {
      const stars = starRating.split(',').map((s) => Number(s.trim())).filter(Boolean);
      if (stars.length > 0) {
        query.starRating = { $in: stars };
      }
    }

    // Minimum rating filter
    if (minRating) {
      query.rating = { $gte: Number(minRating) };
    }

    // Amenities filter (all specified amenities must be present)
    if (amenities) {
      const amenitiesList = amenities.split(',').map((a) => a.trim()).filter(Boolean);
      if (amenitiesList.length > 0) {
        query.amenities = { $all: amenitiesList };
      }
    }

    // Sorting
    let sortOption = { featured: -1, rating: -1, reviewCount: -1 };
    if (sort === 'price-asc') {
      sortOption = { price: 1 };
    } else if (sort === 'price-desc') {
      sortOption = { price: -1 };
    } else if (sort === 'rating-desc' || sort === 'highest-rated') {
      sortOption = { rating: -1, reviewCount: -1 };
    } else if (sort === 'reviews-desc' || sort === 'most-reviewed') {
      sortOption = { reviewCount: -1, rating: -1 };
    } else if (sort === 'recommended') {
      sortOption = { featured: -1, rating: -1, createdAt: -1 };
    }

    // Pagination
    const pageNum = Math.max(1, parseInt(page, 10));
    const limitNum = Math.max(1, parseInt(limit, 10));
    const skip = (pageNum - 1) * limitNum;

    const total = await Hotel.countDocuments(query);
    const hotels = await Hotel.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(limitNum)
      .populate('destinationId', 'name state country image');

    res.json({
      success: true,
      count: hotels.length,
      total,
      totalPages: Math.ceil(total / limitNum),
      currentPage: pageNum,
      data: hotels,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get top rated & featured hotels
// @route   GET /api/hotels/featured
// @access  Public
const getFeaturedHotels = async (req, res) => {
  try {
    const hotels = await Hotel.find({ status: 'active' })
      .sort({ rating: -1, reviewCount: -1 })
      .limit(8)
      .populate('destinationId', 'name state country');

    res.json({
      success: true,
      data: hotels,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single hotel by ID
// @route   GET /api/hotels/:id
// @access  Public
const getHotelById = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id).populate(
      'destinationId',
      'name state country image description'
    );

    if (!hotel) {
      return res.status(404).json({ success: false, message: 'Hotel not found' });
    }

    const reviews = await Review.find({ hotel: hotel._id })
      .populate('user', 'name avatar')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: {
        ...hotel.toObject(),
        reviews,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get related hotels
// @route   GET /api/hotels/:id/related
// @access  Public
const getRelatedHotels = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);
    if (!hotel) {
      return res.status(404).json({ success: false, message: 'Hotel not found' });
    }

    let related = await Hotel.find({
      _id: { $ne: hotel._id },
      state: hotel.state,
      status: 'active',
    }).limit(4);

    // If fewer than 4 found in same state, fill with top-rated hotels
    if (related.length < 4) {
      const additional = await Hotel.find({
        _id: { $ne: hotel._id, $nin: related.map((h) => h._id) },
        status: 'active',
      })
        .sort({ rating: -1 })
        .limit(4 - related.length);
      related = [...related, ...additional];
    }

    res.json({
      success: true,
      data: related,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create new hotel (Admin)
// @route   POST /api/hotels
// @access  Private/Admin
const createHotel = async (req, res) => {
  try {
    const {
      name,
      destination,
      state,
      location,
      address,
      description,
      price,
      originalPrice,
      starRating,
      propertyType,
      amenities,
      images,
      coordinates,
      featured,
      topRated,
      badges,
      rooms,
    } = req.body;

    let destinationDoc = await Destination.findOne({
      name: new RegExp(`^${destination}$`, 'i'),
    });

    const hotel = await Hotel.create({
      name,
      destination,
      destinationId: destinationDoc ? destinationDoc._id : undefined,
      state: state || (destinationDoc ? destinationDoc.state : 'Himachal Pradesh'),
      location,
      address,
      description,
      price: Number(price),
      originalPrice: originalPrice ? Number(originalPrice) : Math.round(Number(price) * 1.25),
      starRating: Number(starRating) || 4,
      propertyType: propertyType || 'Hotel',
      amenities: Array.isArray(amenities) ? amenities : (amenities ? amenities.split(',').map((a) => a.trim()) : ['Free Wi-Fi', 'Parking']),
      images: Array.isArray(images) ? images : [images],
      coordinates: coordinates || { lat: 32.2432, lng: 77.1892 },
      featured: Boolean(featured),
      topRated: Boolean(topRated),
      badges: Array.isArray(badges) ? badges : ['Mountain View'],
      rooms: rooms || [
        {
          name: 'Deluxe Mountain View Room',
          type: 'Deluxe',
          price: Number(price),
          capacity: 2,
          bedType: '1 King Bed',
          size: '35 sq.m',
          image: Array.isArray(images) && images.length > 1 ? images[1] : images[0],
          amenities: ['Mountain View', 'Balcony', 'King Bed', 'Free Wi-Fi'],
        },
      ],
    });

    if (destinationDoc) {
      await Destination.findByIdAndUpdate(destinationDoc._id, {
        $inc: { hotelCount: 1 },
      });
    }

    res.status(201).json({
      success: true,
      message: 'Hotel created successfully',
      data: hotel,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update hotel (Admin)
// @route   PUT /api/hotels/:id
// @access  Private/Admin
const updateHotel = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);

    if (!hotel) {
      return res.status(404).json({ success: false, message: 'Hotel not found' });
    }

    const updatedHotel = await Hotel.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      message: 'Hotel updated successfully',
      data: updatedHotel,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete hotel (Admin)
// @route   DELETE /api/hotels/:id
// @access  Private/Admin
const deleteHotel = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);

    if (!hotel) {
      return res.status(404).json({ success: false, message: 'Hotel not found' });
    }

    await Hotel.findByIdAndDelete(req.params.id);

    if (hotel.destinationId) {
      await Destination.findByIdAndUpdate(hotel.destinationId, {
        $inc: { hotelCount: -1 },
      });
    }

    res.json({
      success: true,
      message: 'Hotel deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getHotels,
  getFeaturedHotels,
  getHotelById,
  getRelatedHotels,
  createHotel,
  updateHotel,
  deleteHotel,
};
