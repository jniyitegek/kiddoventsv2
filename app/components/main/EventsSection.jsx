// app/components/EventsSection.jsx
'use client';

import { useState, useEffect } from 'react';
import { useApp } from '@/lib/context/AppContext'; // Corrected import path
import SearchFilter from '@/app/components/ui/SearchFilter';
import Select from '@/app/components/ui/Select';
import Button from '@/app/components/ui/Button';
import EventCard from './EventCard';
import EmptyState from '@/app/components/ui/EmptyState';

// --- Placeholder Data for Selects (To be replaced by constants/context) ---
const categoryOptions = [
    { value: '', label: 'All Categories' },
    { value: 'Art', label: '🎨 Art & Crafts' },
    { value: 'Movies', label: '🎬 Movies & Theater' },
    { value: 'Sports', label: '⚽ Sports & Games' },
    { value: 'Music', label: '🎵 Music & Dance' },
    { value: 'Science', label: '🔬 Science & Learning' },
    { value: 'Outdoor', label: '🌳 Outdoor Adventures' },
    { value: 'Party', label: '🎉 Parties & Celebrations' },
    { value: 'Other', label: '🌟 Other' },
];

const ageGroupOptions = [
    { value: '', label: 'All Ages' },
    { value: '0-3', label: '👶 0-3 years' },
    { value: '4-6', label: '🧒 4-6 years' },
    { value: '7-10', label: '👧 7-10 years' },
    { value: '11-13', label: '👦 11-13 years' },
    { value: '14-18', label: '👨‍🎓 14-18 years' },
];

const locationOptions = [
    { value: '', label: 'All Locations' },
    { value: 'indoor', label: '🏠 Indoor' },
    { value: 'outdoor', label: '🌳 Outdoor' },
];

const priceOptions = [
    { value: '', label: 'All Prices' },
    { value: 'free', label: '🆓 Free' },
    { value: 'paid', label: '💰 Paid' },
];
// --- End Placeholder Data ---


export default function EventsSection() {
  // Use data and functions from the global context
  const { events, getFilteredEvents, showEventDetails, bookEvent } = useApp(); 
  
  const [view, setView] = useState('cards');
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({ 
    category: '', 
    ageGroup: '', 
    location: '', 
    price: '' 
  });

  const filteredEvents = getFilteredEvents(searchTerm, filters);

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const renderEvents = () => {
    if (filteredEvents.length === 0) {
      return (
        <EmptyState 
          icon="🎪" 
          title="No events found!" 
          message="Try adjusting your filters or search terms." 
        />
      );
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.map(event => (
          <EventCard 
            key={event.id} 
            event={event} 
            onViewDetails={() => showEventDetails(event.id)} 
            onBook={() => bookEvent(event.id)} 
          />
        ))}
      </div>
    );
  };
  
  const renderCalendar = () => {
    return (
      <div className="bg-white rounded-xl p-6 shadow-xl border-t-4 border-teal-400">
        <p className="text-gray-600 font-semibold text-center">
          Calendar view is under construction! Showing Cards view for now.
        </p>
      </div>
    );
  }

  return (
    // Equivalent to .events-content - wrapper for the whole section (minus title/header in the page.jsx)
    <div className="space-y-6"> 
        {/* Equivalent to .events-main - the main container for the list/filters */}
      <div className="bg-white rounded-xl p-4 md:p-6 shadow-2xl">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
          
          {/* Section Header */}
          <h2 className="text-2xl font-fredoka text-gray-700 flex items-center gap-2">
            <i className="fas fa-calendar-alt"></i> Events & Ticketing
          </h2>
          
          {/* View Toggle */}
          <div className="flex space-x-2 flex-shrink-0">
            <Button 
              className={`py-2 px-4 rounded-full font-semibold text-sm transition duration-200 
                ${view === 'cards' 
                  ? 'bg-teal-400 text-white shadow-md' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              onClick={() => setView('cards')}
            >
              <i className="fas fa-th"></i> Cards
            </Button>
            <Button 
              className={`py-2 px-4 rounded-full font-semibold text-sm transition duration-200 
                ${view === 'calendar' 
                  ? 'bg-teal-400 text-white shadow-md' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              onClick={() => setView('calendar')}
            >
              <i className="fas fa-calendar-day"></i> Calendar
            </Button>
          </div>
        </div>

        {/* Filters and Search Bar */}
        <div className=" mb-6 flex flex-col md:flex-row justify-between gap-6 item-center">
            <div className="max-w-md w-full">
                <SearchFilter 
                    id="searchEvents" 
                    placeholder="Search events, categories, or descriptions..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full"
                />
            </div>
            
            {/* Equivalent to .filter-container */}
            <div className="flex flex-col md:flex-row items-center gap-3">
                <Select 
                    id="categoryFilter" 
                    name="category"
                    value={filters.category} 
                    onChange={(e) => handleFilterChange('category', e.target.value)}
                    options={categoryOptions}
                    placeholder="All Categories" 
                    className="flex-1 min-w-[150px]"
                />
                <Select 
                    id="ageGroupFilter" 
                    name="ageGroup"
                    value={filters.ageGroup} 
                    onChange={(e) => handleFilterChange('ageGroup', e.target.value)}
                    options={ageGroupOptions} 
                    placeholder="All Ages"
                    className="flex-1 min-w-[150px]"
                />
                <Select 
                    id="locationFilter" 
                    name="location"
                    value={filters.location} 
                    onChange={(e) => handleFilterChange('location', e.target.value)}
                    options={locationOptions} 
                    placeholder="All Locations"
                    className="flex-1 min-w-[150px]"
                />
                <Select 
                    id="priceFilter" 
                    name="price"
                    value={filters.price} 
                    onChange={(e) => handleFilterChange('price', e.target.value)}
                    options={priceOptions} 
                    placeholder="All Prices"
                    className="flex-1 min-w-[150px]"
                />
            </div>
        </div>
        
        {/* Render the actual events/calendar */}
        {view === 'cards' ? renderEvents() : renderCalendar()}
      </div>
    </div>
  );
}