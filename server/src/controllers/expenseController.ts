import { Request, Response, NextFunction } from 'express';
import * as expenseService from '../services/expenseService';
import { CreateExpenseData, UpdateExpenseData } from '../services/expenseService';

interface ErrorWithStatusCode extends Error {
  statusCode?: number;
}

/**
 * GET /api/expenses
 * Get all expenses (excluding soft-deleted)
 */
export async function getExpenses(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const expenses = await expenseService.getAllExpenses();
    res.status(200).json(expenses);
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/expenses/:id
 * Get expense by ID (excluding soft-deleted)
 */
export async function getExpenseById(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { id } = req.params;
    const expense = await expenseService.getExpenseById(id);
    
    if (!expense) {
      const error: ErrorWithStatusCode = new Error(`Expense with id ${id} not found`);
      error.statusCode = 404;
      throw error;
    }
    
    res.status(200).json(expense);
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/expenses
 * Create a new expense
 */
export async function createExpense(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { amount, categoryId, date, note } = req.body;
    
    // Validate required fields
    if (amount === undefined || categoryId === undefined || date === undefined) {
      const error: ErrorWithStatusCode = new Error('Missing required fields: amount, categoryId, date');
      error.statusCode = 400;
      throw error;
    }
    
    const expenseData: CreateExpenseData = {
      amount,
      categoryId,
      date,
      note,
    };
    
    const expense = await expenseService.createExpense(expenseData);
    res.status(201).json(expense);
  } catch (error) {
    next(error);
  }
}

/**
 * PATCH /api/expenses/:id
 * Update an expense
 */
export async function updateExpense(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { id } = req.params;
    const { amount, categoryId, date, note } = req.body;
    
    const updateData: UpdateExpenseData = {};
    if (amount !== undefined) updateData.amount = amount;
    if (categoryId !== undefined) updateData.categoryId = categoryId;
    if (date !== undefined) updateData.date = date;
    if (note !== undefined) updateData.note = note;
    
    const expense = await expenseService.updateExpense(id, updateData);
    res.status(200).json(expense);
  } catch (error) {
    next(error);
  }
}

/**
 * DELETE /api/expenses/:id
 * Soft delete an expense
 */
export async function deleteExpense(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { id } = req.params;
    await expenseService.softDeleteExpense(id);
    res.status(200).json({ message: 'Expense deleted successfully' });
  } catch (error) {
    next(error);
  }
}

