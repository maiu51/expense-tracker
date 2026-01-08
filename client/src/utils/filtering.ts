import type { Expense } from '../types';

/**
 * Filter options for expenses
 */
export interface ExpenseFilters {
  /** Start date for date range filter (ISO string or Date) */
  startDate?: string | Date | null;
  /** End date for date range filter (ISO string or Date) */
  endDate?: string | Date | null;
  /** Category ID to filter by */
  categoryId?: string | null;
}

/**
 * Filters expenses by date range
 * 
 * @param expenses - Array of expenses to filter
 * @param startDate - Start date (inclusive) - ISO string, Date, or null
 * @param endDate - End date (inclusive) - ISO string, Date, or null
 * @returns Filtered array of expenses
 * 
 * @example
 * filterByDateRange(expenses, "2024-01-01", "2024-01-31")
 */
export function filterByDateRange(
  expenses: Expense[],
  startDate?: string | Date | null,
  endDate?: string | Date | null
): Expense[] {
  if (!startDate && !endDate) {
    return expenses;
  }

  const start = startDate
    ? new Date(startDate).setHours(0, 0, 0, 0)
    : null;
  const end = endDate
    ? new Date(endDate).setHours(23, 59, 59, 999)
    : null;

  return expenses.filter((expense) => {
    const expenseDate = new Date(expense.date).getTime();

    if (start !== null && expenseDate < start) {
      return false;
    }

    if (end !== null && expenseDate > end) {
      return false;
    }

    return true;
  });
}

/**
 * Filters expenses by category
 * 
 * @param expenses - Array of expenses to filter
 * @param categoryId - Category ID to filter by, or null/undefined to show all
 * @returns Filtered array of expenses
 * 
 * @example
 * filterByCategory(expenses, "category-uuid-123")
 */
export function filterByCategory(
  expenses: Expense[],
  categoryId?: string | null
): Expense[] {
  if (!categoryId) {
    return expenses;
  }

  return expenses.filter((expense) => expense.categoryId === categoryId);
}

/**
 * Filters expenses using multiple filter criteria
 * 
 * @param expenses - Array of expenses to filter
 * @param filters - Filter options object
 * @returns Filtered array of expenses
 * 
 * @example
 * filterExpenses(expenses, {
 *   startDate: "2024-01-01",
 *   endDate: "2024-01-31",
 *   categoryId: "category-uuid-123"
 * })
 */
export function filterExpenses(
  expenses: Expense[],
  filters: ExpenseFilters
): Expense[] {
  let filtered = [...expenses];

  // Apply date range filter
  if (filters.startDate || filters.endDate) {
    filtered = filterByDateRange(
      filtered,
      filters.startDate,
      filters.endDate
    );
  }

  // Apply category filter
  if (filters.categoryId) {
    filtered = filterByCategory(filtered, filters.categoryId);
  }

  return filtered;
}

