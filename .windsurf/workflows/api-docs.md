---
description: How to access and use the Swagger API documentation
---

# API Documentation Workflow

## Overview
This workflow explains how to access and use the Swagger API documentation for the Node.js Express backend.

## Steps

### 1. Start the Server
```bash
npm start
```
The server will start on port 3000 (or the port specified in your .env file).

### 2. Access Swagger Documentation
Open your web browser and navigate to:
```
http://localhost:3000/api-docs
```

### 3. Using the Swagger UI

#### Authentication
- For protected endpoints, you'll need to authenticate using JWT tokens
- Click the "Authorize" button in the top right
- Enter "Bearer YOUR_JWT_TOKEN" in the value field
- Click "Authorize" to apply the authentication

#### Getting a JWT Token
1. Use the `/api/v1/auth/register` endpoint to create a user
2. Use the `/api/v1/auth/login` endpoint with your credentials
3. Copy the token from the response
4. Use this token in the Swagger UI authorization

#### Testing Endpoints
- Click on any endpoint to expand it
- Click "Try it out" to test the endpoint
- Fill in required parameters
- Click "Execute" to send the request
- View the response below

### 4. Available Endpoints

#### Authentication
- `POST /api/v1/auth/register` - Register a new user
- `POST /api/v1/auth/login` - Login user

#### Tasks (Protected)
- `GET /api/v1/tasks` - Get all tasks
- `POST /api/v1/tasks` - Create a new task
- `GET /api/v1/tasks/:id` - Get a single task
- `PUT /api/v1/tasks/:id` - Update a task
- `DELETE /api/v1/tasks/:id` - Delete a task
- `PATCH /api/v1/tasks/:id/toggle` - Toggle task completion

#### General
- `GET /api/v1` - Get API information
- `GET /health` - Health check endpoint

### 5. Features
- **Request/Response Schemas**: View detailed data models
- **Parameter Validation**: See required and optional parameters
- **Authentication**: JWT Bearer token support
- **Interactive Testing**: Try endpoints directly from the UI
- **Error Responses**: View error formats and codes

### 6. Troubleshooting

#### Common Issues
1. **401 Unauthorized**: Make sure you've authenticated with a valid JWT token
2. **404 Not Found**: Check that the server is running and the URL is correct
3. **Validation Errors**: Check the request body format and required fields

#### Server Issues
- Check that MongoDB is running
- Verify your .env configuration
- Check the server console for error messages

## Tips
- Use the "Explore" feature to navigate between endpoints
- Save your authentication token for convenience
- Use the schema information to understand data structures
- Check the response examples for expected formats