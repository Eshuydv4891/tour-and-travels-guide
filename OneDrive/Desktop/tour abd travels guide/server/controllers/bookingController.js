const Booking = require('../models/Booking');
const Package = require('../models/Package');

// @desc Create a booking
// @route POST /api/bookings
exports.createBooking = async (req, res, next) => {
  try {
    const {
      packageId,
      destinationId,
      packageName,
      fullName,
      email,
      phone,
      numberOfTravelers,
      travelDate,
      specialRequest,
      totalAmount
    } = req.body;

    if (!fullName || !email || !phone || !numberOfTravelers || !travelDate || !totalAmount) {
      return res.status(400).json({ message: 'Please provide all required booking details' });
    }

    const booking = new Booking({
      user: req.user._id,
      package: packageId || null,
      destination: destinationId || null,
      packageName: packageName || 'Custom Travel Package',
      fullName,
      email,
      phone,
      numberOfTravelers,
      travelDate,
      specialRequest: specialRequest || '',
      totalAmount,
      bookingStatus: 'pending',
      paymentStatus: 'completed'
    });

    const savedBooking = await booking.save();

    if (packageId) {
      await Package.findByIdAndUpdate(packageId, { $inc: { availableSeats: -numberOfTravelers } });
    }

    res.status(201).json(savedBooking);
  } catch (error) {
    next(error);
  }
};

// @desc Get logged in user bookings
// @route GET /api/bookings/my
exports.getMyBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('package')
      .populate('destination')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    next(error);
  }
};

// @desc Get all bookings (Admin)
// @route GET /api/bookings
exports.getAllBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find()
      .populate('user', 'name email phone')
      .populate('package')
      .populate('destination')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    next(error);
  }
};

// @desc Update booking status (Admin)
// @route PUT /api/bookings/:id
exports.updateBookingStatus = async (req, res, next) => {
  try {
    const { bookingStatus, paymentStatus } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (bookingStatus) booking.bookingStatus = bookingStatus;
    if (paymentStatus) booking.paymentStatus = paymentStatus;

    const updated = await booking.save();
    res.json(updated);
  } catch (error) {
    next(error);
  }
};
