import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config({ path: path.join(__dirname, '../.env') });

// Import models
const User = (await import('../src/models/User.js')).default;
const Template = (await import('../src/models/Template.js')).default;

const sampleTemplates = [
  {
    name: 'Viper\'s Legacy Showcase',
    description: 'Professional Viper-themed layout with green toxic effects and sleek dark backgrounds',
    type: 'basic',
    category: 'agent',
    agent: 'viper',
    price: 12,
    images: {
      thumbnail: 'https://via.placeholder.com/400x300/00ff00/000000?text=Viper+Showcase',
      preview: 'https://via.placeholder.com/800x600/00ff00/000000?text=Viper+Legacy',
      gallery: [
        'https://via.placeholder.com/800x600/00ff00/000000?text=Sample+1',
        'https://via.placeholder.com/800x600/00ff00/000000?text=Sample+2'
      ]
    },
    features: [
      'Agent-specific Viper theme',
      'Toxic green effects',
      'Dark background option',
      'Custom text placement',
      'High-resolution output'
    ],
    specifications: {
      dimensions: { width: 1920, height: 1080 },
      format: 'PNG',
      dpi: 300,
      layers: false,
      animated: false
    },
    colorScheme: {
      primary: '#00ff00',
      secondary: '#004d00',
      accent: '#80ff80'
    },
    tags: ['viper', 'toxic', 'green', 'agent', 'dark'],
    availability: {
      isActive: true,
      isExclusive: false,
      featured: true,
      newArrival: true
    }
  },
  {
    name: 'Premium Knife Collection',
    description: 'Elegant display for rare knife collections with premium metallic effects and luxury styling',
    type: 'premium',
    category: 'weapon',
    agent: 'none',
    price: 25,
    images: {
      thumbnail: 'https://via.placeholder.com/400x300/ffd700/000000?text=Knife+Collection',
      preview: 'https://via.placeholder.com/800x600/ffd700/000000?text=Premium+Knives',
      gallery: [
        'https://via.placeholder.com/800x600/ffd700/000000?text=Dagger',
        'https://via.placeholder.com/800x600/ffd700/000000?text=Karambit'
      ]
    },
    features: [
      'Metallic texture effects',
      'Luxury gold accents',
      'Custom knife layouts',
      'Animated shimmer effects',
      'Source files included'
    ],
    specifications: {
      dimensions: { width: 2560, height: 1440 },
      format: 'PNG',
      dpi: 300,
      layers: true,
      animated: true
    },
    colorScheme: {
      primary: '#ffd700',
      secondary: '#b8860b',
      accent: '#fff8dc'
    },
    tags: ['knife', 'premium', 'metallic', 'luxury', 'weapon'],
    availability: {
      isActive: true,
      isExclusive: false,
      featured: true
    }
  },
  {
    name: 'Reyna Exclusive Bundle',
    description: 'Ultimate Reyna-themed showcase with exclusive effects and premium animations for collectors',
    type: 'exclusive',
    category: 'agent',
    agent: 'reyna',
    price: 35,
    images: {
      thumbnail: 'https://via.placeholder.com/400x300/ff1493/ffffff?text=Reyna+Exclusive',
      preview: 'https://via.placeholder.com/800x600/ff1493/ffffff?text=Reyna+Ultimate',
      gallery: [
        'https://via.placeholder.com/800x600/ff1493/ffffff?text=Empress',
        'https://via.placeholder.com/800x600/ff1493/ffffff?text=Vanity'
      ]
    },
    features: [
      'Exclusive Reyna themes',
      'Leer and dismiss effects',
      'Premium animations',
      'Custom character poses',
      'Source files + commercial license'
    ],
    specifications: {
      dimensions: { width: 3840, height: 2160 },
      format: 'PSD',
      dpi: 300,
      layers: true,
      animated: true
    },
    colorScheme: {
      primary: '#ff1493',
      secondary: '#8b008b',
      accent: '#ffb6c1'
    },
    tags: ['reyna', 'exclusive', 'ultimate', 'premium', 'collector'],
    availability: {
      isActive: true,
      isExclusive: true,
      stock: 50,
      featured: true
    }
  },
  {
    name: 'Classic Grid Layout',
    description: 'Clean and organized grid layout perfect for displaying large skin collections professionally',
    type: 'basic',
    category: 'minimal',
    agent: 'none',
    price: 8,
    images: {
      thumbnail: 'https://via.placeholder.com/400x300/708090/ffffff?text=Grid+Layout',
      preview: 'https://via.placeholder.com/800x600/708090/ffffff?text=Classic+Grid',
      gallery: []
    },
    features: [
      'Clean grid system',
      'Minimalist design',
      'Professional presentation',
      'Easy to read layout',
      'Customizable colors'
    ],
    specifications: {
      dimensions: { width: 1920, height: 1080 },
      format: 'PNG',
      dpi: 300,
      layers: false,
      animated: false
    },
    colorScheme: {
      primary: '#708090',
      secondary: '#2f4f4f',
      accent: '#f0f8ff'
    },
    tags: ['grid', 'minimal', 'clean', 'professional', 'layout'],
    availability: {
      isActive: true,
      isExclusive: false
    }
  },
  {
    name: 'Chamber Elite Design',
    description: 'Sophisticated Chamber-inspired design with luxury aesthetics and gold accents for premium presentations',
    type: 'premium',
    category: 'agent',
    agent: 'chamber',
    price: 28,
    images: {
      thumbnail: 'https://via.placeholder.com/400x300/daa520/000000?text=Chamber+Elite',
      preview: 'https://via.placeholder.com/800x600/daa520/000000?text=Luxury+Chamber',
      gallery: [
        'https://via.placeholder.com/800x600/daa520/000000?text=Sheriff',
        'https://via.placeholder.com/800x600/daa520/000000?text=Operator'
      ]
    },
    features: [
      'Luxury gold accents',
      'Sophisticated typography',
      'Trademark Chamber headshots',
      'Premium aesthetics',
      'Custom weapon showcases'
    ],
    specifications: {
      dimensions: { width: 2560, height: 1440 },
      format: 'PNG',
      dpi: 300,
      layers: true,
      animated: false
    },
    colorScheme: {
      primary: '#daa520',
      secondary: '#8b7355',
      accent: '#fffaf0'
    },
    tags: ['chamber', 'luxury', 'gold', 'premium', 'sophisticated'],
    availability: {
      isActive: true,
      isExclusive: false,
      featured: true
    }
  },
  {
    name: 'Rainbow Skin Parade',
    description: 'Vibrant and colorful showcase perfect for displaying diverse skin collections with rainbow effects',
    type: 'basic',
    category: 'colorful',
    agent: 'none',
    price: 15,
    images: {
      thumbnail: 'https://via.placeholder.com/400x300/ff6b6b/ffffff?text=Rainbow',
      preview: 'https://via.placeholder.com/800x600/ff6b6b/ffffff?text=Colorful+Parade',
      gallery: []
    },
    features: [
      'Vibrant rainbow effects',
      'Color-coded sections',
      'Fun and playful design',
      'Great for variety showcases',
      'Customizable color schemes'
    ],
    specifications: {
      dimensions: { width: 1920, height: 1080 },
      format: 'PNG',
      dpi: 300,
      layers: false,
      animated: true
    },
    colorScheme: {
      primary: '#ff6b6b',
      secondary: '#4ecdc4',
      accent: '#45b7d1'
    },
    tags: ['rainbow', 'colorful', 'vibrant', 'fun', 'variety'],
    availability: {
      isActive: true,
      isExclusive: false,
      newArrival: true
    }
  },
  {
    name: 'Phoenix Rising Theme',
    description: 'Fiery Phoenix-inspired design with dynamic effects and bold typography for aggressive presentations',
    type: 'premium',
    category: 'agent',
    agent: 'phoenix',
    price: 30,
    images: {
      thumbnail: 'https://via.placeholder.com/400x300/ff4500/ffffff?text=Phoenix',
      preview: 'https://via.placeholder.com/800x600/ff4500/ffffff?text=Phoenix+Rising',
      gallery: []
    },
    features: [
      'Fiery Phoenix effects',
      'Dynamic animations',
      'Bold typography',
      'Hot color gradients',
      'Ultimate ability showcase'
    ],
    specifications: {
      dimensions: { width: 2560, height: 1440 },
      format: 'PNG',
      dpi: 300,
      layers: true,
      animated: true
    },
    colorScheme: {
      primary: '#ff4500',
      secondary: '#ff6347',
      accent: '#ffa500'
    },
    tags: ['phoenix', 'fiery', 'dynamic', 'aggressive', 'hot'],
    availability: {
      isActive: true,
      isExclusive: false
    }
  },
  {
    name: 'Minimalist Professional',
    description: 'Clean, minimalist design focusing on elegance and professional presentation with subtle effects',
    type: 'basic',
    category: 'minimal',
    agent: 'none',
    price: 10,
    images: {
      thumbnail: 'https://via.placeholder.com/400x300/333333/ffffff?text=Minimalist',
      preview: 'https://via.placeholder.com/800x600/333333/ffffff?text=Professional',
      gallery: []
    },
    features: [
      'Ultra-clean design',
      'Professional typography',
      'Minimal color palette',
      'Focus on content',
      'Corporate friendly'
    ],
    specifications: {
      dimensions: { width: 1920, height: 1080 },
      format: 'PNG',
      dpi: 300,
      layers: false,
      animated: false
    },
    colorScheme: {
      primary: '#333333',
      secondary: '#666666',
      accent: '#999999'
    },
    tags: ['minimalist', 'professional', 'clean', 'corporate', 'simple'],
    availability: {
      isActive: true,
      isExclusive: false
    }
  },
  {
    name: 'Jett Ultimate Bundle',
    description: 'Ultimate Jett-inspired showcase with premium effects, custom animations, and exclusive content',
    type: 'exclusive',
    category: 'agent',
    agent: 'jett',
    price: 45,
    images: {
      thumbnail: 'https://via.placeholder.com/400x300/00bfff/000000?text=Jett+Ultimate',
      preview: 'https://via.placeholder.com/800x600/00bfff/000000?text=Jett+Premium',
      gallery: []
    },
    features: [
      'Ultimate Jett effects',
      'Dash and blade storm animations',
      'Custom wind effects',
      'Premium character poses',
      'Exclusive content bundle'
    ],
    specifications: {
      dimensions: { width: 3840, height: 2160 },
      format: 'PSD',
      dpi: 300,
      layers: true,
      animated: true
    },
    colorScheme: {
      primary: '#00bfff',
      secondary: '#1e90ff',
      accent: '#87ceeb'
    },
    tags: ['jett', 'ultimate', 'premium', 'exclusive', 'dash'],
    availability: {
      isActive: true,
      isExclusive: true,
      stock: 25,
      featured: true
    }
  }
];

const seedDatabase = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Template.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const adminUser = await User.create({
      username: 'admin',
      email: 'admin@valorantedits.com',
      password: 'admin123', // This will be hashed automatically
      role: 'admin',
      profile: {
        firstName: 'Admin',
        lastName: 'User',
      },
    });

    // Create sample regular user
    const regularUser = await User.create({
      username: 'testuser',
      email: 'user@example.com',
      password: 'user123',
      role: 'user',
      profile: {
        firstName: 'Test',
        lastName: 'User',
      },
    });

    console.log('Created admin and test user');

    // Create templates
    const createdTemplates = [];
    for (let i = 0; i < sampleTemplates.length; i++) {
      const templateData = {
        ...sampleTemplates[i],
        createdBy: adminUser._id,
      };
      const template = await Template.create(templateData);
      createdTemplates.push(template);
    }

    console.log(`Created ${createdTemplates.length} templates`);

    console.log('Database seeded successfully!');
    console.log('\nAdmin credentials:');
    console.log('Email: admin@valorantedits.com');
    console.log('Password: admin123');
    console.log('\nTest user credentials:');
    console.log('Email: user@example.com');
    console.log('Password: user123');

  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
    process.exit(0);
  }
};

// Run the seed function
seedDatabase();