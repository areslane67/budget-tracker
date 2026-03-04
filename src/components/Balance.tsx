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

  // Calculate percentages for visualization
  const total = totalIncome + totalExpense;
  const incomePercentage = total > 0 ? (totalIncome / total) * 100 : 0;
  const expensePercentage = total > 0 ? (totalExpense / total) * 100 : 0;

  // Calculate average transaction
  const avgTransaction = transactions.length > 0 ? (totalIncome - totalExpense) / transactions.length : 0;

  return (
    <div className="balance-section">
      <div className="balance-container">
        <div className="balance-card income">
          <h3>📥 Total Income</h3>
          <p className="amount">+${totalIncome.toFixed(2)}</p>
        </div>
        <div className="balance-card expense">
          <h3>📤 Total Expense</h3>
          <p className="amount">-${totalExpense.toFixed(2)}</p>
        </div>
        <div className={`balance-card balance ${balance >= 0 ? 'positive' : 'negative'}`}>
          <h3>💰 Balance</h3>
          <p className="amount">${balance.toFixed(2)}</p>
        </div>
      </div>

      {/* Progress bar showing income vs expense distribution */}
      {total > 0 && (
        <div className="distribution-bar">
          <div className="bar-container">
            <div className="bar-segment income" style={{ width: `${incomePercentage}%` }}>
              {incomePercentage > 15 && <span className="bar-label">{incomePercentage.toFixed(0)}%</span>}
            </div>
            <div className="bar-segment expense" style={{ width: `${expensePercentage}%` }}>
              {expensePercentage > 15 && <span className="bar-label">{expensePercentage.toFixed(0)}%</span>}
            </div>
          </div>
          <div className="bar-legend">
            <span><span className="legend-dot income"></span>Income: {incomePercentage.toFixed(1)}%</span>
            <span><span className="legend-dot expense"></span>Expense: {expensePercentage.toFixed(1)}%</span>
          </div>
        </div>
      )}

      {/* Additional stats */}
      {transactions.length > 0 && (
        <div className="stats-info">
          <div className="stat-item">
            <label>Total Transactions:</label>
            <span>{transactions.length}</span>
          </div>
          <div className="stat-item">
            <label>Avg per Transaction:</label>
            <span>${avgTransaction.toFixed(2)}</span>
          </div>
          <div className="stat-item">
            <label>Savings Rate:</label>
            <span>{totalIncome > 0 ? ((balance / totalIncome) * 100).toFixed(1) : '0'}%</span>
          </div>
        </div>
      )}
    </div>
  );
}

