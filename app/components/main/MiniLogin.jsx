import { useState, useEffect } from "react";
import { User } from "lucide-react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../../firebaseConfig"; // Adjust this path to match your project structure
import { useRouter } from 'next/navigation';

export default function MiniLogin() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const router = useRouter();

  // Listen for auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (open && !e.target.closest('.relative')) {
        setOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [open]);

  return (
    <div className="relative z-600">
      {/* Icon/Avatar button */}
      <button
        onClick={() => setOpen(!open)}
        className="p-2 rounded-full cursor-pointer hover:bg-gray-200 hover:text-black transition"
      >
        {user?.photoURL ? (
          <img 
            src={user.photoURL} 
            alt="Profile" 
            className="w-8 h-8 rounded-full object-cover"
          />
        ) : (
          <a href="/login">
            <User  size={24} />
          </a>
          
        )}
      </button>

      {/* Dropdown menu */}
      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-white text-black border border-gray-300 rounded shadow-lg z-50">
          {user ? (
            <>
              <div className="px-4 py-3 border-b border-gray-200">
                <p className="text-sm font-medium truncate">{user.displayName || 'User'}</p>
                <p className="text-xs text-gray-500 truncate">{user.email}</p>
              </div>
              <button 
                onClick={() => auth.signOut()}
                className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
              >
                Logout
              </button>
            </>
          ) : (
           <button 
            onClick={() => router.push('/login')}
            className="w-full text-left px-4 py-2 hover:bg-gray-100"
            >
            Login
          </button>
          )}
        </div>
      )}
    </div>
  );
}