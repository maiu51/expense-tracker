import { PrismaClient, Category } from '@prisma/client';
import { randomUUID } from 'crypto';

const prisma = new PrismaClient();

// Default Hebrew categories
const DEFAULT_CATEGORIES = [
  'אוכל',        // Food
  'תחבורה',      // Transportation
  'בילויים',     // Entertainment
  'קניות',       // Shopping
  'חשבונות',     // Bills
  'אחר',         // Other
];

/**
 * Validates category name (non-empty, trimmed, max 50 characters)
 */
function validateCategoryName(name: string): string {
  const trimmed = name.trim();
  
  if (trimmed.length === 0) {
    throw new Error('Category name cannot be empty');
  }
  
  if (trimmed.length > 50) {
    throw new Error('Category name cannot exceed 50 characters');
  }
  
  return trimmed;
}

/**
 * Gets all categories ordered by name
 * 
 * @returns Array of categories sorted alphabetically by name
 */
export async function getAllCategories(): Promise<Category[]> {
  const categories = await prisma.category.findMany({
    orderBy: {
      name: 'asc',
    },
  });
  
  return categories;
}

/**
 * Gets category by ID
 * 
 * @param id - Category UUID
 * @returns The category if found, null otherwise
 */
export async function getCategoryById(id: string): Promise<Category | null> {
  const category = await prisma.category.findUnique({
    where: { id },
  });
  
  return category;
}

/**
 * Creates a new category with validation
 * 
 * @param name - Category name (will be trimmed, max 50 characters)
 * @returns The created category record
 * @throws {Error} If name is empty or exceeds 50 characters
 * @throws {Error} If category with same name already exists
 */
export async function createCategory(name: string): Promise<Category> {
  // Validate name
  const trimmedName = validateCategoryName(name);
  
  // Check if category with same name already exists
  const existing = await prisma.category.findUnique({
    where: { name: trimmedName },
  });
  
  if (existing) {
    throw new Error(`Category with name "${trimmedName}" already exists`);
  }
  
  // Generate UUID for id
  const id = randomUUID();
  
  // Create category
  const category = await prisma.category.create({
    data: {
      id,
      name: trimmedName,
      isDefault: false,
    },
  });
  
  return category;
}

/**
 * Updates a category name
 * 
 * @param id - Category UUID
 * @param name - New category name (will be trimmed, max 50 characters)
 * @returns The updated category record
 * @throws {Error} If category with id does not exist
 * @throws {Error} If category is a default category (default categories cannot be updated)
 * @throws {Error} If name is empty or exceeds 50 characters
 * @throws {Error} If another category with same name already exists
 */
export async function updateCategory(id: string, name: string): Promise<Category> {
  // Check if category exists
  const existing = await getCategoryById(id);
  if (!existing) {
    throw new Error(`Category with id ${id} not found`);
  }
  
  // Can't update default categories
  if (existing.isDefault) {
    throw new Error('Cannot update default categories');
  }
  
  // Validate name
  const trimmedName = validateCategoryName(name);
  
  // Check if another category with same name exists
  const duplicate = await prisma.category.findUnique({
    where: { name: trimmedName },
  });
  
  if (duplicate && duplicate.id !== id) {
    throw new Error(`Category with name "${trimmedName}" already exists`);
  }
  
  // Update category
  const category = await prisma.category.update({
    where: { id },
    data: {
      name: trimmedName,
    },
  });
  
  return category;
}

/**
 * Deletes a category (hard delete)
 * 
 * @param id - Category UUID
 * @throws {Error} If category with id does not exist
 * @throws {Error} If category is a default category (default categories cannot be deleted)
 * @throws {Error} If category has active (non-deleted) expenses
 */
export async function deleteCategory(id: string): Promise<void> {
  // Check if category exists
  const existing = await getCategoryById(id);
  if (!existing) {
    throw new Error(`Category with id ${id} not found`);
  }
  
  // Can't delete default categories
  if (existing.isDefault) {
    throw new Error('Cannot delete default categories');
  }
  
  // Check if category has active expenses
  const activeExpenses = await prisma.expense.count({
    where: {
      categoryId: id,
      deletedAt: null,
    },
  });
  
  if (activeExpenses > 0) {
    throw new Error(`Cannot delete category with ${activeExpenses} active expense(s)`);
  }
  
  // Delete category
  await prisma.category.delete({
    where: { id },
  });
}

/**
 * Ensures all default categories exist, creates missing ones
 * Should be called on server startup to guarantee default categories are available
 * Uses upsert to avoid duplicates and ensure isDefault flag is set correctly
 * 
 * Default categories: אוכל (Food), תחבורה (Transportation), בילויים (Entertainment),
 * קניות (Shopping), חשבונות (Bills), אחר (Other)
 * 
 * @throws {Error} If database operation fails
 */
export async function ensureDefaultCategories(): Promise<void> {
  for (const categoryName of DEFAULT_CATEGORIES) {
    await prisma.category.upsert({
      where: { name: categoryName },
      update: {
        // Ensure isDefault is set to true if it was somehow changed
        isDefault: true,
      },
      create: {
        id: randomUUID(),
        name: categoryName,
        isDefault: true,
      },
    });
  }
}

