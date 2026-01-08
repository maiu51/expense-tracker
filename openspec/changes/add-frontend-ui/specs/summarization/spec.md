## ADDED Requirements

### Requirement: Category Totals
The frontend SHALL calculate and display the total spending amount for each category. Only active (non-deleted) expenses SHALL be included.

#### Scenario: Display total per category
- **WHEN** expenses exist across multiple categories
- **THEN** the system displays the sum of all active expenses for each category, formatted as currency

#### Scenario: Exclude soft-deleted expenses from category totals
- **WHEN** calculating category totals
- **THEN** expenses with deletedAt timestamp are excluded from the calculation

#### Scenario: Display zero for categories with no expenses
- **WHEN** a category has no active expenses
- **THEN** the system displays ₪ 0.00 for that category

### Requirement: Grand Total
The frontend SHALL calculate and display the grand total of all active expenses across all categories.

#### Scenario: Display grand total
- **WHEN** expenses exist in the system
- **THEN** the system displays the sum of all active expenses across all categories, formatted as currency

#### Scenario: Grand total excludes soft-deleted expenses
- **WHEN** calculating grand total
- **THEN** expenses with deletedAt timestamp are excluded from the calculation

#### Scenario: Grand total updates when expenses change
- **WHEN** a new expense is added or an expense is soft-deleted
- **THEN** the grand total is recalculated and updated immediately

### Requirement: Summary Display
The frontend SHALL display category totals and grand total in a summary component, with all amounts formatted as ILS currency.

#### Scenario: Summary shows formatted currency
- **WHEN** summary totals are displayed
- **THEN** all amounts are formatted as ₪ X,XXX.XX with thousand separators and two decimal places

#### Scenario: Summary updates in real-time
- **WHEN** expenses are added, modified, or soft-deleted
- **THEN** the summary totals update immediately to reflect the changes

