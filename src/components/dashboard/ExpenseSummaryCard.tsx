import React from 'react';
import { formatCurrency } from '../../utils/formatters';

interface ExpenseSummaryCardProps {
  totalExpense: number;
  byCategory: { categoryId: string; categoryName: string; amount: number; percent: number }[];
}

export const ExpenseSummaryCard: React.FC<ExpenseSummaryCardProps> = ({ byCategory }) => {
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: '260px' }}>
      <h3 style={{ marginBottom: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.95rem', fontWeight: 700 }}>
        РАСХОДЫ ПО КАТЕГОРИЯМ
      </h3>

      {byCategory.length === 0 ? (
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Нет расходов за выбранный период</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
          {byCategory.map((cat) => {
            return (
              <div key={cat.categoryId}>
                <div className="flex-between" style={{ marginBottom: '0.35rem', fontSize: '0.875rem' }}>
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{cat.categoryName}</span>
                  <span style={{ fontWeight: 700, color: 'var(--error)' }}>{formatCurrency(cat.amount)}</span>
                </div>
                <div style={{
                  height: '6px',
                  backgroundColor: 'var(--bg-tertiary)',
                  borderRadius: '3px',
                  overflow: 'hidden',
                  marginBottom: '0.25rem'
                }}>
                  <div style={{
                    width: `${cat.percent}%`,
                    height: '100%',
                    background: 'linear-gradient(90deg, #f43f5e 0%, #fb7185 100%)',
                    borderRadius: '3px'
                  }} />
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {cat.percent.toFixed(0)}% от общей суммы расходов
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
