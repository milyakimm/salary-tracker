import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { Button } from '../common/Button';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { Trash2 } from 'lucide-react';

export const ClearDataButton: React.FC = () => {
  const { dispatch } = useAppStore();
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const handleClear = () => {
    dispatch({ type: 'CLEAR_DATA' });
    alert('Все данные были сброшены к начальным настройкам.');
  };

  return (
    <div className="card" style={{ border: '1px solid rgba(244, 63, 94, 0.3)', backgroundColor: 'rgba(244, 63, 94, 0.02)' }}>
      <h3 style={{ marginBottom: '0.75rem', color: 'var(--error)', fontSize: '1.05rem', fontWeight: 700 }}>
        Опасная зона
      </h3>
      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
        Сброс приложения приведет к безвозвратному удалению всей вашей истории доходов и расходов, пользовательских источников и категорий.
      </p>

      <Button type="button" variant="danger" icon={<Trash2 size={16} />} onClick={() => setIsConfirmOpen(true)} size="sm">
        Удалить все данные
      </Button>

      <ConfirmDialog
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleClear}
        title="Сбросить все данные?"
        message="Вы собираетесь удалить все доходы, расходы, категории и источники. Восстановить эти данные будет невозможно без резервной копии."
        confirmText="Да, удалить всё"
        cancelText="Отмена"
        type="danger"
      />
    </div>
  );
};
