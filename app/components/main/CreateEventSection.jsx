// app/components/CreateEventSection.jsx
'use client';

import React, { useState, useEffect } from 'react';
import { db } from '@/firebaseConfig';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import Button from '@/app/components/ui/Button'; 
import Input from '@/app/components/ui/Input'; 
import Select from '@/app/components/ui/Select'; 
import Textarea from '@/app/components/ui/Textarea'; 

// Data from original index.html/script.js
const eventCategories = [
    { value: 'Art', label: '🎨 Art & Crafts' },
    { value: 'Movies', label: '🎬 Movies & Theater' },
    { value: 'Sports', label: '⚽ Sports & Games' },
    { value: 'Music', label: '🎵 Music & Dance' },
    { value: 'Science', label: '🔬 Science & Learning' },
    { value: 'Outdoor', label: '🌳 Outdoor Adventures' },
    { value: 'Party', label: '🎉 Parties & Celebrations' },
    { value: 'Other', label: '🌟 Other' },
];

const ageGroups = [
    { value: '0-3', label: '👶 0-3 years' },
    { value: '4-6', label: '🧒 4-6 years' },
    { value: '7-10', label: '👧 7-10 years' },
    { value: '11-13', label: '👦 11-13 years' },
    { value: '14-18', label: '👨‍🎓 14-18 years' },
];

const currencies = [
    { value: 'USD', label: '$ USD' },
    { value: 'EUR', label: '€ EUR' },
    { value: 'RWF', label: 'RWF' },
];

const locationTypes = [
    { value: 'indoor', label: '🏠 Indoor' },
    { value: 'outdoor', label: '🌳 Outdoor' },
];

