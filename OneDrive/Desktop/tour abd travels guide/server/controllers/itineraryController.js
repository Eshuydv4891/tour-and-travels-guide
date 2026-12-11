const Itinerary = require('../models/Itinerary');

// @desc Create or save custom itinerary
// @route POST /api/itineraries
exports.createItinerary = async (req, res, next) => {
  try {
    const { title, destination, durationDays, startDate, totalEstimatedBudget, days } = req.body;

    if (!title || !destination || !durationDays) {
      return res.status(400).json({ message: 'Title, destination and duration are required' });
    }

    const itinerary = new Itinerary({
      user: req.user._id,
      title,
      destination,
      durationDays: Number(durationDays),
      startDate: startDate || new Date(),
      totalEstimatedBudget: totalEstimatedBudget || 0,
      days: days || []
    });

    const saved = await itinerary.save();
    res.status(201).json(saved);
  } catch (error) {
    next(error);
  }
};

// @desc Get user itineraries
// @route GET /api/itineraries
exports.getUserItineraries = async (req, res, next) => {
  try {
    const itineraries = await Itinerary.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(itineraries);
  } catch (error) {
    next(error);
  }
};

// @desc Update itinerary
// @route PUT /api/itineraries/:id
exports.updateItinerary = async (req, res, next) => {
  try {
    const itinerary = await Itinerary.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true }
    );
    if (!itinerary) {
      return res.status(404).json({ message: 'Itinerary not found' });
    }
    res.json(itinerary);
  } catch (error) {
    next(error);
  }
};

// @desc Delete itinerary
// @route DELETE /api/itineraries/:id
exports.deleteItinerary = async (req, res, next) => {
  try {
    const itinerary = await Itinerary.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!itinerary) {
      return res.status(404).json({ message: 'Itinerary not found' });
    }
    res.json({ message: 'Itinerary deleted' });
  } catch (error) {
    next(error);
  }
};
