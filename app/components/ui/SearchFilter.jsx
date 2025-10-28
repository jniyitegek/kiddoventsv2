// app/components/ui/SearchFilter.jsx
'use client';

import { useState } from 'react';

export default function SearchFilter({ 
  onSearch, 
  filters = [],
  onFilterChange,
  placeholder = "🔍 Search..."
}) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    // onSearch(value); // Assuming onSearch is handled via input in EventsSection
  };

  const handleFilterChange = (filterName, value) => {
    onFilterChange(filterName, value);
  };

  return (
    // Equivalent to .search-filter-container
    <div className="flex flex-col md:flex-row gap-4 w-full">
      {/* Equivalent to .search-container */}
      <div className="flex-1 min-w-[200px]">
        <input
          type="text"
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder={placeholder}
          // Equivalent to .search-input
          className="w-full py-2 px-2 text-black border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-4 focus:ring-teal-100 focus:border-teal-400 transition duration-200 shadow-sm"
        />
      </div>

      {filters.length > 0 && (
        // Equivalent to .filter-container
        <div className="flex flex-wrap gap-3">
          {filters.map((filter) => (
            <select
              key={filter.name}
              onChange={(e) => handleFilterChange(filter.name, e.target.value)}
              // Equivalent to .filter-select
              className="py-3 px-4 border-2 border-gray-200 rounded-xl bg-gray-50 text-sm font-medium cursor-pointer focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-400 transition duration-200"
            >
              <option value="">{filter.placeholder}</option>
              {filter.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          ))}
        </div>
      )}
    </div>
  );
}