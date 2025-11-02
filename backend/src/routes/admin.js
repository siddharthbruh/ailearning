import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// All admin routes require authentication and admin role
router.use(authenticate);
router.use(authorize('admin'));

// Get dashboard stats
router.get('/stats', async (req, res) => {
  try {
    const User = (await import('../models/User.js')).default;
    const Order = (await import('../models/Order.js')).default;
    const Template = (await import('../models/Template.js')).default;

    const [
      totalUsers,
      totalOrders,
      totalTemplates,
      recentOrders,
    ] = await Promise.all([
      User.countDocuments({ isActive: true }),
      Order.countDocuments(),
      Template.countDocuments({ 'availability.isActive': true }),
      Order.find().sort({ createdAt: -1 }).limit(5).populate('user', 'username email'),
    ]);

    res.json({
      success: true,
      data: {
        stats: {
          totalUsers,
          totalOrders,
          totalTemplates,
        },
        recentOrders,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch admin stats',
    });
  }
});

// Get all orders (admin view)
router.get('/orders', async (req, res) => {
  try {
    const Order = (await import('../models/Order.js')).default;
    const { page = 1, limit = 20, status } = req.query;

    const query = {};
    if (status) query.status = status;

    const skip = (page - 1) * limit;

    const [orders, total] = await Promise.all([
      Order.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit))
        .populate('user', 'username email')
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

export default router;