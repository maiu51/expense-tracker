import { useExpenseContext } from '../context/ExpenseContext';

/**
 * Custom hook to access expense-related state and functions
 * 
 * @returns Expense state and functions from ExpenseContext
 * 
 * @example
 * const { expenses, loading, fetchExpenses, createExpense } = useExpenses();
 */
export function useExpenses() {
  const context = useExpenseContext();

  return {
    // State
    expenses: context.expenses,
    loading: context.loading,
    error: context.error,

    // Functions
    fetchExpenses: context.fetchExpenses,
    createExpense: context.createExpense,
    updateExpense: context.updateExpense,
    deleteExpense: context.deleteExpense,

    // Utility
    clearError: context.clearError,
  };
}

