import express from 'express';
import { optionalAuth } from '../middleware/auth.js';

const router = express.Router();

// Get all templates with filtering
router.get('/', optionalAuth, async (req, res) => {
  try {
    const Template = (await import('../models/Template.js')).default;
    const {
      page = 1,
      limit = 12,
      type,
      category,
      agent,
      minPrice,
      maxPrice,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = req.query;

    // Build query
    const query = { 'availability.isActive': true };

    if (type) query.type = type;
    if (category) query.category = category;
    if (agent && agent !== 'none') query.agent = agent;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseFloat(minPrice);
      if (maxPrice) query.price.$lte = parseFloat(maxPrice);
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } },
      ];
    }

    // Sort options
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const skip = (page - 1) * limit;

    const [templates, total] = await Promise.all([
      Template.find(query)
        .sort(sortOptions)
        .skip(skip)
        .limit(parseInt(limit))
        .populate('createdBy', 'username')
        .lean(),
      Template.countDocuments(query),
    ]);

    res.json({
      success: true,
      data: {
        templates,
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
      message: 'Failed to fetch templates',
      error: error.message,
    });
  }
});

// Get featured templates
router.get('/featured', async (req, res) => {
  try {
    const Template = (await import('../models/Template.js')).default;
    const templates = await Template.findFeatured()
      .limit(6)
      .populate('createdBy', 'username')
      .lean();

    res.json({
      success: true,
      data: { templates },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch featured templates',
    });
  }
});

// Get single template
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const Template = (await import('../models/Template.js')).default;
    const template = await Template.findById(req.params.id)
      .populate('createdBy', 'username')
      .lean();

    if (!template) {
      return res.status(404).json({
        success: false,
        message: 'Template not found',
      });
    }

    // Increment views if template is active
    if (template.availability.isActive) {
      await Template.findByIdAndUpdate(req.params.id, {
        $inc: { 'popularity.views': 1 },
      });
    }

    res.json({
      success: true,
      data: { template },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch template',
    });
  }
});

export default router;