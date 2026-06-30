import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { ReportPeriodSelector } from '../components/reports/ReportPeriodSelector';
import { MonthlyTrendChart } from '../components/reports/MonthlyTrendChart';
import { CategoryBreakdownChart } from '../components/reports/CategoryBreakdownChart';
import { buildMonthlyTrend, groupExpenseByCategory } from '../utils/calculations';
import { subMonths, format, startOfMonth } from 'date-fns';

export const ReportsPage: React.FC = () => {
  const { state } = useAppStore();
  const [monthsCount, setMonthsCount] = useState(6);

  // 1. Calculate Monthly Trend (Income vs Expense)
  const monthlyTrendData = buildMonthlyTrend(
    state.incomeEntries,
    state.expenseEntries,
    monthsCount
  );

  // 2. Calculate Category Breakdown for the same trend period
  const now = new Date();
  const rangeStart = format(startOfMonth(subMonths(now, monthsCount - 1)), 'yyyy-MM-dd');
  const rangeEnd = format(now, 'yyyy-MM-dd');

  const reportExpenses = state.expenseEntries.filter(
    (e) => e.date >= rangeStart && e.date <= rangeEnd
  );

  const categoryBreakdownData = groupExpenseByCategory(
    reportExpenses,
    state.expenseCategories
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%' }}>
      <div className="flex-between">
        <h1>Аналитика и Отчеты</h1>
      </div>

      <ReportPeriodSelector value={monthsCount} onChange={setMonthsCount} />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
        <MonthlyTrendChart data={monthlyTrendData} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem', marginTop: '0.5rem' }}>
        <CategoryBreakdownChart data={categoryBreakdownData} />
      </div>
    </div>
  );
};
