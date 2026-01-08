## ADDED Requirements

### Requirement: Expense Model
The database SHALL have an Expense model with the following fields: id (UUID), amount (Decimal 10,2), categoryId (UUID foreign key), date (DateTime), note (String optional), deletedAt (DateTime optional).

#### Scenario: Expense model created
- **WHEN** Prisma migration is run
- **THEN** Expense table is created with all required fields and proper types

#### Scenario: Expense amount stored as Decimal
- **WHEN** an expense is saved with amount 1234.56
- **THEN** it is stored as Decimal(10,2) in the database, not as floating-point number

#### Scenario: Expense soft delete field
- **WHEN** an expense is created
- **THEN** deletedAt field is null by default

### Requirement: Category Model
The database SHALL have a Category model with the following fields: id (UUID), name (String), isDefault (Boolean).

#### Scenario: Category model created
- **WHEN** Prisma migration is run
- **THEN** Category table is created with all required fields

#### Scenario: Category default flag
- **WHEN** a category is created
- **THEN** isDefault field defaults to false unless explicitly set to true

### Requirement: Expense-Category Relation
The database SHALL enforce a foreign key relationship between Expense.categoryId and Category.id.

#### Scenario: Foreign key constraint
- **WHEN** attempting to create an expense with non-existent categoryId
- **THEN** database returns an error and the expense is not created

#### Scenario: Cascade behavior
- **WHEN** a category is deleted (if allowed)
- **THEN** related expenses are handled according to business rules (prevent deletion if has expenses)

