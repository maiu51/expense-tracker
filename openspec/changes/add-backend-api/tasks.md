## 1. Prisma Schema
- [x] 1.1 Define Expense model in `server/prisma/schema.prisma` with fields: id (String @id), amount (Decimal @db.Decimal(10, 2)), categoryId (String), date (DateTime), note (String?), deletedAt (DateTime?) - Note: UUIDs are generated in service layer using crypto.randomUUID()
- [x] 1.2 Define Category model with fields: id (String @id), name (String), isDefault (Boolean @default(false)) - Note: UUIDs are generated in service layer using crypto.randomUUID()
- [x] 1.3 Add relation: Expense belongs to Category (categoryId foreign key with @relation)
- [x] 1.4 Verify SQLite datasource is configured with DATABASE_URL (already done in setup)
- [x] 1.5 Note: Prisma Client output path is set by generator in schema (default is node_modules/.prisma/client)

## 2. Database Migrations
- [x] 2.1 Run initial migration: `cd server && npx prisma migrate dev --name init`
- [x] 2.2 Verify database file `dev.db` is created in `server/prisma/` directory
- [x] 2.3 Generate Prisma Client: `cd server && npx prisma generate`
- [x] 2.4 Verify Prisma Client types are available

## 3. Express Server Setup
- [x] 3.1 Update `server/src/index.ts` (already created in setup) - add middleware and routes
- [x] 3.2 Configure CORS middleware: `import cors from 'cors'`, `app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173' }))`
- [x] 3.3 Add JSON body parser middleware: `app.use(express.json())`
- [x] 3.4 Set up server to listen on port: `const PORT = process.env.PORT || 5001`, `app.listen(PORT)`
- [x] 3.5 Install and configure dotenv: `npm install dotenv`, `import 'dotenv/config'` at top of index.ts
- [x] 3.6 Note: Error handling middleware is in section 4 below

## 4. Error Handling Middleware
- [x] 4.1 Create `server/src/middleware/errorHandler.ts` for centralized error handling
- [x] 4.2 Implement error response format: `{ error: string, details?: string }`
- [x] 4.3 Map errors to appropriate HTTP status codes (400, 404, 500)
- [x] 4.4 Add error logging for development
- [x] 4.5 Register error handler middleware in Express app

## 5. Expense Service (Business Logic)
- [x] 5.1 Create `server/src/services/expenseService.ts`
- [x] 5.2 Implement `createExpense(data)` with validation: amount must be > 0 (number), date must be valid Date/ISO string, categoryId must exist in database (check with Prisma). Generate UUID for id field using `crypto.randomUUID()` before creating record
- [x] 5.3 Implement `getAllExpenses()` that excludes soft-deleted items (deletedAt is null)
- [x] 5.4 Implement `getExpenseById(id)` that excludes soft-deleted items
- [x] 5.5 Implement `updateExpense(id, data)` with same validation as createExpense (amount > 0 if provided, valid date if provided, category exists if categoryId provided)
- [x] 5.6 Implement `softDeleteExpense(id)` that sets deletedAt to current timestamp
- [x] 5.7 Add validation: amount must be positive number, date must be valid

