import express from 'express';
import { authenticate } from '../middleware/auth.js';
import { body } from 'express-validator';

const router = express.Router();

// All order routes require authentication
router.use(authenticate);

// Get user's orders
router.get('/', async (req, res) => {
  try {
    const Order = (await import('../models/Order.js')).default;
    const { page = 1, limit = 10, status } = req.query;

    const query = { user: req.user._id };
    if (status) query.status = status;

    const skip = (page - 1) * limit;

    const [orders, total] = await Promise.all([
      Order.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit))
        .populate('items')
        .lean(),
      Order.countDocuments(query),
    ]);

    res.json({
      success: true,
      data: {
        orders,
        pagination: {
          current: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch orders',
    });
  }
});

// Create new order
router.post('/', [
  body('type').isIn(['template', 'custom', 'subscription']).withMessage('Invalid order type'),
  body('items').isArray().withMessage('Items must be an array'),
  body('pricing.total').isNumeric().withMessage('Total must be a number'),
], async (req, res) => {
  try {
    const Order = (await import('../models/Order.js')).default;
    const { type, items, pricing, customOrderDetails } = req.body;

    const order = await Order.create({
      user: req.user._id,
      type,
      items,
      pricing,
      customOrderDetails,
    });

    res.status(201).json({
      success: true,
      data: { order },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create order',
    });
  }
});

// Get single order
router.get('/:id', async (req, res) => {
  try {
    const Order = (await import('../models/Order.js')).default;
    const order = await Order.findOne({
      _id: req.params.id,
      user: req.user._id,
    }).populate('items');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    res.json({
      success: true,
      data: { order },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch order',
    });
  }
});

export default router;