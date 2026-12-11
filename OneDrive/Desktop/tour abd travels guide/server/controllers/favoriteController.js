const Favorite = require('../models/Favorite');

// @desc Add/Remove favorite (Toggle)
// @route POST /api/favorites
exports.toggleFavorite = async (req, res, next) => {
  try {
    const { destinationId } = req.body;
    if (!destinationId) {
      return res.status(400).json({ message: 'Destination ID required' });
    }

    const existing = await Favorite.findOne({
      user: req.user._id,
      destination: destinationId
    });

    if (existing) {
      await Favorite.findByIdAndDelete(existing._id);
      return res.json({ isFavorite: false, message: 'Removed from favorites' });
    } else {
      await Favorite.create({
        user: req.user._id,
        destination: destinationId
      });
      return res.status(201).json({ isFavorite: true, message: 'Saved to favorites' });
    }
  } catch (error) {
    next(error);
  }
};

// @desc Get user favorites
// @route GET /api/favorites
exports.getUserFavorites = async (req, res, next) => {
  try {
    const favorites = await Favorite.find({ user: req.user._id })
      .populate('destination')
      .sort({ createdAt: -1 });
    res.json(favorites);
  } catch (error) {
    next(error);
  }
};

// @desc Delete favorite
// @route DELETE /api/favorites/:id
exports.deleteFavorite = async (req, res, next) => {
  try {
    await Favorite.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    res.json({ message: 'Favorite removed' });
  } catch (error) {
    next(error);
  }
};
