const express = require('express');
const router = express.Router();
const { getAdminStats, getAdminUsers, toggleBlockUser } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

router.use(protect, admin);

router.get('/stats', getAdminStats);
router.get('/users', getAdminUsers);
router.put('/users/:id/block', toggleBlockUser);

module.exports = router;
