'use client';

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
// import apiManager from '../api/apiManager'; // Assumed to be imported

const AppContext = createContext();

// --- MOCK DATA FOR DEVELOPMENT START ---
const getFutureDate = (days) => {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toISOString().split('T')[0];
};

const SAMPLE_EVENTS = [
  {
    id: 101,
    name: 'Superhero Art Workshop',
    date: getFutureDate(3),
    category: 'Art',
    description: 'Design and paint your own superhero mask and cape! All art supplies are included.',
    price: 15.00,
    currency: 'USD',
    capacity: 25,
    ageGroup: '7-10',
    location: 'indoor',
    image: 'https://images.unsplash.com/photo-1600711847896-ea25db3164e5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8U3VwZXJoZXJvJTIwQXJ0JTIwV29ya3Nob3B8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600',
    ownerId: 'placeholder_1',
  },
  {
    id: 102,
    name: 'Junior Soccer Tournament',
    date: getFutureDate(7),
    category: 'Sports',
    description: 'A friendly 5v5 tournament for young champions. Prizes for the top three teams!',
    price: 0,
    currency: 'USD',
    capacity: 60,
    ageGroup: '11-13',
    location: 'outdoor',
    image: 'https://images.unsplash.com/photo-1600711847896-ea25db3164e5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8U3VwZXJoZXJvJTIwQXJ0JTIwV29ya3Nob3B8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600',
  },
  {
    id: 103,
    name: 'Planetary Science Explorers',
    date: getFutureDate(14),
    category: 'Science',
    description: 'Learn about planets, build a model rocket, and watch liquid nitrogen demonstrations!',
    price: 25.50,
    currency: 'USD',
    capacity: 30,
    ageGroup: '14-18',
    location: 'indoor',
    image: 'https://images.unsplash.com/photo-1600711847896-ea25db3164e5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8U3VwZXJoZXJvJTIwQXJ0JTIwV29ya3Nob3B8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600',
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
    image: 'https://images.unsplash.com/photo-1600711847896-ea25db3164e5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8U3VwZXJoZXJvJTIwQXJ0JTIwV29ya3Nob3B8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600',
    ownerId: 'placeholder_4',
  },
];
const MOCK_API_DATA = { events: SAMPLE_EVENTS };

// --- MOCK DATA FOR DEVELOPMENT END ---


