const express = require('express');
const router = express.Router();
const { generateTravelPlan, chatWithAI } = require('../controllers/aiController');

router.post('/travel-plan', generateTravelPlan);
router.post('/chat', chatWithAI);

module.exports = router;
