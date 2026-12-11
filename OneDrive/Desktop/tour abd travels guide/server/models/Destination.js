const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    country: { type: String, default: 'India' },
    state: { type: String, required: true },
    city: { type: String, required: true },
    category: { type: String, required: true, enum: ['Historical', 'Hill Stations', 'Beaches', 'Religious', 'Wildlife', 'Adventure'] },
    description: { type: String, required: true },
    shortDescription: { type: String, required: true },
    images: [{ type: String }],
    attractions: [{ type: String }],
    thingsToDo: [{ type: String }],
    bestTimeToVisit: { type: String, required: true },
    recommendedDuration: { type: String, required: true },
    averageBudget: { type: Number, required: true },
    transportation: { type: String, default: 'Flight, Train, Bus, Taxi' },
    localFood: [{ type: String }],
    shopping: [{ type: String }],
    travelTips: [{ type: String }],
    safetyTips: [{ type: String }],
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    rating: { type: Number, default: 4.5, min: 1, max: 5 },
    numReviews: { type: Number, default: 0 },
    featured: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Destination', destinationSchema);
