import { createContext, useContext, useState, useCallback } from 'react';
import type { ReactNode } from 'react';
import type {
  Expense,
  Category,
  CreateExpenseData,
  UpdateExpenseData,
  CreateCategoryData,
  UpdateCategoryData,
} from '../types';
import * as expenseService from '../services/expenseService';
import * as categoryService from '../services/categoryService';
import { ApiError } from '../services/apiClient';

/**
 * Context value interface
 */
interface ExpenseContextValue {
  // State
  expenses: Expense[];
  categories: Category[];
  loading: boolean;
  error: string | null;

  // Expense functions
  fetchExpenses: () => Promise<void>;
  createExpense: (data: CreateExpenseData) => Promise<Expense>;
  updateExpense: (id: string, data: UpdateExpenseData) => Promise<Expense>;
  deleteExpense: (id: string) => Promise<void>;

  // Category functions
  fetchCategories: () => Promise<void>;
  createCategory: (data: CreateCategoryData) => Promise<Category>;
  updateCategory: (id: string, data: UpdateCategoryData) => Promise<Category>;
  deleteCategory: (id: string) => Promise<void>;

  // Utility functions
  clearError: () => void;
}

/**
 * Create context with undefined default (will be provided by Provider)
 */
const ExpenseContext = createContext<ExpenseContextValue | undefined>(undefined);

/**
 * ExpenseContext Provider component
 */
interface ExpenseContextProviderProps {
  children: ReactNode;
}

export function ExpenseContextProvider({
  children,
}: ExpenseContextProviderProps) {
  // State
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Clear error state
   */
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  /**
   * Fetch all expenses
   */
  const fetchExpenses = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await expenseService.getExpenses();
      setExpenses(data);
    } catch (err) {
      const errorMessage =
        err instanceof ApiError
          ? err.message
          : err instanceof Error
            ? err.message
            : 'Failed to fetch expenses';
      setError(errorMessage);
      console.error('Error fetching expenses:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Create a new expense
   */
  const createExpense = useCallback(
    async (data: CreateExpenseData): Promise<Expense> => {
      setLoading(true);
      setError(null);
      try {
        const newExpense = await expenseService.createExpense(data);
        setExpenses((prev) => [newExpense, ...prev]);
        return newExpense;
      } catch (err) {
        const errorMessage =
          err instanceof ApiError
            ? err.message
            : err instanceof Error
              ? err.message
              : 'Failed to create expense';
        setError(errorMessage);
        console.error('Error creating expense:', err);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  /**
   * Update an expense
   */
  const updateExpense = useCallback(
    async (id: string, data: UpdateExpenseData): Promise<Expense> => {
      setLoading(true);
      setError(null);
      try {
        const updatedExpense = await expenseService.updateExpense(id, data);
        setExpenses((prev) =>
          prev.map((exp) => (exp.id === id ? updatedExpense : exp))
        );
        return updatedExpense;
      } catch (err) {
        const errorMessage =
          err instanceof ApiError
            ? err.message
            : err instanceof Error
              ? err.message
              : 'Failed to update expense';
        setError(errorMessage);
        console.error('Error updating expense:', err);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  /**
   * Delete (soft delete) an expense
   */
  const deleteExpense = useCallback(async (id: string): Promise<void> => {
    setLoading(true);
    setError(null);
    try {
      await expenseService.deleteExpense(id);
      // Remove from state (soft delete - backend already filters, but update UI immediately)
      setExpenses((prev) => prev.filter((exp) => exp.id !== id));
    } catch (err) {
      const errorMessage =
        err instanceof ApiError
          ? err.message
          : err instanceof Error
            ? err.message
            : 'Failed to delete expense';
      setError(errorMessage);
      console.error('Error deleting expense:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Fetch all categories
   */
  const fetchCategories = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await categoryService.getCategories();
      setCategories(data);
    } catch (err) {
      const errorMessage =
        err instanceof ApiError
          ? err.message
          : err instanceof Error
            ? err.message
            : 'Failed to fetch categories';
      setError(errorMessage);
      console.error('Error fetching categories:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Create a new category
   */
  const createCategory = useCallback(
    async (data: CreateCategoryData): Promise<Category> => {
      setLoading(true);
      setError(null);
      try {
        const newCategory = await categoryService.createCategory(data);
        setCategories((prev) => [...prev, newCategory].sort((a, b) => a.name.localeCompare(b.name)));
        return newCategory;
      } catch (err) {
        const errorMessage =
          err instanceof ApiError
            ? err.message
            : err instanceof Error
              ? err.message
              : 'Failed to create category';
        setError(errorMessage);
        console.error('Error creating category:', err);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  /**
   * Update a category
   */
  const updateCategory = useCallback(
    async (id: string, data: UpdateCategoryData): Promise<Category> => {
      setLoading(true);
      setError(null);
      try {
        const updatedCategory = await categoryService.updateCategory(id, data);
        setCategories((prev) =>
          prev
            .map((cat) => (cat.id === id ? updatedCategory : cat))
            .sort((a, b) => a.name.localeCompare(b.name))
        );
        return updatedCategory;
      } catch (err) {
        const errorMessage =
          err instanceof ApiError
            ? err.message
            : err instanceof Error
              ? err.message
              : 'Failed to update category';
        setError(errorMessage);
        console.error('Error updating category:', err);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  /**
   * Delete a category
   */
  const deleteCategory = useCallback(async (id: string): Promise<void> => {
    setLoading(true);
    setError(null);
    try {
      await categoryService.deleteCategory(id);
      setCategories((prev) => prev.filter((cat) => cat.id !== id));
    } catch (err) {
      const errorMessage =
        err instanceof ApiError
          ? err.message
          : err instanceof Error
            ? err.message
            : 'Failed to delete category';
      setError(errorMessage);
      console.error('Error deleting category:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const value: ExpenseContextValue = {
    // State
    expenses,
    categories,
    loading,
    error,

    // Expense functions
    fetchExpenses,
    createExpense,
    updateExpense,
    deleteExpense,

    // Category functions
    fetchCategories,
    createCategory,
    updateCategory,
    deleteCategory,

    // Utility functions
    clearError,
  };

  return (
    <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>
  );
}

/**
 * Hook to access ExpenseContext
 * Throws error if used outside Provider
 */
// eslint-disable-next-line react-refresh/only-export-components
export function useExpenseContext(): ExpenseContextValue {
  const context = useContext(ExpenseContext);
  if (context === undefined) {
    throw new Error(
      'useExpenseContext must be used within an ExpenseContextProvider'
    );
  }
  return context;
}

