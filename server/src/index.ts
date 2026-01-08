import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { ensureDefaultCategories } from './services/categoryService';
import expenseRoutes from './routes/expenses';
import categoryRoutes from './routes/categories';
import { errorHandler } from './middleware/errorHandler';

const app = express();
const PORT = process.env.PORT || 5001;

// CORS middleware
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173' }));

// JSON body parser middleware
app.use(express.json());

// Register routes with /api prefix
app.use('/api/expenses', expenseRoutes);
app.use('/api/categories', categoryRoutes);

// Error handling middleware (must be registered after all routes)
app.use(errorHandler);

// Initialize server and ensure default categories exist
async function startServer() {
  try {
    // Ensure default categories exist before starting server
    await ensureDefaultCategories();
    console.log('Default categories ensured');
    
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();

