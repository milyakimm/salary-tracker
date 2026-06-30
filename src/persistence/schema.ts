import { IncomeSource, IncomeEntry } from '../types/income';
import { ExpenseCategory, ExpenseEntry } from '../types/expense';

export interface AppState {
  schemaVersion: number;
  incomeSources: IncomeSource[];
  incomeEntries: IncomeEntry[];
  expenseCategories: ExpenseCategory[];
  expenseEntries: ExpenseEntry[];
  settings: {
    theme: 'light' | 'dark';
  };
}

export const STORAGE_KEY = 'finance-tracker-data';
export const CURRENT_SCHEMA_VERSION = 1;
