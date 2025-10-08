# PragatiAI Backend-Frontend Integration Guide

This document explains how the backend server integrates with the existing PragatiAI frontend application.

## Overview

The backend server provides RESTful APIs that the frontend consumes to manage users, ideas, reports, and AI validation services. The integration maintains compatibility with the existing frontend structure while providing a robust backend infrastructure.

## API Integration Points

### 1. Authentication

The frontend authentication flows now connect to the backend:

- **Login**: `/api/auth/login` instead of mock authentication
- **Registration**: `/api/auth/register` for new user creation
- **Profile Management**: `/api/users/profile` for user profile operations

### 2. Idea Management

All idea operations are now backed by the database:

- **Submit Idea**: `/api/ideas` to create new ideas
- **Validate Idea**: `/api/ideas/validate` to trigger AI validation
- **View Ideas**: `/api/ideas` to retrieve user ideas
- **Idea Details**: `/api/ideas/:id` for individual idea details

### 3. Report Generation

Reports are now stored in the database:

- **Generate Report**: `/api/ideas/:id/generate-report` to create/re-generate reports
- **View Report**: `/api/ideas/:id/report` to retrieve existing reports
- **All Reports**: `/api/reports` for report listing

### 4. AI Services

The backend integrates with the existing Genkit flows:

- **Idea Validation**: `/api/ai/validate-idea` calls the Genkit validation flow
- **Report Generation**: `/api/ai/generate-report` calls the Genkit report generation flow
- **Data Summarization**: `/api/ai/summarize-data` calls the Genkit summarization flow

## Data Model Alignment

The backend models align with the frontend data structures:

### User Model
```javascript
{
  name: String,
  email: String,
  password: String,
  role: String, // innovator, mentor, coordinator, principal, admin
  college: String,
  department: String,
  credits: Number,
  profile: {
    bio: String,
    avatar: String,
    socialLinks: Object
  },
  isActive: Boolean
}
```

### Idea Model
```javascript
{
  title: String,
  description: String,
  domain: String,
  innovator: ObjectId, // Reference to User
  college: String,
  status: String, // draft, submitted, validated, approved, rejected
  overallScore: Number,
  validationOutcome: String, // Slay, Mid, Flop
  report: ObjectId, // Reference to Report
  version: String,
  tags: [String],
  collaborators: [{
    user: ObjectId,
    role: String
  }]
}
```

### Report Model
The report model mirrors the frontend ValidationReport schema with all the detailed evaluation structures.

## Environment Configuration

The backend requires the following environment variables:

```
NODE_ENV=development
PORT=3001
MONGODB_URI=mongodb://localhost:27017/pragatiAI
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
GOOGLE_AI_API_KEY=your_google_ai_api_key_here
```

## Frontend Configuration Changes

To connect the frontend to the backend, update the following:

### 1. API Base URL
Update the API service to point to the backend server:
```javascript
const API_BASE_URL = 'http://localhost:3001/api';
```

### 2. Authentication Service
Replace mock authentication with actual API calls:
```javascript
// Login
const login = async (email, password) => {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  return response.json();
};

// Register
const register = async (userData) => {
  const response = await fetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData)
  });
  return response.json();
};
```

### 3. Idea Service
Update idea operations to use backend APIs:
```javascript
// Submit idea for validation
const validateIdea = async (ideaData) => {
  const response = await fetch('/api/ideas/validate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${getToken()}`
    },
    body: JSON.stringify(ideaData)
  });
  return response.json();
};

// Get user ideas
const getUserIdeas = async () => {
  const response = await fetch('/api/ideas', {
    headers: {
      'Authorization': `Bearer ${getToken()}`
    }
  });
  return response.json();
};
```

## Deployment Considerations

### 1. CORS Configuration
The backend is configured to allow CORS requests from the frontend origin.

### 2. Authentication Flow
JWT tokens are used for authentication, matching the frontend's expected authentication mechanism.

### 3. Error Handling
API errors are returned in a consistent format that the frontend can handle:
```json
{
  "error": "Error message",
  "details": "Additional details"
}
```

## Migration from Mock Data

The backend replaces the following mock data implementations:

1. **MOCK_IDEAS** - Now stored in MongoDB
2. **MOCK_USERS** - Now managed in the User collection
3. **MOCK_REPORTS** - Now stored in the Report collection
4. **MOCK_CLUSTER_DEFINITIONS** - Now in configuration files

## Rate Limiting and Security

The backend implements:

1. **Rate Limiting**: 100 requests per 15 minutes per IP
2. **Security Headers**: Helmet.js for security headers
3. **Input Validation**: Zod schema validation
4. **Password Hashing**: Bcrypt for secure password storage
5. **JWT Authentication**: Secure token-based authentication

## Testing the Integration

1. Start the MongoDB server
2. Start the backend server: `npm run dev`
3. Update the frontend to point to the backend APIs
4. Test authentication, idea submission, and report generation

## Future Enhancements

1. **WebSocket Integration**: For real-time updates
2. **File Upload Service**: For PPT and document uploads
3. **Notification System**: For status updates
4. **Advanced Analytics**: For dashboard metrics
5. **Caching Layer**: For improved performance

This integration maintains full compatibility with the existing frontend while providing a scalable, secure backend infrastructure.