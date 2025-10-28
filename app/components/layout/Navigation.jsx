'use client';

import { useApp } from '@/lib/context/AppContext';
import { PartyPopper, Store, Plus, Gamepad, CalendarDays, Camera } from 'lucide-react';


const NAV_ITEMS = [
  { id: 'events', icon: <PartyPopper/>, label: 'Events & Ticketing' },
  { id: 'create-event', icon: <Plus/>, label: 'Create Event' },
  { id: 'store', icon: <Store/>, label: 'Kids Store' },
  { id: 'funzone', icon: <Gamepad/>, label: 'Fun Zone' },
  { id: 'memories', icon: <Camera/>, label: 'Memories & Community' },
];

export default function Navigation() {
  const { activeSection, setActiveSection } = useApp();

  return (
    <nav className="sticky top-0 z-10 bg-white shadow-xl">
      <div className="max-w-screen-xl mx-auto flex items-center justify-center gap-2 p-0 overflow-x-auto">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveSection(item.id)}
            className={`
              nav-tab 
              flex items-center gap-2 py-4 px-6 font-semibold text-sm whitespace-nowrap rounded-full transition duration-300
              ${activeSection === item.id 
                ? 'bg-gradient-to-r from-red-400 to-teal-400 text-white shadow-md shadow-red-400/50' 
                : 'text-gray-500 hover:text-teal-400 hover:bg-teal-50/50'
              }
            `}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
}