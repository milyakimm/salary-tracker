export type UUID = string;

export type RecurrenceFrequency = 'weekly' | 'monthly' | 'yearly';

export interface RecurrenceRule {
  frequency: RecurrenceFrequency;
  dayOfPeriod: number; // day of month (1-31) or day of week (1-7)
}

export type PeriodPreset = 'currentMonth' | 'lastMonth' | 'currentYear' | 'custom';

export interface PeriodRange {
  preset: PeriodPreset;
  startDate: string; // ISO 8601 YYYY-MM-DD
  endDate: string; // ISO 8601 YYYY-MM-DD
}

export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: UUID;
  type: TransactionType;
  amount: number;
  date: string;
  label: string; // source name for income, description for expense
  categoryOrSourceId: UUID;
  isRecurring?: boolean; // only for expense
}
