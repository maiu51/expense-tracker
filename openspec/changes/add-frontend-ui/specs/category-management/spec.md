## ADDED Requirements

### Requirement: Category Display
The frontend SHALL display all categories (default and custom) with visual distinction between them.

#### Scenario: Display all categories
- **WHEN** categories are loaded from API
- **THEN** all categories are displayed, with default categories marked with a "Default" badge or icon, and edit/delete actions disabled for defaults

### Requirement: Custom Category Creation
The frontend SHALL allow users to create custom categories with validation.

#### Scenario: Create custom category
- **WHEN** user provides a valid name for a new category (non-empty, trimmed)
- **THEN** category is created via API, appears in the category list, and is available in expense form dropdown

#### Scenario: Create category with validation error - empty name
- **WHEN** user attempts to create a category with an empty name or only whitespace
- **THEN** validation error is displayed inline in the form and category is not created

#### Scenario: Create category with validation error - name too long
- **WHEN** user attempts to create a category with name longer than 50 characters
- **THEN** validation error is displayed and category is not created

### Requirement: Custom Category Editing
The frontend SHALL allow users to edit custom categories (not default) using inline editing or a form.

#### Scenario: Edit custom category inline
- **WHEN** user clicks edit on a custom category and modifies the name inline or in a form
- **THEN** category is updated via API (PATCH /api/categories/:id) and change is reflected in the list and expense dropdowns

#### Scenario: Edit category with validation error
- **WHEN** user attempts to edit with empty or invalid name
- **THEN** validation error is displayed and update is not submitted

#### Scenario: Prevent editing default category
- **WHEN** user attempts to edit a default category
- **THEN** edit action is disabled (button grayed out) or shows a tooltip/error message indicating default categories cannot be edited

### Requirement: Custom Category Deletion
The frontend SHALL allow deletion of custom categories only if they have zero active expenses.

#### Scenario: Delete custom category with no expenses
- **WHEN** user attempts to delete a custom category that has zero active expenses
- **THEN** category is deleted via API and removed from the list

#### Scenario: Prevent deletion of category with active expenses
- **WHEN** user attempts to delete a category that has active expenses
- **THEN** delete button is disabled with tooltip explaining why, or shows an error message from API if deletion is attempted

#### Scenario: Prevent deletion of default category
- **WHEN** user attempts to delete a default category
- **THEN** delete action is disabled or shows an error message

### Requirement: Category Data Loading
The frontend SHALL load category data from the backend API on application initialization.

#### Scenario: Load categories on mount
- **WHEN** the application initializes
- **THEN** categories are fetched from `/api/categories` and displayed

#### Scenario: Categories available in expense form
- **WHEN** categories are loaded
- **THEN** they are immediately available in the category dropdown when creating expenses

