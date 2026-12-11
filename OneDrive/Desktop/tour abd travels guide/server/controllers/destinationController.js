const Destination = require('../models/Destination');

// @desc Get all destinations with search & filters
// @route GET /api/destinations
exports.getDestinations = async (req, res, next) => {
  try {
    const { search, category, budget, rating, sortBy, page = 1, limit = 12 } = req.query;

    let query = {};

    if (search) {
      const searchRegex = new RegExp(search, 'i');
      query.$or = [
        { name: searchRegex },
        { city: searchRegex },
        { state: searchRegex },
        { country: searchRegex },
        { category: searchRegex },
        { description: searchRegex }
      ];
    }

    if (category && category !== 'All') {
      query.category = category;
    }

    if (budget) {
      query.averageBudget = { $lte: Number(budget) };
    }

    if (rating) {
      query.rating = { $gte: Number(rating) };
    }

    let sortOptions = { featured: -1, createdAt: -1 };
    if (sortBy === 'rating') {
      sortOptions = { rating: -1 };
    } else if (sortBy === 'price_asc') {
      sortOptions = { averageBudget: 1 };
    } else if (sortBy === 'price_desc') {
      sortOptions = { averageBudget: -1 };
    } else if (sortBy === 'name') {
      sortOptions = { name: 1 };
    }

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const total = await Destination.countDocuments(query);
    const destinations = await Destination.find(query)
      .sort(sortOptions)
      .skip(skip)
      .limit(limitNum);

    res.json({
      destinations,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      total
    });
  } catch (error) {
    next(error);
  }
};

// @desc Get single destination by ID
// @route GET /api/destinations/:id
exports.getDestinationById = async (req, res, next) => {
  try {
    const destination = await Destination.findById(req.params.id);
    if (!destination) {
      return res.status(404).json({ message: 'Destination not found' });
    }
    res.json(destination);
  } catch (error) {
    next(error);
  }
};

// @desc Create destination (Admin)
// @route POST /api/destinations
exports.createDestination = async (req, res, next) => {
  try {
    const destination = new Destination(req.body);
    const saved = await destination.save();
    res.status(201).json(saved);
  } catch (error) {
    next(error);
  }
};

// @desc Update destination (Admin)
// @route PUT /api/destinations/:id
exports.updateDestination = async (req, res, next) => {
  try {
    const destination = await Destination.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!destination) {
      return res.status(404).json({ message: 'Destination not found' });
    }
    res.json(destination);
  } catch (error) {
    next(error);
  }
};

// @desc Delete destination (Admin)
// @route DELETE /api/destinations/:id
exports.deleteDestination = async (req, res, next) => {
  try {
    const destination = await Destination.findByIdAndDelete(req.params.id);
    if (!destination) {
      return res.status(404).json({ message: 'Destination not found' });
    }
    res.json({ message: 'Destination removed successfully' });
  } catch (error) {
    next(error);
  }
};
