const Destination = require('../models/Destination');
const Hotel = require('../models/Hotel');

// @desc    Get all destinations
// @route   GET /api/destinations
// @access  Public
const getDestinations = async (req, res) => {
  try {
    const { q, popular, state } = req.query;
    const query = {};

    if (q) {
      const searchRegex = new RegExp(q.trim(), 'i');
      query.$or = [{ name: searchRegex }, { state: searchRegex }, { country: searchRegex }, { description: searchRegex }];
    }

    if (popular === 'true') {
      query.popular = true;
    }

    if (state && state !== 'All') {
      query.state = state;
    }

    const destinations = await Destination.find(query).sort({ popular: -1, hotelCount: -1, name: 1 });

    res.json({
      success: true,
      count: destinations.length,
      data: destinations,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get destination by ID with its hotels
// @route   GET /api/destinations/:id
// @access  Public
const getDestinationById = async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id);

    if (!destination) {
      return res.status(404).json({ success: false, message: 'Destination not found' });
    }

    const hotels = await Hotel.find({
      $or: [
        { destinationId: destination._id },
        { destination: new RegExp(`^${destination.name}$`, 'i') },
      ],
      status: 'active',
    }).sort({ rating: -1 });

    res.json({
      success: true,
      data: {
        ...destination.toObject(),
        hotels,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create new destination (Admin)
// @route   POST /api/destinations
// @access  Private/Admin
const createDestination = async (req, res) => {
  try {
    const {
      name,
      state,
      country,
      description,
      image,
      heroImage,
      startingPrice,
      rating,
      popular,
      highlights,
      thingsToExplore,
      placesToVisit,
      thingsToDo,
      climate,
    } = req.body;

    const exists = await Destination.findOne({ name: new RegExp(`^${name}$`, 'i') });
    if (exists) {
      return res.status(400).json({ success: false, message: 'Destination already exists' });
    }

    const destination = await Destination.create({
      name,
      state: state || 'Himachal Pradesh',
      country: country || 'India',
      description,
      image,
      heroImage: heroImage || image,
      startingPrice: Number(startingPrice) || 2999,
      rating: Number(rating) || 4.8,
      popular: Boolean(popular),
      highlights: highlights || [],
      thingsToExplore: thingsToExplore || [],
      placesToVisit: placesToVisit || [],
      thingsToDo: thingsToDo || [],
      climate: climate || {
        temperature: '18°C / 64°F',
        bestTime: 'March - June, Oct - Feb',
        currency: 'INR (Indian Rupee)',
        language: 'Hindi, Punjabi, English',
      },
    });

    res.status(201).json({
      success: true,
      message: 'Destination created successfully',
      data: destination,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update destination (Admin)
// @route   PUT /api/destinations/:id
// @access  Private/Admin
const updateDestination = async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id);

    if (!destination) {
      return res.status(404).json({ success: false, message: 'Destination not found' });
    }

    const updated = await Destination.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      message: 'Destination updated successfully',
      data: updated,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete destination (Admin)
// @route   DELETE /api/destinations/:id
// @access  Private/Admin
const deleteDestination = async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id);

    if (!destination) {
      return res.status(404).json({ success: false, message: 'Destination not found' });
    }

    await Destination.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Destination deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getDestinations,
  getDestinationById,
  createDestination,
  updateDestination,
  deleteDestination,
};
