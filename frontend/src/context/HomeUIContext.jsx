import { createContext, useContext } from 'react';

export const HomeUIContext = createContext(null);

export function useHomeUIContext() {
  const ctx = useContext(HomeUIContext);
  if (!ctx) {
    throw new Error('useHomeUIContext must be used within HomeUIContext.Provider');
  }
  return ctx;
}
