import React from 'react';
import { Transaction } from '../../types/common';
import { TransactionListItem } from './TransactionListItem';
import { formatDateFull } from '../../utils/formatters';
import { EmptyState } from '../common/EmptyState';

interface TransactionListProps {
  transactions: Transaction[];
  onEdit: (t: Transaction) => void;
  onDelete: (id: string, type: 'income' | 'expense') => void;
}

const groupTransactionsByDate = (txs: Transaction[]) => {
  const groups: Record<string, Transaction[]> = {};
  txs.forEach((t) => {
    if (!groups[t.date]) {
      groups[t.date] = [];
    }
    groups[t.date].push(t);
  });
  return Object.entries(groups).sort((a, b) => b[0].localeCompare(a[0]));
};

export const TransactionList: React.FC<TransactionListProps> = ({
  transactions,
  onEdit,
  onDelete,
}) => {
  if (transactions.length === 0) {
    return (
      <EmptyState
        title="Операции не найдены"
        description="Нет записей, соответствующих критериям фильтрации."
      />
    );
  }

  const grouped = groupTransactionsByDate(transactions);

  return (
    <div>
      {grouped.map(([date, items]) => (
        <div key={date} style={{ marginBottom: '1.5rem' }}>
          <h4 style={{
            fontSize: '0.75rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            color: 'var(--text-muted)',
            marginBottom: '0.5rem',
            paddingLeft: '0.25rem'
          }}>
            {formatDateFull(date)}
          </h4>
          {items.map((item) => (
            <TransactionListItem
              key={item.id}
              transaction={item}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      ))}
    </div>
  );
};
