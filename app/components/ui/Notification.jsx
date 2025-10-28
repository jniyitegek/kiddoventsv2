// app/components/ui/Notification.jsx
'use client';

import { useEffect } from 'react';

export default function Notification({ message, type = 'info', onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const getIcon = () => {
    switch (type) {
      case 'success':
        return '✓';
      case 'error':
        return '✕';
      case 'warning':
        return '⚠';
      default:
        return 'ℹ';
    }
  };

  const colorMap = {
    success: 'bg-teal-500 shadow-teal-500/50',
    error: 'bg-red-500 shadow-red-500/50',
    warning: 'bg-yellow-500 shadow-yellow-500/50',
    info: 'bg-blue-500 shadow-blue-500/50',
  };

  return (
    <div className={`fixed top-5 right-5 z-[1000] flex items-center gap-4 text-white p-4 pr-6 rounded-xl shadow-xl animate-[slideInRight_0.3s_ease-out] ${colorMap[type]}`}>
      <span className="text-xl font-bold">{getIcon()}</span>
      <span className="font-semibold">{message}</span>
      <button 
        className="text-white opacity-80 text-2xl font-light leading-none hover:opacity-100 transition duration-200" 
        onClick={onClose}
      >
        &times;
      </button>
    </div>
  );
}