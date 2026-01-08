import { useExpenseContext } from '../context/ExpenseContext';

/**
 * Custom hook to access category-related state and functions
 * 
 * @returns Category state and functions from ExpenseContext
 * 
 * @example
 * const { categories, loading, fetchCategories, createCategory } = useCategories();
 */
export function useCategories() {
  const context = useExpenseContext();

  return {
    // State
    categories: context.categories,
    loading: context.loading,
    error: context.error,

    // Functions
    fetchCategories: context.fetchCategories,
    createCategory: context.createCategory,
    updateCategory: context.updateCategory,
    deleteCategory: context.deleteCategory,

    // Utility
    clearError: context.clearError,
  };
}

