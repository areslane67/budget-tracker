import '../styles/TransactionItem.css';

interface Transaction {
  id: number;
  title: string;
  amount: number;
  type: 'income' | 'expense';
  date: string;
}

interface TransactionItemProps {
  transaction: Transaction;
  onDelete: (id: number) => void;
}

export function TransactionItem({ transaction, onDelete }: TransactionItemProps) {
  const formattedDate = new Date(transaction.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <tr className={`transaction-item ${transaction.type}`}>
      <td className="col-title">{transaction.title}</td>
      <td className="col-type">{transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}</td>
      <td className={`col-amount ${transaction.type}`}>
        {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
      </td>
      <td className="col-date">{formattedDate}</td>
      <td className="col-action">
        <button
          onClick={() => onDelete(transaction.id)}
          className="btn-delete"
          title="Delete transaction"
        >
          ✕
        </button>
      </td>
    </tr>
  );
}