## 6. Category Service (Business Logic)
- [x] 6.1 Create `server/src/services/categoryService.ts`
- [x] 6.2 Implement `getAllCategories()` function
- [x] 6.3 Implement `getCategoryById(id)` function
- [x] 6.4 Implement `createCategory(name)` with validation (non-empty, trimmed, max 50 characters). Generate UUID for id field using `crypto.randomUUID()` before creating record
- [x] 6.5 Implement `updateCategory(id, name)` with validation (can't update default categories, non-empty, trimmed, max 50 characters)
- [x] 6.6 Implement `deleteCategory(id)` with validation (can't delete default, can't delete if has active expenses)
- [x] 6.7 Implement `ensureDefaultCategories()` function that checks if all 6 default categories exist, creates missing ones - call this function on server startup (in index.ts after Prisma Client is initialized)

## 7. Expense Controllers
- [x] 7.1 Create `server/src/controllers/expenseController.ts`
- [x] 7.2 Implement `getExpenses` handler (GET /api/expenses)
- [x] 7.3 Implement `getExpenseById` handler (GET /api/expenses/:id)
- [x] 7.4 Implement `createExpense` handler (POST /api/expenses)
- [x] 7.5 Implement `updateExpense` handler (PATCH /api/expenses/:id)
- [x] 7.6 Implement `deleteExpense` handler (DELETE /api/expenses/:id) - soft delete
- [x] 7.7 Add proper error handling and status codes

## 8. Category Controllers
- [x] 8.1 Create `server/src/controllers/categoryController.ts`
- [x] 8.2 Implement `getCategories` handler (GET /api/categories)
- [x] 8.3 Implement `getCategoryById` handler (GET /api/categories/:id)
- [x] 8.4 Implement `createCategory` handler (POST /api/categories)
- [x] 8.5 Implement `updateCategory` handler (PATCH /api/categories/:id)
- [x] 8.6 Implement `deleteCategory` handler (DELETE /api/categories/:id)
- [x] 8.7 Add proper error handling and status codes

## 9. Expense Routes
- [x] 9.1 Create `server/src/routes/expenses.ts`
- [x] 9.2 Define GET /api/expenses route
- [x] 9.3 Define GET /api/expenses/:id route
- [x] 9.4 Define POST /api/expenses route
- [x] 9.5 Define PATCH /api/expenses/:id route
- [x] 9.6 Define DELETE /api/expenses/:id route
- [x] 9.7 Wire up controllers to routes

## 10. Category Routes
- [x] 10.1 Create `server/src/routes/categories.ts`
- [x] 10.2 Define GET /api/categories route
- [x] 10.3 Define GET /api/categories/:id route
- [x] 10.4 Define POST /api/categories route
- [x] 10.5 Define PATCH /api/categories/:id route
- [x] 10.6 Define DELETE /api/categories/:id route
- [x] 10.7 Wire up controllers to routes

## 11. Register Routes & Startup
- [x] 11.1 Import expense and category routes in `server/src/index.ts`: `import expenseRoutes from './routes/expenses'`, `import categoryRoutes from './routes/categories'`
- [x] 11.2 Register routes with `/api` prefix: `app.use('/api/expenses', expenseRoutes)`, `app.use('/api/categories', categoryRoutes)`
- [x] 11.3 Call `ensureDefaultCategories()` from categoryService on server startup (after Prisma Client is initialized, before app.listen)
- [x] 11.4 Test that all routes are accessible (use curl, Postman, or browser for GET requests)

## 12. Database Seeding
- [x] 12.1 Create `server/prisma/seed.ts` script with async function that uses Prisma Client
- [x] 12.2 Implement seeding of 6 default Hebrew categories: אוכל, תחבורה, בילויים, קניות, חשבונות, אחר
- [x] 12.3 Mark all default categories with `isDefault: true`, use upsert to avoid duplicates
- [x] 12.4 Add seed script to `server/package.json`: `"prisma": { "seed": "ts-node prisma/seed.ts" }` (or use tsx if preferred)
- [x] 12.5 Test seeding: `cd server && npx prisma db seed`

## 13. Validation & Testing
- [x] 13.1 Test all expense endpoints with valid data
- [x] 13.2 Test expense validation (negative amount, invalid date, missing fields)
- [x] 13.3 Test soft delete functionality (expense hidden but not deleted)
- [x] 13.4 Test category endpoints with valid data
- [x] 13.5 Test category validation (empty name, editing default, deleting with expenses)
- [x] 13.6 Test default category protection (can't edit/delete)
- [x] 13.7 Test error handling (404, 400, 500 responses)
- [x] 13.8 Test CORS configuration
- [x] 13.9 Verify database operations work correctly

## 14. Documentation
- [x] 14.1 Add JSDoc comments to service functions
- [x] 14.2 Document API endpoints (request/response formats)
- [x] 14.3 Update README with API documentation

