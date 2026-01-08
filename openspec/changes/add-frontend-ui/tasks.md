## 1. Type Definitions
- [x] 1.1 Create `client/src/types/expense.ts` with Expense interface matching API response
- [x] 1.2 Create `client/src/types/category.ts` with Category interface matching API response
- [x] 1.3 Create `client/src/types/index.ts` to export all types

## 2. API Client Services
- [x] 2.1 Create `client/src/services/apiClient.ts` with base fetch wrapper: function that wraps fetch, handles errors, throws errors with API response data, returns JSON
- [x] 2.2 Create `client/src/services/expenseService.ts` with API calls: getExpenses (GET /api/expenses), getExpenseById (GET /api/expenses/:id), createExpense (POST /api/expenses), updateExpense (PATCH /api/expenses/:id), deleteExpense (DELETE /api/expenses/:id)
- [x] 2.3 Create `client/src/services/categoryService.ts` with API calls: getCategories (GET /api/categories), getCategoryById (GET /api/categories/:id), createCategory (POST /api/categories), updateCategory (PATCH /api/categories/:id), deleteCategory (DELETE /api/categories/:id)
- [x] 2.4 Implement error handling: catch fetch errors, extract error message from API response, throw Error with message
- [x] 2.5 Configure API base URL: use `import.meta.env.VITE_API_URL` if set, otherwise use relative paths `/api/*` (works with Vite proxy in development)

## 3. Currency Formatting Utility
- [x] 3.1 Create `client/src/utils/currency.ts` with formatCurrency function
- [x] 3.2 Implement ILS formatting: ₪ 1,234.56 (thousand separators, 2 decimal places)
- [x] 3.3 Handle edge cases: zero (₪ 0.00), very large numbers

## 4. Date Formatting Utility
- [x] 4.1 Create `client/src/utils/date.ts` with date formatting functions
- [x] 4.2 Implement date input/output formatting (accept YYYY-MM-DD, display in readable format)
- [x] 4.3 Add date validation helpers
- [x] 4.4 Implement date conversion between ISO format (API) and display format

## 5. Filtering Utilities
- [x] 5.1 Create `client/src/utils/filtering.ts` with filter functions
- [x] 5.2 Implement `filterByDateRange(expenses, startDate, endDate)`
- [x] 5.3 Implement `filterByCategory(expenses, categoryId)`
- [x] 5.4 Implement `filterExpenses(expenses, filters)` that combines multiple filters

## 6. Summarization Utilities
- [x] 6.1 Create `client/src/utils/summarization.ts` with summary functions
- [x] 6.2 Implement `calculateTotalByCategory(expenses, categories)` that returns category totals
- [x] 6.3 Implement `calculateGrandTotal(expenses)` function
- [x] 6.4 Exclude soft-deleted expenses from all calculations

## 7. React Context Setup
- [x] 7.1 Create `client/src/context/ExpenseContext.tsx` with Context Provider component
- [x] 7.2 Implement state management using useState: expenses (Expense[]), categories (Category[]), loading (boolean), error (string | null)
- [x] 7.3 Add loading and error states to Context state (loading: boolean, error: string | null)
- [x] 7.4 Create `client/src/hooks/useExpenses.ts` custom hook: `const useExpenses = () => useContext(ExpenseContext)` - returns expenses state and functions
- [x] 7.5 Create `client/src/hooks/useCategories.ts` custom hook: `const useCategories = () => useContext(ExpenseContext)` - returns categories state and functions
- [x] 7.6 Implement functions in Context Provider: fetchExpenses (calls expenseService.getExpenses, updates state), createExpense (calls service, updates state), updateExpense, deleteExpense
- [x] 7.7 Implement functions in Context Provider: fetchCategories (calls categoryService.getCategories), createCategory, updateCategory, deleteCategory

## 8. Global Styles
- [x] 8.1 Create `client/src/styles/variables.css` with CSS custom properties (colors, spacing, fonts)
- [x] 8.2 Create `client/src/styles/global.css` with base styles and reset
- [x] 8.3 Update `client/src/index.css` to import global styles
- [x] 8.4 Apply antigravity design system (glassmorphism theme: blur, translucency, thin borders)

## 9. Base UI Components
- [x] 9.1 Create `client/src/components/Button/Button.tsx` with CSS Module
- [x] 9.2 Create `client/src/components/Input/Input.tsx` with CSS Module (text, number, date types)
- [x] 9.3 Create `client/src/components/Select/Select.tsx` with CSS Module for dropdowns
- [x] 9.4 Create `client/src/components/Card/Card.tsx` with CSS Module
- [x] 9.5 Apply glassmorphism styling to all base components (blur, translucency, thin borders)
- [x] 9.6 Add ARIA labels and keyboard navigation support

## 10. Expense Form Component
- [ ] 10.1 Create `client/src/components/ExpenseForm/ExpenseForm.tsx`
- [ ] 10.2 Add form fields using useState: amount (number input), category (Select with categories from Context), date (date input), note (text input)
- [ ] 10.3 Implement form validation: amount must be > 0 (check on submit), date must be provided, display inline error messages below fields
- [ ] 10.4 Add submit handler: prevent default, validate, call createExpense/updateExpense from Context (useExpenses hook), handle errors
- [ ] 10.5 Add error display: show validation errors inline below each field, show API errors as toast or banner
- [ ] 10.6 Reset form: after successful creation, reset all useState values to initial state (empty strings, null)
- [ ] 10.7 Add edit mode support: accept optional `expense` prop, if provided pre-fill form fields with expense data, change submit to call updateExpense instead of createExpense
- [ ] 10.8 Style with CSS Module following glassmorphism design

