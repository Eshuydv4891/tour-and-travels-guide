const Package = require('../models/Package');

// @desc Get all packages
// @route GET /api/packages
exports.getPackages = async (req, res, next) => {
  try {
    const { destinationId, search, category, maxPrice, sortBy } = req.query;

    let query = {};
    if (destinationId) {
      query.destination = destinationId;
    }

    if (search) {
      const searchRegex = new RegExp(search, 'i');
      query.$or = [
        { name: searchRegex },
        { destinationName: searchRegex },
        { category: searchRegex }
      ];
    }

    if (category && category !== 'All') {
      query.category = category;
    }

    if (maxPrice) {
      query.price = { $lte: Number(maxPrice) };
    }

    let sortOptions = { featured: -1, createdAt: -1 };
    if (sortBy === 'price_asc') {
      sortOptions = { price: 1 };
    } else if (sortBy === 'price_desc') {
      sortOptions = { price: -1 };
    } else if (sortBy === 'rating') {
      sortOptions = { rating: -1 };
    }

    const packages = await Package.find(query).populate('destination').sort(sortOptions);
    res.json(packages);
  } catch (error) {
    next(error);
  }
};

// @desc Get single package
// @route GET /api/packages/:id
exports.getPackageById = async (req, res, next) => {
  try {
    const pkg = await Package.findById(req.params.id).populate('destination');
    if (!pkg) {
      return res.status(404).json({ message: 'Package not found' });
    }
    res.json(pkg);
  } catch (error) {
    next(error);
  }
};

// @desc Create package (Admin)
// @route POST /api/packages
exports.createPackage = async (req, res, next) => {
  try {
    const newPackage = new Package(req.body);
    const saved = await newPackage.save();
    res.status(201).json(saved);
  } catch (error) {
    next(error);
  }
};

// @desc Update package (Admin)
// @route PUT /api/packages/:id
exports.updatePackage = async (req, res, next) => {
  try {
    const updated = await Package.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!updated) {
      return res.status(404).json({ message: 'Package not found' });
    }
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

// @desc Delete package (Admin)
// @route DELETE /api/packages/:id
exports.deletePackage = async (req, res, next) => {
  try {
    const deleted = await Package.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Package not found' });
    }
    res.json({ message: 'Package removed successfully' });
  } catch (error) {
    next(error);
  }
};
