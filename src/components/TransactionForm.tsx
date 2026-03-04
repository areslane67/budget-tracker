import { useState } from 'react';
import '../styles/TransactionForm.css';

interface TransactionFormProps {
  onAddTransaction: (transaction: {
    id: number;
    title: string;
    amount: number;
    type: 'income' | 'expense';
    date: string;
  }) => void;
}

export function TransactionForm({ onAddTransaction }: TransactionFormProps) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Validation functions
  const validateTitle = (value: string): boolean => {
    return value.trim().length > 0 && value.trim().length <= 100;
  };

  const validateAmount = (value: string): boolean => {
    const num = parseFloat(value);
    return !isNaN(num) && num > 0 && num <= 999999.99;
  };

  const validateDate = (value: string): boolean => {
    if (!value) return false;
    const selectedDate = new Date(value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return selectedDate <= today;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validation
    if (!validateTitle(title)) {
      setError('Title must be between 1 and 100 characters');
      return;
    }
    if (!validateAmount(amount)) {
      setError('Amount must be between 0.01 and 999999.99');
      return;
    }
    if (!validateDate(date)) {
      setError('Date cannot be in the future');
      return;
    }

    // Add transaction
    onAddTransaction({
      id: Date.now(),
      title: title.trim(),
      amount: parseFloat(amount),
      type,
      date,
    });

    // Reset form
    setTitle('');
    setAmount('');
    setType('expense');
    setDate(new Date().toISOString().split('T')[0]);
    setSuccess('Transaction added successfully!');
    
    // Clear success message after 2 seconds
    setTimeout(() => setSuccess(''), 2000);
  };

  return (
    <form onSubmit={handleSubmit} className="transaction-form">
      <h2>💳 Add Transaction</h2>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <div className="form-group">
        <label htmlFor="title">Title *</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., Salary, Groceries..."
          maxLength={100}
          required
        />
        <span className="char-count">{title.length}/100</span>
      </div>

      <div className="form-group">
        <label htmlFor="amount">Amount *</label>
        <div className="amount-input">
          <span className="currency">$</span>
          <input
            id="amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            step="0.01"
            min="0"
            max="999999.99"
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="type">Type *</label>
        <select
          id="type"
          value={type}
          onChange={(e) => setType(e.target.value as 'income' | 'expense')}
        >
          <option value="expense">📤 Expense</option>
          <option value="income">📥 Income</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="date">Date *</label>
        <input
          id="date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      </div>

      <button type="submit" className="btn-submit">+ Add Transaction</button>
    </form>
  );
}

