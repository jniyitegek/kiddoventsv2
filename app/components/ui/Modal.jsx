// app/components/ui/Modal.jsx
'use client';

import { useEffect } from 'react';

export default function Modal({ title, onClose, children, size = 'medium' }) {
  useEffect(() => {
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const sizeMap = {
    small: 'max-w-lg',
    medium: 'max-w-xl',
    large: 'max-w-3xl',
  };

  return (
    // Equivalent to .modal
    <div 
      className="fixed inset-0 z-[1000] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn" 
      onClick={handleBackdropClick}
    >
      {/* Equivalent to .modal-content */}
      <div className={`bg-white rounded-3xl p-6 md:p-8 max-h-[90vh] w-full overflow-y-auto shadow-2xl transform animate-slideInUp ${sizeMap[size]}`}>
        {/* Equivalent to .modal-header */}
        <div className="flex justify-between items-center pb-4 mb-4 border-b-2 border-gray-200">
          <h3 className="text-2xl font-['Fredoka_One'] text-gray-800 flex items-center gap-2 m-0">
            {title}
          </h3>
          <button 
            className="bg-red-500 text-white w-8 h-8 rounded-full text-xl leading-none transition duration-300 hover:bg-red-600 hover:scale-110 shadow-md" 
            onClick={onClose}
          >
            &times;
          </button>
        </div>
        <div className="modal-body">
          {children}
        </div>
      </div>
    </div>
  );
}