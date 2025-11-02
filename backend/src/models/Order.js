import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  orderNumber: {
    type: String,
    required: true,
    unique: true,
    default: function() {
      return 'VO-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    },
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  type: {
    type: String,
    required: [true, 'Order type is required'],
    enum: ['template', 'custom', 'subscription'],
  },
  status: {
    type: String,
    required: true,
    enum: ['pending', 'processing', 'review', 'completed', 'delivered', 'cancelled', 'refunded'],
    default: 'pending',
  },
  priority: {
    type: String,
    enum: ['standard', 'rush', 'express'],
    default: 'standard',
  },
  items: [{
    type: mongoose.Schema.Types.ObjectId,
    refPath: 'itemType',
  }],
  itemType: {
    type: String,
    enum: ['Template'],
  },
  customOrderDetails: {
    requirements: {
      name: String,
      email: String,
      discord: String,
      timeline: {
        type: String,
        enum: ['rush', 'standard', 'flexible'],
      },
      budget: Number,
      itemCount: Number,
      highlightItems: String,
      theme: String,
      colorScheme: String,
      styleExamples: String,
      customText: String,
      effects: {
        animated: Boolean,
        glowing: Boolean,
        particles: Boolean,
        transitions: Boolean,
        '3d': Boolean,
        minimal: Boolean,
      },
      fileFormat: {
        type: String,
        enum: ['png', 'jpg', 'webp', 'all'],
        default: 'png',
      },
      resolution: String,
      additionalNotes: String,
    },
    uploadedFiles: [{
      filename: String,
      originalName: String,
      url: String,
      size: Number,
      mimetype: String,
      uploadedAt: {
        type: Date,
        default: Date.now,
      },
    }],
    designerNotes: String,
    revisions: [{
      request: String,
      status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending',
      },
      requestedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
      requestedAt: {
        type: Date,
        default: Date.now,
      },
      completedAt: Date,
    }],
  },
  subscriptionDetails: {
    type: {
      type: String,
      enum: ['basic', 'premium'],
    },
    duration: {
      type: String,
      enum: ['monthly', 'yearly'],
    },
    stripeSubscriptionId: String,
    trialPeriod: {
      type: Boolean,
      default: false,
    },
  },
  pricing: {
    subtotal: {
      type: Number,
      required: true,
      min: 0,
    },
    tax: {
      type: Number,
      default: 0,
    },
    discount: {
      amount: {
        type: Number,
        default: 0,
      },
      code: String,
      percentage: Number,
    },
    total: {
      type: Number,
      required: true,
      min: 0,
    },
    currency: {
      type: String,
      default: 'USD',
    },
  },
  payment: {
    status: {
      type: String,
      enum: ['pending', 'processing', 'completed', 'failed', 'refunded', 'partially_refunded'],
      default: 'pending',
    },
    method: {
      type: String,
      enum: ['stripe', 'paypal', 'crypto'],
    },
    stripePaymentIntentId: String,
    stripeChargeId: String,
    paidAt: Date,
    refundAmount: {
      type: Number,
      default: 0,
    },
    refundedAt: Date,
  },
  delivery: {
    estimatedDelivery: Date,
    actualDelivery: Date,
    rushDelivery: {
      type: Boolean,
      default: false,
    },
    deliveryFiles: [{
      filename: String,
      url: String,
      size: Number,
      format: String,
      uploadedAt: {
        type: Date,
        default: Date.now,
      },
    }],
    downloadCount: {
      type: Number,
      default: 0,
    },
    downloadLimit: {
      type: Number,
      default: 5, // Maximum 5 downloads per file
    },
    expiryDate: {
      type: Date,
      default: function() {
        // Files expire 30 days after delivery
        const date = new Date();
        date.setDate(date.getDate() + 30);
        return date;
      },
    },
  },
  communication: [{
    message: String,
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    type: {
      type: String,
      enum: ['user', 'admin', 'system'],
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
    internal: {
      type: Boolean,
      default: false, // Internal notes not visible to customer
    },
  }],
  tracking: {
    statusHistory: [{
      status: {
        type: String,
        enum: ['pending', 'processing', 'review', 'completed', 'delivered', 'cancelled', 'refunded'],
      },
      timestamp: {
        type: Date,
        default: Date.now,
      },
      note: String,
      updatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    }],
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // Designer/admin assigned to the order
    },
    estimatedHours: Number,
    actualHours: Number,
  },
  reviews: {
    userRating: {
      type: Number,
      min: 1,
      max: 5,
    },
    userReview: String,
    userReviewedAt: Date,
    adminResponse: String,
    adminRespondedAt: Date,
  },
  metadata: {
    ipAddress: String,
    userAgent: String,
    referrer: String,
    utmSource: String,
    utmMedium: String,
    utmCampaign: String,
  },
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
});

