import mongoose from 'mongoose';

const templateSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Template name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters'],
  },
  description: {
    type: String,
    required: [true, 'Template description is required'],
    maxlength: [500, 'Description cannot exceed 500 characters'],
  },
  type: {
    type: String,
    required: [true, 'Template type is required'],
    enum: ['basic', 'premium', 'exclusive'],
  },
  category: {
    type: String,
    enum: ['agent', 'weapon', 'minimal', 'colorful', 'custom'],
    default: 'custom',
  },
  price: {
    type: Number,
    required: [true, 'Template price is required'],
    min: [0, 'Price cannot be negative'],
  },
  images: {
    thumbnail: {
      type: String,
      required: [true, 'Thumbnail image is required'],
    },
    preview: {
      type: String,
      required: [true, 'Preview image is required'],
    },
    gallery: [String], // Additional gallery images
  },
  features: [{
    type: String,
    trim: true,
  }],
  specifications: {
    dimensions: {
      width: Number,
      height: Number,
    },
    format: {
      type: String,
      enum: ['PNG', 'JPG', 'WEBP', 'PSD'],
      default: 'PNG',
    },
    dpi: {
      type: Number,
      default: 300,
    },
    layers: {
      type: Boolean,
      default: false,
    },
    animated: {
      type: Boolean,
      default: false,
    },
  },
  agent: {
    type: String,
    enum: ['jett', 'reyna', 'viper', 'phoenix', 'chamber', 'neon', 'killjoy', 'sova', 'sage', 'cypher', 'brimstone', 'omen', 'breach', 'raze', 'skye', 'astra', 'kay/o', 'harbor', 'deadlock', 'none'],
    default: 'none',
  },
  colorScheme: {
    primary: String,
    secondary: String,
    accent: String,
  },
  tags: [String],
  popularity: {
    views: {
      type: Number,
      default: 0,
    },
    purchases: {
      type: Number,
      default: 0,
    },
    rating: {
      average: {
        type: Number,
        default: 0,
        min: 0,
        max: 5,
      },
      count: {
        type: Number,
        default: 0,
      },
    },
  },
  file: {
    url: String,
    size: Number,
    format: String,
  },
  delivery: {
    type: {
      type: String,
      enum: ['instant', 'manual'],
      default: 'instant',
    },
    estimatedTime: {
      type: String, // e.g., "24 hours", "Instant"
      default: 'Instant',
    },
  },
  availability: {
    isActive: {
      type: Boolean,
      default: true,
    },
    isExclusive: {
      type: Boolean,
      default: false,
    },
    stock: {
      type: Number,
      default: null, // null means unlimited
    },
    featured: {
      type: Boolean,
      default: false,
    },
    newArrival: {
      type: Boolean,
      default: false,
    },
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
});

// Virtuals
templateSchema.virtual('averageRating').get(function() {
  return this.popularity.rating.average;
});

templateSchema.virtual('totalRatings').get(function() {
  return this.popularity.rating.count;
});

templateSchema.virtual('isInStock').get(function() {
  return this.availability.stock === null || this.availability.stock > 0;
});

templateSchema.virtual('formattedPrice').get(function() {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(this.price);
});

// Indexes
templateSchema.index({ type: 1, price: 1 });
templateSchema.index({ category: 1 });
templateSchema.index({ agent: 1 });
templateSchema.index({ tags: 1 });
templateSchema.index({ 'popularity.views': -1 });
templateSchema.index({ 'popularity.purchases': -1 });
templateSchema.index({ 'popularity.rating.average': -1 });
templateSchema.index({ createdAt: -1 });
templateSchema.index({ featured: 1, isActive: 1 });

// Methods
templateSchema.methods.incrementViews = function() {
  this.popularity.views += 1;
  return this.save();
};

templateSchema.methods.incrementPurchases = function() {
  this.popularity.purchases += 1;
  return this.save();
};

templateSchema.methods.updateRating = function(newRating) {
  const currentTotal = this.popularity.rating.average * this.popularity.rating.count;
  const newCount = this.popularity.rating.count + 1;
  const newAverage = (currentTotal + newRating) / newCount;

  this.popularity.rating.average = Math.round(newAverage * 10) / 10; // Round to 1 decimal place
  this.popularity.rating.count = newCount;

  return this.save();
};

// Static methods
templateSchema.statics.findActive = function() {
  return this.find({ 'availability.isActive': true });
};

templateSchema.statics.findByType = function(type) {
  return this.find({ type, 'availability.isActive': true });
};

templateSchema.statics.findFeatured = function() {
  return this.find({ featured: true, 'availability.isActive': true })
    .sort({ 'popularity.purchases': -1 });
};

templateSchema.statics.search = function(query, filters = {}) {
  const searchQuery = {
    'availability.isActive': true,
    ...filters,
  };

  if (query) {
    searchQuery.$or = [
      { name: { $regex: query, $options: 'i' } },
      { description: { $regex: query, $options: 'i' } },
      { tags: { $in: [new RegExp(query, 'i')] } },
    ];
  }

  return this.find(searchQuery);
};

export default mongoose.model('Template', templateSchema);