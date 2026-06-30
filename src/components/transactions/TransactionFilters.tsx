import React from 'react';
import { useAppStore } from '../../store/useAppStore';
import { Select } from '../common/Select';
import { Input } from '../common/Input';

export interface FilterState {
  type: 'all' | 'income' | 'expense';
  categoryOrSourceId: string;
  startDate: string;
  endDate: string;
}

interface TransactionFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
}

export const TransactionFilters: React.FC<TransactionFiltersProps> = ({
  filters,
  onChange,
}) => {
  const { state } = useAppStore();

  const handleTypeChange = (type: 'all' | 'income' | 'expense') => {
    onChange({
      ...filters,
      type,
      categoryOrSourceId: 'all',
    });
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange({
      ...filters,
      categoryOrSourceId: e.target.value,
    });
  };

  const handleDateChange = (field: 'startDate' | 'endDate', val: string) => {
    onChange({
      ...filters,
      [field]: val,
    });
  };

  let categoryOptions = [{ value: 'all', label: 'Все категории/источники' }];
  if (filters.type === 'income') {
    categoryOptions = [
      { value: 'all', label: 'Все источники' },
      ...state.incomeSources.filter(s => !s.archived || s.id === filters.categoryOrSourceId).map(s => ({ value: s.id, label: s.name })),
    ];
  } else if (filters.type === 'expense') {
    categoryOptions = [
      { value: 'all', label: 'Все категории' },
      ...state.expenseCategories.filter(c => !c.archived || c.id === filters.categoryOrSourceId).map(c => ({ value: c.id, label: c.name })),
    ];
  }

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      padding: '1.25rem',
      backgroundColor: 'var(--bg-secondary)',
      border: '1px solid var(--border-color)',
      borderRadius: 'var(--radius-lg)',
      marginBottom: '1.25rem',
      boxShadow: 'var(--shadow-sm)'
    }}>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)', marginRight: '0.5rem' }}>
          ФИЛЬТР ТИПА:
        </span>
        <button
          type="button"
          className={`btn btn-sm ${filters.type === 'all' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => handleTypeChange('all')}
          style={{ borderRadius: '9999px', padding: '0.35rem 0.85rem' }}
        >
          Все
        </button>
        <button
          type="button"
          className={`btn btn-sm ${filters.type === 'income' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => handleTypeChange('income')}
          style={{ borderRadius: '9999px', padding: '0.35rem 0.85rem' }}
        >
          Доходы
        </button>
        <button
          type="button"
          className={`btn btn-sm ${filters.type === 'expense' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => handleTypeChange('expense')}
          style={{ borderRadius: '9999px', padding: '0.35rem 0.85rem' }}
        >
          Расходы
        </button>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '1rem'
      }} className="grid-cols-3">
        {filters.type !== 'all' && (
          <div>
            <Select
              label={filters.type === 'income' ? 'Источник дохода' : 'Категория расхода'}
              options={categoryOptions}
              value={filters.categoryOrSourceId}
              onChange={handleCategoryChange}
            />
          </div>
        )}

        <div style={{ gridColumn: filters.type === 'all' ? 'span 2' : 'span 1' } as any}>
          <Input
            type="date"
            label="С даты"
            value={filters.startDate}
            onChange={(e) => handleDateChange('startDate', e.target.value)}
          />
        </div>

        <div>
          <Input
            type="date"
            label="По дату"
            value={filters.endDate}
            onChange={(e) => handleDateChange('endDate', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};
