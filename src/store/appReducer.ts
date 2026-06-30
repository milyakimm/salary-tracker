import { AppState } from '../persistence/schema';
import { IncomeSource, IncomeEntry } from '../types/income';
import { ExpenseCategory, ExpenseEntry } from '../types/expense';
import { getInitialState } from '../persistence/storage';

export type AppAction =
  | { type: 'LOAD_STATE'; payload: AppState }
  | { type: 'ADD_INCOME_SOURCE'; payload: IncomeSource }
  | { type: 'UPDATE_INCOME_SOURCE'; payload: IncomeSource }
  | { type: 'ARCHIVE_INCOME_SOURCE'; payload: string }
  | { type: 'ADD_INCOME_ENTRY'; payload: IncomeEntry }
  | { type: 'UPDATE_INCOME_ENTRY'; payload: IncomeEntry }
  | { type: 'DELETE_INCOME_ENTRY'; payload: string }
  | { type: 'ADD_EXPENSE_CATEGORY'; payload: ExpenseCategory }
  | { type: 'UPDATE_EXPENSE_CATEGORY'; payload: ExpenseCategory }
  | { type: 'ARCHIVE_EXPENSE_CATEGORY'; payload: string }
  | { type: 'ADD_EXPENSE_ENTRY'; payload: ExpenseEntry }
  | { type: 'UPDATE_EXPENSE_ENTRY'; payload: ExpenseEntry }
  | { type: 'DELETE_EXPENSE_ENTRY'; payload: string }
  | { type: 'SET_THEME'; payload: 'light' | 'dark' }
  | { type: 'CLEAR_DATA' };

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'LOAD_STATE':
      return action.payload;

    case 'ADD_INCOME_SOURCE':
      return {
        ...state,
        incomeSources: [...state.incomeSources, action.payload]
      };

    case 'UPDATE_INCOME_SOURCE':
      return {
        ...state,
        incomeSources: state.incomeSources.map(s => (s.id === action.payload.id ? action.payload : s))
      };

    case 'ARCHIVE_INCOME_SOURCE':
      return {
        ...state,
        incomeSources: state.incomeSources.map(s => (s.id === action.payload ? { ...s, archived: true } : s))
      };

    case 'ADD_INCOME_ENTRY':
      return {
        ...state,
        incomeEntries: [...state.incomeEntries, action.payload]
      };

    case 'UPDATE_INCOME_ENTRY':
      return {
        ...state,
        incomeEntries: state.incomeEntries.map(e => (e.id === action.payload.id ? action.payload : e))
      };

    case 'DELETE_INCOME_ENTRY':
      return {
        ...state,
        incomeEntries: state.incomeEntries.filter(e => e.id !== action.payload)
      };

    case 'ADD_EXPENSE_CATEGORY':
      return {
        ...state,
        expenseCategories: [...state.expenseCategories, action.payload]
      };

    case 'UPDATE_EXPENSE_CATEGORY':
      return {
        ...state,
        expenseCategories: state.expenseCategories.map(c => (c.id === action.payload.id ? action.payload : c))
      };

    case 'ARCHIVE_EXPENSE_CATEGORY':
      return {
        ...state,
        expenseCategories: state.expenseCategories.map(c => (c.id === action.payload ? { ...c, archived: true } : c))
      };

    case 'ADD_EXPENSE_ENTRY':
      return {
        ...state,
        expenseEntries: [...state.expenseEntries, action.payload]
      };

    case 'UPDATE_EXPENSE_ENTRY':
      return {
        ...state,
        expenseEntries: state.expenseEntries.map(e => (e.id === action.payload.id ? action.payload : e))
      };

    case 'DELETE_EXPENSE_ENTRY':
      return {
        ...state,
        expenseEntries: state.expenseEntries.filter(e => e.id !== action.payload)
      };

    case 'SET_THEME':
      return {
        ...state,
        settings: {
          ...state.settings,
          theme: action.payload
        }
      };

    case 'CLEAR_DATA':
      return getInitialState();

    default:
      return state;
  }
}
