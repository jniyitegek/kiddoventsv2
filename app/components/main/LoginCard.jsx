'use client';
import React, { useState, useEffect } from 'react';
import { LogIn, UserPlus, Mail, Lock, Sparkles, XCircle, ChevronLeft, Loader2, RefreshCw } from 'lucide-react';

// --- Firebase Imports ---
import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  signInAnonymously,
  signInWithCustomToken 
} from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  doc, 
  setDoc, 
  getDoc 
} from 'firebase/firestore';


const firebaseConfig = {
  apiKey: "AIzaSyAoO_N8Uv8X4LJMLk4hywflxlL-SKaJiN0",
  authDomain: "kidds-42d71.firebaseapp.com",
  projectId: "kidds-42d71",
  storageBucket: "kidds-42d71.firebasestorage.app",
  messagingSenderId: "598703652997",
  appId: "1:598703652997:web:def4948fb7cbfeea8669ec"
};

const appId = "1:341128227863:web:e28d34be6fab0391fd8052"
const initialAuthToken = null;

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
// let auth, db;
// if (firebaseConfig) {
//   const app = initializeApp(firebaseConfig);
//   auth = getAuth(app);
//   db = getFirestore(app);
// }

// --- Component Definition ---

const LoginCard = ({ mode, setMode, onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Helper function to save a basic user profile in Firestore after sign-up/login
  const saveUserProfile = async (user) => {
    const userRef = doc(db, `artifacts/${appId}/users/${user.uid}/user_data`, 'profile');
    const docSnap = await getDoc(userRef);

    if (!docSnap.exists()) {
      await setDoc(userRef, {
        email: user.email || 'N/A',
        createdAt: new Date().toISOString(),
        // Initialize points/badges if needed for the user service
        points: 0, 
        badges: [],
      }, { merge: true });
    }
  };


  // --- Email/Password Handlers ---

  const handleManualSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setIsLoading(true);

    if (!email || !password) {
      setMessage({ type: 'error', text: 'Please enter both email and password.' });
      setIsLoading(false);
      return;
    }
    
    try {
      let userCredential;
      if (mode === 'login') {
        userCredential = await signInWithEmailAndPassword(auth, email, password);
      } else {
        userCredential = await createUserWithEmailAndPassword(auth, email, password);
      }
      
      const user = userCredential.user;
      await saveUserProfile(user);

      setMessage({ type: 'success', text: `${mode === 'login' ? 'Welcome back!' : 'Account created!'} Redirecting...` });
      onLoginSuccess(user);

    } catch (error) {
      console.error("Firebase Auth Error:", error);
      let errorMessage = 'An unexpected error occurred.';
      if (error.code === 'auth/invalid-email') { errorMessage = 'Invalid email address format.'; }
      else if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') { errorMessage = 'Invalid credentials.'; }
      else if (error.code === 'auth/email-already-in-use') { errorMessage = 'This email is already registered. Try logging in.'; }
      else if (error.code === 'auth/weak-password') { errorMessage = 'Password should be at least 6 characters.'; }
      
      setMessage({ type: 'error', text: errorMessage });
    } finally {
      setIsLoading(false);
    }
  };

  // --- Google Sign-In Handler ---
  
  const handleGoogleSignIn = async () => {
    setMessage(null);
    setIsLoading(true);
    const provider = new GoogleAuthProvider();
    
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      
      // Save user profile to Firestore
      await saveUserProfile(user);
      
      setMessage({ type: 'success', text: 'Google Sign-in successful! Redirecting...' });
      onLoginSuccess(user);

    } catch (error) {
      console.error("Google Sign-in Error:", error);
      let errorMessage = 'Google Sign-in failed. Please ensure pop-ups are allowed.';
      if (error.code === 'auth/popup-closed-by-user') { errorMessage = 'Sign-in cancelled by user.'; }
      
      setMessage({ type: 'error', text: errorMessage });
    } finally {
      setIsLoading(false);
    }
  };

  const title = mode === 'login' ? 'Welcome Back!' : 'Create Your Account';
  const buttonText = mode === 'login' ? 'Sign In' : 'Sign Up';
  const switchModeText = mode === 'login' ? 'Need an account?' : 'Already have an account?';
  const switchModeLink = mode === 'login' ? 'Sign Up' : 'Log In';

  return (
    <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-sm">
      <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-6">{title}</h2>

      {/* Message Area */}
      {message && (
        <div className={`flex items-center p-3 mb-4 rounded-lg text-sm ${
          message.type === 'error' ? 'bg-red-100 text-red-700' :
          message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
        }`}>
          {message.type === 'error' ? <XCircle className="w-5 h-5 mr-2" /> : <Sparkles className="w-5 h-5 mr-2" />}
          {message.text}
        </div>
      )}

      {/* Google Sign-In Button */}
      <button 
        onClick={handleGoogleSignIn} 
        disabled={isLoading}
        className="w-full flex justify-center items-center py-2 px-4 border border-gray-300 rounded-lg shadow-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300 transition duration-150 mb-6 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
        ) : (
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/512px-Google_%22G%22_logo.svg.png" alt="Google logo" className="w-5 h-5 mr-3" />
        )}
        Sign {mode === 'login' ? 'in' : 'up'} with Google
      </button>

      <div className="relative mb-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-300"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-3 bg-white text-gray-500 font-medium">
            OR {mode === 'login' ? 'sign in' : 'sign up'} with email
          </span>
        </div>
      </div>

      <form onSubmit={handleManualSubmit} className="space-y-4">
        {/* Email Input */}
        <div>
          <label className="sr-only" htmlFor="email">Email address</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              id="email"
              name="email"
              type="email"
              required
              className="appearance-none block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm transition duration-150"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        {/* Password Input */}
        <div>
          <label className="sr-only" htmlFor="password">Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              id="password"
              name="password"
              type="password"
              required
              className="appearance-none block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm transition duration-150"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex justify-center items-center py-2 px-4 border border-transparent rounded-lg shadow-md text-sm font-medium text-white bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
          ) : mode === 'login' ? (
            <LogIn className="w-5 h-5 mr-2" />
          ) : (
            <UserPlus className="w-5 h-5 mr-2" />
          )}
          {buttonText}
        </button>
      </form>

      {/* Mode Switch Link */}
      <div className="mt-6 text-center text-sm">
        <span className="text-gray-600 mr-1">{switchModeText}</span>
        <button
          onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
          className="font-medium text-pink-600 hover:text-pink-500 hover:underline transition duration-150 focus:outline-none"
          disabled={isLoading}
        >
          {switchModeLink}
        </button>
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mode, setMode] = useState('login'); // 'login' or 'signup'
  const [userInfo, setUserInfo] = useState(null);

  // Authentication Setup Effect
  useEffect(() => {
    if (!auth || !db) {
      console.error("Firebase is not configured correctly. Check __firebase_config.");
      return;
    }

    const setupAuth = async () => {
      try {
        if (initialAuthToken) {
          await signInWithCustomToken(auth, initialAuthToken);
          console.log("Signed in with custom token.");
        } else {
          await signInAnonymously(auth);
          console.log("Signed in anonymously.");
        }
      } catch (error) {
        console.error("Initial Firebase sign-in failed:", error);
      } finally {
        setIsAuthReady(true);
      }
    };
    
    // Set up Auth State Listener
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user && !user.isAnonymous) {
        setIsLoggedIn(true);
        setUserInfo(user);
        console.log('User signed in:', user.uid);
      } else {
        setIsLoggedIn(false);
        setUserInfo(null);
      }
    });

    setupAuth();
    
    return () => unsubscribe(); // Cleanup listener on unmount

  }, []); // Run only once for initialization


  const handleLoginSuccess = (user) => {
    // User is already logged in via onAuthStateChanged listener, 
    // but we can update state immediately for UX
    setIsLoggedIn(true);
    setUserInfo(user);
    console.log('Login success handled for UID:', user.uid);
  };
  const handleLogout = async () => {
    const router = useRouter();
    router.push('/');
  };

  if (!isAuthReady) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-pink-500" />
        <p className="ml-2 text-gray-600">Initializing Firebase...</p>
      </div>
    );
  }

  return (
    <>
      {/* Load Tailwind CSS */}
      <script src="https://cdn.tailwindcss.com"></script>
      {/* Custom Configuration */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap');
          body {
            font-family: 'Inter', sans-serif;
            background-color: #f7f3f6; /* Light pink background */
          }
        `}
      </style>

      <div className="min-h-screen flex items-center justify-center p-4">
        {isLoggedIn && userInfo && !userInfo.isAnonymous ? (
          <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-lg text-center">
            <h2 className="text-3xl font-extrabold text-green-600 mb-4">Login Successful!</h2>
            <p className="text-gray-700 mb-2">Welcome to Kiddoevents, {userInfo.email || 'User'}!</p>
            <p className="text-gray-500 text-sm mb-6">User ID: **{userInfo.uid}**</p>
            <button
              className="flex justify-center items-center mx-auto py-2 px-4 border border-transparent rounded-lg shadow-md text-sm font-medium text-white bg-gray-500 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition duration-150"
            >
              <a href="/" className='flex'><ChevronLeft className="w-5 h-5 mr-2" /> Continue to Kiddoevents</a>
            </button>
          </div>
        ) : (
          <LoginCard 
            mode={mode} 
            setMode={setMode} 
            onLoginSuccess={handleLoginSuccess} 
          />
        )}
      </div>
    </>
  );
};

export default App;
