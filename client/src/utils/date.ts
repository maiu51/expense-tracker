/**
 * Date formatting and validation utilities
 */

/**
 * Formats a date for display (DD/MM/YYYY format)
 * 
 * @param date - Date object, ISO string, or date string
 * @returns Formatted date string (e.g., "20/01/2024")
 * 
 * @example
 * formatDateDisplay("2024-01-20T10:00:00.000Z") // "20/01/2024"
 * formatDateDisplay(new Date()) // "20/01/2024"
 */
export function formatDateDisplay(date: string | Date): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;

  if (!(dateObj instanceof Date) || isNaN(dateObj.getTime())) {
    return '';
  }

  const day = String(dateObj.getDate()).padStart(2, '0');
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const year = dateObj.getFullYear();

  return `${day}/${month}/${year}`;
}

/**
 * Formats a date for HTML date input (YYYY-MM-DD format)
 * 
 * @param date - Date object, ISO string, or date string
 * @returns Formatted date string for input (e.g., "2024-01-20")
 * 
 * @example
 * formatDateInput("2024-01-20T10:00:00.000Z") // "2024-01-20"
 * formatDateInput(new Date()) // "2024-01-20"
 */
export function formatDateInput(date: string | Date): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;

  if (!(dateObj instanceof Date) || isNaN(dateObj.getTime())) {
    return '';
  }

  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const day = String(dateObj.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

/**
 * Converts a date input string (YYYY-MM-DD) to ISO format for API
 * 
 * @param dateString - Date string in YYYY-MM-DD format
 * @returns ISO string (e.g., "2024-01-20T00:00:00.000Z")
 * 
 * @example
 * dateInputToISO("2024-01-20") // "2024-01-20T00:00:00.000Z"
 */
export function dateInputToISO(dateString: string): string {
  if (!dateString) {
    return '';
  }

  const date = new Date(dateString);
  if (!(date instanceof Date) || isNaN(date.getTime())) {
    return '';
  }

  return date.toISOString();
}

/**
 * Converts an ISO date string to a Date object
 * 
 * @param isoString - ISO date string
 * @returns Date object or null if invalid
 * 
 * @example
 * isoToDate("2024-01-20T10:00:00.000Z") // Date object
 */
export function isoToDate(isoString: string): Date | null {
  if (!isoString) {
    return null;
  }

  const date = new Date(isoString);
  if (!(date instanceof Date) || isNaN(date.getTime())) {
    return null;
  }

  return date;
}

/**
 * Validates if a date string is valid
 * 
 * @param dateString - Date string to validate
 * @returns true if valid, false otherwise
 * 
 * @example
 * isValidDate("2024-01-20") // true
 * isValidDate("invalid") // false
 */
export function isValidDate(dateString: string): boolean {
  if (!dateString) {
    return false;
  }

  const date = new Date(dateString);
  return date instanceof Date && !isNaN(date.getTime());
}

/**
 * Validates if a date is in the correct format for HTML date input (YYYY-MM-DD)
 * 
 * @param dateString - Date string to validate
 * @returns true if valid YYYY-MM-DD format, false otherwise
 * 
 * @example
 * isValidDateInput("2024-01-20") // true
 * isValidDateInput("20/01/2024") // false
 */
export function isValidDateInput(dateString: string): boolean {
  if (!dateString) {
    return false;
  }

  // Check format YYYY-MM-DD
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(dateString)) {
    return false;
  }

  return isValidDate(dateString);
}

/**
 * Gets today's date in YYYY-MM-DD format (for date input default)
 * 
 * @returns Today's date as YYYY-MM-DD string
 * 
 * @example
 * getTodayDateInput() // "2024-01-20"
 */
export function getTodayDateInput(): string {
  return formatDateInput(new Date());
}

