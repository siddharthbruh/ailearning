export default function handler(req, res) {
  // Mock featured templates for Vercel deployment
  const featuredTemplates = [
    {
      _id: 'featured1',
      name: 'Reyna Exclusive Bundle',
      description: 'Ultimate Reyna-themed showcase with exclusive effects and premium animations',
      type: 'exclusive',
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
      tags: ['reyna', 'exclusive', 'ultimate', 'premium'],
      availability: {
        isActive: true,
        isExclusive: true,
        featured: true
      }
    },
    {
      _id: 'featured2',
      name: 'Premium Knife Collection',
      description: 'Elegant display for rare knife collections with premium metallic effects',
      type: 'premium',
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
      tags: ['knife', 'premium', 'metallic', 'luxury'],
      availability: {
        isActive: true,
        isExclusive: false,
        featured: true
      }
    },
    {
      _id: 'featured3',
      name: 'Jett Ultimate Bundle',
      description: 'Ultimate Jett-inspired showcase with premium effects and custom animations',
      type: 'exclusive',
      price: 45,
      images: {
        thumbnail: 'https://via.placeholder.com/400x300/00bfff/000000?text=Jett+Ultimate',
        preview: 'https://via.placeholder.com/800x600/00bfff/000000?text=Jett+Premium',
      },
      popularity: {
        views: 312,
        purchases: 98,
        rating: { average: 5.0, count: 41 }
      },
      tags: ['jett', 'ultimate', 'premium', 'exclusive'],
      availability: {
        isActive: true,
        isExclusive: true,
        stock: 25,
        featured: true
      }
    }
  ];

  res.status(200).json({
    success: true,
    data: {
      templates: featuredTemplates,
    },
  });
}