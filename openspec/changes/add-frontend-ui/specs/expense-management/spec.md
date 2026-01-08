## ADDED Requirements

### Requirement: Expense Creation
The frontend SHALL allow users to create new expenses through a form with amount, category, date, and optional note. The system MUST validate input before submission.

#### Scenario: Create expense with all fields
- **WHEN** user enters valid amount (positive number), selects a category, enters a valid date, and optionally adds a note
- **THEN** expense is created via API, appears in the expense list, and form is reset

#### Scenario: Create expense with validation error - invalid amount
- **WHEN** user enters a negative amount or zero
- **THEN** the form displays a validation error and does not submit

#### Scenario: Create expense with validation error - missing date
- **WHEN** user does not provide a date
- **THEN** the form displays a validation error and does not submit

### Requirement: Expense Listing
The frontend SHALL display all active (non-deleted) expenses in a structured list, showing amount (formatted as currency), category name, date, and note.

#### Scenario: Display expense list
- **WHEN** expenses are loaded from API
- **THEN** all active expenses are displayed with formatted currency, category name, formatted date, and note

#### Scenario: Display empty state
- **WHEN** no expenses exist or all expenses are soft-deleted
- **THEN** the system displays the message "No expenses yet. Add your first expense above."

#### Scenario: Loading state
- **WHEN** expenses are being fetched from API
- **THEN** a loading spinner or skeleton is displayed in place of the expense list

### Requirement: Expense Update
The frontend SHALL allow users to update existing expenses by editing the form with pre-filled data.

#### Scenario: Open expense in edit mode
- **WHEN** user clicks edit button on an expense
- **THEN** the expense form opens with all fields pre-filled with the expense data

#### Scenario: Update expense
- **WHEN** user modifies fields in edit mode and submits the form
- **THEN** expense is updated via API (PATCH /api/expenses/:id), changes are reflected in the list, and form closes or resets

#### Scenario: Update expense with validation error
- **WHEN** user attempts to update with invalid data (negative amount, missing date)
- **THEN** validation errors are displayed inline in the form and update is not submitted

#### Scenario: Cancel edit mode
- **WHEN** user cancels editing (clicks cancel button or closes form)
- **THEN** form resets without saving changes

### Requirement: Soft Delete Expense
The frontend SHALL implement soft delete functionality where expenses are marked as deleted via API.

#### Scenario: Soft delete an expense
- **WHEN** user initiates delete action on an expense
- **THEN** expense is soft-deleted via API (deletedAt set), removed from display, and data remains in database

#### Scenario: Soft-deleted expense excluded from display
- **WHEN** an expense is soft-deleted
- **THEN** it is immediately removed from the expense list

### Requirement: Expense Data Loading
The frontend SHALL load expense data from the backend API on application initialization.

#### Scenario: Load expenses on mount
- **WHEN** the application initializes
- **THEN** expenses are fetched from `/api/expenses` and displayed

#### Scenario: Handle API errors
- **WHEN** API request fails (network error, 500 error, etc.)
- **THEN** an error message is displayed to the user (inline in the component or as a toast notification) with the error details from API response

