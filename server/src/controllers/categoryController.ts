import { Request, Response, NextFunction } from 'express';
import * as categoryService from '../services/categoryService';

interface ErrorWithStatusCode extends Error {
  statusCode?: number;
}

/**
 * GET /api/categories
 * Get all categories
 */
export async function getCategories(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const categories = await categoryService.getAllCategories();
    res.status(200).json(categories);
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/categories/:id
 * Get category by ID
 */
export async function getCategoryById(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { id } = req.params;
    const category = await categoryService.getCategoryById(id);
    
    if (!category) {
      const error: ErrorWithStatusCode = new Error(`Category with id ${id} not found`);
      error.statusCode = 404;
      throw error;
    }
    
    res.status(200).json(category);
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/categories
 * Create a new category
 */
export async function createCategory(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { name } = req.body;
    
    // Validate required field
    if (name === undefined || name === null) {
      const error: ErrorWithStatusCode = new Error('Missing required field: name');
      error.statusCode = 400;
      throw error;
    }
    
    const category = await categoryService.createCategory(name);
    res.status(201).json(category);
  } catch (error) {
    next(error);
  }
}

/**
 * PATCH /api/categories/:id
 * Update a category
 */
export async function updateCategory(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { id } = req.params;
    const { name } = req.body;
    
    // Validate required field
    if (name === undefined || name === null) {
      const error: ErrorWithStatusCode = new Error('Missing required field: name');
      error.statusCode = 400;
      throw error;
    }
    
    const category = await categoryService.updateCategory(id, name);
    res.status(200).json(category);
  } catch (error) {
    next(error);
  }
}

/**
 * DELETE /api/categories/:id
 * Delete a category
 */
export async function deleteCategory(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { id } = req.params;
    await categoryService.deleteCategory(id);
    res.status(200).json({ message: 'Category deleted successfully' });
  } catch (error) {
    next(error);
  }
}

