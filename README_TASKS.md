# Task CRUD API Documentation

## Overview
Complete Task CRUD API system with authentication, authorization, and comprehensive validation. Users can manage their own tasks while administrators have access to all tasks.

## Task Model

```javascript
{
  title: String (required, 3-100 chars),
  description: String (required, 10-500 chars),
  completed: Boolean (default: false),
  priority: String (enum: ['low', 'medium', 'high'], default: 'medium'),
  dueDate: Date (optional),
  createdBy: ObjectId (ref: 'User', required),
  createdAt: Date,
  updatedAt: Date,
  daysUntilDue: Number (virtual)
}
```

## API Endpoints

### Get All Tasks
- **Endpoint**: `GET /api/v1/tasks`
- **Access**: Private (users see their tasks, admins see all)
- **Query Parameters**:
  - `page`: Page number (default: 1)
  - `limit`: Items per page (default: 10)
  - `completed`: Filter by completion status (true/false)
  - `priority`: Filter by priority (low/medium/high)
  - `dueBefore`: Filter tasks due before date (ISO format)
  - `dueAfter`: Filter tasks due after date (ISO format)
  - `search`: Search in title and description
  - `sortBy`: Sort field (default: createdAt)
  - `sortOrder`: Sort order (asc/desc, default: desc)

**Response**:
```json
{
  "success": true,
  "count": 1,
  "total": 1,
  "pagination": {},
  "stats": {
    "total": 1,
    "completed": 0,
    "pending": 1
  },
  "data": [...]
}
```

### Create Task
- **Endpoint**: `POST /api/v1/tasks`
- **Access**: Private
- **Request Body**:
```json
{
  "title": "Complete Task API",
  "description": "Create a complete task CRUD API",
  "priority": "high",
  "dueDate": "2026-01-15T10:00:00.000Z"
}
```

### Get Single Task
- **Endpoint**: `GET /api/v1/tasks/:id`
- **Access**: Private (user can access their tasks, admin can access all)

### Update Task
- **Endpoint**: `PUT /api/v1/tasks/:id`
- **Access**: Private (user can update their tasks, admin can update all)
- **Request Body**: Any task field(s)

### Delete Task
- **Endpoint**: `DELETE /api/v1/tasks/:id`
- **Access**: Private (user can delete their tasks, admin can delete all)

### Toggle Task Completion
- **Endpoint**: `PATCH /api/v1/tasks/:id/toggle`
- **Access**: Private (user can toggle their tasks, admin can toggle all)

## Validation Rules

### Title
- Required for creation
- 3-100 characters
- Trimmed

### Description
- Required for creation
- 10-500 characters
- Trimmed

### Completed
- Boolean value
- Optional

### Priority
- Must be one of: low, medium, high
- Optional (default: medium)

### Due Date
- Valid ISO 8601 date format
- Optional

## Authorization Rules

### Regular Users
- Can only access their own tasks
- Can create, read, update, delete their tasks
- Cannot access other users' tasks

### Admin Users
- Can access all tasks in the system
- Can perform CRUD operations on any task
- Get additional statistics in task list

## Error Handling

### Status Codes
- `200`: Success (GET, PUT, PATCH)
- `201`: Created (POST)
- `400`: Bad Request (validation errors)
- `401`: Unauthorized (no token/invalid token)
- `403`: Forbidden (access denied)
- `404`: Not Found (task doesn't exist)
- `500`: Server Error

### Error Response Format
```json
{
  "success": false,
  "error": "Error message",
  "details": [...] // Only for validation errors
}
```

## Usage Examples

### Create a Task
```bash
curl -X POST http://localhost:3000/api/v1/tasks \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learn Node.js",
    "description": "Master Node.js and Express.js",
    "priority": "high"
  }'
```

### Get Tasks with Filters
```bash
curl -X GET "http://localhost:3000/api/v1/tasks?completed=false&priority=high&sortBy=dueDate" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Update Task
```bash
curl -X PUT http://localhost:3000/api/v1/tasks/TASK_ID \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

### Toggle Task Completion
```bash
curl -X PATCH http://localhost:3000/api/v1/tasks/TASK_ID/toggle \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Features

✅ **Authentication**: JWT-based authentication
✅ **Authorization**: Role-based access control
✅ **Validation**: Comprehensive input validation
✅ **Pagination**: Built-in pagination support
✅ **Filtering**: Multiple filter options
✅ **Sorting**: Flexible sorting capabilities
✅ **Search**: Full-text search in title and description
✅ **Statistics**: Task statistics for admins
✅ **Error Handling**: Centralized error handling
✅ **Security**: Protected routes with proper authorization

## Database Indexes

- `createdBy`: For user-specific queries
- `completed`: For filtering by completion status
- `priority`: For filtering by priority
- `dueDate`: For date-based filtering
- `title, description`: Full-text search index

## Testing

All endpoints have been tested with:
- User authentication
- Task creation, reading, updating, deletion
- Permission validation (user vs admin access)
- Input validation and error handling
- Pagination and filtering
