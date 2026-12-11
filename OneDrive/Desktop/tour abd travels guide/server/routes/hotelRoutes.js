const express = require('express');
const router = express.Router();
const { getHotels, createHotel, deleteHotel } = require('../controllers/hotelController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/', getHotels);
router.post('/', protect, admin, createHotel);
router.delete('/:id', protect, admin, deleteHotel);

module.exports = router;
