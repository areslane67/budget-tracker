import '../styles/Filter.css';

type FilterType = 'all' | 'income' | 'expense';

interface FilterProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

export function Filter({ currentFilter, onFilterChange }: FilterProps) {
  const filters: { label: string; value: FilterType; icon: string; description: string }[] = [
    { label: 'All', value: 'all', icon: '📊', description: 'View all transactions' },
    { label: 'Income', value: 'income', icon: '📥', description: 'Show earnings only' },
    { label: 'Expense', value: 'expense', icon: '📤', description: 'Show spending only' },
  ];

  return (
    <div className="filter-container">
      <h3>🔍 Filter Transactions</h3>
      <div className="filter-buttons">
        {filters.map((filter) => (
          <button
            key={filter.value}
            onClick={() => onFilterChange(filter.value)}
            className={`filter-btn ${currentFilter === filter.value ? 'active' : ''}`}
            title={filter.description}
          >
            <span className="filter-icon">{filter.icon}</span>
            <span className="filter-label">{filter.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
