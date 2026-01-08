import { apiClient, ApiError } from './apiClient';
import type {
  Expense,
  CreateExpenseData,
  UpdateExpenseData,
} from '../types';

/**
 * Get all expenses (excluding soft-deleted)
 * 
 * @returns Array of expenses
 * @throws {ApiError} If the request fails
 */
export async function getExpenses(): Promise<Expense[]> {
  return apiClient<Expense[]>('/api/expenses', {
    method: 'GET',
  });
}

/**
 * Get expense by ID (excluding soft-deleted)
 * 
 * @param id - Expense UUID
 * @returns Expense object
 * @throws {ApiError} If expense not found (404) or request fails
 */
export async function getExpenseById(id: string): Promise<Expense> {
  return apiClient<Expense>(`/api/expenses/${id}`, {
    method: 'GET',
  });
}

/**
 * Create a new expense
 * 
 * @param data - Expense data
 * @returns Created expense object
 * @throws {ApiError} If validation fails (400) or request fails
 */
export async function createExpense(
  data: CreateExpenseData
): Promise<Expense> {
  // Convert Date object to ISO string if needed
  const requestData = {
    ...data,
    date: data.date instanceof Date ? data.date.toISOString() : data.date,
  };

  return apiClient<Expense>('/api/expenses', {
    method: 'POST',
    body: JSON.stringify(requestData),
  });
}

/**
 * Update an expense
 * 
 * @param id - Expense UUID
 * @param data - Partial expense data to update
 * @returns Updated expense object
 * @throws {ApiError} If expense not found (404), validation fails (400), or request fails
 */
export async function updateExpense(
  id: string,
  data: UpdateExpenseData
): Promise<Expense> {
  // Convert Date object to ISO string if needed
  const requestData: Record<string, unknown> = { ...data };
  if (requestData.date instanceof Date) {
    requestData.date = requestData.date.toISOString();
  }

  return apiClient<Expense>(`/api/expenses/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(requestData),
  });
}

/**
 * Soft delete an expense
 * 
 * @param id - Expense UUID
 * @returns Success message
 * @throws {ApiError} If expense not found (404) or request fails
 */
export async function deleteExpense(id: string): Promise<{ message: string }> {
  return apiClient<{ message: string }>(`/api/expenses/${id}`, {
    method: 'DELETE',
  });
}

// Re-export ApiError for convenience
export { ApiError };