export default function CreateEventSection() {
    const [formData, setFormData] = useState({
        eventName: '',
        eventDate: '',
        eventCategory: '',
        eventAgeGroup: '',
        eventCurrency: 'USD',
        eventPrice: 0,
        eventCapacity: 20,
        eventLocation: '',
        eventDesc: '',
        eventImage: '', 
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [notification, setNotification] = useState({ show: false, type: '', message: '' });

    const handleChange = (e) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'number' ? parseFloat(value) : value
        }));
        // Clear errors on change
        if (errors[name]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
    };
    
    // Simple client-side validation
    const validateForm = () => {
        const newErrors = {};
        if (!formData.eventName.trim()) newErrors.eventName = 'Event Name is required.';
        if (!formData.eventDate) newErrors.eventDate = 'Date is required.';
        if (!formData.eventCategory) newErrors.eventCategory = 'Category is required.';
        if (!formData.eventAgeGroup) newErrors.eventAgeGroup = 'Age Group is required.';
        if (!formData.eventLocation) newErrors.eventLocation = 'Location Type is required.';
        if (!formData.eventDesc.trim()) newErrors.eventDesc = 'Description is required.';
        if (formData.eventPrice < 0) newErrors.eventPrice = 'Price cannot be negative.';
        if (formData.eventCapacity < 1) newErrors.eventCapacity = 'Capacity must be at least 1.';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const showNotificationMessage = (type, message) => {
        setNotification({ show: true, type, message });
        setTimeout(() => {
            setNotification({ show: false, type: '', message: '' });
        }, 5000);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            showNotificationMessage('error', 'Please fix the errors in the form.');
            return;
        }

        setIsSubmitting(true);

        try {
            // Prepare event data for Firestore
            const eventData = {
                name: formData.eventName,
                date: formData.eventDate,
                category: formData.eventCategory,
                ageGroup: formData.eventAgeGroup,
                currency: formData.eventCurrency,
                price: parseFloat(formData.eventPrice),
                capacity: parseInt(formData.eventCapacity),
                locationType: formData.eventLocation,
                description: formData.eventDesc,
                imageUrl: formData.eventImage || '',
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
                status: 'active',
                attendees: 0
            };

            // Add document to Firestore
            const docRef = await addDoc(collection(db, 'events'), eventData);
            
            console.log('Event created successfully with ID:', docRef.id);
            showNotificationMessage('success', 'Event created successfully! 🎉');
            
            // Reset form on success
            setFormData(resetFormData());
            setErrors({});
            
        } catch (error) {
            console.error('Error creating event:', error);
            showNotificationMessage('error', 'Failed to create event. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };
    
    const resetFormData = () => ({
        eventName: '',
        eventDate: new Date().toISOString().split('T')[0], 
        eventCategory: '',
        eventAgeGroup: '',
        eventCurrency: 'USD',
        eventPrice: 0,
        eventCapacity: 20,
        eventLocation: '',
        eventDesc: '',
        eventImage: '',
    });

    const resetForm = () => {
        setFormData(resetFormData());
        setErrors({});
    };
    
    // Set minimum date to today when component mounts
    useEffect(() => {
        setFormData(prev => ({
            ...prev,
            eventDate: new Date().toISOString().split('T')[0]
        }));
    }, []);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-screen-xl mx-auto">
            {/* Notification */}
            {notification.show && (
                <div className={`fixed top-4 right-4 z-50 px-6 py-4 rounded-xl shadow-2xl animate-slide-in ${
                    notification.type === 'success' 
                        ? 'bg-green-500 text-white' 
                        : 'bg-red-500 text-white'
                }`}>
                    <div className="flex items-center gap-3">
                        <i className={`fas ${notification.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i>
                        <span className="font-semibold">{notification.message}</span>
                    </div>
                </div>
            )}

            {/* Form Container */}
            <div className="lg:col-span-2 bg-white rounded-2xl p-6 md:p-8 shadow-2xl">
                <form onSubmit={handleSubmit} className="flex flex-col space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input 
                            label="Event Name" 
                            id="eventName" 
                            name="eventName"
                            placeholder="Enter event name..."
                            value={formData.eventName}
                            onChange={handleChange}
                            required
                            error={errors.eventName}
                            disabled={isSubmitting}
                        />
                        
                        <Input 
                            label="Date" 
                            id="eventDate" 
                            name="eventDate"
                            type="date"
                            value={formData.eventDate}
                            onChange={handleChange}
                            min={new Date().toISOString().split('T')[0]}
                            required
                            error={errors.eventDate}
                            disabled={isSubmitting}
                        />
                    </div>
                    
                    {/* Category and Age Group */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Select
                            label="Category"
                            id="eventCategory"
                            name="eventCategory"
                            value={formData.eventCategory}
                            onChange={handleChange}
                            options={[{ value: '', label: 'Choose a category...', disabled: true }, ...eventCategories]}
                            required
                            error={errors.eventCategory}
                            disabled={isSubmitting}
                        />
                        
                        <Select
                            label="Age Group"
                            id="eventAgeGroup"
                            name="eventAgeGroup"
                            value={formData.eventAgeGroup}
                            onChange={handleChange}
                            options={[{ value: '', label: 'Choose age group...', disabled: true }, ...ageGroups]}
                            required
                            error={errors.eventAgeGroup}
                            disabled={isSubmitting}
                        />
                    </div>
                    
                    {/* Price and Capacity */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex flex-col space-y-2">
                            <label htmlFor="eventPrice" className="font-semibold text-gray-700 text-sm">Price</label>
                            <div className="flex gap-2 items-center">
                                <Select
                                    id="eventCurrency"
                                    name="eventCurrency"
                                    className="flex-shrink-0 min-w-[100px]"
                                    value={formData.eventCurrency}
                                    onChange={handleChange}
                                    options={currencies}
                                    disabled={isSubmitting}
                                />
                                <Input 
                                    id="eventPrice" 
                                    name="eventPrice"
                                    type="number"
                                    placeholder="0.00"
                                    value={formData.eventPrice}
                                    onChange={handleChange}
                                    min="0"
                                    step="0.01"
                                    error={errors.eventPrice}
                                    disabled={isSubmitting}
                                />
                            </div>
                        </div>
                        
                        <Input 
                            label="Capacity" 
                            id="eventCapacity" 
                            name="eventCapacity"
                            type="number"
                            placeholder="20"
                            value={formData.eventCapacity}
                            onChange={handleChange}
                            min="1"
                            error={errors.eventCapacity}
                            disabled={isSubmitting}
                        />
                    </div>

                    <Select
                        label="Location Type"
                        id="eventLocation"
                        name="eventLocation"
                        value={formData.eventLocation}
                        onChange={handleChange}
                        options={[{ value: '', label: 'Choose location type...', disabled: true }, ...locationTypes]}
                        required
                        error={errors.eventLocation}
                        disabled={isSubmitting}
                    />

                    <Textarea 
                        label="Description" 
                        id="eventDesc" 
                        name="eventDesc"
                        placeholder="Tell us about this fun event..."
                        value={formData.eventDesc}
                        onChange={handleChange}
                        required
                        error={errors.eventDesc}
                        disabled={isSubmitting}
                    />
                    
                    <Input 
                        label="Image URL (Optional)" 
                        id="eventImage" 
                        name="eventImage"
                        type="url"
                        placeholder="https://example.com/event.jpg"
                        value={formData.eventImage}
                        onChange={handleChange}
                        error={errors.eventImage}
                        disabled={isSubmitting}
                    />
                    
                    {/* Form Actions */}
                    <div className="flex gap-4 mt-4 justify-end">
                        <Button 
                            type="submit" 
                            className="flex-1 lg:flex-none py-3 px-8 rounded-xl font-bold text-white bg-gradient-to-r from-teal-400 to-green-500 hover:from-teal-500 hover:to-green-600 transition duration-300 shadow-md hover:shadow-lg hover:shadow-teal-400/50 disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <i className="fas fa-spinner fa-spin"></i> Creating...
                                </>
                            ) : (
                                <>
                                    <i className="fas fa-plus-circle"></i> Create Event
                                </>
                            )}
                        </Button>
                        <Button 
                            type="button" 
                            className="flex-1 lg:flex-none py-3 px-8 rounded-xl font-bold bg-gray-100 text-gray-700 border border-gray-300 hover:bg-gray-200 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                            onClick={resetForm}
                            disabled={isSubmitting}
                        >
                            <i className="fas fa-redo"></i> Reset Form
                        </Button>
                    </div>
                </form>
            </div>
            
            {/* Info Cards */}
            <div className="lg:col-span-1 flex flex-col space-y-6">
                {/* Event Creation Tips Card */}
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-2xl p-6 shadow-xl">
                    <h3 className="font-fredoka mb-4 text-xl flex items-center gap-2">
                        <i className="fas fa-lightbulb"></i> Event Creation Tips
                    </h3>
                    <ul className="list-none p-0 m-0 space-y-3 text-sm">
                        <li className="pb-2 border-b border-white/20">🎯 Make your event title catchy and descriptive</li>
                        <li className="pb-2 border-b border-white/20">📅 Choose dates that work for your target audience</li>
                        <li className="pb-2 border-b border-white/20">👶 Consider age-appropriate activities and content</li>
                        <li className="pb-2 border-b border-white/20">💰 Set fair pricing that reflects the value provided</li>
                        <li>📝 Write clear descriptions that excite parents and kids</li>
                    </ul>
                </div>
                
                {/* Popular Categories Card */}
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-2xl p-6 shadow-xl">
                    <h3 className="font-fredoka mb-4 text-xl flex items-center gap-2">
                        <i className="fas fa-chart-line"></i> Popular Event Categories
                    </h3>
                    <div className="flex flex-col space-y-3">
                        <div className="flex items-center gap-4 p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                            <span className="text-2xl flex-shrink-0">🎨</span>
                            <span className="flex-1 font-semibold">Art & Crafts</span>
                            <span className="bg-white/20 text-xs font-semibold py-1 px-3 rounded-full">Most Popular</span>
                        </div>
                        <div className="flex items-center gap-4 p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                            <span className="text-2xl flex-shrink-0">⚽</span>
                            <span className="flex-1 font-semibold">Sports & Games</span>
                            <span className="bg-white/20 text-xs font-semibold py-1 px-3 rounded-full">High Engagement</span>
                        </div>
                        <div className="flex items-center gap-4 p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                            <span className="text-2xl flex-shrink-0">🔬</span>
                            <span className="flex-1 font-semibold">Science & Learning</span>
                            <span className="bg-white/20 text-xs font-semibold py-1 px-3 rounded-full">Growing Trend</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}