# Full-Stack Task Management API

A scalable, production-ready Node.js backend with React frontend for task management, featuring complete CRUD operations, JWT authentication, and professional UI.

## 🚀 Features

### Backend Features
- **RESTful API** with complete CRUD operations
- **JWT Authentication** with secure token handling
- **Role-Based Authorization** (User/Admin roles)
- **Input Validation** with comprehensive error handling
- **MongoDB Integration** with Mongoose ODM
- **API Documentation** with Swagger/OpenAPI 3.0
- **Rate Limiting** for API protection
- **Security Middleware** (Helmet, CORS)
- **Error Handling** with centralized middleware
- **Environment Configuration** for different deployment environments
- **Pagination & Filtering** for task management
- **Task Statistics** and analytics

### Frontend Features
- **React SPA** with Vite build system
- **JWT Authentication** with protected routes
- **Task Management** with full CRUD operations
- **Advanced Filtering** and search capabilities
- **Responsive Design** for all devices
- **Real-time Updates** with loading states
- **Form Validation** with error feedback
- **User Dashboard** with statistics
- **Interactive UI** with smooth animations
- **Error Handling** with user-friendly messages

### Security Features
- **Password Hashing** with bcryptjs
- **JWT Token Security** with expiration
- **Input Sanitization** and validation
- **CORS Configuration** for cross-origin requests
- **Rate Limiting** to prevent abuse
- **Helmet.js** for security headers
- **Protected Routes** with authentication middleware

## 🛠 Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js 5.x
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: express-validator
- **Security**: Helmet, CORS, express-rate-limit
- **Documentation**: Swagger/OpenAPI 3.0
- **Development**: Nodemon for hot-reloading
- **Architecture**: MVC (Model-View-Controller)

### Frontend
- **Framework**: React 18 with Hooks
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **HTTP Client**: Axios with interceptors
- **Styling**: CSS with responsive design
- **State Management**: React Context API
- **Authentication**: JWT token management

### Development Tools
- **Package Manager**: npm
- **Version Control**: Git
- **API Testing**: Built-in Swagger UI
- **Environment**: dotenv for configuration

## 📋 Prerequisites

- Node.js 16.x or higher
- npm 8.x or higher
- MongoDB 4.4 or higher
- Git for version control

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd task-management-api
```

### 2. Install Dependencies
```bash
# Backend dependencies
npm install

# Frontend dependencies
cd frontend
npm install
```

### 3. Environment Setup
```bash
# Copy environment template
cp .env.example .env

# Edit with your configuration
nano .env
```

### 4. Database Setup
```bash
# Start MongoDB service
sudo systemctl start mongod

# Or use Docker
docker run -d -p 27017:27017 --name mongodb mongo
```

### 5. Start the Applications
```bash
# Start backend (port 3000)
npm run dev

