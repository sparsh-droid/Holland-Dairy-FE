import React from 'react';
import { Toaster } from 'react-hot-toast';
import { useThemeStore } from '@/store/themeStore';

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { theme } = useThemeStore();

  return (
    <>
      {children}
      <Toaster
        position="top-right"
        reverseOrder={false}
        gutter={8}
        containerClassName=""
        containerStyle={{}}
        toastOptions={{
          // Define default options
          className: '',
          duration: 4000,
          style: {
            background: theme === 'dark' ? '#374151' : '#ffffff',
            color: theme === 'dark' ? '#f9fafb' : '#111827',
            border: `1px solid ${theme === 'dark' ? '#4b5563' : '#e5e7eb'}`,
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: '500',
            padding: '12px 16px',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
          },

          // Default options for specific types
          success: {
            duration: 3000,
            style: {
              background: theme === 'dark' ? '#065f46' : '#ecfdf5',
              color: theme === 'dark' ? '#d1fae5' : '#065f46',
              border: `1px solid ${theme === 'dark' ? '#059669' : '#a7f3d0'}`,
            },
            iconTheme: {
              primary: '#10b981',
              secondary: theme === 'dark' ? '#065f46' : '#ecfdf5',
            },
          },

          error: {
            duration: 5000,
            style: {
              background: theme === 'dark' ? '#7f1d1d' : '#fef2f2',
              color: theme === 'dark' ? '#fecaca' : '#7f1d1d',
              border: `1px solid ${theme === 'dark' ? '#dc2626' : '#fca5a5'}`,
            },
            iconTheme: {
              primary: '#ef4444',
              secondary: theme === 'dark' ? '#7f1d1d' : '#fef2f2',
            },
          },

          loading: {
            duration: Infinity,
            style: {
              background: theme === 'dark' ? '#1e40af' : '#eff6ff',
              color: theme === 'dark' ? '#dbeafe' : '#1e40af',
              border: `1px solid ${theme === 'dark' ? '#3b82f6' : '#93c5fd'}`,
            },
          },
        }}
      />
    </>
  );
};

export default ToastProvider;