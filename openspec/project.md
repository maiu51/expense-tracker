# Smart Expense Tracker (ILS Only) — Complete Project Context

## 🎯 1. Purpose & Vision

A fast, reliable, and private application for tracking personal expenses. Optimized for the Israeli market with native ILS (₪) support. The MVP includes a full-stack architecture with React frontend, Express.js backend, and SQLite database, ensuring data privacy by storing everything locally on the user's machine.

---

## 🛠 2. Tech Stack: The "Why" & Advantages

### Frontend Stack

| Technology | Version | Role | Advantage (The Why) |
| :--- | :--- | :--- | :--- |
| **Vite** | ^7.2.4 | Build Tool | **Extreme Speed:** Instant server start and lightning-fast updates (HMR) during development. |
| **React** | ^19.2.0 | Frontend | **Component-based:** Makes building interactive forms and complex lists intuitive and organized. |
| **TypeScript** | ~5.9.3 | Language | **Reliability:** Catches bugs during coding (e.g., prevents entering text into a price field). Strict mode enabled. |
| **CSS Modules** | - | Styling | **Clean Architecture:** Scopes styles to specific components, preventing design "leaks" and conflicts. |
| **ESLint** | ^9.39.1 | Code Quality | **Consistency:** Enforces coding standards and catches potential errors early. |

### Backend Stack

| Technology | Version | Role | Advantage (The Why) |
| :--- | :--- | :--- | :--- |
| **Node.js** | ^20.x | Runtime | **JavaScript Runtime:** Enables running JavaScript/TypeScript on the server. |
| **TypeScript** | ~5.9.3 | Language | **Type Safety:** Same reliability benefits as frontend - catches errors at compile time. |
| **Express.js** | ^4.18.0 | Backend Server | **The Bridge:** Handles API requests from the frontend and manages database operations. |
| **Prisma** | ^5.7.0 | ORM | **Developer Experience:** Provides an automated, type-safe way to talk to the database. Generates Prisma Client for type-safe database access. |
| **SQLite** | - | Database | **Privacy & Portability:** Data is stored in a single file on your disk. No servers, no costs, no internet needed. |
| **cors** | ^2.8.5 | Middleware | **Cross-Origin:** Enables frontend-backend communication in development and production. |

### Optional/Planned Enhancements

| Technology | Role | Advantage (The Why) |
| :--- | :--- | :--- |
| **Radix UI** | Primitives | **Accessibility:** Handles the complex logic of UI parts (modals, dropdowns) while letting us style them with CSS. |
| **Lucide React** | Icons | **Visual Clarity:** Modern, lightweight icons for a better user interface. |
| **Date-fns** | Utilities | **Local Formatting:** Handles dates (e.g., "Today", "Yesterday") in a user-friendly format. |
| **Vitest** | Testing | **Unit Testing:** Fast, Vite-native testing framework for component and utility testing. |
| **Playwright** | Testing | **E2E Testing:** End-to-end testing for complete user workflows. |

---

## 📂 3. Directory Structure

### MVP Structure (Full-Stack Monorepo)

```text
expense-tracker/
├── client/                      # React + Vite (Frontend)
│   ├── src/
│   │   ├── components/          # UI components (Button, Input, Card, ExpenseForm, etc.)
│   │   ├── hooks/               # Custom hooks (useExpenses, useCategories)
│   │   ├── context/             # React Context providers (ExpenseContext)
│   │   ├── services/           # API client services (expenseService, categoryService)
│   │   ├── types/              # TypeScript interfaces and types (Expense, Category)
│   │   ├── utils/              # Helper functions (currency formatting, date formatting, filtering, summarization)
│   │   ├── styles/             # Global CSS variables and shared module styles
│   │   ├── assets/             # Static assets (images, icons)
│   │   ├── App.tsx             # Application Shell
│   │   ├── App.css             # Global app styles
│   │   ├── index.css           # Base styles
│   │   └── main.tsx            # Entry point
│   ├── public/                 # Public assets
│   ├── vite.config.ts          # Vite configuration (includes API proxy)
│   ├── tsconfig.json           # TypeScript configuration (strict mode)
│   ├── tsconfig.app.json       # App-specific TS config
│   ├── tsconfig.node.json      # Node-specific TS config
│   ├── eslint.config.js        # ESLint configuration
│   └── package.json            # Frontend dependencies and scripts
│
├── server/                      # Node.js + Express + Prisma (Backend)
│   ├── prisma/
│   │   ├── schema.prisma       # Database schema (defines models)
│   │   ├── dev.db              # SQLite database file (created after migration)
│   │   └── seed.ts             # Database seeding script
│   ├── src/
│   │   ├── routes/             # Express route handlers
│   │   │   ├── expenses.ts     # Expense API routes
│   │   │   └── categories.ts   # Category API routes
│   │   ├── controllers/        # Request handlers
│   │   ├── services/           # Business logic
│   │   ├── middleware/         # Express middleware (CORS, error handling)
│   │   └── index.ts            # Express server entry point
│   ├── .env                    # Environment variables (see Environment Variables section)
│   ├── .env.example            # Example environment variables template
│   ├── tsconfig.json           # TypeScript configuration
│   ├── eslint.config.js        # ESLint configuration
│   └── package.json            # Backend dependencies and scripts
│
├── openspec/                    # Project documentation
├── package.json                # Root package.json (workspace management)
└── README.md                    # Project documentation
```

