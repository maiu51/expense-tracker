## ADDED Requirements

### Requirement: Date Display Formatting
The frontend SHALL display dates in a user-friendly format throughout the application. Dates SHALL be formatted consistently in expense lists and other displays.

#### Scenario: Display date in readable format
- **WHEN** expenses are displayed in the list
- **THEN** dates are shown in format "DD/MM/YYYY" (e.g., "15/01/2024" for January 15, 2024)

#### Scenario: Date format consistency
- **WHEN** dates are displayed in different parts of the application
- **THEN** all dates use the same formatting convention

### Requirement: Date Input Format
The frontend SHALL accept dates in standard HTML5 date input format (YYYY-MM-DD) and SHALL convert between input format and display format as needed.

#### Scenario: Date input accepts standard format
- **WHEN** user enters a date in the expense form
- **THEN** the date input accepts dates in YYYY-MM-DD format or uses browser-native date picker

#### Scenario: Date conversion for display
- **WHEN** a date is received from API in ISO format
- **THEN** it is converted to the display format when shown in the expense list

