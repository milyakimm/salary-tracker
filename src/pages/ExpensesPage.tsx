import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useAppStore } from '../store/useAppStore';
import { ExpenseCategoryList } from '../components/expense/ExpenseCategoryList';
import { ExpenseCategoryForm } from '../components/expense/ExpenseCategoryForm';
import { ExpenseEntryForm } from '../components/expense/ExpenseEntryForm';
import { TransactionList } from '../components/transactions/TransactionList';
import { Modal } from '../components/common/Modal';
import { Button } from '../components/common/Button';
import { Plus, ListCollapse } from 'lucide-react';
import { getPeriodRange } from '../utils/dateUtils';
import { filterByPeriod, mergeToTransactions } from '../utils/calculations';
import { ExpenseCategory, ExpenseEntry } from '../types/expense';
import { Transaction } from '../types/common';

export const ExpensesPage: React.FC = () => {
  const { state, dispatch } = useAppStore();

  const [period] = useState(() => getPeriodRange('currentMonth'));

  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<ExpenseCategory | null>(null);

  const [isEntryModalOpen, setIsEntryModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<ExpenseEntry | null>(null);

  // Filter entries for the current month
  const filteredEntries = filterByPeriod(state.expenseEntries, period);

  // Generate unified transactions representation but only for expenses
  const expenseTransactions: Transaction[] = mergeToTransactions(
    [],
    filteredEntries,
    [],
    state.expenseCategories
  );

  // Category Actions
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
    if (window.confirm('Архивировать эту категорию? Расходы по ней нельзя будет добавить, но существующие сохранятся.')) {
      dispatch({ type: 'ARCHIVE_EXPENSE_CATEGORY', payload: id });
    }
  };

  // Entry Actions
  const handleAddEntryClick = () => {
    setEditingEntry(null);
    setIsEntryModalOpen(true);
  };

  const handleEditEntryClick = (transaction: Transaction) => {
    const entry = state.expenseEntries.find(e => e.id === transaction.id);
    if (entry) {
      setEditingEntry(entry);
      setIsEntryModalOpen(true);
    }
  };

  const handleEntrySubmit = (data: {
    categoryId: string;
    amount: number;
    date: string;
    description: string;
    comment?: string;
    isRecurring: boolean;
    recurrenceRule?: { frequency: 'monthly' | 'weekly' | 'yearly'; dayOfPeriod: number };
  }) => {
    if (editingEntry) {
      dispatch({
        type: 'UPDATE_EXPENSE_ENTRY',
        payload: {
          ...editingEntry,
          ...data,
          updatedAt: new Date().toISOString(),
        },
      });
    } else {
      const newEntry: ExpenseEntry = {
        id: uuidv4(),
        ...data,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      dispatch({ type: 'ADD_EXPENSE_ENTRY', payload: newEntry });
    }
    setIsEntryModalOpen(false);
    setEditingEntry(null);
  };

  const handleEntryDelete = (id: string) => {
    if (window.confirm('Вы действительно хотите удалить эту запись о расходе?')) {
      dispatch({ type: 'DELETE_EXPENSE_ENTRY', payload: id });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%' }}>
      <div className="flex-between">
        <h1>Управление расходами</h1>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <Button type="button" variant="secondary" icon={<Plus size={16} />} onClick={handleAddCategoryClick} size="sm">
            Категория
          </Button>
          <Button type="button" variant="primary" icon={<Plus size={16} />} onClick={handleAddEntryClick} size="sm">
            Новый расход
          </Button>
        </div>
      </div>

      <div className="grid-cols-2" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
        {/* Left Column: Categories */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <ListCollapse size={20} className="logo-icon" />
            <h2 style={{ fontSize: '1.1rem' }}>Категории расходов</h2>
          </div>
          <ExpenseCategoryList
            categories={state.expenseCategories}
            onEdit={handleEditCategoryClick}
            onArchive={handleArchiveCategory}
          />
        </div>

        {/* Right Column: Recent Entries */}
        <div>
          <div style={{ marginBottom: '1rem' }}>
            <h2 style={{ fontSize: '1.1rem' }}>Расходы за этот месяц</h2>
          </div>
          <TransactionList
            transactions={expenseTransactions}
            onEdit={handleEditEntryClick}
            onDelete={handleEntryDelete}
          />
        </div>
      </div>

      {/* Category Modal */}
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

      {/* Entry Modal */}
      <Modal
        isOpen={isEntryModalOpen}
        onClose={() => setIsEntryModalOpen(false)}
        title={editingEntry ? 'Редактировать расход' : 'Добавить расход'}
      >
        <ExpenseEntryForm
          categories={state.expenseCategories}
          initialValues={editingEntry || undefined}
          onSubmit={handleEntrySubmit}
          onCancel={() => setIsEntryModalOpen(false)}
        />
      </Modal>
    </div>
  );
};
