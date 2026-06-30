import { AppState } from './schema';
import { Transaction } from '../types/common';
import { APP_CURRENCY } from '../constants/currency';

export function exportToJSON(state: AppState): void {
  const jsonStr = JSON.stringify(state, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", url);
  const dateStr = new Date().toISOString().split('T')[0];
  downloadAnchor.setAttribute("download", `finance-tracker-backup-${dateStr}.json`);
  
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
  URL.revokeObjectURL(url);
}

export function exportToCSV(transactions: Transaction[]): void {
  const headers = ['Дата', 'Тип', 'Название/Категория', `Сумма (${APP_CURRENCY.symbol})`, 'Периодический'];
  const rows = transactions.map(t => [
    t.date,
    t.type === 'income' ? 'Доход' : 'Расход',
    t.label,
    t.amount,
    t.isRecurring ? 'Да' : 'Нет'
  ]);
  
  const csvContent = [headers, ...rows]
    .map(e => e.map(val => `"${String(val).replace(/"/g, '""')}"`).join(","))
    .join("\r\n");
    
  // Prepend BOM to ensure Excel opens Russian characters correctly
  const blob = new Blob(["\uFEFF" + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", url);
  const dateStr = new Date().toISOString().split('T')[0];
  downloadAnchor.setAttribute("download", `transactions-${dateStr}.csv`);
  
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
  URL.revokeObjectURL(url);
}

export function importFromJSON(file: File): Promise<AppState> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const result = event.target?.result;
        if (typeof result !== 'string') {
          throw new Error('Не удалось прочитать файл');
        }
        
        const state = JSON.parse(result) as AppState;
        
        if (
          typeof state !== 'object' ||
          state === null ||
          !Array.isArray(state.incomeSources) ||
          !Array.isArray(state.incomeEntries) ||
          !Array.isArray(state.expenseCategories) ||
          !Array.isArray(state.expenseEntries)
        ) {
          throw new Error('Файл не содержит валидную структуру данных приложения');
        }
        
        resolve(state);
      } catch (err) {
        reject(err instanceof Error ? err : new Error('Ошибка парсинга JSON'));
      }
    };
    reader.onerror = () => reject(new Error('Ошибка чтения файла'));
    reader.readAsText(file);
  });
}
