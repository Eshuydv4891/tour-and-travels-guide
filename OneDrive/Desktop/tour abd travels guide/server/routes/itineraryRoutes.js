const express = require('express');
const router = express.Router();
const {
  createItinerary,
  getUserItineraries,
  updateItinerary,
  deleteItinerary
} = require('../controllers/itineraryController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, createItinerary)
  .get(protect, getUserItineraries);

router.route('/:id')
  .put(protect, updateItinerary)
  .delete(protect, deleteItinerary);

module.exports = router;
