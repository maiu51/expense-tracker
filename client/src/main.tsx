import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ExpenseContextProvider } from './context/ExpenseContext.tsx'

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root element not found');
}

const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <ExpenseContextProvider>
      <App />
    </ExpenseContextProvider>
  </StrictMode>,
);
