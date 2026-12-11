const mongoose = require('mongoose');

const itineraryDaySchema = new mongoose.Schema({
  day: { type: Number, required: true },
  title: { type: String, required: true },
  activities: [{ type: String }],
  notes: { type: String, default: '' },
  estimatedCost: { type: Number, default: 0 }
});

const itinerarySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    destination: { type: String, required: true },
    durationDays: { type: Number, required: true },
    startDate: { type: Date },
    totalEstimatedBudget: { type: Number, default: 0 },
    days: [itineraryDaySchema]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Itinerary', itinerarySchema);
