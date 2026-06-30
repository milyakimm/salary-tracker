import { v4 as uuidv4 } from 'uuid';
import { AppState, STORAGE_KEY, CURRENT_SCHEMA_VERSION } from './schema';
import { DEFAULT_EXPENSE_CATEGORIES } from '../constants/categories';

export const getInitialState = (): AppState => {
  const expenseCategories = DEFAULT_EXPENSE_CATEGORIES.map(cat => ({
    ...cat,
    id: uuidv4(),
  }));

  const defaultIncomeSources = [
    {
      id: uuidv4(),
      name: 'Основная работа',
      type: 'fixed' as const,
      createdAt: new Date().toISOString(),
      archived: false,
    },
    {
      id: uuidv4(),
      name: 'Фриланс',
      type: 'oneTime' as const,
      createdAt: new Date().toISOString(),
      archived: false,
    }
  ];

  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    incomeSources: defaultIncomeSources,
    incomeEntries: [],
    expenseCategories,
    expenseEntries: [],
    settings: {
      theme: 'dark',
    },
  };
};

export function loadAppState(): AppState {
  try {
    const rawData = localStorage.getItem(STORAGE_KEY);
    if (!rawData) {
      const state = getInitialState();
      saveAppState(state);
      return state;
    }

    const parsed = JSON.parse(rawData) as AppState;
    
    // Simple schema check: make sure critical arrays exist
    if (
      typeof parsed !== 'object' ||
      parsed === null ||
      !Array.isArray(parsed.incomeSources) ||
      !Array.isArray(parsed.incomeEntries) ||
      !Array.isArray(parsed.expenseCategories) ||
      !Array.isArray(parsed.expenseEntries)
    ) {
      console.warn('Invalid storage schema, resetting to default');
      const state = getInitialState();
      saveAppState(state);
      return state;
    }

    return parsed;
  } catch (error) {
    console.error('Failed to load AppState from localStorage', error);
    return getInitialState();
  }
}

export function saveAppState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Failed to save AppState to localStorage', error);
  }
}
