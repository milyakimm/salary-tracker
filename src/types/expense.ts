import { UUID, RecurrenceRule } from './common';

export interface ExpenseCategory {
  id: UUID;
  name: string;
  isCustom: boolean; // false for default categories, true for user-created ones
  icon?: string;     // lucide icon name
  archived: boolean; // soft delete flag
}

export interface ExpenseEntry {
  id: UUID;
  categoryId: UUID;
  amount: number;
  date: string;        // ISO 8601 YYYY-MM-DD
  description: string; // e.g. "Netflix", "Rent"
  comment?: string;
  isRecurring: boolean;
  recurrenceRule?: RecurrenceRule;
  createdAt: string;
  updatedAt: string;
}
