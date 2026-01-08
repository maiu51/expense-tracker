## Context
Implementing the complete backend API for the Expense Tracker MVP. This includes database schema, RESTful API endpoints, business logic, validation, and error handling. The backend uses Express.js, Prisma ORM, and SQLite database.

## Goals / Non-Goals

### Goals
- Implement complete RESTful API for expenses and categories
- Create Prisma schema with proper types and relations
- Implement business logic validation (amount, dates, category rules)
- Support soft delete for expenses
- Protect default categories from modification
- Seed database with default Hebrew categories
- Provide consistent error handling

### Non-Goals
- Authentication/authorization (single-user MVP)
- Rate limiting
- Request logging/monitoring (can be added later)
- API versioning
- Pagination (assume small dataset for MVP)

## Decisions

### Decision: Prisma Schema Location
**What:** Place `schema.prisma` in `server/prisma/` directory with database file in same location.

**Why:** Standard Prisma convention, keeps database-related files together.

**DATABASE_URL:** Use `file:./prisma/dev.db` (relative to server root). The database file is created in `server/prisma/` directory when migrations are run.

### Decision: UUID vs Auto-increment IDs
**What:** Use UUID v4 (String) for both Expense and Category IDs, generated using `crypto.randomUUID()` (Node.js built-in).

**Why:** 
- Globally unique identifiers
- No collision risk
- Better for distributed systems (future-proof)
- Standard Prisma pattern
- No external dependencies needed (crypto.randomUUID() is available in Node.js 20+)

**Implementation:** Generate UUIDs in service layer before creating records. Use `crypto.randomUUID()` for both expenses and categories.

**Alternatives considered:**
- Auto-increment integers: Simpler but reveals count, potential collision issues
- UUID library (uuid package): Additional dependency, not needed since Node.js 20+ has built-in support

### Decision: Decimal Type for Amounts
**What:** Use Prisma's Decimal type with precision (10,2) for expense amounts.

**Why:** 
- Avoids floating-point precision errors
- Industry standard for money
- Prisma handles conversion from/to JavaScript numbers

**Implementation:** API accepts numbers (JSON), Prisma converts to Decimal for storage.

### Decision: Soft Delete Implementation
**What:** Use `deletedAt` DateTime field (nullable) instead of boolean `isDeleted`.

**Why:** 
- Provides audit trail (when was it deleted)
- More flexible for potential restore functionality
- Standard pattern

**Query Pattern:** Always filter `WHERE deletedAt IS NULL` for active items.

### Decision: Controller-Service Pattern
**What:** Separate controllers (request handlers) from services (business logic).

**Why:** 
- Separation of concerns
- Controllers handle HTTP, services handle business logic
- Easier to test services independently
- Can reuse services in other contexts

**Structure:**
- Controllers: Handle HTTP requests/responses, call services
- Services: Business logic, database operations, validation

### Decision: Error Handling Strategy
**What:** Centralized error handling middleware that catches all errors and formats responses.

**Why:** 
- Consistent error format across all endpoints
- Easier to maintain
- Can add logging/monitoring in one place

**Error Format:**
```json
{
  "error": "Error message",
  "details": "Additional details (optional)"
}
```

### Decision: Default Categories Seeding
**What:** Seed 6 default Hebrew categories on database initialization, ensure they exist on app start.

**Why:** 
- Required by domain logic
- Ensures defaults always available
- Can restore if accidentally deleted

**Implementation:** 
- Seed script creates defaults if they don't exist
- Service layer can ensure defaults exist on startup

## Risks / Trade-offs

### Risk: SQLite Concurrency
**Mitigation:** MVP is single-user, no concurrency issues expected. If needed later, can migrate to PostgreSQL.

### Risk: Decimal Type Conversion
**Mitigation:** Prisma handles conversion automatically. Test thoroughly with various amounts.

### Risk: Validation Duplication
**Mitigation:** Backend validation is source of truth. Frontend validation is for UX only.

### Trade-off: No Pagination
**Decision:** Assume small dataset (<1000 expenses) for MVP. Can add pagination later if needed.

## Migration Plan
N/A - This is initial implementation.

### Decision: API Request/Response Formats
**What:** Use consistent JSON formats for all API requests and responses.

**Request Formats:**
- Create Expense: `{ amount: number, categoryId: string, date: string (ISO), note?: string }`
- Update Expense: `{ amount?: number, categoryId?: string, date?: string (ISO), note?: string }`
- Create Category: `{ name: string }`
- Update Category: `{ name: string }`

**Response Formats:**
- Success: Direct object or array of objects
- Error: `{ error: string, details?: string }`

**Example Expense Response:**
```json
{
  "id": "uuid-string",
  "amount": "1234.56",
  "categoryId": "uuid-string",
  "date": "2024-01-15T00:00:00.000Z",
  "note": "Optional note",
  "deletedAt": null
}
```

**Example Category Response:**
```json
{
  "id": "uuid-string",
  "name": "אוכל",
  "isDefault": true
}
```

## Open Questions
- Should we add request validation middleware (like express-validator)?
  - **Decision:** For MVP, manual validation in services is sufficient. Can add middleware later if needed.

- Should we add database indexes?
  - **Decision:** For MVP scale, SQLite handles small datasets well. Can add indexes later if performance issues arise.

