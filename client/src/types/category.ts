/**
 * Category interface matching the API response format
 */
export interface Category {
  /** Unique identifier (UUID) */
  id: string;
  /** Category name (Hebrew or custom) */
  name: string;
  /** Whether this is a default category (cannot be edited/deleted) */
  isDefault: boolean;
}

/**
 * Data structure for creating a new category
 */
export interface CreateCategoryData {
  /** Category name (non-empty, max 50 characters) */
  name: string;
}

/**
 * Data structure for updating a category
 */
export interface UpdateCategoryData {
  /** Category name (non-empty, max 50 characters) */
  name: string;
}

