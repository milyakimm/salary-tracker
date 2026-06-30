import React, { createContext, useReducer, useEffect } from 'react';
import { AppState } from '../persistence/schema';
import { appReducer, AppAction } from './appReducer';
import { loadAppState, saveAppState } from '../persistence/storage';

interface AppContextProps {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

export const AppContext = createContext<AppContextProps | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, null as any, () => {
    return loadAppState();
  });

  useEffect(() => {
    const handler = setTimeout(() => {
      saveAppState(state);
    }, 300);

    return () => clearTimeout(handler);
  }, [state]);

  // Handle theme changes
  useEffect(() => {
    const root = window.document.documentElement;
    if (state.settings.theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [state.settings.theme]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};
