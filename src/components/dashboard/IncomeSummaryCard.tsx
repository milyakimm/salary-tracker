import React from 'react';
import { formatCurrency } from '../../utils/formatters';

interface IncomeSummaryCardProps {
  totalIncome: number;
  bySource: { sourceId: string; sourceName: string; amount: number }[];
}

export const IncomeSummaryCard: React.FC<IncomeSummaryCardProps> = ({ totalIncome, bySource }) => {
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: '260px' }}>
      <h3 style={{ marginBottom: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.95rem', fontWeight: 700, uppercase: true } as any}>
        ДОХОДЫ ПО ИСТОЧНИКАМ
      </h3>
      
      {bySource.length === 0 ? (
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Нет поступлений за выбранный период</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
          {bySource.map((source) => {
            const pct = totalIncome > 0 ? (source.amount / totalIncome) * 100 : 0;
            return (
              <div key={source.sourceId}>
                <div className="flex-between" style={{ marginBottom: '0.35rem', fontSize: '0.875rem' }}>
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{source.sourceName}</span>
                  <span style={{ fontWeight: 700, color: 'var(--success)' }}>{formatCurrency(source.amount)}</span>
                </div>
                <div style={{
                  height: '6px',
                  backgroundColor: 'var(--bg-tertiary)',
                  borderRadius: '3px',
                  overflow: 'hidden',
                  marginBottom: '0.25rem'
                }}>
                  <div style={{
                    width: `${pct}%`,
                    height: '100%',
                    background: 'linear-gradient(90deg, #10b981 0%, #34d399 100%)',
                    borderRadius: '3px'
                  }} />
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {pct.toFixed(0)}% от общей суммы доходов
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
