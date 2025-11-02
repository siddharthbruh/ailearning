export default function handler(req, res) {
  // Mock template data for Vercel deployment
  const templates = [
    {
      _id: '1',
      name: 'Viper\'s Legacy Showcase',
      description: 'Professional Viper-themed layout with toxic effects and sleek dark backgrounds',
      type: 'basic',
      category: 'agent',
      agent: 'viper',
      price: 12,
      images: {
        thumbnail: 'https://via.placeholder.com/400x300/00ff00/000000?text=Viper+Showcase',
        preview: 'https://via.placeholder.com/800x600/00ff00/000000?text=Viper+Legacy',
      },
      popularity: {
        views: 156,
        purchases: 42,
        rating: { average: 4.8, count: 15 }
      },
      features: [
        'Agent-specific Viper theme',
        'Toxic green effects',
        'Dark background option',
        'Custom text placement',
        'High-resolution output'
      ],
      tags: ['viper', 'toxic', 'green', 'agent', 'dark'],
      availability: {
        isActive: true,
        isExclusive: false,
        featured: true,
        newArrival: true
      }
    },
    {
      _id: '2',
      name: 'Premium Knife Collection',
      description: 'Elegant display for rare knife collections with premium metallic effects',
      type: 'premium',
      category: 'weapon',
      agent: 'none',
      price: 25,
      images: {
        thumbnail: 'https://via.placeholder.com/400x300/ffd700/000000?text=Knife+Collection',
        preview: 'https://via.placeholder.com/800x600/ffd700/000000?text=Premium+Knives',
      },
      popularity: {
        views: 203,
        purchases: 67,
        rating: { average: 4.9, count: 23 }
      },
      features: [
        'Metallic texture effects',
        'Luxury gold accents',
        'Custom knife layouts',
        'Animated shimmer effects',
        'Source files included'
      ],
      tags: ['knife', 'premium', 'metallic', 'luxury', 'weapon'],
      availability: {
        isActive: true,
        isExclusive: false,
        featured: true
      }
    },
    {
      _id: '3',
      name: 'Reyna Exclusive Bundle',
      description: 'Ultimate Reyna-themed showcase with exclusive effects and premium animations',
      type: 'exclusive',
      category: 'agent',
      agent: 'reyna',
      price: 35,
      images: {
        thumbnail: 'https://via.placeholder.com/400x300/ff1493/ffffff?text=Reyna+Exclusive',
        preview: 'https://via.placeholder.com/800x600/ff1493/ffffff?text=Reyna+Ultimate',
      },
      popularity: {
        views: 287,
        purchases: 89,
        rating: { average: 5.0, count: 34 }
      },
      features: [
        'Exclusive Reyna themes',
        'Leer and dismiss effects',
        'Premium animations',
        'Custom character poses',
        'Source files + commercial license'
      ],
      tags: ['reyna', 'exclusive', 'ultimate', 'premium', 'collector'],
      availability: {
        isActive: true,
        isExclusive: true,
        stock: 50,
        featured: true
      }
    },
    {
      _id: '4',
      name: 'Classic Grid Layout',
      description: 'Clean and organized grid layout perfect for displaying large skin collections',
      type: 'basic',
      category: 'minimal',
      agent: 'none',
      price: 8,
      images: {
        thumbnail: 'https://via.placeholder.com/400x300/708090/ffffff?text=Grid+Layout',
        preview: 'https://via.placeholder.com/800x600/708090/ffffff?text=Classic+Grid',
      },
      popularity: {
        views: 145,
        purchases: 31,
        rating: { average: 4.6, count: 12 }
      },
      features: [
        'Clean grid system',
        'Minimalist design',
        'Professional presentation',
        'Easy to read layout',
        'Customizable colors'
      ],
      tags: ['grid', 'minimal', 'clean', 'professional', 'layout'],
      availability: {
        isActive: true,
        isExclusive: false
      }
    },
    {
      _id: '5',
      name: 'Chamber Elite Design',
      description: 'Sophisticated Chamber-inspired design with luxury aesthetics and gold accents',
      type: 'premium',
      category: 'agent',
      agent: 'chamber',
      price: 28,
      images: {
        thumbnail: 'https://via.placeholder.com/400x300/daa520/000000?text=Chamber+Elite',
        preview: 'https://via.placeholder.com/800x600/daa520/000000?text=Luxury+Chamber',
      },
      popularity: {
        views: 198,
        purchases: 54,
        rating: { average: 4.8, count: 18 }
      },
      features: [
        'Luxury gold accents',
        'Sophisticated typography',
        'Trademark Chamber headshots',
        'Premium aesthetics',
        'Custom weapon showcases'
      ],
      tags: ['chamber', 'luxury', 'gold', 'premium', 'sophisticated'],
      availability: {
        isActive: true,
        isExclusive: false,
        featured: true
      }
    },
    {
      _id: '6',
      name: 'Rainbow Skin Parade',
      description: 'Vibrant and colorful showcase perfect for displaying diverse skin collections',
      type: 'basic',
      category: 'colorful',
      agent: 'none',
      price: 15,
      images: {
        thumbnail: 'https://via.placeholder.com/400x300/ff6b6b/ffffff?text=Rainbow',
        preview: 'https://via.placeholder.com/800x600/ff6b6b/ffffff?text=Colorful+Parade',
      },
      popularity: {
        views: 167,
        purchases: 39,
        rating: { average: 4.7, count: 15 }
      },
      features: [
        'Vibrant rainbow effects',
        'Color-coded sections',
        'Fun and playful design',
        'Great for variety showcases',
        'Customizable color schemes'
      ],
      tags: ['rainbow', 'colorful', 'vibrant', 'fun', 'variety'],
      availability: {
        isActive: true,
        isExclusive: false,
        newArrival: true
      }
    }
  ];

  const { page = 1, limit = 12, type, category, search, minPrice, maxPrice } = req.query;

  // Apply filters
  let filteredTemplates = templates.filter(template => template.availability.isActive);

  if (type) {
    filteredTemplates = filteredTemplates.filter(template => template.type === type);
  }

  if (category && category !== 'all') {
    filteredTemplates = filteredTemplates.filter(template => template.category === category);
  }

  if (search) {
    const searchLower = search.toLowerCase();
    filteredTemplates = filteredTemplates.filter(template =>
      template.name.toLowerCase().includes(searchLower) ||
      template.description.toLowerCase().includes(searchLower) ||
      template.tags.some(tag => tag.toLowerCase().includes(searchLower))
    );
  }

  if (minPrice) {
    filteredTemplates = filteredTemplates.filter(template => template.price >= parseFloat(minPrice));
  }

  if (maxPrice) {
    filteredTemplates = filteredTemplates.filter(template => template.price <= parseFloat(maxPrice));
  }

  // Pagination
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + parseInt(limit);
  const paginatedTemplates = filteredTemplates.slice(startIndex, endIndex);

  res.status(200).json({
    success: true,
    data: {
      templates: paginatedTemplates,
      pagination: {
        current: parseInt(page),
        limit: parseInt(limit),
        total: filteredTemplates.length,
        pages: Math.ceil(filteredTemplates.length / limit),
      },
    },
  });
}