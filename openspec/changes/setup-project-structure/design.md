## Context
Setting up a full-stack monorepo project structure for the Expense Tracker MVP. This is infrastructure-only work that establishes the foundation for feature development. No business logic or features are implemented in this change.

## Goals / Non-Goals

### Goals
- Create complete directory structure for frontend and backend
- Set up all configuration files (TypeScript, ESLint, Vite, package.json)
- Initialize Prisma with basic configuration
- Ensure development environment is ready for feature implementation
- Configure API proxy for seamless frontend-backend communication

### Non-Goals
- Implement any business logic or features
- Create database schema (that's in backend proposal)
- Create React components (that's in frontend proposal)
- Set up testing infrastructure (can be added later)

## Decisions

### Decision: Monorepo Structure
**What:** Use a monorepo with separate `client/` and `server/` directories, each with their own `package.json`.

**Why:** 
- Clear separation of concerns
- Independent dependency management
- Easy to understand and navigate
- Can be split into separate repos later if needed

**Alternatives considered:**
- Single package.json: Less clear separation, harder to manage different dependency versions
- Separate repositories: More complex for MVP, harder to coordinate changes

### Decision: TypeScript Strict Mode
**What:** Enable strict mode in all TypeScript configurations.

**Why:** Catches more errors at compile time, enforces better code quality, aligns with project conventions.

### Decision: Vite Proxy Configuration
**What:** Configure Vite dev server to proxy `/api/*` requests to `http://localhost:5000`.

**Why:** 
- Allows frontend to use relative paths (`/api/expenses`) in development
- No CORS issues during development
- Easy to switch to production API URL via environment variable

**Implementation:** Add proxy configuration to `vite.config.ts` before any API calls are made.

### Decision: Prisma Directory Location
**What:** Place Prisma files in `server/prisma/` directory.

**Why:** 
- Keeps database-related files together
- Standard Prisma convention
- Database file (`dev.db`) will be in same directory

**Note:** DATABASE_URL should be `file:./prisma/dev.db` (relative to server root). The database file will be created in `server/prisma/` directory when migrations are run.

### Decision: Environment Variables
**What:** Create `.env.example` files but not commit `.env` files.

**Why:** 
- Documents required environment variables
- Prevents committing sensitive data
- Easy for new developers to set up

## Risks / Trade-offs

### Risk: Configuration Complexity
**Mitigation:** Keep configurations minimal and standard. Only add what's needed for MVP.

### Risk: TypeScript Configuration Conflicts
**Mitigation:** Use separate tsconfig files for different contexts (app, node). Follow Vite + TypeScript best practices.

### Trade-off: No Testing Setup Yet
**Decision:** Defer testing infrastructure setup. Can be added in a separate change or during feature implementation.

## Migration Plan
N/A - This is initial setup, no migration needed.

## Open Questions
- Should we use npm workspaces for root package.json?
  - **Decision:** Optional. Can add later if needed. For MVP, separate package.json files are sufficient.

