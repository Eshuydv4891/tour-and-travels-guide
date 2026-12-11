const mongoose = require('mongoose');

const hotelSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    destination: { type: mongoose.Schema.Types.ObjectId, ref: 'Destination' },
    destinationName: { type: String, required: true },
    city: { type: String, required: true },
    rating: { type: Number, default: 4.5 },
    pricePerNight: { type: Number, required: true },
    amenities: [{ type: String }],
    image: { type: String, required: true },
    address: { type: String, required: true },
    featured: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Hotel', hotelSchema);
