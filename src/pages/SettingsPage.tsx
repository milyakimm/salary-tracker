import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useAppStore } from '../store/useAppStore';
import { DataExportImport } from '../components/settings/DataExportImport';
import { ClearDataButton } from '../components/settings/ClearDataButton';
import { IncomeSourceList } from '../components/income/IncomeSourceList';
import { IncomeSourceForm } from '../components/income/IncomeSourceForm';
import { ExpenseCategoryList } from '../components/expense/ExpenseCategoryList';
import { ExpenseCategoryForm } from '../components/expense/ExpenseCategoryForm';
import { Modal } from '../components/common/Modal';
import { Button } from '../components/common/Button';
import { Plus, PiggyBank, ListCollapse } from 'lucide-react';
import { IncomeSource } from '../types/income';
import { ExpenseCategory } from '../types/expense';

export const SettingsPage: React.FC = () => {
  const { state, dispatch } = useAppStore();

  const [isSourceModalOpen, setIsSourceModalOpen] = useState(false);
  const [editingSource, setEditingSource] = useState<IncomeSource | null>(null);

  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<ExpenseCategory | null>(null);

  // Source Handlers
  const handleAddSourceClick = () => {
    setEditingSource(null);
    setIsSourceModalOpen(true);
  };

  const handleEditSourceClick = (source: IncomeSource) => {
    setEditingSource(source);
    setIsSourceModalOpen(true);
  };

  const handleSourceSubmit = (data: { name: string; type: 'fixed' | 'oneTime' }) => {
    if (editingSource) {
      dispatch({
        type: 'UPDATE_INCOME_SOURCE',
        payload: {
          ...editingSource,
          name: data.name,
          type: data.type,
        },
      });
    } else {
      const newSource: IncomeSource = {
        id: uuidv4(),
        name: data.name,
        type: data.type,
        createdAt: new Date().toISOString(),
        archived: false,
      };
      dispatch({ type: 'ADD_INCOME_SOURCE', payload: newSource });
    }
    setIsSourceModalOpen(false);
    setEditingSource(null);
  };

  const handleArchiveSource = (id: string) => {
    if (window.confirm('Архивировать этот источник дохода?')) {
      dispatch({ type: 'ARCHIVE_INCOME_SOURCE', payload: id });
    }
  };

  // Category Handlers
  const handleAddCategoryClick = () => {
    setEditingCategory(null);
    setIsCategoryModalOpen(true);
  };

  const handleEditCategoryClick = (category: ExpenseCategory) => {
    setEditingCategory(category);
    setIsCategoryModalOpen(true);
  };

  const handleCategorySubmit = (data: { name: string; icon: string }) => {
    if (editingCategory) {
      dispatch({
        type: 'UPDATE_EXPENSE_CATEGORY',
        payload: {
          ...editingCategory,
          name: data.name,
          icon: data.icon,
        },
      });
    } else {
      const newCategory: ExpenseCategory = {
        id: uuidv4(),
        name: data.name,
        isCustom: true,
        icon: data.icon,
        archived: false,
      };
      dispatch({ type: 'ADD_EXPENSE_CATEGORY', payload: newCategory });
    }
    setIsCategoryModalOpen(false);
    setEditingCategory(null);
  };

  const handleArchiveCategory = (id: string) => {
    if (window.confirm('Архивировать эту категорию расходов?')) {
      dispatch({ type: 'ARCHIVE_EXPENSE_CATEGORY', payload: id });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%' }}>
      <div className="flex-between">
        <h1>Настройки системы</h1>
      </div>

      <DataExportImport />

      <div className="grid-cols-2" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
        {/* Source Manager Section */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', minHeight: '340px' }}>
          <div className="flex-between" style={{ marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <PiggyBank size={18} className="logo-icon" />
              <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Управление источниками</h3>
            </div>
            <Button type="button" variant="primary" icon={<Plus size={14} />} onClick={handleAddSourceClick} size="sm">
              Добавить
            </Button>
          </div>
          <div style={{ overflowY: 'auto', flex: 1, maxHeight: '350px', paddingRight: '0.25rem' }}>
            <IncomeSourceList
              sources={state.incomeSources}
              onEdit={handleEditSourceClick}
              onArchive={handleArchiveSource}
            />
          </div>
        </div>

        {/* Category Manager Section */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', minHeight: '340px' }}>
          <div className="flex-between" style={{ marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ListCollapse size={18} className="logo-icon" />
              <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Управление категориями</h3>
            </div>
            <Button type="button" variant="primary" icon={<Plus size={14} />} onClick={handleAddCategoryClick} size="sm">
              Добавить
            </Button>
          </div>
          <div style={{ overflowY: 'auto', flex: 1, maxHeight: '350px', paddingRight: '0.25rem' }}>
            <ExpenseCategoryList
              categories={state.expenseCategories}
              onEdit={handleEditCategoryClick}
              onArchive={handleArchiveCategory}
            />
          </div>
        </div>
      </div>

      <ClearDataButton />

      {/* Source Edit Modal */}
      <Modal
        isOpen={isSourceModalOpen}
        onClose={() => setIsSourceModalOpen(false)}
        title={editingSource ? 'Редактировать источник' : 'Добавить источник'}
      >
        <IncomeSourceForm
          initialValues={editingSource || undefined}
          onSubmit={handleSourceSubmit}
          onCancel={() => setIsSourceModalOpen(false)}
        />
      </Modal>

      {/* Category Edit Modal */}
      <Modal
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
        title={editingCategory ? 'Редактировать категорию' : 'Добавить категорию'}
      >
        <ExpenseCategoryForm
          initialValues={editingCategory || undefined}
          onSubmit={handleCategorySubmit}
          onCancel={() => setIsCategoryModalOpen(false)}
        />
      </Modal>
    </div>
  );
};
