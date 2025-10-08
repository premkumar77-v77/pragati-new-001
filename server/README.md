# PragatiAI Backend Server

This is the backend server for the PragatiAI - Innovation Validation Platform. It provides RESTful APIs for user authentication, idea management, report generation, and AI-powered validation services.

## Table of Contents
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Server](#running-the-server)
- [API Endpoints](#api-endpoints)
- [Project Structure](#project-structure)

## Features

- User authentication (register, login, logout, token refresh)
- Role-based access control (innovator, mentor, coordinator, principal, admin)
- Idea submission and management
- AI-powered idea validation and scoring
- Detailed report generation
- User profile management
- Credit system for validations
- Data visualization and analytics

## Technology Stack

- **Node.js** - JavaScript runtime environment
- **Express.js** - Web framework for Node.js
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling tool
- **JWT** - JSON Web Token for authentication
- **Bcrypt.js** - Password hashing
- **Genkit** - Google's AI framework (integrated with existing flows)
- **Zod** - Schema validation
- **Helmet** - Security headers
- **Cors** - Cross-Origin Resource Sharing
- **Morgan** - HTTP request logger
- **Express-rate-limit** - Rate limiting

## Prerequisites

- Node.js 14+
- MongoDB 4.4+
- npm or yarn

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Navigate to the server directory:
   ```bash
   cd server
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

## Configuration

1. Create a `.env` file in the server root directory:
   ```bash
   cp .env.example .env
   ```

2. Update the `.env` file with your configuration:
   ```
   NODE_ENV=development
   PORT=3001
   MONGODB_URI=mongodb://localhost:27017/pragatiAI
   JWT_SECRET=your_jwt_secret_key_here
   JWT_EXPIRE=7d
   GOOGLE_AI_API_KEY=your_google_ai_api_key_here
   ```

## Running the Server

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/refresh-token` - Refresh access token

### Ideas
- `GET /api/ideas` - Get all ideas (with pagination and filters)
- `GET /api/ideas/:id` - Get idea by ID
- `POST /api/ideas` - Create a new idea
- `PUT /api/ideas/:id` - Update idea
- `DELETE /api/ideas/:id` - Delete idea
- `POST /api/ideas/validate` - Validate idea using AI
- `GET /api/ideas/:id/report` - Get idea report
- `POST /api/ideas/:id/generate-report` - Generate/re-generate report

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users` - Get all users (admin only)
- `GET /api/users/:id` - Get user by ID (admin only)
- `PUT /api/users/:id` - Update user (admin only)
- `DELETE /api/users/:id` - Delete user (admin only)
- `GET /api/users/:id/ideas` - Get user's ideas

### Reports
- `GET /api/reports` - Get all reports (with pagination and filters)
- `GET /api/reports/:id` - Get report by ID
- `POST /api/reports/generate` - Generate report
- `GET /api/reports/user/:userId` - Get user reports
- `DELETE /api/reports/:id` - Delete report (admin only)

### AI Services
- `POST /api/ai/validate-idea` - Validate idea using AI
- `POST /api/ai/generate-report` - Generate validation report
- `POST /api/ai/summarize-data` - Summarize validation data (admin only)
- `POST /api/ai/generate-html-report` - Generate HTML report

## Project Structure

```
server/
├── config/                 # Configuration files
│   ├── db.js              # Database connection
│   └── evaluation.config.js # AI evaluation configuration
├── controllers/            # Request handlers
├── middleware/             # Custom middleware
├── models/                 # Database models
├── routes/                 # API routes
├── services/               # Business logic and external services
├── utils/                  # Utility functions and constants
├── .env.example           # Environment variables example
├── server.js              # Entry point
└── package.json           # Project dependencies and scripts
```

## Authentication

All protected routes require a valid JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## Role-Based Access Control

The application supports the following user roles:
- **Innovator**: Can submit ideas, view their reports
- **Mentor**: Can view and mentor assigned ideas
- **Coordinator**: Can manage ideas and innovators
- **Principal**: Can oversee all college ideas
- **Admin**: Full access to all features

Certain endpoints are restricted based on user roles.

## Error Handling

The API returns standardized error responses:
```json
{
  "error": "Error message",
  "details": "Additional details (optional)"
}
```

## Rate Limiting

The API implements rate limiting to prevent abuse:
- 100 requests per 15 minutes per IP address

## Logging

All requests are logged using Morgan middleware for monitoring and debugging purposes.