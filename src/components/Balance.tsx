import '../styles/Balance.css';

interface Transaction {
  id: number;
  title: string;
  amount: number;
  type: 'income' | 'expense';
  date: string;
}

interface BalanceProps {
  transactions: Transaction[];
}

export function Balance({ transactions }: BalanceProps) {
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  return (
    <div className="balance-container">
      <div className="balance-card income">
        <h3>Total Income</h3>
        <p className="amount">+${totalIncome.toFixed(2)}</p>
      </div>
      <div className="balance-card expense">
        <h3>Total Expense</h3>
        <p className="amount">-${totalExpense.toFixed(2)}</p>
      </div>
      <div className={`balance-card balance ${balance >= 0 ? 'positive' : 'negative'}`}>
        <h3>Balance</h3>
        <p className="amount">${balance.toFixed(2)}</p>
      </div>
    </div>
  );
}
