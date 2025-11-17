
import React from 'react';
import { ToastContext } from '../ToastContext'; // Import ToastContext
import { ToastMessage } from '../types'; // Import ToastMessage type from types.ts

// ToastContainer now consumes ToastContext directly to get the list of active toasts.
const ToastContainer: React.FC = () => {
  const context = React.useContext(ToastContext);

  if (!context) {
    throw new Error('ToastContainer must be used within a ToastProvider');
  }

  const { toasts } = context;

  return (
    <div className="fixed bottom-4 right-4 z-50 w-full max-w-xs sm:max-w-sm pointer-events-none">
      <div className="flex flex-col items-end">
        {toasts.map((toast) => {
          const bgColor = toast.type === 'success' ? 'bg-emerald-500' : toast.type === 'error' ? 'bg-red-500' : 'bg-neutral-800';
          const textColor = 'text-white';
          
          return (
            <div
              key={toast.id}
              className={`mb-2 p-4 rounded-lg shadow-lg flex items-center transition-all duration-300 ease-out transform translate-y-0 opacity-100 ${bgColor} ${textColor} pointer-events-auto`}
              role="alert"
            >
              {toast.type === 'success' && (
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              )}
              {toast.type === 'error' && (
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              )}
              {toast.type === 'info' && (
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              )}
              <p className="font-medium text-sm">{toast.message}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ToastContainer;