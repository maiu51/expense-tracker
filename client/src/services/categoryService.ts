import { apiClient, ApiError } from './apiClient';
import type {
  Category,
  CreateCategoryData,
  UpdateCategoryData,
} from '../types';

/**
 * Get all categories
 * 
 * @returns Array of categories
 * @throws {ApiError} If the request fails
 */
export async function getCategories(): Promise<Category[]> {
  return apiClient<Category[]>('/api/categories', {
    method: 'GET',
  });
}

/**
 * Get category by ID
 * 
 * @param id - Category UUID
 * @returns Category object
 * @throws {ApiError} If category not found (404) or request fails
 */
export async function getCategoryById(id: string): Promise<Category> {
  return apiClient<Category>(`/api/categories/${id}`, {
    method: 'GET',
  });
}

/**
 * Create a new category
 * 
 * @param data - Category data
 * @returns Created category object
 * @throws {ApiError} If validation fails (400) or request fails
 */
export async function createCategory(
  data: CreateCategoryData
): Promise<Category> {
  return apiClient<Category>('/api/categories', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/**
 * Update a category
 * 
 * @param id - Category UUID
 * @param data - Category data to update
 * @returns Updated category object
 * @throws {ApiError} If category not found (404), validation fails (400), or request fails
 */
export async function updateCategory(
  id: string,
  data: UpdateCategoryData
): Promise<Category> {
  return apiClient<Category>(`/api/categories/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}

/**
 * Delete a category
 * 
 * @param id - Category UUID
 * @returns Success message
 * @throws {ApiError} If category not found (404), validation fails (400), or request fails
 */
export async function deleteCategory(id: string): Promise<{ message: string }> {
  return apiClient<{ message: string }>(`/api/categories/${id}`, {
    method: 'DELETE',
  });
}

// Re-export ApiError for convenience
export { ApiError };

