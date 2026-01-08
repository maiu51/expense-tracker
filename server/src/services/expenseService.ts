import { PrismaClient, Expense, Prisma } from '@prisma/client';
import { randomUUID } from 'crypto';

const prisma = new PrismaClient();

export interface CreateExpenseData {
  amount: number;
  categoryId: string;
  date: string | Date;
  note?: string;
}

export interface UpdateExpenseData {
  amount?: number;
  categoryId?: string;
  date?: string | Date;
  note?: string;
}

/**
 * Validates that amount is a positive number
 */
function validateAmount(amount: number): void {
  if (typeof amount !== 'number' || isNaN(amount) || amount <= 0) {
    throw new Error('Amount must be a positive number');
  }
}

/**
 * Validates that date is a valid Date or ISO string
 */
function validateDate(date: string | Date): Date {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  if (!(dateObj instanceof Date) || isNaN(dateObj.getTime())) {
    throw new Error('Date must be a valid Date or ISO string');
  }
  
  return dateObj;
}

/**
 * Validates that category exists in database
 */
async function validateCategoryExists(categoryId: string): Promise<void> {
  const category = await prisma.category.findUnique({
    where: { id: categoryId },
  });
  
  if (!category) {
    throw new Error(`Category with id ${categoryId} not found`);
  }
}

/**
 * Creates a new expense with validation
 * 
 * @param data - Expense data including amount, categoryId, date, and optional note
 * @returns The created expense record
 * @throws {Error} If amount is not a positive number
 * @throws {Error} If date is invalid
 * @throws {Error} If categoryId does not exist in database
 */
export async function createExpense(data: CreateExpenseData): Promise<Expense> {
  // Validate amount
  validateAmount(data.amount);
  
  // Validate date
  const date = validateDate(data.date);
  
  // Validate category exists
  await validateCategoryExists(data.categoryId);
  
  // Generate UUID for id
  const id = randomUUID();
  
  // Create expense
  const expense = await prisma.expense.create({
    data: {
      id,
      amount: data.amount,
      categoryId: data.categoryId,
      date,
      note: data.note,
    },
  });
  
  return expense;
}

/**
 * Gets all expenses excluding soft-deleted items
 * 
 * @returns Array of expenses ordered by date (newest first)
 */
export async function getAllExpenses(): Promise<Expense[]> {
  const expenses = await prisma.expense.findMany({
    where: {
      deletedAt: null,
    },
    orderBy: {
      date: 'desc',
    },
  });
  
  return expenses;
}

/**
 * Gets expense by ID excluding soft-deleted items
 * 
 * @param id - Expense UUID
 * @returns The expense if found and not soft-deleted, null otherwise
 */
export async function getExpenseById(id: string): Promise<Expense | null> {
  const expense = await prisma.expense.findFirst({
    where: {
      id,
      deletedAt: null,
    },
  });
  
  return expense;
}

/**
 * Updates an expense with partial data
 * 
 * @param id - Expense UUID
 * @param data - Partial expense data to update (all fields optional)
 * @returns The updated expense record
 * @throws {Error} If expense with id does not exist or is soft-deleted
 * @throws {Error} If amount is provided and not a positive number
 * @throws {Error} If date is provided and invalid
 * @throws {Error} If categoryId is provided and does not exist
 */
export async function updateExpense(
  id: string,
  data: UpdateExpenseData
): Promise<Expense> {
  // Check if expense exists and is not soft-deleted
  const existingExpense = await getExpenseById(id);
  if (!existingExpense) {
    throw new Error(`Expense with id ${id} not found`);
  }
  
  // Validate amount if provided
  if (data.amount !== undefined) {
    validateAmount(data.amount);
  }
  
  // Validate date if provided
  let date: Date | undefined;
  if (data.date !== undefined) {
    date = validateDate(data.date);
  }
  
  // Validate category exists if provided
  if (data.categoryId !== undefined) {
    await validateCategoryExists(data.categoryId);
  }
  
  // Build update data using UncheckedUpdateInput to allow foreign key updates
  const updateData: Prisma.ExpenseUncheckedUpdateInput = {};
  if (data.amount !== undefined) {
    updateData.amount = data.amount;
  }
  if (date !== undefined) {
    updateData.date = date;
  }
  if (data.categoryId !== undefined) {
    updateData.categoryId = data.categoryId;
  }
  if (data.note !== undefined) {
    updateData.note = data.note;
  }
  
  // Update expense
  const expense = await prisma.expense.update({
    where: { id },
    data: updateData,
  });
  
  return expense;
}

/**
 * Soft deletes an expense by setting deletedAt to current timestamp
 * Soft-deleted expenses are excluded from getAllExpenses() and getExpenseById()
 * 
 * @param id - Expense UUID
 * @returns The updated expense record with deletedAt set
 * @throws {Error} If expense with id does not exist or is already soft-deleted
 */
export async function softDeleteExpense(id: string): Promise<Expense> {
  // Check if expense exists and is not already soft-deleted
  const existingExpense = await getExpenseById(id);
  if (!existingExpense) {
    throw new Error(`Expense with id ${id} not found`);
  }
  
  // Soft delete by setting deletedAt
  const expense = await prisma.expense.update({
    where: { id },
    data: {
      deletedAt: new Date(),
    },
  });
  
  return expense;
}

