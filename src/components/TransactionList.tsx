import { TransactionItem } from './TransactionItem';
import '../styles/TransactionList.css';

interface Transaction {
  id: number;
  title: string;
  amount: number;
  type: 'income' | 'expense';
  date: string;
}

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: number) => void;
}

type SortOrder = 'newest' | 'oldest' | 'highest' | 'lowest';

export function TransactionList({ transactions, onDelete }: TransactionListProps) {
  // Sort transactions by date (newest first)
  const sortedTransactions = [...transactions].sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  if (sortedTransactions.length === 0) {
    return (
      <div className="transaction-list empty">
        <p>📋 No transactions yet. Add one to get started!</p>
      </div>
    );
  }

  return (
    <div className="transaction-list">
      <div className="list-header">
        <h2>📊 Transactions</h2>
        <span className="transaction-count">{sortedTransactions.length} transaction{sortedTransactions.length !== 1 ? 's' : ''}</span>
      </div>
      <table className="transactions-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Type</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {sortedTransactions.map((transaction) => (
            <TransactionItem
              key={transaction.id}
              transaction={transaction}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

