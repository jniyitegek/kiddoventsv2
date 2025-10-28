// lib/utils/constants.js

const getFutureDate = (days) => {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toISOString().split('T')[0];
};

export const SAMPLE_EVENTS = [
    {
        id: 101,
        name: 'Superhero Art Workshop',
        date: getFutureDate(3), // 3 days from now
        category: 'Art',
        description: 'Design and paint your own superhero mask and cape! All art supplies are included.',
        price: 15.00,
        currency: 'USD',
        capacity: 25,
        ageGroup: '7-10',
        location: 'indoor',
        image: 'https://images.unsplash.com/photo-1547891730-8a436214ed03?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
        ownerId: 'placeholder_1',
    },
    {
        id: 102,
        name: 'Junior Soccer Tournament',
        date: getFutureDate(7), // 1 week from now
        category: 'Sports',
        description: 'A friendly 5v5 tournament for young champions. Prizes for the top three teams!',
        price: 0,
        currency: 'USD',
        capacity: 60,
        ageGroup: '11-13',
        location: 'outdoor',
        image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
        ownerId: 'placeholder_2',
    },
    {
        id: 103,
        name: 'Planetary Science Explorers',
        date: getFutureDate(14), // 2 weeks from now
        category: 'Science',
        description: 'Learn about planets, build a model rocket, and watch liquid nitrogen demonstrations!',
        price: 25.50,
        currency: 'USD',
        capacity: 30,
        ageGroup: '14-18',
        location: 'indoor',
        image: 'https://images.unsplash.com/photo-1522204523234-8729aa6e993f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
        ownerId: 'placeholder_3',
    },
    {
        id: 104,
        name: 'Magical Disney Sing-Along',
        date: getFutureDate(10),
        category: 'Music',
        description: 'A concert event featuring characters and songs from classic Disney films.',
        price: 35.00,
        currency: 'USD',
        capacity: 100,
        ageGroup: '4-6',
        location: 'indoor',
        image: 'https://images.unsplash.com/photo-1506195744955-fc42981ce818?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
        ownerId: 'placeholder_4',
    },
];
// You should also define SAMPLE_PRODUCTS, SAMPLE_BADGES, etc., here later.

export const MOCK_API_DATA = {
    events: SAMPLE_EVENTS,
    // Add other sample data arrays here
};