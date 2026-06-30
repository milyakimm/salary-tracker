import { startOfMonth, endOfMonth, subMonths, startOfYear, endOfYear, format } from 'date-fns';
import { PeriodRange, PeriodPreset } from '../types/common';

export function getPeriodRange(preset: PeriodPreset, customStart?: string, customEnd?: string): PeriodRange {
  const now = new Date();
  let startDate = '';
  let endDate = '';

  switch (preset) {
    case 'currentMonth':
      startDate = format(startOfMonth(now), 'yyyy-MM-dd');
      endDate = format(endOfMonth(now), 'yyyy-MM-dd');
      break;
    case 'lastMonth':
      const lastMonth = subMonths(now, 1);
      startDate = format(startOfMonth(lastMonth), 'yyyy-MM-dd');
      endDate = format(endOfMonth(lastMonth), 'yyyy-MM-dd');
      break;
    case 'currentYear':
      startDate = format(startOfYear(now), 'yyyy-MM-dd');
      endDate = format(endOfYear(now), 'yyyy-MM-dd');
      break;
    case 'custom':
      startDate = customStart || format(startOfMonth(now), 'yyyy-MM-dd');
      endDate = customEnd || format(endOfMonth(now), 'yyyy-MM-dd');
      break;
  }

  return { preset, startDate, endDate };
}

export function isDateInPeriod(dateStr: string, period: PeriodRange): boolean {
  return dateStr >= period.startDate && dateStr <= period.endDate;
}

export function formatDateString(dateStr: string, formatStr: string = 'dd.MM.yyyy'): string {
  try {
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    const date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return format(date, formatStr);
  } catch {
    return dateStr;
  }
}
