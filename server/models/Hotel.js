const mongoose = require('mongoose');

const hotelSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide hotel name'],
      trim: true,
    },
    destination: {
      type: String,
      required: [true, 'Please provide destination name'],
      trim: true,
    },
    destinationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Destination',
    },
    state: {
      type: String,
      enum: ['Himachal Pradesh', 'Punjab', 'Jammu & Kashmir', 'Rajasthan', 'Uttarakhand', 'Goa', 'Kerala', 'Other India'],
      default: 'Himachal Pradesh',
    },
    location: {
      type: String,
      required: [true, 'Please provide location'],
      trim: true,
    },
    address: {
      type: String,
      required: [true, 'Please provide full address'],
    },
    description: {
      type: String,
      required: [true, 'Please provide description'],
    },
    price: {
      type: Number,
      required: [true, 'Please provide nightly price in INR'],
    },
    originalPrice: {
      type: Number,
    },
    rating: {
      type: Number,
      default: 4.8,
      min: 1,
      max: 5,
    },
    reviewCount: {
      type: Number,
      default: 0,
    },
    starRating: {
      type: Number,
      required: [true, 'Please provide star rating (1-5)'],
      min: 1,
      max: 5,
      default: 4,
    },
    propertyType: {
      type: String,
      enum: ['Hotel', 'Resort', 'Homestay', 'Villa', 'Cottage'],
      default: 'Hotel',
    },
    amenities: {
      type: [String],
      default: [
        'Free Wi-Fi',
        'Parking',
        'Breakfast Included',
        'Air Conditioning',
        'Mountain View',
      ],
    },
    images: {
      type: [String],
      required: [true, 'Please provide at least one hotel image'],
    },
    coordinates: {
      lat: { type: Number, default: 32.2432 },
      lng: { type: Number, default: 77.1892 },
    },
    featured: {
      type: Boolean,
      default: false,
    },
    topRated: {
      type: Boolean,
      default: false,
    },
    badges: {
      type: [String],
      default: ['Mountain View'],
    },
    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active',
    },
    rooms: [
      {
        name: { type: String, required: true },
        type: { type: String, default: 'Deluxe' },
        price: { type: Number, required: true },
        capacity: { type: Number, default: 2 },
        bedType: { type: String, default: '1 King Bed' },
        size: { type: String, default: '35 sq.m' },
        image: { type: String },
        amenities: [String],
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Index for full-text search on name, destination, location, address, state
hotelSchema.index({ name: 'text', destination: 'text', location: 'text', address: 'text', state: 'text' });

module.exports = mongoose.model('Hotel', hotelSchema);
