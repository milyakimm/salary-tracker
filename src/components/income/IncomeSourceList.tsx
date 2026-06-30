import React from 'react';
import { IncomeSource } from '../../types/income';
import { Edit2, Archive } from 'lucide-react';

interface IncomeSourceListProps {
  sources: IncomeSource[];
  onEdit: (source: IncomeSource) => void;
  onArchive: (id: string) => void;
}

export const IncomeSourceList: React.FC<IncomeSourceListProps> = ({
  sources,
  onEdit,
  onArchive,
}) => {
  const sorted = [...sources].sort((a, b) => {
    if (a.archived !== b.archived) {
      return a.archived ? 1 : -1;
    }
    return a.name.localeCompare(b.name);
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      {sorted.map((source) => (
        <div
          key={source.id}
          className="card"
          style={{
            padding: '0.875rem 1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            opacity: source.archived ? 0.5 : 1,
            borderRadius: 'var(--radius-md)'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.925rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                {source.name}
              </span>
              {source.archived && (
                <span className="badge badge-secondary" style={{ fontSize: '0.65rem', textTransform: 'none', padding: '0.1rem 0.35rem' }}>
                  архив
                </span>
              )}
            </div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Тип: {source.type === 'fixed' ? 'Постоянный' : 'Разовый'}
            </span>
          </div>

          <div style={{ display: 'flex', gap: '0.25rem' }}>
            <button
              className="btn btn-ghost btn-circle btn-sm"
              onClick={() => onEdit(source)}
              title="Редактировать"
              disabled={source.archived}
            >
              <Edit2 size={14} />
            </button>
            <button
              className="btn btn-ghost btn-circle btn-sm"
              onClick={() => onArchive(source.id)}
              style={{ color: source.archived ? 'var(--text-muted)' : 'var(--error)' }}
              title="Архивировать"
              disabled={source.archived}
            >
              <Archive size={14} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
