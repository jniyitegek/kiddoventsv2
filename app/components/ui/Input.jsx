// app/components/ui/Input.jsx
'use client';

import { forwardRef } from 'react';

const Input = forwardRef(({ 
  label, 
  error, 
  helperText,
  icon,
  type = 'text',
  className = '',
  ...props 
}, ref) => {
  return (
    // Equivalent to .form-group
    <div className="flex flex-col space-y-2 w-full">
      {label && <label className="font-semibold text-gray-700 text-sm">{label}</label>}
      {/* Equivalent to .input-wrapper */}
      <div className="relative">
        {icon && <i className={`input-icon ${icon} absolute left-3 top-1/2 -translate-y-1/2 text-gray-400`}></i>}
        <input
          ref={ref}
          type={type}
          // Base styling for form input elements
          className={`
            w-full py-3 px-4 border-2 border-gray-300 rounded-xl bg-gray-50 text-base 
            focus:outline-none focus:ring-2 focus:ring-teal-200 focus:border-teal-400 
            transition duration-200 shadow-sm
            ${icon ? 'pl-10' : ''}
            ${error ? 'border-red-500 bg-red-50/50 focus:border-red-500 focus:ring-red-200' : ''} 
            ${className}
          `}
          {...props}
        />
      </div>
      {error && <span className="text-red-500 text-sm mt-1 flex items-center gap-1">⚠️ {error}</span>}
      {helperText && !error && <span className="text-gray-500 text-xs mt-1">{helperText}</span>}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;