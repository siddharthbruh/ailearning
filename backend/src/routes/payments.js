import express from 'express';
import { authenticate } from '../middleware/auth.js';
import { body } from 'express-validator';

const router = express.Router();

// All payment routes require authentication
router.use(authenticate);

// Create payment intent
router.post('/create-intent', [
  body('amount').isNumeric().withMessage('Amount must be a number'),
  body('currency').default('USD'),
], async (req, res) => {
  try {
    const { amount, currency = 'USD' } = req.body;

    // TODO: Integrate with Stripe
    // For now, return a mock payment intent
    const paymentIntent = {
      id: `pi_mock_${Date.now()}`,
      amount: amount * 100, // Convert to cents
      currency,
      status: 'requires_payment_method',
      client_secret: `pi_mock_${Date.now()}_secret_${Math.random().toString(36).substr(2, 9)}`,
    };

    res.json({
      success: true,
      data: { paymentIntent },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create payment intent',
    });
  }
});

// Confirm payment
router.post('/confirm', [
  body('paymentIntentId').notEmpty().withMessage('Payment intent ID is required'),
], async (req, res) => {
  try {
    const { paymentIntentId } = req.body;

    // TODO: Confirm payment with Stripe
    // For now, return a mock confirmation
    const payment = {
      id: `pay_mock_${Date.now()}`,
      payment_intent: paymentIntentId,
      status: 'succeeded',
      amount: 2500, // $25.00 in cents
      currency: 'USD',
    };

    res.json({
      success: true,
      data: { payment },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to confirm payment',
    });
  }
});

// Get payment methods
router.get('/methods', async (req, res) => {
  try {
    // TODO: Get user's payment methods from Stripe
    res.json({
      success: true,
      data: {
        paymentMethods: [], // Empty for now
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch payment methods',
    });
  }
});

export default router;