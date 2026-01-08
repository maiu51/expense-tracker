## ADDED Requirements

### Requirement: Get All Categories
The API SHALL provide a GET endpoint `/api/categories` that returns all categories (default and custom).

#### Scenario: Get all categories
- **WHEN** GET request is sent to `/api/categories`
- **THEN** API returns 200 with array of all categories including defaults and custom

### Requirement: Get Category by ID
The API SHALL provide a GET endpoint `/api/categories/:id` that returns a single category.

#### Scenario: Get existing category
- **WHEN** GET request is sent with valid category ID
- **THEN** API returns 200 with category data

#### Scenario: Get non-existent category
- **WHEN** GET request is sent with invalid category ID
- **THEN** API returns 404 Not Found

### Requirement: Create Custom Category
The API SHALL provide a POST endpoint `/api/categories` that creates a new custom category with validation. Category names MUST be non-empty strings (trimmed), between 1 and 50 characters.

#### Scenario: Create custom category with valid name
- **WHEN** POST request is sent with valid non-empty category name (1-50 characters after trimming)
- **THEN** category is created with isDefault: false, and API returns 201 with created category data

#### Scenario: Create category validation - empty name
- **WHEN** POST request is sent with empty or whitespace-only name
- **THEN** API returns 400 Bad Request with error message

#### Scenario: Create category trims whitespace
- **WHEN** POST request is sent with name containing leading/trailing whitespace
- **THEN** whitespace is trimmed before saving

#### Scenario: Create category validation - name too long
- **WHEN** POST request is sent with category name longer than 50 characters
- **THEN** API returns 400 Bad Request with error message indicating name is too long

### Requirement: Update Custom Category
The API SHALL provide a PATCH endpoint `/api/categories/:id` that updates a custom category (not default).

#### Scenario: Update custom category
- **WHEN** PATCH request is sent to update custom category (isDefault: false) with valid name
- **THEN** category is updated, and API returns 200 with updated category data

#### Scenario: Prevent update of default category
- **WHEN** PATCH request is sent to update default category (isDefault: true)
- **THEN** API returns 400 Bad Request with error message indicating default categories cannot be edited

#### Scenario: Update category validation
- **WHEN** PATCH request is sent with empty, invalid, or too long name (>50 characters)
- **THEN** API returns 400 Bad Request with error message

### Requirement: Delete Custom Category
The API SHALL provide a DELETE endpoint `/api/categories/:id` that deletes a custom category only if it has no active expenses.

#### Scenario: Delete category with no expenses
- **WHEN** DELETE request is sent for custom category with zero active expenses
- **THEN** category is deleted from database, and API returns 200

#### Scenario: Prevent deletion of default category
- **WHEN** DELETE request is sent for default category (isDefault: true)
- **THEN** API returns 400 Bad Request with error message indicating default categories cannot be deleted

#### Scenario: Prevent deletion of category with active expenses
- **WHEN** DELETE request is sent for category that has one or more active (non-deleted) expenses
- **THEN** API returns 400 Bad Request with error message indicating category has active expenses

#### Scenario: Allow deletion after all expenses soft-deleted
- **WHEN** DELETE request is sent for category where all expenses are soft-deleted
- **THEN** category can be deleted since it has zero active expenses

### Requirement: Default Categories Seeding
The database SHALL be seeded with 6 default Hebrew categories on initialization.

#### Scenario: Default categories exist after seeding
- **WHEN** database is seeded using `npx prisma db seed`
- **THEN** 6 default categories exist: אוכל, תחבורה, בילויים, קניות, חשבונות, אחר, all with isDefault: true

#### Scenario: Seeding is idempotent
- **WHEN** seeding is run multiple times
- **THEN** default categories are not duplicated (existing ones are preserved)

### Requirement: Ensure Default Categories
The backend SHALL ensure default categories exist when the application starts, restoring any missing defaults without duplicating existing ones.

#### Scenario: Ensure defaults on startup
- **WHEN** the application starts and default categories are missing
- **THEN** missing default categories are created automatically with isDefault: true

#### Scenario: Ensure defaults merges with existing
- **WHEN** ensureDefaultCategories is called and some defaults exist
- **THEN** only missing defaults are created, existing ones are preserved

