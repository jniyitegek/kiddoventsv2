// app/components/ui/Textarea.jsx
'use client';

import { forwardRef } from 'react';

const Textarea = forwardRef(({ 
  label, 
  error, 
  helperText,
  rows = 4,
  className = '',
  ...props 
}, ref) => {
  return (
    // Equivalent to .form-group
    <div className="flex flex-col space-y-2 w-full">
      {label && <label className="font-semibold text-gray-700 text-sm">{label}</label>}
      <textarea
        ref={ref}
        rows={rows}
        // Base styling for form input elements, with vertical resize
        className={`
          w-full py-3 px-4 border-2 border-gray-300 rounded-xl bg-gray-50 text-base 
          focus:outline-none focus:ring-2 focus:ring-teal-200 focus:border-teal-400 
          transition duration-200 shadow-sm resize-y
          ${error ? 'border-red-500 bg-red-50/50 focus:border-red-500 focus:ring-red-200' : ''} 
          ${className}
        `}
        {...props}
      />
      {error && <span className="text-red-500 text-sm mt-1 flex items-center gap-1">⚠️ {error}</span>}
      {helperText && !error && <span className="text-gray-500 text-xs mt-1">{helperText}</span>}
    </div>
  );
});

Textarea.displayName = 'Textarea';

export default Textarea;