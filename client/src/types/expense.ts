/**
 * Expense interface matching the API response format
 * 
 * Note: amount is returned as a string from the API (Prisma Decimal type)
 * but can be converted to number for calculations
 */
export interface Expense {
  /** Unique identifier (UUID) */
  id: string;
  /** Expense amount as string (from Prisma Decimal type) */
  amount: string;
  /** Category ID (UUID) */
  categoryId: string;
  /** Date in ISO 8601 format (e.g., "2024-01-20T10:00:00.000Z") */
  date: string;
  /** Optional note/description */
  note: string | null;
  /** Soft delete timestamp (null if not deleted) */
  deletedAt: string | null;
}

/**
 * Data structure for creating a new expense
 */
export interface CreateExpenseData {
  /** Expense amount (positive number) */
  amount: number;
  /** Category ID (UUID) */
  categoryId: string;
  /** Date as ISO string or Date object */
  date: string | Date;
  /** Optional note/description */
  note?: string;
}

/**
 * Data structure for updating an expense (all fields optional)
 */
export interface UpdateExpenseData {
  /** Expense amount (positive number) */
  amount?: number;
  /** Category ID (UUID) */
  categoryId?: string;
  /** Date as ISO string or Date object */
  date?: string | Date;
  /** Optional note/description */
  note?: string;
}

