## ADDED Requirements

### Requirement: ILS Currency Formatting
The frontend SHALL format all monetary amounts as Israeli Shekels (₪) with the format ₪ 1,234.56, including thousand separators (commas) and exactly two decimal places.

#### Scenario: Format positive amount
- **WHEN** an amount value of 1234.56 is displayed
- **THEN** it is formatted as "₪ 1,234.56"

#### Scenario: Format amount with zero decimals
- **WHEN** an amount value of 1000 is displayed
- **THEN** it is formatted as "₪ 1,000.00"

#### Scenario: Format small amount
- **WHEN** an amount value of 5.5 is displayed
- **THEN** it is formatted as "₪ 5.50"

#### Scenario: Format large amount
- **WHEN** an amount value of 1234567.89 is displayed
- **THEN** it is formatted as "₪ 1,234,567.89"

#### Scenario: Format zero amount
- **WHEN** an amount value of 0 is displayed
- **THEN** it is formatted as "₪ 0.00"

### Requirement: Currency Display Consistency
The frontend SHALL display all monetary values consistently using the ILS currency formatter throughout the application.

#### Scenario: Consistent formatting in expense list
- **WHEN** expenses are displayed in the list
- **THEN** all amount values use the ₪ X,XXX.XX format

#### Scenario: Consistent formatting in summary
- **WHEN** category totals and grand total are displayed
- **THEN** all amount values use the ₪ X,XXX.XX format

### Requirement: Currency Input Handling
The frontend SHALL accept numeric input for amounts and SHALL NOT display currency symbols in input fields.

#### Scenario: Amount input accepts numbers only
- **WHEN** user enters an amount in the expense form
- **THEN** the input field accepts numeric values without currency symbols, and formatting is applied only when displaying the value

