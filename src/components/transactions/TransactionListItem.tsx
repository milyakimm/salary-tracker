import React from 'react';
import { Transaction, RecurrenceRule } from '../../types/common';
import { formatCurrency } from '../../utils/formatters';
import { Edit2, Trash2, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import * as Lucide from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

interface TransactionListItemProps {
  transaction: Transaction;
  onEdit: (t: Transaction) => void;
  onDelete: (id: string, type: 'income' | 'expense') => void;
}

const CategoryIcon = ({ name, size = 18 }: { name?: string; size?: number }) => {
  const IconComponent = (Lucide as any)[name || 'MoreHorizontal'] || Lucide.MoreHorizontal;
  return <IconComponent size={size} />;
};

export const TransactionListItem: React.FC<TransactionListItemProps> = ({
  transaction,
  onEdit,
  onDelete,
}) => {
  const { state } = useAppStore();

  const isIncome = transaction.type === 'income';

  // Find icon name
  let iconName = 'ArrowDownLeft'; // default income
  let iconColor = 'var(--success)';
  let iconBg = 'var(--success-bg)';

  if (!isIncome) {
    const cat = state.expenseCategories.find((c) => c.id === transaction.categoryOrSourceId);
    iconName = cat?.icon || 'MoreHorizontal';
    iconColor = 'var(--error)';
    iconBg = 'var(--error-bg)';
  } else {
    // If fixed income source, maybe show piggy bank, else arrow
    const src = state.incomeSources.find((s) => s.id === transaction.categoryOrSourceId);
    iconName = src?.type === 'fixed' ? 'PiggyBank' : 'TrendingUp';
  }

  // Find recurring rule details
  let recurringRule: RecurrenceRule | undefined = undefined;
  if (!isIncome) {
    const expEntry = state.expenseEntries.find((e) => e.id === transaction.id);
    if (expEntry?.isRecurring) {
      recurringRule = expEntry.recurrenceRule;
    }
  }

  const getRecurrenceText = () => {
    if (!recurringRule) return null;
    const freq = recurringRule.frequency === 'weekly' ? 'Еженед.' : recurringRule.frequency === 'monthly' ? 'Ежемес.' : 'Ежегод.';
    return `${freq} · ${recurringRule.dayOfPeriod}`;
  };

  const recurrenceText = getRecurrenceText();

  return (
    <div className="transaction-list-item" style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0.875rem 1rem',
      backgroundColor: 'var(--bg-secondary)',
      border: '1px solid var(--border-color)',
      borderRadius: 'var(--radius-md)',
      marginBottom: '0.5rem',
      transition: 'transform var(--transition-fast), box-shadow var(--transition-fast)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', minWidth: 0, flex: 1 }}>
        <div style={{
          padding: '0.5rem',
          borderRadius: '50%',
          backgroundColor: iconBg,
          color: iconColor,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0
        }}>
          {isIncome && iconName === 'PiggyBank' ? <Lucide.PiggyBank size={18} /> : 
           isIncome && iconName === 'TrendingUp' ? <Lucide.TrendingUp size={18} /> :
           <CategoryIcon name={iconName} />}
        </div>
        
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.925rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {transaction.label}
            </span>
            {recurrenceText && (
              <span className="badge badge-secondary" style={{ textTransform: 'none', fontSize: '0.65rem', padding: '0.1rem 0.35rem' }} title="Регулярный платеж">
                {recurrenceText}
              </span>
            )}
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            {isIncome ? 'Поступление' : 'Расход'}
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginLeft: '1rem' }}>
        <span style={{
          fontWeight: 700,
          fontSize: '0.95rem',
          color: isIncome ? 'var(--success)' : 'var(--text-primary)',
          whiteSpace: 'nowrap'
        }}>
          {isIncome ? '+' : '-'}{formatCurrency(transaction.amount)}
        </span>

        <div style={{ display: 'flex', gap: '0.25rem' }}>
          <button
            className="btn btn-ghost btn-circle btn-sm"
            onClick={() => onEdit(transaction)}
            style={{ color: 'var(--text-secondary)' }}
            title="Редактировать"
          >
            <Edit2 size={14} />
          </button>
          <button
            className="btn btn-ghost btn-circle btn-sm"
            onClick={() => onDelete(transaction.id, transaction.type)}
            style={{ color: 'var(--error)' }}
            title="Удалить"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
