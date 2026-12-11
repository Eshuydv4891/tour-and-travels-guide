const express = require('express');
const router = express.Router();
const { addReview, getReviews, getAllReviewsAdmin, deleteReview } = require('../controllers/reviewController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/', protect, addReview);
router.get('/all', protect, admin, getAllReviewsAdmin);
router.get('/:destinationId', getReviews);
router.delete('/:id', protect, admin, deleteReview);

module.exports = router;