# Start frontend (port 5173)
cd frontend
npm run dev
```

## ⚙️ Environment Variables

Create a `.env` file in the root directory:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/nodejs-api

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Environment-Specific Settings

#### Development
- Detailed error logging
- Hot module replacement
- MongoDB connection debugging
- CORS enabled for all origins

#### Production
- Error logging without stack traces
- Compressed responses
- Strict CORS configuration
- Security headers enabled

## 🛡️ Security Implementation

### Authentication Flow
1. **User Registration**
   - Password validation (lowercase, uppercase, number)
   - Email format validation
   - Automatic role assignment (user/admin)
   - JWT token generation on successful registration

2. **User Login**
   - Credential validation
   - JWT token generation
   - Secure token storage in localStorage
   - Automatic token refresh on expiration

3. **Protected Routes**
   - JWT verification middleware
   - Role-based access control
   - Automatic redirect for unauthorized access
   - Token expiration handling

### Security Measures
- **Password Security**: bcryptjs with salt rounds
- **Token Security**: RS256 signing with expiration
- **Input Validation**: Comprehensive sanitization
- **Rate Limiting**: 100 requests per 15 minutes
- **CORS**: Configured for specific origins
- **Security Headers**: Helmet.js protection
- **SQL Injection**: Mongoose ODM protection

## 🏗️ Architecture & Scalability

### Backend Architecture
```
├── config/           # Configuration files
│   ├── database.js    # MongoDB connection
│   ├── config.js      # Environment variables
│   └── swagger.js     # API documentation
├── controllers/       # Business logic
│   ├── authController.js
│   ├── taskController.js
│   └── userController.js
├── middleware/        # Custom middleware
│   ├── auth.js        # JWT verification
│   ├── validation.js   # Input validation
│   ├── errorHandler.js # Error handling
│   └── rateLimiter.js # Rate limiting
├── models/           # Data models
│   ├── User.js
│   ├── Task.js
│   └── Example.js
├── routes/           # API routes
│   ├── authRoutes.js
│   ├── taskRoutes.js
│   ├── userRoutes.js
│   └── index.js
├── utils/            # Utility functions
│   └── generateToken.js
├── src/
│   └── app.js         # Express app setup
└── server.js          # Server entry point
```

### Frontend Architecture
```
├── src/
│   ├── components/      # Reusable components
│   │   ├── Message.js
│   │   ├── ProtectedRoute.js
│   │   ├── TaskForm.js
│   │   ├── TaskList.js
│   │   └── TaskFilters.js
│   ├── context/        # React context
│   │   └── AuthContext.js
│   ├── pages/          # Page components
│   │   ├── Login.js
│   │   ├── Register.js
│   │   └── Dashboard.js
│   ├── utils/          # Utility functions
│   │   └── api.js
│   ├── App.js          # Main app component
│   └── index.css       # Global styles
└── package.json
```

### Scalability Considerations

#### Database Scalability
- **Indexing**: Optimized queries with MongoDB indexes
- **Connection Pooling**: Mongoose connection management
- **Data Modeling**: Efficient schema design
- **Pagination**: Large dataset handling

#### Application Scalability
- **Stateless Design**: JWT-based authentication
- **Load Balancing**: Ready for horizontal scaling
- **Caching**: Prepared for Redis integration
- **Microservices**: Modular architecture for future splitting

#### Performance Optimization
- **Compression**: Gzip response compression
- **Rate Limiting**: Prevents abuse
- **Validation**: Early request rejection
- **Error Handling**: Efficient error responses

## 🧪 Testing

### API Testing
- **Swagger UI**: Interactive API testing at `/api-docs`
- **Postman Collection**: Import from Swagger
- **Authentication Testing**: Token generation and verification
- **CRUD Operations**: Complete endpoint testing

### Frontend Testing
- **Component Testing**: React component validation
- **Integration Testing**: API integration verification
- **User Flow Testing**: End-to-end scenarios
- **Responsive Testing**: Cross-device compatibility

## 📊 Monitoring & Logging

### Application Monitoring
- **Request Logging**: Morgan middleware
- **Error Tracking**: Centralized error handling
- **Performance Metrics**: Response time monitoring
- **Health Checks**: `/health` endpoint

### Production Monitoring
- **Application Logs**: Structured logging
- **Database Metrics**: Connection and query performance
- **API Analytics**: Request patterns and usage
- **Error Alerts**: Critical error notifications

## 🚀 Deployment

### Development Deployment
```bash
# Backend
npm run dev

# Frontend
cd frontend && npm run dev
```

### Production Deployment
```bash
# Backend production build
npm start

# Frontend production build
cd frontend && npm run build

# Serve static files
npx serve -s dist
```

### Environment Configuration
- **Development**: Local development with hot reload
- **Staging**: Production-like testing environment
- **Production**: Optimized for performance and security

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License - see the LICENSE file for details.

## 📞 Support

For support and questions:
- **Documentation**: Check `/api-docs` endpoint
- **Issues**: Create GitHub issues
- **Email**: support@example.com

---

**Built with ❤️ for the developer community**