export function AppProvider({ children }) {
  // Events state
  const [events, setEvents] = useState([]);
  const [eventsLoading, setEventsLoading] = useState(true);

  // Products state
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);

  // Cart state
  const [cart, setCart] = useState([]);
  const [cartCount, setCartCount] = useState(0);

  // Memories state
  const [memories, setMemories] = useState([]);
  const [memoriesLoading, setMemoriesLoading] = useState(true);

  // Reviews state
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);

  // User state
  const [points, setPoints] = useState(0);
  const [badges, setBadges] = useState([]);

  // Active section
  const [activeSection, setActiveSection] = useState('events');

  // Initialize data on mount
  useEffect(() => {
    loadInitialData();
  }, []);

  // Update cart count whenever cart changes
  useEffect(() => {
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    setCartCount(total);
  }, [cart]);

  // Load all initial data
  const loadInitialData = async () => {
    await Promise.all([
      loadEvents(),
      loadProducts(),
      loadMemories(),
      loadReviews(),
      loadUserData(),
    ]);
  };

  // ------------------------------------------------------------------
  // --- FILTER FUNCTIONS ---
  // ------------------------------------------------------------------

  const getFilteredEvents = useCallback((searchTerm, filters) => {
    let filtered = events;
    const term = searchTerm.toLowerCase().trim();

    if (term) {
      filtered = filtered.filter(
        (e) =>
          e.name.toLowerCase().includes(term) ||
          e.description.toLowerCase().includes(term) ||
          e.category.toLowerCase().includes(term)
      );
    }

    if (filters.category) {
      filtered = filtered.filter((e) => e.category === filters.category);
    }
    if (filters.ageGroup) {
      filtered = filtered.filter((e) => e.ageGroup === filters.ageGroup);
    }
    if (filters.location) {
      filtered = filtered.filter((e) => e.location === filters.location);
    }
    if (filters.price) {
      if (filters.price === 'free') {
        filtered = filtered.filter((e) => e.price === 0 || e.price === undefined);
      } else if (filters.price === 'paid') {
        filtered = filtered.filter((e) => e.price > 0);
      }
    }

    return filtered;
  }, [events]);

  const getFilteredProducts = useCallback((searchTerm, category) => {
    let filtered = products;
    const term = searchTerm.toLowerCase().trim();

    if (term) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.description.toLowerCase().includes(term)
      );
    }

    if (category) {
      filtered = filtered.filter((p) => p.category === category);
    }

    return filtered;
  }, [products]);

  // ------------------------------------------------------------------
  // --- EVENTS METHODS (MODIFIED) ---
  // ------------------------------------------------------------------

  const loadEvents = async () => {
    setEventsLoading(true);
    
    // --- MOCKING API RESPONSE WITH SAMPLE DATA ---
    await new Promise(resolve => setTimeout(resolve, 500)); 
    const result = { success: true, data: MOCK_API_DATA.events };
    // --- END MOCK ---
    
    if (result.success) {
      setEvents(result.data);
    } else {
        // Fallback for real API error scenario
        setEvents(MOCK_API_DATA.events);
    }
    setEventsLoading(false);
  };

  const createEvent = async (eventData) => {
    // Using a placeholder manager for now, replace apiManager later
    const result = { success: true, data: { ...eventData, id: Date.now() } }; // Mocked creation
    if (result.success) {
      setEvents((prev) => [result.data, ...prev]);
    }
    return result;
  };

  const deleteEvent = async (eventId) => {
    // Using a placeholder manager for now, replace apiManager later
    const result = { success: true }; // Mocked deletion
    if (result.success) {
      setEvents((prev) => prev.filter((e) => e.id !== eventId));
    }
    return result;
  };

  // ------------------------------------------------------------------
  // --- PRODUCTS METHODS ---
  // ------------------------------------------------------------------

  const loadProducts = async () => {
    setProductsLoading(true);
    // Using a placeholder manager for now, replace apiManager later
    const result = { success: true, data: [] }; 
    if (result.success) {
      setProducts(result.data);
    }
    setProductsLoading(false);
  };

  // ------------------------------------------------------------------
  // --- CART METHODS ---
  // ------------------------------------------------------------------

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  // ------------------------------------------------------------------
  // --- MEMORIES METHODS ---
  // ------------------------------------------------------------------
  
  const loadMemories = async () => {
    setMemoriesLoading(true);
    // Using a placeholder manager for now, replace apiManager later
    const result = { success: true, data: [] }; 
    if (result.success) {
      setMemories(result.data);
    }
    setMemoriesLoading(false);
  };

  const createMemory = async (memoryData) => {
    // Using a placeholder manager for now, replace apiManager later
    const result = { success: true, data: { ...memoryData, id: Date.now() } }; 
    if (result.success) {
      setMemories((prev) => [result.data, ...prev]);
    }
    return result;
  };

  const deleteMemory = async (memoryId) => {
    // Using a placeholder manager for now, replace apiManager later
    const result = { success: true }; 
    if (result.success) {
      setMemories((prev) => prev.filter((m) => m.id !== memoryId));
    }
    return result;
  };

  // ------------------------------------------------------------------
  // --- REVIEWS METHODS ---
  // ------------------------------------------------------------------

  const loadReviews = async () => {
    setReviewsLoading(true);
    // Using a placeholder manager for now, replace apiManager later
    const result = { success: true, data: [] }; 
    if (result.success) {
      setReviews(result.data);
    }
    setReviewsLoading(false);
  };

  const createReview = async (reviewData) => {
    // Using a placeholder manager for now, replace apiManager later
    const result = { success: true, data: { ...reviewData, id: Date.now() } }; 
    if (result.success) {
      setReviews((prev) => [result.data, ...prev]);
    }
    return result;
  };

  // ------------------------------------------------------------------
  // --- USER METHODS ---
  // ------------------------------------------------------------------

  const loadUserData = async () => {
    // Using a placeholder manager for now, replace apiManager later
    const pointsResult = { success: true, data: { points: 150 } }; 
    if (pointsResult.success) {
      setPoints(pointsResult.data.points);
    }

    // Using a placeholder manager for now, replace apiManager later
    const badgesResult = { success: true, data: [] }; 
    if (badgesResult.success) {
      setBadges(badgesResult.data);
    }
  };

  const addPoints = async (pointsToAdd) => {
    // Using a placeholder manager for now, replace apiManager later
    const result = { success: true }; 
    if (result.success) {
      setPoints((prev) => prev + pointsToAdd);
    }
    return result;
  };

  const value = {
    // Events
    events,
    eventsLoading,
    loadEvents,
    createEvent,
    deleteEvent,
    getFilteredEvents,

    // Products
    products,
    productsLoading,
    loadProducts,
    getFilteredProducts,

    // Cart
    cart,
    cartCount,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    getCartTotal,

    // Memories
    memories,
    memoriesLoading,
    loadMemories,
    createMemory,
    deleteMemory,

    // Reviews
    reviews,
    reviewsLoading,
    loadReviews,
    createReview,

    // User
    points,
    badges,
    addPoints,
    loadUserData,

    // UI
    activeSection,
    setActiveSection,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}