## ADDED Requirements

### Requirement: Create Expense
The API SHALL provide a POST endpoint `/api/expenses` that creates a new expense with validation.

#### Scenario: Create expense with valid data
- **WHEN** POST request is sent to `/api/expenses` with valid amount (positive), categoryId, date, and optional note
- **THEN** expense is created in database, and API returns 201 with created expense data

#### Scenario: Create expense validation - negative amount
- **WHEN** POST request is sent with negative amount or zero
- **THEN** API returns 400 Bad Request with error message

#### Scenario: Create expense validation - missing date
- **WHEN** POST request is sent without date field
- **THEN** API returns 400 Bad Request with error message

#### Scenario: Create expense validation - invalid category
- **WHEN** POST request is sent with non-existent categoryId
- **THEN** API returns 400 Bad Request with error message

### Requirement: Get All Expenses
The API SHALL provide a GET endpoint `/api/expenses` that returns all active (non-deleted) expenses.

#### Scenario: Get all active expenses
- **WHEN** GET request is sent to `/api/expenses`
- **THEN** API returns 200 with array of all expenses where deletedAt is null

#### Scenario: Exclude soft-deleted expenses
- **WHEN** GET request is sent and some expenses have deletedAt set
- **THEN** those expenses are excluded from the response

### Requirement: Get Expense by ID
The API SHALL provide a GET endpoint `/api/expenses/:id` that returns a single expense.

#### Scenario: Get existing expense
- **WHEN** GET request is sent with valid expense ID
- **THEN** API returns 200 with expense data

#### Scenario: Get non-existent expense
- **WHEN** GET request is sent with invalid expense ID
- **THEN** API returns 404 Not Found

#### Scenario: Get soft-deleted expense
- **WHEN** GET request is sent for expense with deletedAt set
- **THEN** API returns 404 Not Found (treated as non-existent)

### Requirement: Update Expense
The API SHALL provide a PATCH endpoint `/api/expenses/:id` that updates an existing expense.

#### Scenario: Update expense with valid data
- **WHEN** PATCH request is sent with valid updates
- **THEN** expense is updated in database, and API returns 200 with updated expense data

#### Scenario: Update expense validation
- **WHEN** PATCH request is sent with invalid data (negative amount, invalid date)
- **THEN** API returns 400 Bad Request with error message

#### Scenario: Update non-existent expense
- **WHEN** PATCH request is sent with invalid expense ID
- **THEN** API returns 404 Not Found

### Requirement: Soft Delete Expense
The API SHALL provide a DELETE endpoint `/api/expenses/:id` that soft deletes an expense by setting deletedAt timestamp.

#### Scenario: Soft delete expense
- **WHEN** DELETE request is sent to `/api/expenses/:id`
- **THEN** deletedAt field is set to current timestamp, expense remains in database, and API returns 200

#### Scenario: Soft-deleted expense excluded from queries
- **WHEN** expense is soft-deleted
- **THEN** it no longer appears in GET /api/expenses responses

#### Scenario: Delete non-existent expense
- **WHEN** DELETE request is sent with invalid expense ID
- **THEN** API returns 404 Not Found

