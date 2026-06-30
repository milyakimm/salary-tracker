import React from 'react';
import { IncomeEntry } from '../../types/income';
import { useAppStore } from '../../store/useAppStore';
import { formatCurrency } from '../../utils/formatters';
import { Edit2, Trash2 } from 'lucide-react';
import { EmptyState } from '../common/EmptyState';

interface IncomeEntryListProps {
  entries: IncomeEntry[];
  onEdit: (entry: IncomeEntry) => void;
  onDelete: (id: string) => void;
}

export const IncomeEntryList: React.FC<IncomeEntryListProps> = ({
  entries,
  onEdit,
  onDelete,
}) => {
  const { state } = useAppStore();

  const getSourceName = (sourceId: string) => {
    const src = state.incomeSources.find(s => s.id === sourceId);
    return src ? src.name : 'Неизвестный источник';
  };

  if (entries.length === 0) {
    return (
      <EmptyState
        title="Нет записей"
        description="Записи о доходах за выбранный период отсутствуют."
      />
    );
  }

  const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      {sorted.map((entry) => (
        <div
          key={entry.id}
          className="card"
          style={{
            padding: '0.875rem 1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderRadius: 'var(--radius-md)',
          }}
        >
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.925rem' }}>
                {getSourceName(entry.sourceId)}
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {entry.date}
              </span>
            </div>
            {entry.comment && (
              <p style={{
                fontSize: '0.8rem',
                color: 'var(--text-secondary)',
                marginTop: '0.15rem',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap'
              }}>
                {entry.comment}
              </p>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginLeft: '1rem' }}>
            <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--success)', whiteSpace: 'nowrap' }}>
              +{formatCurrency(entry.amount)}
            </span>
            <div style={{ display: 'flex', gap: '0.25rem' }}>
              <button
                className="btn btn-ghost btn-circle btn-sm"
                onClick={() => onEdit(entry)}
                title="Редактировать"
              >
                <Edit2 size={14} />
              </button>
              <button
                className="btn btn-ghost btn-circle btn-sm"
                onClick={() => onDelete(entry.id)}
                style={{ color: 'var(--error)' }}
                title="Удалить"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
