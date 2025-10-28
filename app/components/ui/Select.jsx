// app/components/ui/Select.jsx
'use client';

import { forwardRef } from 'react';

const Select = forwardRef(({ 
  label, 
  error, 
  options = [],
  placeholder = 'Select an option...',
  className = '',
  ...props 
}, ref) => {
  return (
    // Equivalent to .form-group
    <div className="flex flex-col space-y-2 w-full">
      {label && <label className="font-semibold text-sm">{label}</label>}
      <select
        ref={ref}
        // Base styling for form input elements
        className={`
          w-full py-2 px-4 border-1 text-black border-gray-300 text-sm rounded-3xl bg-gray-50 text-base 
          focus:outline-none focus:ring-2 focus:ring-teal-200 focus:border-teal-400 
          transition duration-200 shadow-sm appearance-none cursor-pointer
          ${error ? 'border-red-500 bg-red-50/50 focus:border-red-500 focus:ring-red-200' : ''} 
          ${className}
        `}
        {...props}
      >
        {placeholder && <option value="" disabled>{placeholder}</option>}
        {options.map((option) => (
          <option 
            key={option.value} 
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </option>
        ))}
      </select>
      {error && <span className="text-red-500 text-sm mt-1 flex items-center gap-1">⚠️ {error}</span>}
    </div>
  );
});

Select.displayName = 'Select';

export default Select;