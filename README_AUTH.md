# Authentication System Documentation

## Overview
Complete authentication system has been added to the Node.js Express backend with JWT tokens, role-based access control, and comprehensive validation.

## Authentication Endpoints

### Register User
- **Endpoint**: `POST /api/v1/auth/register`
- **Access**: Public
- **Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123",
  "role": "user"  // Optional, defaults to 'user'
}
```

### Login User
- **Endpoint**: `POST /api/v1/auth/login`
- **Access**: Public
- **Request Body**:
```json
{
  "email": "john@example.com",
  "password": "Password123"
}
```

## Response Format

### Successful Registration/Login (201/200)
```json
{
  "success": true,
  "message": "User registered successfully" | "Login successful",
  "data": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "token": "jwt_token_here"
  }
}
```

### Error Response (400/401)
```json
{
  "success": false,
  "error": "Error message",
  "details": [  // Only for validation errors
    {
      "msg": "Validation error message",
      "param": "field_name",
      "location": "body"
    }
  ]
}
```

## Validation Rules

### Registration
- **name**: Required, 2-50 characters, letters and spaces only
- **email**: Required, valid email format, max 100 characters
- **password**: Required, min 6 characters, must contain:
  - At least one lowercase letter
  - At least one uppercase letter
  - At least one number
- **role**: Optional, must be 'user' or 'admin'

### Login
- **email**: Required, valid email format
- **password**: Required

## Authentication Middleware

### Protect Routes
```javascript
const { protect } = require('../middleware/auth');
router.use('/protected-route', protect, yourHandler);
```

### Role-Based Authorization
```javascript
const { protect, authorize } = require('../middleware/auth');
router.use('/admin-route', protect, authorize('admin'), yourHandler);
```

## Using the Authentication

### 1. Register a new user
```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "Password123"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "Password123"
  }'
```

### 3. Access protected routes
```bash
curl -X GET http://localhost:3000/api/v1/users/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Security Features

1. **Password Hashing**: All passwords are hashed using bcrypt with salt rounds of 12
2. **JWT Tokens**: Secure token-based authentication with configurable expiration
3. **Input Validation**: Comprehensive validation using express-validator
4. **Rate Limiting**: Built-in rate limiting to prevent brute force attacks
5. **Error Handling**: Centralized error handling with consistent response format

## User Model Fields

```javascript
{
  name: String (required, 2-50 chars),
  email: String (required, unique, valid email),
  password: String (required, hashed, min 6 chars),
  role: String (enum: ['user', 'admin'], default: 'user'),
  createdAt: Date,
  updatedAt: Date
}
```

## Status Codes

- `200`: Login successful
- `201`: Registration successful
- `400`: Validation error or bad request
- `401`: Invalid credentials or unauthorized
- `403`: Forbidden (insufficient permissions)
- `404`: Resource not found
- `500`: Server error

## Migration Notes

- Previous `/api/v1/users/register` and `/api/v1/users/login` endpoints are deprecated
- New authentication endpoints are at `/api/v1/auth/register` and `/api/v1/auth/login`
- User profile management remains at `/api/v1/users/` endpoints
- All existing protected routes continue to work with the same authentication system
