import { PeriodRange, Transaction, UUID } from '../types/common';
import { IncomeEntry, IncomeSource } from '../types/income';
import { ExpenseEntry, ExpenseCategory } from '../types/expense';
import { isDateInPeriod } from './dateUtils';
import { subMonths, format } from 'date-fns';

export function filterByPeriod<T extends { date: string }>(
  items: T[],
  period: PeriodRange
): T[] {
  return items.filter(item => isDateInPeriod(item.date, period));
}

export function calculateTotalIncome(entries: IncomeEntry[]): number {
  return entries.reduce((sum, item) => sum + item.amount, 0);
}

export function calculateTotalExpense(entries: ExpenseEntry[]): number {
  return entries.reduce((sum, item) => sum + item.amount, 0);
}

export function groupIncomeBySource(
  entries: IncomeEntry[],
  sources: IncomeSource[]
): { sourceId: UUID; sourceName: string; amount: number }[] {
  const sourceMap = new Map<UUID, string>();
  sources.forEach(s => sourceMap.set(s.id, s.name));

  const amountMap = new Map<UUID, number>();
  entries.forEach(e => {
    amountMap.set(e.sourceId, (amountMap.get(e.sourceId) || 0) + e.amount);
  });

  return Array.from(amountMap.entries())
    .map(([sourceId, amount]) => ({
      sourceId,
      sourceName: sourceMap.get(sourceId) || 'Неизвестный источник',
      amount
    }))
    .sort((a, b) => b.amount - a.amount);
}

export function groupExpenseByCategory(
  entries: ExpenseEntry[],
  categories: ExpenseCategory[]
): { categoryId: UUID; categoryName: string; amount: number; percent: number }[] {
  const catMap = new Map<UUID, string>();
  categories.forEach(c => catMap.set(c.id, c.name));

  const amountMap = new Map<UUID, number>();
  let total = 0;
  entries.forEach(e => {
    amountMap.set(e.categoryId, (amountMap.get(e.categoryId) || 0) + e.amount);
    total += e.amount;
  });

  return Array.from(amountMap.entries())
    .map(([categoryId, amount]) => ({
      categoryId,
      categoryName: catMap.get(categoryId) || 'Неизвестная категория',
      amount,
      percent: total > 0 ? (amount / total) * 100 : 0
    }))
    .sort((a, b) => b.amount - a.amount);
}

export function buildMonthlyTrend(
  incomeEntries: IncomeEntry[],
  expenseEntries: ExpenseEntry[],
  monthsCount: number
): { month: string; income: number; expense: number }[] {
  const trend: { month: string; income: number; expense: number }[] = [];
  const now = new Date();

  for (let i = monthsCount - 1; i >= 0; i--) {
    const d = subMonths(now, i);
    const monthKey = format(d, 'yyyy-MM');
    const monthName = new Intl.DateTimeFormat('ru-RU', { month: 'short', year: '2-digit' }).format(d);

    const monthIncome = incomeEntries
      .filter(e => e.date.startsWith(monthKey))
      .reduce((sum, e) => sum + e.amount, 0);

    const monthExpense = expenseEntries
      .filter(e => e.date.startsWith(monthKey))
      .reduce((sum, e) => sum + e.amount, 0);

    trend.push({
      month: monthName,
      income: monthIncome,
      expense: monthExpense
    });
  }

  return trend;
}

export function mergeToTransactions(
  incomeEntries: IncomeEntry[],
  expenseEntries: ExpenseEntry[],
  sources: IncomeSource[],
  categories: ExpenseCategory[]
): Transaction[] {
  const sourceMap = new Map<UUID, string>();
  sources.forEach(s => sourceMap.set(s.id, s.name));

  const catMap = new Map<UUID, string>();
  categories.forEach(c => catMap.set(c.id, c.name));

  const incomes: Transaction[] = incomeEntries.map(e => ({
    id: e.id,
    type: 'income',
    amount: e.amount,
    date: e.date,
    label: sourceMap.get(e.sourceId) || 'Доход',
    categoryOrSourceId: e.sourceId
  }));

  const expenses: Transaction[] = expenseEntries.map(e => ({
    id: e.id,
    type: 'expense',
    amount: e.amount,
    date: e.date,
    label: e.description || catMap.get(e.categoryId) || 'Расход',
    categoryOrSourceId: e.categoryId,
    isRecurring: e.isRecurring
  }));

  return [...incomes, ...expenses].sort((a, b) => {
    if (a.date !== b.date) {
      return b.date.localeCompare(a.date);
    }
    return b.id.localeCompare(a.id);
  });
}
