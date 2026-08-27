const TravelList = require('../models/TravelList');

// @desc    Get all travel lists for current user
// @route   GET /api/travel-lists
// @access  Private
const getUserTravelLists = async (req, res) => {
  try {
    const lists = await TravelList.find({ user: req.user._id })
      .populate('items.hotelId', 'name location price rating images')
      .populate('items.destinationId', 'name state country image')
      .sort({ updatedAt: -1 });

    res.json({
      success: true,
      count: lists.length,
      data: lists,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get public travel lists
// @route   GET /api/travel-lists/public
// @access  Public
const getPublicTravelLists = async (req, res) => {
  try {
    const lists = await TravelList.find({ isPublic: true })
      .populate('user', 'name avatar')
      .populate('items.hotelId', 'name location price rating images')
      .populate('items.destinationId', 'name state country image')
      .sort({ createdAt: -1 })
      .limit(20);

    res.json({
      success: true,
      count: lists.length,
      data: lists,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single travel list by ID
// @route   GET /api/travel-lists/:id
// @access  Public (if public) / Private (if owner)
const getTravelListById = async (req, res) => {
  try {
    const list = await TravelList.findById(req.params.id)
      .populate('user', 'name avatar')
      .populate('items.hotelId', 'name location price rating images starRating')
      .populate('items.destinationId', 'name state country image startingPrice rating');

    if (!list) {
      return res.status(404).json({ success: false, message: 'Travel list not found' });
    }

    // If private, ensure current user is owner
    if (!list.isPublic && (!req.user || list.user._id.toString() !== req.user._id.toString())) {
      return res.status(403).json({ success: false, message: 'This travel list is private' });
    }

    res.json({
      success: true,
      data: list,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create new travel list
// @route   POST /api/travel-lists
// @access  Private
const createTravelList = async (req, res) => {
  try {
    const { name, description, coverPhoto, isPublic } = req.body;

    if (!name) {
      return res.status(400).json({ success: false, message: 'Please provide a list name' });
    }

    const newList = await TravelList.create({
      user: req.user._id,
      name,
      description: description || '',
      coverPhoto: coverPhoto || 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
      isPublic: isPublic !== undefined ? isPublic : true,
      items: [],
    });

    res.status(201).json({
      success: true,
      message: 'Personal travel list created successfully',
      data: newList,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update travel list details
// @route   PUT /api/travel-lists/:id
// @access  Private
const updateTravelList = async (req, res) => {
  try {
    const list = await TravelList.findById(req.params.id);

    if (!list) {
      return res.status(404).json({ success: false, message: 'Travel list not found' });
    }

    if (list.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to modify this list' });
    }

    const { name, description, coverPhoto, isPublic } = req.body;

    if (name) list.name = name;
    if (description !== undefined) list.description = description;
    if (coverPhoto) list.coverPhoto = coverPhoto;
    if (isPublic !== undefined) list.isPublic = isPublic;

    const updated = await list.save();

    res.json({
      success: true,
      message: 'Travel list updated',
      data: updated,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete travel list
// @route   DELETE /api/travel-lists/:id
// @access  Private
const deleteTravelList = async (req, res) => {
  try {
    const list = await TravelList.findById(req.params.id);

    if (!list) {
      return res.status(404).json({ success: false, message: 'Travel list not found' });
    }

    if (list.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this list' });
    }

    await TravelList.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Travel list deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Add item (Place, Hotel, Photo) to travel list
// @route   POST /api/travel-lists/:id/items
// @access  Private
const addItemToTravelList = async (req, res) => {
  try {
    const list = await TravelList.findById(req.params.id);

    if (!list) {
      return res.status(404).json({ success: false, message: 'Travel list not found' });
    }

    if (list.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to edit this list' });
    }

    const { itemType, title, location, image, hotelId, destinationId, category, note } = req.body;

    if (!title) {
      return res.status(400).json({ success: false, message: 'Item title is required' });
    }

    const newItem = {
      itemType: itemType || 'place',
      title,
      location: location || '',
      image: image || '',
      hotelId: hotelId || undefined,
      destinationId: destinationId || undefined,
      category: category || (itemType === 'hotel' ? 'Favourite Hotels' : itemType === 'photo' ? 'Travel Photos' : 'Favourite Places'),
      note: note || '',
      dateAdded: new Date(),
    };

    list.items.unshift(newItem);
    await list.save();

    res.status(201).json({
      success: true,
      message: 'Item saved to travel list',
      data: list,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Remove item from travel list
// @route   DELETE /api/travel-lists/:id/items/:itemId
// @access  Private
const removeItemFromTravelList = async (req, res) => {
  try {
    const list = await TravelList.findById(req.params.id);

    if (!list) {
      return res.status(404).json({ success: false, message: 'Travel list not found' });
    }

    if (list.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to edit this list' });
    }

    list.items = list.items.filter(item => item._id.toString() !== req.params.itemId);
    await list.save();

    res.json({
      success: true,
      message: 'Item removed from travel list',
      data: list,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getUserTravelLists,
  getPublicTravelLists,
  getTravelListById,
  createTravelList,
  updateTravelList,
  deleteTravelList,
  addItemToTravelList,
  removeItemFromTravelList,
};
