import { createContext, useContext } from 'react';

export type AlertType = 'success' | 'error' | 'info';

export interface AlertOptions {
  message: string;
  type?: AlertType;
  details?: string[];
  duration?: number;
}

export interface AlertContextType {
  showAlert: (options: AlertOptions) => void;
}

export const AlertContext = createContext<AlertContextType | undefined>(undefined);

export const useAlert = () => {
  const context = useContext(AlertContext);
  if (!context) {
    throw new Error('useAlert must be used within a provider');
  }
  return context;
};