/**
 * Currency formatting utilities for ILS (Israeli Shekel)
 */

/**
 * Formats a number as ILS currency
 * 
 * @param amount - Amount to format (number or string from API)
 * @returns Formatted currency string (e.g., "₪ 1,234.56")
 * 
 * @example
 * formatCurrency(1234.56) // "₪ 1,234.56"
 * formatCurrency(0) // "₪ 0.00"
 * formatCurrency("150.5") // "₪ 150.50"
 */
export function formatCurrency(amount: number | string): string {
  // Convert string to number if needed (API returns amount as string)
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;

  // Handle invalid numbers
  if (isNaN(numAmount) || !isFinite(numAmount)) {
    return '₪ 0.00';
  }

  // Format with thousand separators and 2 decimal places
  // Using toLocaleString for proper formatting
  const formatted = numAmount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return `₪ ${formatted}`;
}

/**
 * Parses a currency string back to a number
 * Useful for form inputs that display formatted currency
 * 
 * @param currencyString - Formatted currency string (e.g., "₪ 1,234.56")
 * @returns Parsed number or NaN if invalid
 * 
 * @example
 * parseCurrency("₪ 1,234.56") // 1234.56
 * parseCurrency("₪ 0.00") // 0
 */
export function parseCurrency(currencyString: string): number {
  // Remove currency symbol and thousand separators
  const cleaned = currencyString.replace(/[₪,\s]/g, '');
  return parseFloat(cleaned);
}