## 11. Expense List Component
- [ ] 11.1 Create `client/src/components/ExpenseList/ExpenseList.tsx`
- [ ] 11.2 Display expenses in structured list/table format (use Card components or table rows)
- [ ] 11.3 Show for each expense: amount (formatCurrency), category name (lookup from categories by categoryId), date (formatDate to DD/MM/YYYY), note
- [ ] 11.4 Add soft delete button: onClick calls deleteExpense from Context (useExpenses hook), confirm before deleting (optional)
- [ ] 11.5 Add edit button: onClick sets state to open ExpenseForm in edit mode with expense data, or use state management to pass expense to form
- [ ] 11.6 Exclude soft-deleted items: expenses from Context are already filtered (backend returns only active), but double-check deletedAt is null
- [ ] 11.7 Display empty state: if expenses.length === 0, show message "No expenses yet. Add your first expense above."
- [ ] 11.8 Add loading state: if loading from Context is true, show spinner/skeleton instead of list
- [ ] 11.9 Style with CSS Module

## 12. Filter Panel Component
- [ ] 12.1 Create `client/src/components/FilterPanel/FilterPanel.tsx`
- [ ] 12.2 Add date range filter: useState for startDate and endDate, Input components with type="date"
- [ ] 12.3 Add category filter: useState for selectedCategoryId, Select component with categories from Context
- [ ] 12.4 Add "Clear Filters" button that resets all filter state to null/empty
- [ ] 12.5 Pass filter values as props to ExpenseList component (or use Context) - ExpenseList applies filters using filtering utilities before displaying
- [ ] 12.6 Maintain filter state in component using useState (not persisted to localStorage)
- [ ] 12.7 Style with CSS Module

## 13. Summary Component
- [ ] 13.1 Create `client/src/components/Summary/Summary.tsx`
- [ ] 13.2 Display total spending per category: use calculateTotalByCategory utility, map over categories, show category name and total
- [ ] 13.3 Display grand total: use calculateGrandTotal utility, show at bottom
- [ ] 13.4 Format all amounts: use formatCurrency function for all displayed amounts
- [ ] 13.5 Update in real-time: component receives expenses from Context, recalculates when expenses change (React re-renders automatically)
- [ ] 13.6 Show zero: for categories with no expenses, display ₪ 0.00
- [ ] 13.7 Style with CSS Module

## 14. Category Manager Component
- [ ] 14.1 Create `client/src/components/CategoryManager/CategoryManager.tsx`
- [ ] 14.2 Display list of all categories (default + custom) with visual distinction
- [ ] 14.3 Add "Add Category" form with validation (non-empty, trim whitespace)
- [ ] 14.4 Add edit functionality for custom categories (inline or form)
- [ ] 14.5 Add delete button for custom categories (disabled if has active expenses)
- [ ] 14.6 Disable edit/delete for default categories (visual indication)
- [ ] 14.7 Show validation errors (can't delete category with expenses, empty name)
- [ ] 14.8 Style with CSS Module

## 15. Main App Component
- [ ] 15.1 Update `client/src/App.tsx` to use ExpenseContext Provider
- [ ] 15.2 Layout: ExpenseForm, FilterPanel, ExpenseList, Summary, CategoryManager
- [ ] 15.3 Load expenses and categories from API on mount (via Context)
- [ ] 15.4 Apply responsive layout with CSS Module
- [ ] 15.5 Add loading states for initial data fetch
- [ ] 15.6 Add error handling and display for API failures

## 16. Entry Point
- [ ] 16.1 Update `client/src/main.tsx` to render App component with ExpenseContext Provider
- [ ] 16.2 Ensure proper React 19 setup

## 17. Validation & Testing
- [ ] 17.1 Test expense creation with valid/invalid data
- [ ] 17.2 Test expense update functionality
- [ ] 17.3 Test expense soft delete
- [ ] 17.4 Test category creation/editing validation
- [ ] 17.5 Test category deletion rules (default protection, active expense check)
- [ ] 17.6 Test filtering (date range, category, combined)
- [ ] 17.7 Test summarization calculations
- [ ] 17.8 Verify currency formatting displays correctly
- [ ] 17.9 Test date formatting (input vs display)
- [ ] 17.10 Test form reset after expense creation
- [ ] 17.11 Test error handling (API failures, network errors)
- [ ] 17.12 Test loading states

## 18. Accessibility
- [ ] 18.1 Add ARIA labels to all interactive elements
- [ ] 18.2 Ensure keyboard navigation works (Tab, Enter, Escape)
- [ ] 18.3 Test with screen reader (basic checks)
- [ ] 18.4 Ensure color contrast meets WCAG 2.1 AA standards

## 19. Polish & Performance
- [ ] 19.1 Verify 60fps animations (if any micro-interactions added)
- [ ] 19.2 Test with large datasets (100+ expenses)
- [ ] 19.3 Optimize re-renders (use React.memo where appropriate)
- [ ] 19.4 Add loading states for better UX
- [ ] 19.5 Ensure glassmorphism effects render smoothly

