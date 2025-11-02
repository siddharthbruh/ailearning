import express from 'express';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// All user routes require authentication
router.use(authenticate);

// User profile routes
router.get('/profile', (req, res) => {
  res.json({
    success: true,
    data: {
      user: req.user.getPublicProfile(),
    },
  });
});

router.get('/stats', async (req, res) => {
  try {
    const User = (await import('../models/User.js')).default;
    const user = await User.findById(req.user._id);

    res.json({
      success: true,
      data: {
        stats: user.stats,
        subscription: user.subscription,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch user stats',
    });
  }
});

export default router;