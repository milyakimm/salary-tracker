import React from 'react';
import { ExpenseCategory } from '../../types/expense';
import { Edit2, Archive } from 'lucide-react';
import * as Lucide from 'lucide-react';

interface ExpenseCategoryListProps {
  categories: ExpenseCategory[];
  onEdit: (cat: ExpenseCategory) => void;
  onArchive: (id: string) => void;
}

const CategoryIcon = ({ name, size = 18 }: { name?: string; size?: number }) => {
  const IconComponent = (Lucide as any)[name || 'MoreHorizontal'] || Lucide.MoreHorizontal;
  return <IconComponent size={size} />;
};

export const ExpenseCategoryList: React.FC<ExpenseCategoryListProps> = ({
  categories,
  onEdit,
  onArchive,
}) => {
  const sorted = [...categories].sort((a, b) => {
    if (a.archived !== b.archived) {
      return a.archived ? 1 : -1;
    }
    if (a.isCustom !== b.isCustom) {
      return a.isCustom ? -1 : 1;
    }
    return a.name.localeCompare(b.name);
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      {sorted.map((category) => (
        <div
          key={category.id}
          className="card"
          style={{
            padding: '0.875rem 1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            opacity: category.archived ? 0.5 : 1,
            borderRadius: 'var(--radius-md)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              padding: '0.5rem',
              borderRadius: '50%',
              backgroundColor: 'var(--bg-tertiary)',
              color: 'var(--text-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <CategoryIcon name={category.icon} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.925rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  {category.name}
                </span>
                {category.archived && (
                  <span className="badge badge-secondary" style={{ fontSize: '0.65rem', textTransform: 'none', padding: '0.1rem 0.35rem' }}>
                    архив
                  </span>
                )}
                {!category.isCustom && !category.archived && (
                  <span className="badge badge-secondary" style={{ fontSize: '0.65rem', textTransform: 'none', padding: '0.1rem 0.35rem', color: 'var(--accent-primary)', backgroundColor: 'rgba(99, 102, 241, 0.05)' }}>
                    системная
                  </span>
                )}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.25rem' }}>
            <button
              className="btn btn-ghost btn-circle btn-sm"
              onClick={() => onEdit(category)}
              title="Редактировать"
              disabled={category.archived || !category.isCustom}
            >
              <Edit2 size={14} />
            </button>
            <button
              className="btn btn-ghost btn-circle btn-sm"
              onClick={() => onArchive(category.id)}
              style={{ color: category.archived ? 'var(--text-muted)' : 'var(--error)' }}
              title="Архивировать"
              disabled={category.archived || !category.isCustom}
            >
              <Archive size={14} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
