## 1. Root Project Setup
- [x] 1.1 Create root `package.json` (workspace configuration is optional - can be added later if needed)
- [x] 1.2 Create root `README.md` with project overview and setup instructions
- [x] 1.3 Create `.gitignore` file (node_modules, .env, dist, build, .DS_Store, etc.)

## 2. Frontend (Client) Setup
- [x] 2.1 Initialize Vite + React + TypeScript project: `npm create vite@latest client -- --template react-ts`
- [x] 2.2 Install dependencies: React 19.2.0, Vite 7.2.4, TypeScript ~5.9.3, ESLint 9.39.1
- [x] 2.3 Create `client/src/` directory structure: components/, hooks/, context/, services/, types/, utils/, styles/, assets/
- [x] 2.4 Create `client/public/` directory
- [x] 2.5 Configure `client/tsconfig.json` with strict mode, target ES2022, module ESNext
- [x] 2.6 Configure `client/tsconfig.app.json` for app-specific TypeScript settings
- [x] 2.7 Configure `client/tsconfig.node.json` for Node-specific TypeScript settings
- [x] 2.8 Set up ESLint configuration in `client/eslint.config.js`
- [x] 2.9 Configure `client/vite.config.ts` with API proxy to `http://localhost:5001`
- [x] 2.10 Create initial `client/src/main.tsx` entry point
- [x] 2.11 Create initial `client/src/App.tsx` component
- [x] 2.12 Create `client/src/index.css` base styles
- [x] 2.13 Create `client/src/App.css` global app styles
- [x] 2.14 Update `client/package.json` scripts: dev, build, preview, lint

## 3. Backend (Server) Setup
- [x] 3.1 Create `server/` directory structure
- [x] 3.2 Initialize npm project in `server/` directory
- [x] 3.3 Install dependencies: Express 4.18.0, Prisma 5.7.0, TypeScript ~5.9.3, cors 2.8.5, ESLint 9.39.1
- [x] 3.4 Install dev dependencies: @types/express, @types/node, @types/cors, ts-node, nodemon (or tsx)
- [x] 3.5 Create `server/src/` directory structure: routes/, controllers/, services/, middleware/
- [x] 3.6 Create `server/prisma/` directory
- [x] 3.7 Configure `server/tsconfig.json` with strict mode, target ES2022
- [x] 3.8 Set up ESLint configuration in `server/eslint.config.mjs`
- [x] 3.9 Create `server/src/index.ts` Express server entry point with: `const app = express()`, `app.listen(port)`, basic structure - NO middleware, routes, or business logic yet (those are in backend API proposal)
- [x] 3.10 Create `server/.env.example` with DATABASE_URL, PORT, NODE_ENV, CORS_ORIGIN
- [x] 3.11 Update `server/package.json` scripts: dev, build, start, lint
- [x] 3.12 Add Prisma scripts to `server/package.json`: prisma:generate, prisma:migrate, prisma:seed, prisma:studio
- [x] 3.13 Note: Routes, controllers, services, and business logic will be implemented in the backend API proposal

## 4. Prisma Initialization
- [x] 4.1 Initialize Prisma: `cd server && npx prisma init`
- [x] 4.2 Create `server/prisma/schema.prisma` with basic configuration: datasource db (provider: "sqlite", url: env("DATABASE_URL")), generator client (provider: "prisma-client-js") - NO models yet
- [x] 4.3 Configure DATABASE_URL in schema to point to `file:./prisma/dev.db` (relative to server root)
- [x] 4.4 Note: Models (Expense, Category) will be defined in the backend API proposal

## 5. Verification
- [x] 5.1 Verify frontend dev server starts: `cd client && npm run dev`
- [x] 5.2 Verify backend dev server starts: `cd server && npm run dev`
- [x] 5.3 Verify TypeScript compilation works in both projects
- [x] 5.4 Verify ESLint runs without errors
- [x] 5.5 Verify Vite proxy configuration works (test API proxy)

