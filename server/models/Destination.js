const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide destination name'],
      trim: true,
      unique: true,
    },
    state: {
      type: String,
      enum: ['Himachal Pradesh', 'Punjab', 'Jammu & Kashmir', 'Rajasthan', 'Uttarakhand', 'Goa', 'Kerala', 'Other India'],
      default: 'Himachal Pradesh',
    },
    country: {
      type: String,
      default: 'India',
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide destination description'],
    },
    image: {
      type: String,
      required: true,
    },
    heroImage: {
      type: String,
      required: true,
    },
    startingPrice: {
      type: Number,
      default: 2999,
    },
    rating: {
      type: Number,
      default: 4.8,
    },
    hotelCount: {
      type: Number,
      default: 0,
    },
    popular: {
      type: Boolean,
      default: false,
    },
    highlights: [
      {
        title: String,
        description: String,
        icon: String,
      },
    ],
    thingsToExplore: [
      {
        title: String,
        category: String,
        image: String,
      },
    ],
    placesToVisit: [
      {
        name: String,
        description: String,
        image: String,
      },
    ],
    thingsToDo: [
      {
        title: String,
        duration: String,
        difficulty: String,
      },
    ],
    climate: {
      temperature: { type: String, default: '18°C / 64°F' },
      bestTime: { type: String, default: 'March - June, Oct - Feb' },
      currency: { type: String, default: 'INR (Indian Rupee)' },
      language: { type: String, default: 'Hindi, Punjabi, English' },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Destination', destinationSchema);
