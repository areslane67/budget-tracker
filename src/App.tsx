import { useState, useEffect } from 'react';
import { TransactionForm } from './components/TransactionForm';
import { TransactionList } from './components/TransactionList';
import { Balance } from './components/Balance';
import { Filter } from './components/Filter';
import './App.css';
import './styles/App.css';

interface Transaction {
  id: number;
  title: string;
  amount: number;
  type: 'income' | 'expense';
  date: string;
}

type FilterType = 'all' | 'income' | 'expense';

const STORAGE_KEY = 'budgetTrackerTransactions';

function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');

  /**
   * Load transactions from localStorage on component mount
   * Uses try-catch to handle corrupted data gracefully
   */
  useEffect(() => {
    const loadTransactions = () => {
      try {
        const savedTransactions = localStorage.getItem(STORAGE_KEY);
        if (savedTransactions) {
          const parsed = JSON.parse(savedTransactions);
          if (Array.isArray(parsed)) {
            setTransactions(parsed);
            console.log(`✅ Loaded ${parsed.length} transactions from localStorage`);
          }
        }
      } catch (error) {
        console.error('❌ Failed to load transactions from localStorage:', error);
        localStorage.removeItem(STORAGE_KEY);
      }
    };
    loadTransactions();
  }, []);

  /**
   * Persist transactions to localStorage whenever the transactions array changes
   * This effect runs after every state update to keep data in sync
   */
  useEffect(() => {
    try {
      if (transactions.length > 0) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
        console.log(`💾 Saved ${transactions.length} transactions to localStorage`);
      }
    } catch (error) {
      console.error('❌ Failed to save transactions to localStorage:', error);
    }
  }, [transactions]);

  const handleAddTransaction = (transaction: Transaction) => {
    setTransactions([...transactions, transaction]);
  };

  const handleDeleteTransaction = (id: number) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  // Filter transactions based on selected filter
  const filteredTransactions = transactions.filter((t) => {
    if (filter === 'all') return true;
    return t.type === filter;
  });

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to delete all transactions? This action cannot be undone.')) {
      setTransactions([]);
      localStorage.removeItem(STORAGE_KEY);
      console.log('🗑️  All transactions cleared');
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>💰 Budget Tracker</h1>
        <p>Manage your income and expenses</p>
      </header>

      <main className="app-main">
        <div className="app-content">
          <div className="left-section">
            <TransactionForm onAddTransaction={handleAddTransaction} />
          </div>

          <div className="right-section">
            <Balance transactions={filteredTransactions} />
            <Filter currentFilter={filter} onFilterChange={setFilter} />
            <TransactionList
              transactions={filteredTransactions}
              onDelete={handleDeleteTransaction}
            />
            {transactions.length > 0 && (
              <button onClick={handleClearAll} className="btn-clear-all">
                🗑️ Clear All Transactions
              </button>
            )}
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <p>&copy; 2026 Budget Tracker. Made with React + Vite</p>
      </footer>
    </div>
  );
}

export default App;
