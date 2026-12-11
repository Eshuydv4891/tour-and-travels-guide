const Hotel = require('../models/Hotel');

// @desc Get hotels with optional destination filter
// @route GET /api/hotels
exports.getHotels = async (req, res, next) => {
  try {
    const { destinationId, city } = req.query;
    let query = {};

    if (destinationId) query.destination = destinationId;
    if (city) query.city = new RegExp(city, 'i');

    const hotels = await Hotel.find(query).populate('destination').sort({ rating: -1 });
    res.json(hotels);
  } catch (error) {
    next(error);
  }
};

// @desc Create hotel (Admin)
// @route POST /api/hotels
exports.createHotel = async (req, res, next) => {
  try {
    const hotel = new Hotel(req.body);
    const saved = await hotel.save();
    res.status(201).json(saved);
  } catch (error) {
    next(error);
  }
};

// @desc Delete hotel (Admin)
// @route DELETE /api/hotels/:id
exports.deleteHotel = async (req, res, next) => {
  try {
    const hotel = await Hotel.findByIdAndDelete(req.params.id);
    if (!hotel) return res.status(404).json({ message: 'Hotel not found' });
    res.json({ message: 'Hotel removed' });
  } catch (error) {
    next(error);
  }
};
