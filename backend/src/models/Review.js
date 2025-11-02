import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  template: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Template',
    required: true,
  },
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true,
  },
  rating: {
    type: Number,
    required: [true, 'Rating is required'],
    min: [1, 'Rating must be at least 1'],
    max: [5, 'Rating cannot be more than 5'],
  },
  title: {
    type: String,
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters'],
  },
  comment: {
    type: String,
    required: [true, 'Review comment is required'],
    maxlength: [1000, 'Comment cannot exceed 1000 characters'],
  },
  pros: [String],
  cons: [String],
  verified: {
    type: Boolean,
    default: false,
  },
  helpful: {
    type: Number,
    default: 0,
  },
  response: {
    content: String,
    respondedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    respondedAt: Date,
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'hidden'],
    default: 'pending',
  },
}, {
  timestamps: true,
});

// Indexes
reviewSchema.index({ template: 1, status: 1 });
reviewSchema.index({ user: 1 });
reviewSchema.index({ order: 1 }, { unique: true });
reviewSchema.index({ rating: -1 });
reviewSchema.index({ helpful: -1 });
reviewSchema.index({ createdAt: -1 });

// Ensure one review per order
reviewSchema.index({ template: 1, user: 1 }, { unique: true });

// Static methods
reviewSchema.statics.findByTemplate = function(templateId) {
  return this.find({ template: templateId, status: 'approved' })
    .populate('user', 'username profile.avatar')
    .sort({ createdAt: -1 });
};

reviewSchema.statics.getTemplateStats = function(templateId) {
  return this.aggregate([
    { $match: { template: templateId, status: 'approved' } },
    {
      $group: {
        _id: '$template',
        averageRating: { $avg: '$rating' },
        totalReviews: { $sum: 1 },
        ratingDistribution: {
          $push: '$rating',
        },
      },
    },
  ]);
};

export default mongoose.model('Review', reviewSchema);