
import React, { createContext, useState, useCallback, ReactNode, useRef } from 'react';
import { ToastMessage, ToastContextType } from './types';

let nextId = 0; // Simple ID generator for toasts

// Define an initial context value that matches ToastContextType
const initialToastContext: ToastContextType = {
  toasts: [],
  showToast: () => {
    console.warn('showToast was called without a ToastProvider being rendered.');
  },
};

export const ToastContext = createContext<ToastContextType>(initialToastContext);

interface ToastProviderProps {
  children: ReactNode;
}

export const ToastProvider: React.FC<ToastProviderProps> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const timeoutRefs = useRef<Map<string, number>>(new Map());

  const showToast = useCallback((message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = String(nextId++);
    const newToast: ToastMessage = { id, message, type };

    setToasts((prevToasts) => [...prevToasts, newToast]);

    // Clear any existing timeout for this toast if it was somehow re-shown
    if (timeoutRefs.current.has(id)) {
      clearTimeout(timeoutRefs.current.get(id));
    }

    const timeoutId = window.setTimeout(() => {
      setToasts((prevToasts) => prevToasts.filter((t) => t.id !== id));
      timeoutRefs.current.delete(id);
    }, 3000); // Toast disappears after 3 seconds

    timeoutRefs.current.set(id, timeoutId);
  }, []);

  // Include the toasts state in the context value
  const contextValue = { toasts, showToast };

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
    </ToastContext.Provider>
  );
};