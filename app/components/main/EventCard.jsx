// app/components/EventCard.jsx
"use client";

import React from 'react';
import Button from '@/app/components/ui/Button';

// Placeholder data and utility functions based on original script.js
const categoryEmojis = {
    'Art': '🎨',
    'Movies': '🎬',
    'Sports': '⚽',
    'Music': '🎵',
    'Science': '🔬',
    'Outdoor': '🌳',
    'Party': '🎉',
    'Other': '🌟'
};

const currencySymbols = {
    'USD': '$',
    'RWF': 'RWF',
    'EUR': '€',
};

const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
};

/**
 * Renders a single event card.
 * (Tailwind implementation)
 */
export default function EventCard({ event, onBook, onViewDetails }) {
    const emoji = categoryEmojis[event.category] || '🌟';
    const formattedDate = formatDate(event.date);
    const currencySymbol = currencySymbols[event.currency] || '$';
    const priceText = event.price > 0 ? `${currencySymbol}${event.price.toFixed(2)}` : 'Free';
    const ageGroupText = event.ageGroup ? `👶 ${event.ageGroup} years` : '';
    const locationText = event.location ? (event.location === 'indoor' ? '🏠 Indoor' : '🌳 Outdoor') : '';
    
    const isOwner = event.ownerId === 'currentUserIdPlaceholder'; 
    const isFree = event.price === 0;

    return (
        // Equivalent to .event-card with default category border
        <div 
            className={`bg-white rounded-2xl p-6 shadow-xl transition-all duration-300 border-t-4 border-transparent hover:-translate-y-1 hover:shadow-2xl relative overflow-hidden`} 
            data-category={event.category} 
            data-id={event.id}
        >
            {/* Top Rainbow Border (Equivalent to .event-card::before animation) */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-400 via-teal-400 to-yellow-400 bg-[length:400%_400%] animate-[gradientShift_3s_ease_infinite]" />
            
            {/* Image Section */}
            {event.image ? 
                <img 
                    src={event.image} 
                    alt={event.name} 
                    className="w-full rounded-xl object-cover mb-4 max-h-48"
                /> 
                : null
            }

            {/* Header and Category */}
            <div className="flex justify-between items-start mb-3">
                <h3 className="event-title font-fredoka text-xl text-gray-800 flex-1 m-0">
                    {event.name}
                </h3>
                <span className="bg-gradient-to-r from-red-400 to-teal-400 text-white py-1 px-3 rounded-full text-xs font-semibold whitespace-nowrap ml-2 shadow-md shadow-red-400/30">
                    {emoji} {event.category}
                </span>
            </div>
            
            {/* Date */}
            <div className="text-gray-500 font-semibold mb-3 flex items-center gap-1.5 text-sm">
                <i className="fas fa-calendar-alt"></i> {formattedDate}
            </div>
            
            {/* Details (Age, Location, Price) */}
            <div className="flex flex-wrap gap-2 items-center mb-4">
                {ageGroupText && (
                    <div className="bg-gradient-to-r from-cyan-500 to-emerald-400 text-white py-1 px-2.5 rounded-xl text-xs font-semibold whitespace-nowrap">
                        {ageGroupText}
                    </div>
                )}
                {locationText && (
                    <div className="bg-gradient-to-r from-cyan-500 to-emerald-400 text-white py-1 px-2.5 rounded-xl text-xs font-semibold whitespace-nowrap">
                        {locationText}
                    </div>
                )}
                <div className="text-green-600 font-bold text-lg ml-auto">
                    {priceText}
                </div>
            </div>
            
            {/* Description */}
            <div className="text-gray-600 leading-relaxed mb-4 text-sm">
                {event.description}
            </div>
            
            {/* Actions */}
            <div className="flex gap-2 mt-4">
                <Button 
                    className="flex-1 bg-gradient-to-r from-green-600 to-green-500 text-white py-3 px-4 rounded-xl font-semibold transition duration-300 hover:-translate-y-0.5 shadow-md hover:shadow-lg hover:shadow-green-500/50" 
                    onClick={() => onBook(event.id)}
                >
                    <i className="fas fa-ticket-alt"></i> {isFree ? 'Get Ticket' : 'Book Now'}
                </Button>
                
                {/* View Details Button (Replicating the original view-details-btn style) */}
                <Button 
                    className="flex-1 bg-gradient-to-r from-red-500 to-red-400 text-white py-3 px-4 rounded-xl font-semibold transition duration-300 hover:-translate-y-0.5 shadow-md hover:shadow-lg hover:shadow-red-500/50" 
                    onClick={() => onViewDetails(event.id)}
                >
                    <i className="fas fa-info-circle"></i> Details
                </Button>

                {/* Owner Delete Button */}
                {isOwner && (
                    <Button 
                        className="bg-red-500 text-white py-3 px-4 rounded-xl text-sm transition duration-300 hover:bg-red-600 hover:scale-105" 
                        onClick={() => console.log('Delete Event', event.id)}
                    >
                        <i className="fas fa-trash"></i>
                    </Button>
                )}
            </div>
        </div>
    );
}