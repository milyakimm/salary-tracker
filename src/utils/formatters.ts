import { APP_CURRENCY } from '../constants/currency';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat(APP_CURRENCY.locale, {
    style: 'decimal',
    maximumFractionDigits: 0,
  }).format(amount) + ' ' + APP_CURRENCY.symbol;
}

export function formatDateFull(dateStr: string): string {
  try {
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    const date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    
    // formats like: "25 июня 2026 г."
    return new Intl.DateTimeFormat('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(date);
  } catch {
    return dateStr;
  }
}
