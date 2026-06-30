import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useAppStore } from '../store/useAppStore';
import { IncomeSourceList } from '../components/income/IncomeSourceList';
import { IncomeEntryList } from '../components/income/IncomeEntryList';
import { IncomeSourceForm } from '../components/income/IncomeSourceForm';
import { IncomeEntryForm } from '../components/income/IncomeEntryForm';
import { Modal } from '../components/common/Modal';
import { Button } from '../components/common/Button';
import { Plus, PiggyBank } from 'lucide-react';
import { getPeriodRange } from '../utils/dateUtils';
import { filterByPeriod } from '../utils/calculations';
import { IncomeSource, IncomeEntry } from '../types/income';

export const IncomePage: React.FC = () => {
  const { state, dispatch } = useAppStore();

  const [period] = useState(() => getPeriodRange('currentMonth'));

  const [isSourceModalOpen, setIsSourceModalOpen] = useState(false);
  const [editingSource, setEditingSource] = useState<IncomeSource | null>(null);

  const [isEntryModalOpen, setIsEntryModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<IncomeEntry | null>(null);

  // Filter entries for the current month
  const filteredEntries = filterByPeriod(state.incomeEntries, period);

  // Source Actions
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
    if (window.confirm('Архивировать этот источник? Новые доходы по нему нельзя будет добавить, но существующие сохранятся.')) {
      dispatch({ type: 'ARCHIVE_INCOME_SOURCE', payload: id });
    }
  };

  // Entry Actions
  const handleAddEntryClick = () => {
    setEditingEntry(null);
    setIsEntryModalOpen(true);
  };

  const handleEditEntryClick = (entry: IncomeEntry) => {
    setEditingEntry(entry);
    setIsEntryModalOpen(true);
  };

  const handleEntrySubmit = (data: { sourceId: string; amount: number; date: string; comment?: string }) => {
    if (editingEntry) {
      dispatch({
        type: 'UPDATE_INCOME_ENTRY',
        payload: {
          ...editingEntry,
          ...data,
          updatedAt: new Date().toISOString(),
        },
      });
    } else {
      const newEntry: IncomeEntry = {
        id: uuidv4(),
        ...data,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      dispatch({ type: 'ADD_INCOME_ENTRY', payload: newEntry });
    }
    setIsEntryModalOpen(false);
    setEditingEntry(null);
  };

  const handleEntryDelete = (id: string) => {
    if (window.confirm('Вы действительно хотите удалить эту запись о доходе?')) {
      dispatch({ type: 'DELETE_INCOME_ENTRY', payload: id });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%' }}>
      <div className="flex-between">
        <h1>Управление доходами</h1>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <Button type="button" variant="secondary" icon={<Plus size={16} />} onClick={handleAddSourceClick} size="sm">
            Источник
          </Button>
          <Button type="button" variant="primary" icon={<Plus size={16} />} onClick={handleAddEntryClick} size="sm">
            Новый доход
          </Button>
        </div>
      </div>

      <div className="grid-cols-2" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
        {/* Left Column: Sources */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <PiggyBank size={20} className="logo-icon" />
            <h2 style={{ fontSize: '1.1rem' }}>Источники доходов</h2>
          </div>
          <IncomeSourceList
            sources={state.incomeSources}
            onEdit={handleEditSourceClick}
            onArchive={handleArchiveSource}
          />
        </div>

        {/* Right Column: Recent Entries */}
        <div>
          <div style={{ marginBottom: '1rem' }}>
            <h2 style={{ fontSize: '1.1rem' }}>Поступления за этот месяц</h2>
          </div>
          <IncomeEntryList
            entries={filteredEntries}
            onEdit={handleEditEntryClick}
            onDelete={handleEntryDelete}
          />
        </div>
      </div>

      {/* Source Modal */}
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

      {/* Entry Modal */}
      <Modal
        isOpen={isEntryModalOpen}
        onClose={() => setIsEntryModalOpen(false)}
        title={editingEntry ? 'Редактировать доход' : 'Добавить доход'}
      >
        <IncomeEntryForm
          sources={state.incomeSources}
          initialValues={editingEntry || undefined}
          onSubmit={handleEntrySubmit}
          onCancel={() => setIsEntryModalOpen(false)}
        />
      </Modal>
    </div>
  );
};
