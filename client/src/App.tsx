import { useEffect } from 'react'
import { useExpenses } from './hooks/useExpenses'
import { useCategories } from './hooks/useCategories'
import type { Category } from './types'
import './App.css'

function App() {
  const { expenses, loading: expensesLoading, error: expensesError, fetchExpenses } = useExpenses();
  const { categories, loading: categoriesLoading, error: categoriesError, fetchCategories } = useCategories();

  useEffect(() => {
    // Load initial data
    fetchExpenses();
    fetchCategories();
  }, [fetchExpenses, fetchCategories]);

  const loading = expensesLoading || categoriesLoading;
  const error = expensesError || categoriesError;

  return (
    <div className="app">
      <h1>Expense Tracker</h1>
      
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'var(--color-error)' }}>Error: {error}</p>}
      
      <div style={{ marginTop: 'var(--spacing-lg)' }}>
        <h2>Categories ({categories.length})</h2>
        <ul>
          {categories.map((cat: Category) => (
            <li key={cat.id}>
              {cat.name} {cat.isDefault && '(Default)'}
            </li>
          ))}
        </ul>
      </div>
      
      <div style={{ marginTop: 'var(--spacing-lg)' }}>
        <h2>Expenses ({expenses.length})</h2>
        <ul>
          {expenses.map((exp) => (
            <li key={exp.id}>
              {exp.amount} - {exp.date} - {exp.note || 'No note'}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App
