const mongoose = require('mongoose');

const dayItinerarySchema = new mongoose.Schema({
  day: { type: Number, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  activities: [{ type: String }]
});

const packageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    destination: { type: mongoose.Schema.Types.ObjectId, ref: 'Destination', required: true },
    destinationName: { type: String, required: true },
    duration: { type: String, required: true }, // e.g. "4 Days / 3 Nights"
    durationDays: { type: Number, required: true },
    price: { type: Number, required: true },
    discountPrice: { type: Number, default: 0 },
    hotel: { type: String, required: true },
    transportation: { type: String, required: true },
    meals: { type: String, default: 'Breakfast included' },
    activities: [{ type: String }],
    itinerary: [dayItinerarySchema],
    includedServices: [{ type: String }],
    excludedServices: [{ type: String }],
    cancellationPolicy: { type: String, default: 'Full refund up to 7 days before departure.' },
    images: [{ type: String }],
    rating: { type: Number, default: 4.8 },
    availableSeats: { type: Number, default: 15 },
    category: { type: String, default: 'General' },
    featured: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Package', packageSchema);
