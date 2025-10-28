"use client";

import { useState } from 'react';
// Layout Components
import Header from '@/app/components/layout/Header';
import Navigation from '@/app/components/layout/Navigation';
import Footer from '@/app/components/layout/Footer';
// Main Section Components
import EventsSection from '@/app/components/main/EventsSection';
import CreateEventSection from '@/app/components/main/CreateEventSection';
import StoreSection from '@/app/components/main/StoreSection';
import FunZoneSection from '@/app/components/main/FunZoneSection';
import MemoriesSection from '@/app/components/main/MemoriesSection';
// Context
import { AppProvider, useApp } from '@/lib/context/AppContext';

// This array defines the navigation structure and available sections
const sections = [
    { id: 'events', title: 'Events & Ticketing', icon: 'fas fa-calendar-alt' },
    { id: 'create-event', title: 'Create Event', icon: 'fas fa-plus-circle' },
    { id: 'store', title: 'Kids Store', icon: 'fas fa-shopping-bag' },
    { id: 'funzone', title: 'Fun Zone 🎮', icon: 'fas fa-gamepad' },
    { id: 'memories', title: 'Memories & Community 📸', icon: 'fas fa-camera' },
];

/**
 * PageContent handles the dynamic rendering of the main application section.
 * It must be a child of AppProvider to access useApp().
 */
function PageContent() {
    // Retrieves the global state manager for the active section
    const { activeSection } = useApp();

    const renderSection = () => {
        switch (activeSection) {
            case 'events':
                return <EventsSection />;
            case 'create-event':
                return <CreateEventSection />;
            case 'store':
                return <StoreSection />;
            case 'funzone':
                return <FunZoneSection />;
            case 'memories':
                return <MemoriesSection />;
            default:
                return <EventsSection />;
        }
    };

    return (
        <>
            <Header />
            
            {/* Navigation uses useApp() internally to get/set activeSection, 
                but passes the section definitions as props. */}
            <Navigation sections={sections} />

            <main className=" w-[90%] flex relative left-1/2 -translate-x-1/2 mt-5">
                {/* The section is conditionally rendered here */}
                <section id={activeSection} className="content-section active">
                    {renderSection()}
                </section>
            </main>

            <Footer />
            {/* Note: Modals like CartModal or BookingModal should also be rendered here 
               and controlled by boolean state from AppContext. */}
        </>
    );
}

/**
 * HomePage is the default export for the root route.
 * It wraps the application logic in AppProvider.
 */
export default function HomePage() {
    return (
        <AppProvider> 
            <PageContent /> 
        </AppProvider>
    );
}