---

## 🔧 4. Configuration & Setup

### Environment Variables

#### Server (.env)
```env
# Database (SQLite file location relative to prisma/ directory)
DATABASE_URL="file:./prisma/dev.db"

# Server
PORT=5000
NODE_ENV=development

# CORS (optional, defaults to allow all in development)
CORS_ORIGIN=http://localhost:5173
```

**Note:** The SQLite database file (`dev.db`) will be created in the `server/prisma/` directory when you run the first migration.

#### Client (vite.config.ts proxy configuration)
The Vite dev server should proxy API requests to the backend:
```typescript
// vite.config.ts
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
})
```

### API Base URL Configuration
- **Development:** Frontend uses relative paths `/api/*` which are proxied to `http://localhost:5000`
- **Production:** Configure API base URL via environment variable `VITE_API_URL`

### Database Setup Steps
1. **Create Prisma Schema:** Define models in `server/prisma/schema.prisma`
2. **Generate Prisma Client:** `cd server && npx prisma generate` - Creates type-safe database client
3. **Run Migrations:** `cd server && npx prisma migrate dev` - Creates database file and tables
4. **Seed Database:** `cd server && npx prisma db seed` - Populates default categories

**Note:** After any schema changes, always run `prisma generate` before `prisma migrate dev`.

### CORS Configuration
The Express server must include CORS middleware to allow frontend requests:
- **Development:** Allow `http://localhost:5173` (Vite default port)
- **Production:** Configure allowed origins via `CORS_ORIGIN` environment variable

### Server Ports
- **Backend API:** Port `5000` (default, configurable via `PORT` env variable)
- **Frontend Dev Server:** Port `5173` (Vite default, configurable)

### Package Manager
- **Default:** npm (Node Package Manager)
- **Alternative:** yarn or pnpm can be used, but commands assume npm

### API Endpoints Structure
The backend exposes RESTful API endpoints under `/api` prefix:

**Expenses:**
- `GET /api/expenses` - Get all active expenses
- `POST /api/expenses` - Create new expense
- `GET /api/expenses/:id` - Get expense by ID
- `PATCH /api/expenses/:id` - Update expense
- `DELETE /api/expenses/:id` - Soft delete expense (sets deletedAt)

**Categories:**
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create custom category
- `GET /api/categories/:id` - Get category by ID
- `PATCH /api/categories/:id` - Update custom category (only if not default)
- `DELETE /api/categories/:id` - Delete custom category (only if no active expenses)

### Error Handling Strategy
- **HTTP Status Codes:**
  - `200` - Success
  - `201` - Created
  - `400` - Bad Request (validation errors)
  - `404` - Not Found
  - `500` - Internal Server Error
- **Error Response Format:**
  ```json
  {
    "error": "Error message",
    "details": "Additional error details (optional)"
  }
  ```
- **Validation:** Both frontend and backend validate data. Backend validation is the source of truth.

### Shared Types
- **Prisma Types:** Prisma generates TypeScript types from schema (`@prisma/client`)
- **Frontend Types:** Can import Prisma types or define matching interfaces in `client/src/types/`
- **Recommendation:** Use Prisma generated types in backend, create matching interfaces in frontend for API responses

---

## 📋 5. Domain Logic & Constraints

### A. Money & Currency

- **Fixed Currency:** Fixed to Israeli Shekels (₪).
- **Decimal Precision:** Use Decimal(10,2) in Prisma schema. Floating-point math is forbidden for money.
- **Display:** Always format as ₪ 1,234.56 in the frontend.
- **API:** Amounts are sent/received as numbers (JSON), but stored as Decimal(10,2) in the database.
- **Validation:** Frontend validates positive numbers, backend validates and converts to Decimal before storage.

### B. Soft Delete Policy

- **Rule:** We never permanently delete expenses.
- **Logic:** Add a `deletedAt` field (DateTime). If it's not null, the item is hidden from the UI and excluded from all totals.

### C. Category Rules