// Virtuals
orderSchema.virtual('isPaid').get(function() {
  return this.payment.status === 'completed';
});

orderSchema.virtual('isDelivered').get(function() {
  return this.status === 'delivered';
});

orderSchema.virtual('isRefundable').get(function() {
  return this.isPaid &&
         !this.isDelivered &&
         (Date.now() - this.createdAt.getTime()) < (7 * 24 * 60 * 60 * 1000); // 7 days
});

orderSchema.virtual('canRequestRevision').get(function() {
  return this.status === 'delivered' &&
         this.type === 'custom' &&
         this.customOrderDetails.revisions.filter(r => r.status === 'pending').length < 3;
});

orderSchema.virtual('deliveryStatus').get(function() {
  if (this.status === 'delivered') {
    const daysSinceDelivery = Math.floor((Date.now() - this.delivery.actualDelivery.getTime()) / (1000 * 60 * 60 * 24));
    if (daysSinceDelivery > 30) return 'expired';
    return 'available';
  }
  return 'pending';
});

orderSchema.virtual('formattedTotal').get(function() {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: this.pricing.currency || 'USD',
  }).format(this.pricing.total);
});

// Indexes
orderSchema.index({ orderNumber: 1 });
orderSchema.index({ user: 1 });
orderSchema.index({ type: 1 });
orderSchema.index({ status: 1 });
orderSchema.index({ 'payment.status': 1 });
orderSchema.index({ createdAt: -1 });
orderSchema.index({ 'delivery.estimatedDelivery': 1 });
orderSchema.index({ 'tracking.assignedTo': 1 });

// Pre-save middleware
orderSchema.pre('save', function(next) {
  // Set estimated delivery based on type and priority
  if (this.isNew && !this.delivery.estimatedDelivery) {
    const now = new Date();
    let deliveryHours = 24; // Default 24 hours

    if (this.type === 'template') {
      deliveryHours = 1; // Templates are instant
    } else if (this.type === 'custom') {
      switch (this.priority) {
        case 'rush':
          deliveryHours = 24;
          break;
        case 'express':
          deliveryHours = 12;
          break;
        default:
          deliveryHours = 72;
      }
    }

    this.delivery.estimatedDelivery = new Date(now.getTime() + deliveryHours * 60 * 60 * 1000);
  }

  // Add status change to history if status changed
  if (this.isModified('status') && !this.isNew) {
    this.tracking.statusHistory.push({
      status: this.status,
      timestamp: new Date(),
    });
  }

  next();
});

// Methods
orderSchema.methods.updateStatus = function(newStatus, note, updatedBy) {
  this.status = newStatus;
  this.tracking.statusHistory.push({
    status: newStatus,
    timestamp: new Date(),
    note,
    updatedBy,
  });

  if (newStatus === 'delivered' && !this.delivery.actualDelivery) {
    this.delivery.actualDelivery = new Date();
  }

  return this.save();
};

orderSchema.methods.addCommunication = function(message, sender, type = 'user', internal = false) {
  this.communication.push({
    message,
    sender,
    type,
    timestamp: new Date(),
    internal,
  });

  return this.save();
};

orderSchema.methods.requestRevision = function(request, requestedBy) {
  if (!this.canRequestRevision) {
    throw new Error('Revision cannot be requested for this order');
  }

  this.customOrderDetails.revisions.push({
    request,
    status: 'pending',
    requestedBy,
    requestedAt: new Date(),
  });

  return this.updateStatus('review', 'Revision requested', requestedBy);
};

orderSchema.methods.incrementDownloadCount = function() {
  this.delivery.downloadCount += 1;
  return this.save();
};

// Static methods
orderSchema.statics.findByUser = function(userId) {
  return this.find({ user: userId }).sort({ createdAt: -1 });
};

orderSchema.statics.findPendingOrders = function() {
  return this.find({ status: 'pending' }).sort({ createdAt: 1 });
};

orderSchema.statics.findOverdueOrders = function() {
  return this.find({
    status: { $in: ['pending', 'processing'] },
    'delivery.estimatedDelivery': { $lt: new Date() },
  }).sort({ 'delivery.estimatedDelivery': 1 });
};

orderSchema.statics.getRevenueStats = function(startDate, endDate) {
  const matchStage = {
    'payment.status': 'completed',
    createdAt: {
      $gte: startDate,
      $lte: endDate,
    },
  };

  return this.aggregate([
    { $match: matchStage },
    {
      $group: {
        _id: null,
        totalRevenue: { $sum: '$pricing.total' },
        totalOrders: { $sum: 1 },
        averageOrderValue: { $avg: '$pricing.total' },
      },
    },
  ]);
};

export default mongoose.model('Order', orderSchema);