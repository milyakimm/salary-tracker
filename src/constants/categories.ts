import { ExpenseCategory } from '../types/expense';

export const DEFAULT_EXPENSE_CATEGORIES: Omit<ExpenseCategory, 'id'>[] = [
  { name: 'Подписки', isCustom: false, icon: 'Repeat', archived: false },
  { name: 'Коммунальные услуги', isCustom: false, icon: 'Plug', archived: false },
  { name: 'Продукты', isCustom: false, icon: 'ShoppingCart', archived: false },
  { name: 'Аренда / ипотека', isCustom: false, icon: 'Home', archived: false },
  { name: 'Транспорт', isCustom: false, icon: 'Car', archived: false },
  { name: 'Здоровье', isCustom: false, icon: 'HeartPulse', archived: false },
  { name: 'Развлечения', isCustom: false, icon: 'Film', archived: false },
  { name: 'Прочее', isCustom: false, icon: 'MoreHorizontal', archived: false },
];
