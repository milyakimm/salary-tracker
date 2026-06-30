import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { getPeriodRange } from '../utils/dateUtils';
import { mergeToTransactions } from '../utils/calculations';
import { Transaction } from '../types/common';
import { TransactionSearch } from '../components/transactions/TransactionSearch';
import { TransactionFilters, FilterState } from '../components/transactions/TransactionFilters';
import { TransactionList } from '../components/transactions/TransactionList';
import { Modal } from '../components/common/Modal';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { IncomeEntryForm } from '../components/income/IncomeEntryForm';
import { ExpenseEntryForm } from '../components/expense/ExpenseEntryForm';

export const TransactionsPage: React.FC = () => {
  const { state, dispatch } = useAppStore();

  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<FilterState>(() => {
    const range = getPeriodRange('currentMonth');
    return {
      type: 'all',
      categoryOrSourceId: 'all',
      startDate: range.startDate,
      endDate: range.endDate,
    };
  });

  const [editingTx, setEditingTx] = useState<Transaction | null>(null);
  const [deletingTx, setDeletingTx] = useState<{ id: string; type: 'income' | 'expense' } | null>(null);

  // 1. Get unified transaction list
  let txs = mergeToTransactions(
    state.incomeEntries,
    state.expenseEntries,
    state.incomeSources,
    state.expenseCategories
  );

  // 2. Filter by search query (label or comment)
  if (search.trim() !== '') {
    const query = search.toLowerCase();
    txs = txs.filter((t) => {
      const matchLabel = t.label.toLowerCase().includes(query);
      let matchComment = false;
      if (t.type === 'income') {
        const entry = state.incomeEntries.find((e) => e.id === t.id);
        matchComment = !!entry?.comment?.toLowerCase().includes(query);
      } else {
        const entry = state.expenseEntries.find((e) => e.id === t.id);
        matchComment = !!entry?.comment?.toLowerCase().includes(query);
      }
      return matchLabel || matchComment;
    });
  }

  // 3. Filter by type
  if (filters.type !== 'all') {
    txs = txs.filter((t) => t.type === filters.type);
  }

  // 4. Filter by category/source ID
  if (filters.categoryOrSourceId !== 'all') {
    txs = txs.filter((t) => t.categoryOrSourceId === filters.categoryOrSourceId);
  }

  // 5. Filter by dates
  txs = txs.filter((t) => t.date >= filters.startDate && t.date <= filters.endDate);

  // 6. Action handlers
  const handleEditSelect = (transaction: Transaction) => {
    setEditingTx(transaction);
  };

  const handleEditSubmit = (data: any) => {
    if (!editingTx) return;

    if (editingTx.type === 'income') {
      const original = state.incomeEntries.find(e => e.id === editingTx.id);
      dispatch({
        type: 'UPDATE_INCOME_ENTRY',
        payload: {
          ...original!,
          ...data,
          updatedAt: new Date().toISOString()
        }
      });
    } else {
      const original = state.expenseEntries.find(e => e.id === editingTx.id);
      dispatch({
        type: 'UPDATE_EXPENSE_ENTRY',
        payload: {
          ...original!,
          ...data,
          updatedAt: new Date().toISOString()
        }
      });
    }
    setEditingTx(null);
  };

  const handleDeleteSelect = (id: string, type: 'income' | 'expense') => {
    setDeletingTx({ id, type });
  };

  const handleDeleteConfirm = () => {
    if (!deletingTx) return;

    if (deletingTx.type === 'income') {
      dispatch({ type: 'DELETE_INCOME_ENTRY', payload: deletingTx.id });
    } else {
      dispatch({ type: 'DELETE_EXPENSE_ENTRY', payload: deletingTx.id });
    }
    setDeletingTx(null);
  };

  // Find original editing entry objects
  const editingIncomeEntry = editingTx?.type === 'income'
    ? state.incomeEntries.find(e => e.id === editingTx.id)
    : undefined;

  const editingExpenseEntry = editingTx?.type === 'expense'
    ? state.expenseEntries.find(e => e.id === editingTx.id)
    : undefined;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%' }}>
      <div className="flex-between">
        <h1>История операций</h1>
      </div>

      <TransactionSearch value={search} onChange={setSearch} />
      <TransactionFilters filters={filters} onChange={setFilters} />

      <TransactionList
        transactions={txs}
        onEdit={handleEditSelect}
        onDelete={handleDeleteSelect}
      />

      {/* Edit Entry Modal */}
      <Modal
        isOpen={!!editingTx}
        onClose={() => setEditingTx(null)}
        title={editingTx?.type === 'income' ? 'Редактировать доход' : 'Редактировать расход'}
      >
        {editingTx?.type === 'income' && editingIncomeEntry && (
          <IncomeEntryForm
            sources={state.incomeSources}
            initialValues={editingIncomeEntry}
            onSubmit={handleEditSubmit}
            onCancel={() => setEditingTx(null)}
          />
        )}
        {editingTx?.type === 'expense' && editingExpenseEntry && (
          <ExpenseEntryForm
            categories={state.expenseCategories}
            initialValues={editingExpenseEntry}
            onSubmit={handleEditSubmit}
            onCancel={() => setEditingTx(null)}
          />
        )}
      </Modal>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={!!deletingTx}
        onClose={() => setDeletingTx(null)}
        onConfirm={handleDeleteConfirm}
        title="Удаление операции"
        message="Вы уверены, что хотите удалить эту операцию из истории? Это действие нельзя отменить."
        confirmText="Удалить"
        cancelText="Отмена"
        type="danger"
      />
    </div>
  );
};
