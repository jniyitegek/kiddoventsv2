// app/components/MemoriesSection.jsx
"use client";

import React, { useState, useEffect } from 'react';
// import { useApp } from '@/context/AppContext'; // For memories, reviews, and handlers
import Button from '@/app/components/ui/Button';
import Input from '@/app/components/ui/Input';
import Select from '@/app/components/ui/Select';
import Textarea from '@/app/components/ui/Textarea';
import EmptyState from '@/app/components/ui/EmptyState';
import Modal from '@/app/components/ui/Modal'; 

// --- Component Helpers (Styled for Tailwind) ---

const MemoryCard = ({ memory }) => (
    // Equivalent to .event-card .memory-event-card
    <div className="bg-white rounded-2xl overflow-hidden shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border-4 border-white/20">
        {/* Placeholder for image rendering */}
        {memory.image ? 
            <img src={memory.image} alt={memory.title} className="w-full h-48 object-cover" /> 
            : 
            <div className="h-48 flex items-center justify-center bg-gray-100 text-5xl text-gray-400">📸</div>
        }
        
        {/* Equivalent to .event-header */}
        <div className="p-4 space-y-1">
            <h3 className="font-fredoka text-xl text-gray-800 m-0">{memory.title}</h3>
            <span className="inline-flex items-center gap-1 text-sm text-gray-500">
                <i className="fas fa-calendar-alt"></i> {new Date(memory.date).toLocaleDateString()}
            </span>
            <span className="block text-sm text-indigo-500 font-semibold pt-1">
                🎪 {memory.eventName || 'No Event'}
            </span>
            <p className="text-gray-600 text-sm mt-2 line-clamp-3">{memory.description}</p>
        </div>
    </div>
);

const ReviewCard = ({ review }) => {
    const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
    return (
        // Equivalent to .review-card
        <div className="bg-gray-50 p-5 rounded-xl shadow-md border-l-4 border-teal-400 space-y-2">
            <div className="flex justify-between items-center text-sm">
                <div className="text-xl text-yellow-500 font-bold">{stars}</div>
                <div className="text-gray-500 italic">{review.eventName}</div>
            </div>
            <p className="text-gray-700 italic leading-relaxed">"{review.comment}"</p>
        </div>
    );
};

// --- Main Component ---

