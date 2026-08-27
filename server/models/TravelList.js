const mongoose = require('mongoose');

const travelListItemSchema = new mongoose.Schema({
  itemType: {
    type: String,
    enum: ['hotel', 'destination', 'photo', 'place'],
    default: 'place',
  },
  title: {
    type: String,
    required: [true, 'Please provide item title'],
    trim: true,
  },
  location: {
    type: String,
    trim: true,
  },
  image: {
    type: String,
  },
  hotelId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Hotel',
  },
  destinationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Destination',
  },
  category: {
    type: String,
    enum: ['Favourite Places', 'Favourite Hotels', 'Travel Photos', 'General'],
    default: 'Favourite Places',
  },
  note: {
    type: String,
    trim: true,
  },
  dateAdded: {
    type: Date,
    default: Date.now,
  },
});

const travelListSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: {
      type: String,
      required: [true, 'Please provide a list name'],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    coverPhoto: {
      type: String,
      default: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
    },
    isPublic: {
      type: Boolean,
      default: false,
    },
    items: [travelListItemSchema],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('TravelList', travelListSchema);
