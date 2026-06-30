import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useAppStore } from '../store/useAppStore';
import { getPeriodRange } from '../utils/dateUtils';
import { PeriodRange } from '../types/common';
import {
  filterByPeriod,
  calculateTotalIncome,
  calculateTotalExpense,
  groupIncomeBySource,
  groupExpenseByCategory,
} from '../utils/calculations';
import { BalanceCard } from '../components/dashboard/BalanceCard';
import { PeriodSwitcher } from '../components/dashboard/PeriodSwitcher';
import { IncomeSummaryCard } from '../components/dashboard/IncomeSummaryCard';
import { ExpenseSummaryCard } from '../components/dashboard/ExpenseSummaryCard';
import { ExpenseByCategoryChart } from '../components/dashboard/ExpenseByCategoryChart';
import { QuickAddButton } from '../components/dashboard/QuickAddButton';
import { Modal } from '../components/common/Modal';
import { IncomeEntryForm } from '../components/income/IncomeEntryForm';
import { ExpenseEntryForm } from '../components/expense/ExpenseEntryForm';

export const DashboardPage: React.FC = () => {
  const { state, dispatch } = useAppStore();
  
  const [period, setPeriod] = useState<PeriodRange>(() => getPeriodRange('currentMonth'));
  const [isIncomeModalOpen, setIsIncomeModalOpen] = useState(false);
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);

  // 1. Filter entries for selected period
  const filteredIncomes = filterByPeriod(state.incomeEntries, period);
  const filteredExpenses = filterByPeriod(state.expenseEntries, period);

  // 2. Aggregate sums
  const totalIncome = calculateTotalIncome(filteredIncomes);
  const totalExpense = calculateTotalExpense(filteredExpenses);

  // 3. Groupings
  const incomeBySource = groupIncomeBySource(filteredIncomes, state.incomeSources);
  const expenseByCategory = groupExpenseByCategory(filteredExpenses, state.expenseCategories);

  // 4. Submit handlers
  const handleAddIncome = (data: { sourceId: string; amount: number; date: string; comment?: string }) => {
    const entryId = uuidv4();
    const newEntry = {
      id: entryId,
      ...data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_INCOME_ENTRY', payload: newEntry });
    setIsIncomeModalOpen(false);
  };

  const handleAddExpense = (data: {
    categoryId: string;
    amount: number;
    date: string;
    description: string;
    comment?: string;
    isRecurring: boolean;
    recurrenceRule?: { frequency: 'monthly' | 'weekly' | 'yearly'; dayOfPeriod: number };
  }) => {
    const entryId = uuidv4();
    const newEntry = {
      id: entryId,
      ...data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_EXPENSE_ENTRY', payload: newEntry });
    setIsExpenseModalOpen(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%' }}>
      <div className="flex-between">
        <h1>Сводка финансов</h1>
      </div>

      <PeriodSwitcher value={period} onChange={setPeriod} />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
        <BalanceCard income={totalIncome} expense={totalExpense} />
      </div>

      <div className="grid-cols-3" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <IncomeSummaryCard totalIncome={totalIncome} bySource={incomeBySource} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <ExpenseSummaryCard totalExpense={totalExpense} byCategory={expenseByCategory} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <ExpenseByCategoryChart data={expenseByCategory.map(c => ({ categoryName: c.categoryName, amount: c.amount }))} />
        </div>
      </div>

      <QuickAddButton
        onAddIncome={() => setIsIncomeModalOpen(true)}
        onAddExpense={() => setIsExpenseModalOpen(true)}
      />

      {/* Quick Add Income Modal */}
      <Modal
        isOpen={isIncomeModalOpen}
        onClose={() => setIsIncomeModalOpen(false)}
        title="Добавить доход"
      >
        <IncomeEntryForm
          sources={state.incomeSources}
          onSubmit={handleAddIncome}
          onCancel={() => setIsIncomeModalOpen(false)}
        />
      </Modal>

      {/* Quick Add Expense Modal */}
      <Modal
        isOpen={isExpenseModalOpen}
        onClose={() => setIsExpenseModalOpen(false)}
        title="Добавить расход"
      >
        <ExpenseEntryForm
          categories={state.expenseCategories}
          onSubmit={handleAddExpense}
          onCancel={() => setIsExpenseModalOpen(false)}
        />
      </Modal>
    </div>
  );
};
