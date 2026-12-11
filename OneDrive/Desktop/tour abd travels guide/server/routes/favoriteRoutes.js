const express = require('express');
const router = express.Router();
const { toggleFavorite, getUserFavorites, deleteFavorite } = require('../controllers/favoriteController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, toggleFavorite);
router.get('/', protect, getUserFavorites);
router.delete('/:id', protect, deleteFavorite);

module.exports = router;
