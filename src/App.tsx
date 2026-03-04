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

function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');

  // Load from localStorage on mount
  useEffect(() => {
    const savedTransactions = localStorage.getItem('transactions');
    if (savedTransactions) {
      try {
        setTransactions(JSON.parse(savedTransactions));
      } catch (error) {
        console.error('Failed to load transactions:', error);
      }
    }
  }, []);

  // Save to localStorage whenever transactions change
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  const handleAddTransaction = (transaction: Transaction) => {
    setTransactions([...transactions, transaction]);
  };

  const handleDeleteTransaction = (id: number) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  // Filter transactions
  const filteredTransactions = transactions.filter((t) => {
    if (filter === 'all') return true;
    return t.type === filter;
  });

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
