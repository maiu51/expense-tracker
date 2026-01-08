## ADDED Requirements

### Requirement: Error Response Format
The API SHALL return errors in a consistent JSON format with error message and optional details.

#### Scenario: Error response structure
- **WHEN** an error occurs
- **THEN** API returns JSON with `error` field (required) and optional `details` field

#### Scenario: Error response example
- **WHEN** validation error occurs
- **THEN** response format is: `{ "error": "Validation failed", "details": "Amount must be positive" }`

### Requirement: HTTP Status Codes
The API SHALL use appropriate HTTP status codes for different error scenarios.

#### Scenario: Success status codes
- **WHEN** request succeeds
- **THEN** API returns 200 (GET, PATCH, DELETE) or 201 (POST)

#### Scenario: Client error status codes
- **WHEN** validation error occurs
- **THEN** API returns 400 Bad Request

#### Scenario: Not found status code
- **WHEN** resource is not found
- **THEN** API returns 404 Not Found

#### Scenario: Server error status code
- **WHEN** unexpected server error occurs
- **THEN** API returns 500 Internal Server Error

### Requirement: Error Handling Middleware
The API SHALL have centralized error handling middleware that catches and formats all errors.

#### Scenario: Unhandled errors caught
- **WHEN** an unhandled error occurs in any route handler
- **THEN** error handling middleware catches it and returns formatted error response

#### Scenario: Database errors handled
- **WHEN** database operation fails
- **THEN** error is caught and returned as 500 with appropriate error message

### Requirement: CORS Configuration
The API SHALL allow requests from the frontend development server.

#### Scenario: CORS allows frontend requests
- **WHEN** request is sent from `http://localhost:5173`
- **THEN** CORS middleware allows the request and includes appropriate headers

#### Scenario: CORS configured for development
- **WHEN** server is in development mode
- **THEN** CORS allows requests from `http://localhost:5173`

