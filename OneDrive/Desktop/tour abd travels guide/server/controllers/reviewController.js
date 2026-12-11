const Review = require('../models/Review');
const Destination = require('../models/Destination');

// @desc Add review
// @route POST /api/reviews
exports.addReview = async (req, res, next) => {
  try {
    const { destinationId, packageId, targetName, rating, reviewText } = req.body;

    if (!rating || !reviewText) {
      return res.status(400).json({ message: 'Rating and review text are required' });
    }

    const newReview = new Review({
      user: req.user._id,
      userName: req.user.name,
      userAvatar: req.user.avatar,
      destination: destinationId || null,
      package: packageId || null,
      targetName: targetName || 'Destination Tour',
      rating: Number(rating),
      reviewText,
      approved: true
    });

    const saved = await newReview.save();

    // Recalculate average rating if destinationId present
    if (destinationId) {
      const reviews = await Review.find({ destination: destinationId });
      const avgRating = reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length;
      await Destination.findByIdAndUpdate(destinationId, {
        rating: Math.round(avgRating * 10) / 10,
        numReviews: reviews.length
      });
    }

    res.status(201).json(saved);
  } catch (error) {
    next(error);
  }
};

// @desc Get reviews for destination or package
// @route GET /api/reviews/:destinationId
exports.getReviews = async (req, res, next) => {
  try {
    const { destinationId } = req.params;
    const reviews = await Review.find({
      $or: [{ destination: destinationId }, { package: destinationId }],
      approved: true
    }).sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    next(error);
  }
};

// @desc Get all reviews (Admin)
// @route GET /api/reviews
exports.getAllReviewsAdmin = async (req, res, next) => {
  try {
    const reviews = await Review.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    next(error);
  }
};

// @desc Approve/Delete review (Admin)
// @route DELETE /api/reviews/:id
exports.deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }
    res.json({ message: 'Review deleted successfully' });
  } catch (error) {
    next(error);
  }
};