export default function MemoriesSection() {
    // const { memories, reviews, events, addMemory, addReview } = useApp(); // Uncomment when integrated
    
    // Placeholder Data
    const memories = [
        { id: 1, title: 'Art Adventure', description: 'Fun painting with the kids!', date: '2025-10-15', image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80', public: true, eventName: 'Sample Event' }
    ];
    const reviews = [
        { id: 1, eventName: 'Sample Event', rating: 5, comment: 'Great time, highly recommend!' }
    ];
    const events = [{ id: 1, name: 'Sample Event' }]; 
    const addMemory = (data) => console.log('Memory added:', data);
    const addReview = (data) => console.log('Review added:', data);
    
    const [activeTab, setActiveTab] = useState('gallery');
    const [isMemoryModalOpen, setIsMemoryModalOpen] = useState(false);
    const [reviewRating, setReviewRating] = useState(5);
    const [memoryFormData, setMemoryFormData] = useState({});

    // Handler for memory form submission
    const handleMemorySubmit = (e) => {
        e.preventDefault();
        addMemory(memoryFormData); 
        setMemoryFormData({});
        setIsMemoryModalOpen(false);
        // showNotification('Memory saved! 📸', 'success');
    };

    // Handler for review form submission
    const handleReviewSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const reviewData = {
            eventId: parseInt(formData.get('reviewEvent')),
            eventName: events.find(e => e.id === parseInt(formData.get('reviewEvent')))?.name || 'Unknown Event',
            rating: reviewRating,
            comment: formData.get('reviewComment'),
        };
        addReview(reviewData);
        e.target.reset();
        setReviewRating(5); // Reset stars
        // showNotification('Review submitted! 📝', 'success');
    };

    const publicMemories = memories.filter(m => m.public);
    
    const eventOptions = events.map(event => ({ value: event.id, label: event.name }));

    return (
        // Equivalent to .memories-content
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
            <div className="flex justify-between items-center flex-wrap gap-4">
                <h2 className="text-2xl font-fredoka text-gray-800 flex items-center gap-2">
                    <i className="fas fa-camera"></i> Memories & Community 📸
                </h2>
                {/* Equivalent to .add-memory-btn */}
                <Button 
                    className="flex items-center gap-2 py-3 px-6 rounded-full font-bold bg-gradient-to-r from-red-400 to-teal-400 text-white transition duration-300 hover:shadow-lg hover:-translate-y-0.5 shadow-red-400/30" 
                    onClick={() => setIsMemoryModalOpen(true)}
                >
                    <i className="fas fa-plus"></i> Add Memory
                </Button>
            </div>

            {/* Equivalent to .memories-tabs */}
            <div className="flex flex-wrap gap-2 md:gap-4 p-2 md:p-3 bg-gray-100 rounded-xl shadow-inner border border-gray-200">
                {['gallery', 'personal', 'reviews'].map(tab => (
                    <Button 
                        key={tab}
                        className={`
                            py-3 px-5 rounded-xl font-semibold text-sm transition duration-300 flex-1 min-w-[120px] md:flex-auto
                            ${activeTab === tab 
                                ? 'bg-gradient-to-r from-red-500 to-red-400 text-white shadow-md' 
                                : 'bg-transparent text-gray-600 hover:bg-white'
                            }
                        `}
                        onClick={() => setActiveTab(tab)}
                        data-tab={tab}
                    >
                        {tab === 'gallery' ? 'Event Gallery' : tab === 'personal' ? 'My Memories' : 'Reviews'}
                    </Button>
                ))}
            </div>

            <div className="memories-tab-content pt-4">
                {/* Event Gallery Panel */}
                <div id="gallery" className={`space-y-4 ${activeTab === 'gallery' ? 'block' : 'hidden'}`}>
                    <div id="eventGallery" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {publicMemories.length > 0 ? (
                            publicMemories.map(memory => <MemoryCard key={memory.id} memory={memory} />)
                        ) : (
                            <div className="lg:col-span-3"><EmptyState icon="📸" title="No public memories" message="Be the first to share a memory!" /></div>
                        )}
                    </div>
                </div>
                
                {/* Personal Memories Panel */}
                <div id="personal" className={`space-y-4 ${activeTab === 'personal' ? 'block' : 'hidden'}`}>
                    <div id="personalMemories" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {memories.length > 0 ? (
                            memories.map(memory => <MemoryCard key={memory.id} memory={memory} />)
                        ) : (
                            <div className="lg:col-span-3"><EmptyState icon="📸" title="No personal memories yet" message="Add your first memory to get started!" /></div>
                        )}
                    </div>
                </div>
                
                {/* Reviews Panel */}
                <div id="reviews" className={`space-y-6 ${activeTab === 'reviews' ? 'block' : 'hidden'}`}>
                    {/* Equivalent to .add-review-section */}
                    <div className="p-6 rounded-xl bg-teal-50 border border-teal-100 shadow-inner">
                        <h3 className="text-xl font-fredoka text-gray-800 mb-4">Share Your Experience</h3>
                        <form id="reviewForm" className="space-y-5" onSubmit={handleReviewSubmit}>
                            <Select
                                label="Event"
                                id="reviewEvent"
                                name="reviewEvent"
                                required
                                options={[{ value: '', label: 'Select an event...', disabled: true }, ...eventOptions]}
                            />
                            
                            <div className="flex flex-col space-y-2">
                                <label className="font-semibold text-gray-700 text-sm">Rating</label>
                                <div className="flex gap-2 text-3xl justify-start items-center">
                                    {[1, 2, 3, 4, 5].map(rating => (
                                        <span 
                                            key={rating}
                                            className={`cursor-pointer transition-all duration-200 hover:scale-110 ${rating <= reviewRating ? 'text-yellow-500' : 'text-gray-300'}`}
                                            onClick={() => setReviewRating(rating)}
                                        >
                                            ★
                                        </span>
                                    ))}
                                </div>
                                <input type="hidden" id="reviewRating" name="reviewRating" value={reviewRating} />
                            </div>
                            
                            <Textarea
                                label="Comment"
                                id="reviewComment"
                                name="reviewComment"
                                placeholder="Tell us about your experience..."
                                required
                            />
                            <Button 
                                type="submit" 
                                // Equivalent to .submit-btn
                                className="w-full py-3 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-teal-400 to-green-500 hover:from-teal-500 hover:to-green-600 transition duration-300 shadow-md hover:shadow-lg hover:shadow-teal-400/50"
                            >
                                Submit Review
                            </Button>
                        </form>
                    </div>
                    
                    <div id="reviewsContainer" className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {reviews.length > 0 ? (
                            reviews.map(review => <ReviewCard key={review.id} review={review} />)
                        ) : (
                            <div className="md:col-span-2"><EmptyState icon="📝" title="No reviews yet" message="Be the first to share your experience!" /></div>
                        )}
                    </div>
                </div>
            </div>

            {/* Add Memory Modal */}
            <Modal isOpen={isMemoryModalOpen} onClose={() => setIsMemoryModalOpen(false)} title="Add New Memory" size="small">
                <form id="memoryForm" className="space-y-4" onSubmit={handleMemorySubmit}>
                    <Input 
                        label="Memory Title" 
                        name="memoryTitle"
                        required 
                        onChange={(e) => setMemoryFormData({...memoryFormData, memoryTitle: e.target.value})}
                    />
                    <Select
                        label="Related Event"
                        name="memoryEvent"
                        options={[{ value: '', label: 'No specific event' }, ...eventOptions]}
                        onChange={(e) => setMemoryFormData({...memoryFormData, memoryEvent: e.target.value})}
                    />
                    <Textarea 
                        label="Description" 
                        name="memoryDescription"
                        required 
                        onChange={(e) => setMemoryFormData({...memoryFormData, memoryDescription: e.target.value})}
                    />
                    <Input 
                        label="Image URL" 
                        name="memoryImage"
                        type="url" 
                        onChange={(e) => setMemoryFormData({...memoryFormData, memoryImage: e.target.value})}
                    />
                    <Input 
                        label="Date" 
                        name="memoryDate"
                        type="date" 
                        required 
                        defaultValue={new Date().toISOString().split('T')[0]}
                        onChange={(e) => setMemoryFormData({...memoryFormData, memoryDate: e.target.value})}
                    />
                    <div className="flex items-center pt-2">
                        <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                            <input 
                                type="checkbox" 
                                name="memoryPublic" 
                                className="form-checkbox h-4 w-4 text-teal-600 rounded border-gray-300 focus:ring-teal-500"
                                onChange={(e) => setMemoryFormData({...memoryFormData, memoryPublic: e.target.checked})}
                            />
                            Make this memory public (show in gallery)
                        </label>
                    </div>
                    <div className="flex gap-4 pt-4 justify-end">
                        <Button type="button" 
                            className="py-3 px-6 rounded-xl font-bold bg-gray-200 text-gray-700 hover:bg-gray-300 transition duration-200"
                            onClick={() => setIsMemoryModalOpen(false)}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" 
                            className="py-3 px-6 rounded-xl font-bold bg-gradient-to-r from-teal-400 to-green-500 text-white hover:from-teal-500 hover:to-green-600 transition duration-300 shadow-md hover:shadow-lg hover:shadow-teal-400/50"
                        >
                            Save Memory
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}