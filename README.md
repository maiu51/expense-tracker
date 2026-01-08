# Smart Expense Tracker (ILS Only)

A fast, reliable, and private application for tracking personal expenses. Optimized for the Israeli market with native ILS (₪) support.

## 🎯 Overview

This is a full-stack monorepo application built with:
- **Frontend:** React 19.2.0 + Vite 7.2.4 + TypeScript
- **Backend:** Express.js 4.18.0 + Prisma 5.7.0 + SQLite
- **Language:** TypeScript (strict mode enabled)

The MVP includes a complete expense tracking system with categories, filtering, and summarization features. All data is stored locally using SQLite for maximum privacy.

## 📂 Project Structure

```
expense-tracker/
├── client/          # React frontend application
├── server/          # Express backend API
└── openspec/        # Project documentation and specifications
```

## 🚀 Quick Start

### Prerequisites

- Node.js ^20.x
- npm (comes with Node.js)

### Setup Instructions

1. **Install Frontend Dependencies:**
   ```bash
   cd client
   npm install
   ```

2. **Install Backend Dependencies:**
   ```bash
   cd server
   npm install
   ```

3. **Set Up Database:**
   ```bash
   cd server
   # Create .env file from .env.example
   cp .env.example .env
   
   # Generate Prisma Client
   npx prisma generate
   
   # Run database migrations
   npx prisma migrate dev
   
   # Seed database with default categories
   npx prisma db seed
   ```

4. **Start Development Servers:**
   
   **Terminal 1 - Backend:**
   ```bash
   cd server
   npm run dev
   ```
   Backend runs on `http://localhost:5001`
   
   **Terminal 2 - Frontend:**
   ```bash
   cd client
   npm run dev
   ```
   Frontend runs on `http://localhost:5173`

## 📋 Available Scripts

### Frontend (client/)
- `npm run dev` - Start Vite dev server with HMR
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Backend (server/)
- `npm run dev` - Start Express server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:seed` - Seed database
- `npm run prisma:studio` - Open Prisma Studio

## 🔧 Configuration

### Environment Variables

**Server (.env):**
```env
DATABASE_URL="file:./prisma/dev.db"
PORT=5001
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

**Client:**
- Development: Uses Vite proxy to `/api/*` (configured in `vite.config.ts`)
- Production: Set `VITE_API_URL` environment variable

## 🛠 Tech Stack

- **Frontend:** React 19.2.0, Vite 7.2.4, TypeScript ~5.9.3
- **Backend:** Express 4.18.0, Prisma 5.7.0, SQLite
- **Code Quality:** ESLint 9.39.1
- **Styling:** CSS Modules (strictly, no Tailwind)

## 📡 API Documentation

### Base URL
- Development: `http://localhost:5001/api`
- Production: Set via `VITE_API_URL` environment variable

### Error Response Format
All errors follow this format:
```json
{
  "error": "Error message",
  "details": "Optional detailed error information (development only)"
}
```

### Expense Endpoints

#### GET /api/expenses
Get all expenses (excluding soft-deleted).

**Response:** `200 OK`
```json
[
  {
    "id": "uuid",
    "amount": "150.50",
    "categoryId": "uuid",
    "date": "2024-01-20T10:00:00.000Z",
    "note": "Optional note",
    "deletedAt": null
  }
]
```

#### GET /api/expenses/:id
Get expense by ID (excluding soft-deleted).

**Response:** `200 OK`
```json
{
  "id": "uuid",
  "amount": "150.50",
  "categoryId": "uuid",
  "date": "2024-01-20T10:00:00.000Z",
  "note": "Optional note",
  "deletedAt": null
}
```

**Error:** `404 Not Found` if expense doesn't exist or is soft-deleted

#### POST /api/expenses
Create a new expense.

**Request Body:**
```json
{
  "amount": 150.50,
  "categoryId": "uuid",
  "date": "2024-01-20T10:00:00Z",
  "note": "Optional note"
}
```

**Response:** `201 Created`
```json
{
  "id": "uuid",
  "amount": "150.50",
  "categoryId": "uuid",
  "date": "2024-01-20T10:00:00.000Z",
  "note": "Optional note",
  "deletedAt": null
}
```

**Errors:**
- `400 Bad Request` - Missing required fields (amount, categoryId, date)
- `400 Bad Request` - Amount must be a positive number
- `400 Bad Request` - Invalid date format
- `400 Bad Request` - Category not found

#### PATCH /api/expenses/:id
Update an expense (partial update).

**Request Body:** (all fields optional)
```json
{
  "amount": 200.75,
  "categoryId": "uuid",
  "date": "2024-01-25T10:00:00Z",
  "note": "Updated note"
}
```

**Response:** `200 OK` - Updated expense object

**Errors:**
- `404 Not Found` - Expense doesn't exist or is soft-deleted
- `400 Bad Request` - Validation errors (same as POST)

#### DELETE /api/expenses/:id
Soft delete an expense (sets deletedAt timestamp).

**Response:** `200 OK`
```json
{
  "message": "Expense deleted successfully"
}
```

**Error:** `404 Not Found` if expense doesn't exist or is already soft-deleted

### Category Endpoints

#### GET /api/categories
Get all categories.

**Response:** `200 OK`
```json
[
  {
    "id": "uuid",
    "name": "אוכל",
    "isDefault": true
  }
]
```

#### GET /api/categories/:id
Get category by ID.

**Response:** `200 OK`
```json
{
  "id": "uuid",
  "name": "אוכל",
  "isDefault": true
}
```

**Error:** `404 Not Found` if category doesn't exist

#### POST /api/categories
Create a new category.

**Request Body:**
```json
{
  "name": "Category Name"
}
```

**Response:** `201 Created`
```json
{
  "id": "uuid",
  "name": "Category Name",
  "isDefault": false
}
```

**Errors:**
- `400 Bad Request` - Missing required field: name
- `400 Bad Request` - Category name cannot be empty
- `400 Bad Request` - Category name cannot exceed 50 characters
- `400 Bad Request` - Category with name already exists

#### PATCH /api/categories/:id
Update a category name.

**Request Body:**
```json
{
  "name": "Updated Category Name"
}
```

**Response:** `200 OK` - Updated category object

**Errors:**
- `404 Not Found` - Category doesn't exist
- `400 Bad Request` - Cannot update default categories
- `400 Bad Request` - Validation errors (same as POST)

#### DELETE /api/categories/:id
Delete a category (hard delete).

**Response:** `200 OK`
```json
{
  "message": "Category deleted successfully"
}
```

**Errors:**
- `404 Not Found` - Category doesn't exist
- `400 Bad Request` - Cannot delete default categories
- `400 Bad Request` - Cannot delete category with active expenses

### Default Categories
The following 6 default categories are automatically created on server startup:
- אוכל (Food)
- תחבורה (Transportation)
- בילויים (Entertainment)
- קניות (Shopping)
- חשבונות (Bills)
- אחר (Other)

Default categories cannot be edited or deleted.

## 📖 Documentation

For detailed project documentation, specifications, and design decisions, see:
- `openspec/project.md` - Complete project context and conventions
- `openspec/changes/` - Change proposals and implementation tasks
- `openspec/specs/` - Current specifications

## 🎨 Design Philosophy

- **Aesthetics:** Antigravity Style - Glassmorphism with blur/translucency
- **Performance:** 60fps animations using Web Animations API
- **Accessibility:** WCAG 2.1 compliance

## 📝 License

ISC

