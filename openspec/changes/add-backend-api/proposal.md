# Change: Add Backend API

## Why
Implement the complete backend API with Express.js, Prisma ORM, and SQLite database. This provides the data layer and business logic for the expense tracker, including RESTful API endpoints for expenses and categories, database schema with proper constraints, validation, error handling, and seeding of default categories.

## What Changes
- Create Prisma schema with Expense and Category models
- Implement database migrations
- Create Express server with CORS middleware
- Implement expense API endpoints (CRUD operations with soft delete)
- Implement category API endpoints (CRUD with default category protection)
- Add business logic services for validation and data operations
- Implement error handling middleware
- Create database seeding script with default Hebrew categories
- Add request validation
- Implement soft delete logic

## Impact
- Affected specs: 
  - `expense-api` (new capability)
  - `category-api` (new capability)
  - `database-schema` (new capability)
  - `error-handling` (new capability)
- Affected code: 
  - `server/prisma/schema.prisma` - Database schema
  - `server/src/routes/` - API route handlers
  - `server/src/controllers/` - Request handlers
  - `server/src/services/` - Business logic
  - `server/src/middleware/` - Error handling and CORS
  - `server/prisma/seed.ts` - Database seeding

