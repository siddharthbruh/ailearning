# Valorant Edits Marketplace

A sophisticated multi-page React.js marketplace for Valorant account showcases and digital editing services.

## 🚀 Project Overview

This is a full-stack application that allows users to browse, purchase, and order custom digital editing services for their Valorant account inventories. The platform serves both as a template marketplace and a custom service provider.

### 🎯 Features

#### Frontend (React.js)
- **Multi-page Application**: 11 core pages with smooth navigation
- **Responsive Design**: Mobile-first approach with desktop optimization
- **Modern UI/UX**: Valorant-inspired dark theme with smooth animations
- **Gallery System**: Advanced filtering, search, and pagination
- **File Upload**: Drag-and-drop functionality for inventory screenshots
- **Custom Order Forms**: Comprehensive forms with validation
- **Authentication**: User login, registration, and profile management
- **Payment Integration**: Stripe-ready checkout system

#### Backend (Node.js/Express)
- **RESTful API**: Comprehensive API endpoints for all features
- **Authentication**: JWT-based authentication with secure tokens
- **Database**: MongoDB with Mongoose ODM for data modeling
- **File Upload**: AWS S3 integration for file storage
- **Payment Processing**: Stripe integration for secure payments
- **Email System**: Nodemailer for transactional emails
- **Security**: Rate limiting, CORS, and input sanitization
- **Admin Dashboard**: Complete admin interface for management

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18+ with Hooks
- **Routing**: React Router v6
- **State Management**: React Context + useReducer
- **Styling**: Styled-components
- **Forms**: React Hook Form
- **Animations**: Framer Motion
- **File Upload**: React Dropzone
- **Build Tool**: Vite

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **ODM**: Mongoose
- **Authentication**: JWT
- **File Storage**: AWS S3
- **Payments**: Stripe
- **Email**: Nodemailer

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- MongoDB (optional for development)
- Git

### Installation

1. **Install dependencies**
```bash
# Frontend dependencies
npm install

# Backend dependencies
cd backend && npm install
```

2. **Environment Setup**
```bash
# Copy environment template
cp backend/.env.example backend/.env
```

### Running the Application

1. **Start the backend server**
```bash
cd backend

# For development without MongoDB
node server-dev.js

# For production with MongoDB
npm run dev
```

2. **Start the frontend development server**
```bash
# From root directory
npm run dev
```

### Access Points
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- API Health Check: http://localhost:5000/health

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile

### Templates
- `GET /api/templates` - Get all templates (with filtering)
- `GET /api/templates/featured` - Get featured templates
- `GET /api/templates/:id` - Get single template

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create new order

### Upload
- `POST /api/uploads/single` - Upload single file
- `POST /api/uploads/multiple` - Upload multiple files

## 🎨 Design System

### Colors
- **Primary**: #ff4655 (Valorant red)
- **Background**: #0a0a0a (Deep black)
- **Surface**: #1a1a1a (Dark gray)
- **Border**: #333333 (Subtle gray)
- **Text**: #ffffff (White), #cccccc (Secondary)

## 📊 Business Model

### Service Tiers
1. **Basic Edits**: $5-10 - Quick templates, 24hr delivery
2. **Premium Showcases**: $15-25 - Professional design, 12hr delivery
3. **Custom Services**: $50+ - Personalized editing, priority support
4. **Subscription**: $15/month - Unlimited access, exclusive content

## 🔐 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Rate Limiting**: Prevents API abuse
- **Input Validation**: Server-side validation for all inputs
- **CORS Protection**: Configured for production security
- **Password Hashing**: bcrypt for secure password storage

---

**Built with ❤️ for the Valorant community**