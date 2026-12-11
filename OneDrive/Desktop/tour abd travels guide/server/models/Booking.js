const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    package: { type: mongoose.Schema.Types.ObjectId, ref: 'Package' },
    destination: { type: mongoose.Schema.Types.ObjectId, ref: 'Destination' },
    packageName: { type: String, required: true },
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    numberOfTravelers: { type: Number, required: true, min: 1 },
    travelDate: { type: Date, required: true },
    specialRequest: { type: String, default: '' },
    totalAmount: { type: Number, required: true },
    bookingStatus: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled', 'completed'],
      default: 'pending'
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'completed', 'failed'],
      default: 'completed'
    },
    paymentId: { type: String, default: () => 'DEMO_PAY_' + Math.random().toString(36).substring(2, 9).toUpperCase() }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
