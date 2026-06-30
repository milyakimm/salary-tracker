import React from 'react';
import { formatCurrency } from '../../utils/formatters';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';

interface BalanceCardProps {
  income: number;
  expense: number;
}

export const BalanceCard: React.FC<BalanceCardProps> = ({ income, expense }) => {
  const balance = income - expense;
  const isPositive = balance >= 0;

  return (
    <div className="card balance-card" style={{
      background: 'linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg-tertiary) 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>
            Текущий баланс
          </p>
          <h2 style={{
            fontSize: '2.25rem',
            fontWeight: 800,
            color: isPositive ? 'var(--success)' : 'var(--error)',
            letterSpacing: '-0.03em',
            marginBottom: '1.25rem'
          }}>
            {isPositive ? '+' : ''}{formatCurrency(balance)}
          </h2>
        </div>
        <div style={{
          padding: '0.75rem',
          borderRadius: 'var(--radius-md)',
          backgroundColor: isPositive ? 'var(--success-bg)' : 'var(--error-bg)',
          color: isPositive ? 'var(--success)' : 'var(--error)'
        }}>
          <Wallet size={24} />
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '1rem',
        borderTop: '1px solid var(--border-color)',
        paddingTop: '1.25rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            padding: '0.5rem',
            borderRadius: '50%',
            backgroundColor: 'var(--success-bg)',
            color: 'var(--success)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <TrendingUp size={16} />
          </div>
          <div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Доходы</p>
            <p style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              {formatCurrency(income)}
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            padding: '0.5rem',
            borderRadius: '50%',
            backgroundColor: 'var(--error-bg)',
            color: 'var(--error)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <TrendingDown size={16} />
          </div>
          <div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Расходы</p>
            <p style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              {formatCurrency(expense)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
