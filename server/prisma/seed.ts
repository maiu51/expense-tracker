/// <reference types="node" />
import { PrismaClient } from '@prisma/client';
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

async function main() {
  console.log('Starting database seed...');

  // Seed default categories
  for (const categoryName of DEFAULT_CATEGORIES) {
    const category = await prisma.category.upsert({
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
    console.log(`✓ Category "${categoryName}" ensured (id: ${category.id})`);
  }

  console.log('Database seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

