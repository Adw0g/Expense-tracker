import { useState } from 'react';
import { Receipt, Plus } from 'lucide-react';
import { DEFAULT_CATEGORIES, STORAGE_KEYS } from './constants/categories';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useCategoryStyles } from './hooks/useCategoryStyles';
import { generateId, getCurrentMonthKey } from './utils/expenseUtils';
import { Navbar } from './components/Navbar/Navbar';
import { ExpenseForm } from './components/ExpenseForm/ExpenseForm';
import { ExpenseList } from './components/ExpenseList/ExpenseList';
import { CategoryManager } from './components/CategoryManager/CategoryManager';
import { AnalyticsDashboard } from './components/AnalyticsDashboard/AnalyticsDashboard';
import './App.css';

export function App() {
  const [categories, setCategories] = useLocalStorage(
    STORAGE_KEYS.CATEGORIES,
    DEFAULT_CATEGORIES
  );
  const [expenses, setExpenses] = useLocalStorage(STORAGE_KEYS.EXPENSES, []);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(() => getCurrentMonthKey());

  useCategoryStyles(categories);

  function handleAddExpense(expenseData) {
    const newExpense = {
      id: generateId('exp'),
      amount: expenseData.amount,
      category: expenseData.category,
      date: expenseData.date,
      note: expenseData.note,
    };

    setExpenses((prev) => [newExpense, ...prev]);

    const expenseMonth = expenseData.date.slice(0, 7);
    if (expenseMonth && expenseMonth !== selectedMonth) {
      setSelectedMonth(expenseMonth);
    }
  }

  function handleDeleteExpense(expenseId) {
    setExpenses((prev) => prev.filter((expense) => expense.id !== expenseId));
  }

  function handleAddCategory({ name, color }) {
    const newCategory = {
      id: generateId('cat'),
      name,
      color,
    };
    setCategories((prev) => [...prev, newCategory]);
  }

  function handleUpdateCategory(categoryId, updates) {
    setCategories((prev) =>
      prev.map((cat) => (cat.id === categoryId ? { ...cat, ...updates } : cat))
    );
  }

  function handleDeleteCategory(categoryId, reassignToCategoryId) {
    if (categories.length <= 1) {
      return;
    }

    const inUse = expenses.some((expense) => expense.category === categoryId);
    if (inUse) {
      if (!reassignToCategoryId || reassignToCategoryId === categoryId) {
        return;
      }
      setExpenses((prev) =>
        prev.map((expense) =>
          expense.category === categoryId
            ? { ...expense, category: reassignToCategoryId }
            : expense
        )
      );
    }

    setCategories((prev) => prev.filter((cat) => cat.id !== categoryId));
  }

  return (
    <div className="app-shell">
      <Navbar
        onOpenAddExpense={() => setIsFormOpen(true)}
        expenseCount={expenses.length}
      />

      <main className="app-main">
        {expenses.length === 0 ? (
          <>
            <section className="card empty-state" aria-label="Empty expense state">
              <div className="empty-state-icon" aria-hidden="true">
                <Receipt size={28} />
              </div>
              <h2 className="empty-state-title">No expenses recorded yet</h2>
              <p className="empty-state-description">
                Start logging your daily spending to see monthly summaries, category
                breakdowns, and 6-month spending trends.
              </p>
              <div className="empty-state-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setIsFormOpen(true)}
                >
                  <Plus size={18} aria-hidden="true" />
                  <span>Add Your First Expense</span>
                </button>
              </div>
            </section>

            <div className="empty-categories-section">
              <CategoryManager
                categories={categories}
                expenses={expenses}
                onAddCategory={handleAddCategory}
                onUpdateCategory={handleUpdateCategory}
                onDeleteCategory={handleDeleteCategory}
              />
            </div>
          </>
        ) : (
          <>
            <AnalyticsDashboard
              expenses={expenses}
              categories={categories}
              selectedMonth={selectedMonth}
              onSelectMonth={setSelectedMonth}
            />

            <div className="content-grid">
              <ExpenseList
                expenses={expenses}
                categories={categories}
                onDeleteExpense={handleDeleteExpense}
              />

              <CategoryManager
                categories={categories}
                expenses={expenses}
                onAddCategory={handleAddCategory}
                onUpdateCategory={handleUpdateCategory}
                onDeleteCategory={handleDeleteCategory}
              />
            </div>
          </>
        )}
      </main>

      <ExpenseForm
        isOpen={isFormOpen}
        categories={categories}
        onClose={() => setIsFormOpen(false)}
        onAddExpense={handleAddExpense}
      />
    </div>
  );
}

export default App;
