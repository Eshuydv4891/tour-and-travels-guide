const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');

// @desc Create payment order mock / Razorpay-ready intent
// @route POST /api/payments/create-order
router.post('/create-order', protect, (req, res) => {
  const { amount, currency = 'INR' } = req.body;
  const orderId = 'ORDER_' + Math.random().toString(36).substring(2, 10).toUpperCase();

  res.json({
    success: true,
    orderId,
    amount: amount || 5000,
    currency,
    keyId: 'rzp_test_demo_key_12345',
    message: 'Demo payment order created successfully.'
  });
});

module.exports = router;
