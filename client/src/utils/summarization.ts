import type { Expense, Category } from '../types';

/**
 * Category total summary
 */
export interface CategoryTotal {
  /** Category ID */
  categoryId: string;
  /** Category name */
  categoryName: string;
  /** Total amount for this category */
  total: number;
}

/**
 * Calculates total spending per category
 * Excludes soft-deleted expenses
 * 
 * @param expenses - Array of expenses (already filtered to exclude soft-deleted)
 * @param categories - Array of categories for name lookup
 * @returns Array of category totals
 * 
 * @example
 * calculateTotalByCategory(expenses, categories)
 * // [{ categoryId: "uuid", categoryName: "אוכל", total: 1500.50 }, ...]
 */
export function calculateTotalByCategory(
  expenses: Expense[],
  categories: Category[]
): CategoryTotal[] {
  // Filter out soft-deleted expenses (double-check, though backend should already filter)
  const activeExpenses = expenses.filter(
    (expense) => expense.deletedAt === null
  );

  // Create a map for quick category lookup
  const categoryMap = new Map<string, string>();
  categories.forEach((category) => {
    categoryMap.set(category.id, category.name);
  });

  // Calculate totals by category
  const totalsMap = new Map<string, number>();

  activeExpenses.forEach((expense) => {
    const amount = parseFloat(expense.amount) || 0;
    const currentTotal = totalsMap.get(expense.categoryId) || 0;
    totalsMap.set(expense.categoryId, currentTotal + amount);
  });

  // Convert to array and include category names
  const categoryTotals: CategoryTotal[] = [];

  // Include all categories (even if they have no expenses)
  categories.forEach((category) => {
    const total = totalsMap.get(category.id) || 0;
    categoryTotals.push({
      categoryId: category.id,
      categoryName: category.name,
      total,
    });
  });

  // Sort by total descending, then by name
  return categoryTotals.sort((a, b) => {
    if (b.total !== a.total) {
      return b.total - a.total;
    }
    return a.categoryName.localeCompare(b.categoryName);
  });
}

/**
 * Calculates grand total of all expenses
 * Excludes soft-deleted expenses
 * 
 * @param expenses - Array of expenses (already filtered to exclude soft-deleted)
 * @returns Grand total amount
 * 
 * @example
 * calculateGrandTotal(expenses) // 5000.75
 */
export function calculateGrandTotal(expenses: Expense[]): number {
  // Filter out soft-deleted expenses (double-check, though backend should already filter)
  const activeExpenses = expenses.filter(
    (expense) => expense.deletedAt === null
  );

  return activeExpenses.reduce((total, expense) => {
    const amount = parseFloat(expense.amount) || 0;
    return total + amount;
  }, 0);
}

/**
 * Calculates total for a specific category
 * Excludes soft-deleted expenses
 * 
 * @param expenses - Array of expenses
 * @param categoryId - Category ID to calculate total for
 * @returns Total amount for the category
 * 
 * @example
 * calculateCategoryTotal(expenses, "category-uuid-123") // 1500.50
 */
export function calculateCategoryTotal(
  expenses: Expense[],
  categoryId: string
): number {
  // Filter out soft-deleted expenses
  const activeExpenses = expenses.filter(
    (expense) => expense.deletedAt === null && expense.categoryId === categoryId
  );

  return activeExpenses.reduce((total, expense) => {
    const amount = parseFloat(expense.amount) || 0;
    return total + amount;
  }, 0);
}

