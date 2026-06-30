import { UUID } from './common';

export interface IncomeSource {
  id: UUID;
  name: string;              // e.g. "Основная работа", "Фриланс"
  type: 'fixed' | 'oneTime'; // постоянный / разовый источник
  createdAt: string;         // ISO date
  archived: boolean;         // soft delete flag
}

export interface IncomeEntry {
  id: UUID;
  sourceId: UUID;            // link to IncomeSource
  amount: number;            // amount in local currency (as numeric value)
  date: string;              // ISO 8601 "YYYY-MM-DD"
  comment?: string;
  createdAt: string;
  updatedAt: string;
}
