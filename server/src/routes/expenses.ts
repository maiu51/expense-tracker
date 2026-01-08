import { Router } from 'express';
import * as expenseController from '../controllers/expenseController';

const router = Router();

// GET /api/expenses - Get all expenses
router.get('/', expenseController.getExpenses);

// GET /api/expenses/:id - Get expense by ID
router.get('/:id', expenseController.getExpenseById);

// POST /api/expenses - Create a new expense
router.post('/', expenseController.createExpense);

// PATCH /api/expenses/:id - Update an expense
router.patch('/:id', expenseController.updateExpense);

// DELETE /api/expenses/:id - Soft delete an expense
router.delete('/:id', expenseController.deleteExpense);

export default router;

