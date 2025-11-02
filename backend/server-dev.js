import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';

const app = express();

// Skip database connection for development demo

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}));

// CORS configuration
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
  message: {
    error: 'Too many requests from this IP, please try again later.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/', limiter);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Compression middleware
app.use(compression());

// Logging middleware
app.use(morgan('dev'));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

// Mock API routes for development
app.get('/api/templates', (req, res) => {
  res.json({
    success: true,
    data: {
      templates: [
        {
          _id: '1',
          name: 'Viper Legacy Showcase',
          description: 'Professional Viper-themed layout with toxic effects',
          type: 'basic',
          price: 12,
          images: {
            thumbnail: 'https://via.placeholder.com/400x300/00ff00/000000?text=Viper',
          },
          popularity: {
            views: 156,
            purchases: 42,
            rating: { average: 4.8, count: 15 }
          }
        },
        {
          _id: '2',
          name: 'Premium Knife Collection',
          description: 'Elegant display for rare knife collections',
          type: 'premium',
          price: 25,
          images: {
            thumbnail: 'https://via.placeholder.com/400x300/ffd700/000000?text=Knives',
          },
          popularity: {
            views: 203,
            purchases: 67,
            rating: { average: 4.9, count: 23 }
          }
        }
      ],
      pagination: {
        current: 1,
        limit: 10,
        total: 2,
        pages: 1,
      },
    },
  });
});

app.get('/api/templates/featured', (req, res) => {
  res.json({
    success: true,
    data: {
      templates: [
        {
          _id: 'featured1',
          name: 'Reyna Exclusive Bundle',
          price: 35,
          images: {
            thumbnail: 'https://via.placeholder.com/400x300/ff1493/ffffff?text=Reyna',
          }
        }
      ]
    }
  });
});

// Mock auth endpoints
app.post('/api/auth/register', (req, res) => {
  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    data: {
      user: {
        id: 'user123',
        username: req.body.username,
        email: req.body.email,
      },
      token: 'mock-jwt-token'
    }
  });
});

app.post('/api/auth/login', (req, res) => {
  res.json({
    success: true,
    message: 'Login successful',
    data: {
      user: {
        id: 'user123',
        username: 'testuser',
        email: req.body.identifier,
      },
      token: 'mock-jwt-token'
    }
  });
});

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Development server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
  console.log('API endpoints available:');
  console.log('- GET /health - Health check');
  console.log('- GET /api/templates - Get templates');
  console.log('- GET /api/templates/featured - Get featured templates');
  console.log('- POST /api/auth/register - Register user');
  console.log('- POST /api/auth/login - Login user');
});

export default app;