import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Alert } from '@/components/ui/Alert';
import { AlertContext, type AlertOptions, type AlertType } from './AlertContext';

const DEFAULT_ALERT_DURATION = 5000;

interface ActiveAlert {
  message: string;
  type: AlertType;
  details?: string[];
}

export const AlertProvider = ({ children }: { children: ReactNode }) => {
  const [alert, setAlert] = useState<ActiveAlert | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = useCallback(() => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const closeAlert = useCallback(() => {
    clearTimer();
    setAlert(null);
  }, [clearTimer]);

  const showAlert = useCallback(
    ({ message, type = 'info', details, duration = DEFAULT_ALERT_DURATION }: AlertOptions) => {
      clearTimer();
      setAlert({ message, type, details });
      timeoutRef.current = setTimeout(() => {
        timeoutRef.current = null;
        setAlert(null);
      }, duration);
    },
    [clearTimer]
  );

  useEffect(() => {
    return () => {
      clearTimer();
    };
  }, [clearTimer]);

  return (
    <AlertContext.Provider value={{ showAlert }}>
      {children}
      {alert && (
        <Alert
          message={alert.message}
          type={alert.type}
          details={alert.details}
          onClose={closeAlert}
        />
      )}
    </AlertContext.Provider>
  );
};