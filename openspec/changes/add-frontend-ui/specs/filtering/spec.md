## ADDED Requirements

### Requirement: Date Range Filtering
The frontend SHALL allow users to filter expenses by date range using start date and end date inputs.

#### Scenario: Filter expenses by date range
- **WHEN** user selects a start date and end date
- **THEN** only expenses with dates between start date and end date (inclusive) are displayed

#### Scenario: Filter with start date only
- **WHEN** user selects only a start date (end date is empty)
- **THEN** all expenses on or after the start date are displayed

#### Scenario: Filter with end date only
- **WHEN** user selects only an end date (start date is empty)
- **THEN** all expenses on or before the end date are displayed

#### Scenario: Clear date range filter
- **WHEN** user clears the date range inputs
- **THEN** all expenses are displayed regardless of date

### Requirement: Category Filtering
The frontend SHALL allow users to filter expenses by selecting a specific category.

#### Scenario: Filter expenses by category
- **WHEN** user selects a category from the filter dropdown
- **THEN** only expenses assigned to that category are displayed

#### Scenario: Clear category filter
- **WHEN** user clears the category selection
- **THEN** all expenses are displayed regardless of category

### Requirement: Combined Filtering
The frontend SHALL support applying multiple filters simultaneously (date range AND category).

#### Scenario: Apply date range and category filters together
- **WHEN** user selects both a date range and a category
- **THEN** only expenses that match both the date range AND the selected category are displayed

#### Scenario: Remove one filter while others are active
- **WHEN** user has both date range and category filters active, then clears the category filter
- **THEN** expenses are filtered only by the remaining date range filter

### Requirement: Filter State
The frontend SHALL maintain filter state in component local state during the session but SHALL NOT persist filters to localStorage. Filters reset when the application is reloaded.

#### Scenario: Filters maintained during session
- **WHEN** user applies filters and navigates within the application
- **THEN** filters remain active and continue to filter the expense list

#### Scenario: Filters reset on page reload
- **WHEN** user applies filters and then reloads the page
- **THEN** all filters are cleared and all expenses are displayed