- **Default Categories (Hebrew):** אוכל (Food), תחבורה (Transportation), בילויים (Entertainment), קניות (Shopping), חשבונות (Bills), אחר (Other).
- **Seeding:** The database MUST be seeded with these default categories on first initialization using Prisma seed script (`server/prisma/seed.ts`).
- **Protection:** Categories with `isDefault: true` cannot be edited or deleted via the API. Backend validates this.
- **Deletion:** Custom categories can be deleted only if they have zero active (non-deleted) expenses. Backend validates this before deletion.
- **Validation:** Category names must be non-empty strings (trimmed). Backend enforces this.

---

## ⚖️ 6. Project Conventions

### Code Style

- **Naming:**
  - PascalCase for React components
  - camelCase for functions and variables
  - lowercase-dash for folder names
  - camelCase for CSS Module class names
- **Styling:**
  - **STRICTLY CSS Modules ONLY** - Use `[ComponentName].module.css` files
  - **NO Tailwind CSS** or inline styles
  - Pure CSS with scoped component styles
- **Programming Paradigm:**
  - Functional programming only (frontend and backend)
  - No class components (React)
  - Use React Hooks (useState, useReducer) and Context API for state management
  - RESTful API design for backend endpoints
- **Error Handling:**
  - Use Guard Clauses and early returns
  - Happy path should be at the end of the function
- **Documentation:**
  - Use JSDoc for complex logic
  - Explain "Why", not "What"

### Design Philosophy

- **Aesthetics:** Antigravity Style - Glassmorphism (blur/translucency), thin borders, and subtle micro-interactions
- **Performance:** Ensure 60fps animations using Web Animations API (WAAPI)
- **Accessibility:** WCAG 2.1 compliance (ARIA labels, keyboard navigation)

### Testing

- **Unit Tests:** Vitest for component and utility testing
- **E2E Tests:** Playwright for complete user workflows

### TypeScript

- **Strict Mode:** Enabled with full type checking
- **Target:** ES2022
- **Module:** ESNext with bundler resolution

### Git & Review

- **CRITICAL:** No automatic commits.
- **Review Requirement:** Every change or commit must be reviewed and explicitly approved by the user.

### Common Commands

#### Frontend (client/)
- **Development Server:** `cd client && npm run dev` - Start Vite dev server with HMR
- **Build:** `cd client && npm run build` - Build for production (TypeScript compilation + Vite build, outputs to `dist/`)
- **Lint:** `cd client && npm run lint` - Run ESLint to check code quality
- **Preview:** `cd client && npm run preview` - Preview production build locally

#### Backend (server/)
- **Generate Prisma Client:** `cd server && npx prisma generate` - Generate Prisma Client after schema changes
- **Development Server:** `cd server && npm run dev` - Start Express server with hot reload (port 5000)
- **Database Migrate:** `cd server && npx prisma migrate dev` - Run database migrations
- **Database Seed:** `cd server && npx prisma db seed` - Seed database with default categories
- **Prisma Studio:** `cd server && npx prisma studio` - Open Prisma Studio to view/edit database
- **Lint:** `cd server && npm run lint` - Run ESLint to check code quality

#### Full-Stack (Root)
- **Dev (Both):** `npm run dev` - Start both frontend (port 5173) and backend (port 5000) concurrently (if configured)
- **Testing:** `npm run test` - Run unit tests with Vitest (when implemented)
- **E2E Testing:** `npm run test:e2e` - Run Playwright E2E tests (when implemented)

### Development Workflow
1. **Start Backend:** `cd server && npm run dev` (runs on port 5000)
2. **Start Frontend:** `cd client && npm run dev` (runs on port 5173, proxies `/api/*` to backend)
3. **First Time Setup:**
   - Create Prisma schema: Define models in `server/prisma/schema.prisma`
   - Generate Prisma Client: `cd server && npx prisma generate`
   - Run migrations: `cd server && npx prisma migrate dev` (creates `dev.db` in `prisma/` directory)
   - Seed database: `cd server && npx prisma db seed`

### Production Build & Deployment
1. **Build Frontend:**
   - `cd client && npm run build` - Creates optimized production build in `client/dist/`
   - Set `VITE_API_URL` environment variable to production API URL
   
2. **Build Backend:**
   - `cd server && npm run build` - Compiles TypeScript to JavaScript (if using build script)
   - Ensure `DATABASE_URL` points to production database file
   - Run `npx prisma generate` and `npx prisma migrate deploy` in production

3. **Environment Variables for Production:**
   - **Frontend:** `VITE_API_URL=https://your-api-domain.com`
   - **Backend:** `DATABASE_URL`, `PORT`, `NODE_ENV=production`, `CORS_ORIGIN`

4. **Deployment Considerations:**
   - Frontend can be served as static files (Nginx, Vercel, Netlify)
   - Backend needs Node.js runtime (PM2, Docker, Railway, Render)
   - SQLite file must be persisted (backup strategy recommended)
