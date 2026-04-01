import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ onOpenAuth }) => {
  // 1. THE MEMORY: We create a variable called 'isDark' and set it to true by default.
  const [isDark, setIsDark] = useState(true);

  // 2. THE ACTION: Every time 'isDark' changes, this code runs automatically.
  // It talks directly to the browser and adds or removes the 'dark' CSS class.
  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <nav className="fixed w-full top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-bold text-emerald-500 hover:text-emerald-400 transition-colors">
              StockPulse
            </Link>
          </div>

          {/* Right Side Buttons */}
          <div className="flex items-center space-x-4">
            
            {/* THE BUTTON: When clicked, it flips 'isDark' to the opposite of what it currently is */}
            <button 
              onClick={() => setIsDark(!isDark)}
              className="p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors flex items-center justify-center w-10 h-10 text-xl"
            >
              {isDark ? '☀️' : '🌙'}
            </button>
            
              {/* Login Button */}
            <button 
                onClick={onOpenAuth} 
                className="text-gray-700 dark:text-gray-300 hover:text-emerald-500 dark:hover:text-emerald-400 font-medium px-3 py-2 transition-colors"
            >
            Log In
            </button>

              {/* Sign Up Button */}
            <button 
                onClick={onOpenAuth} 
                className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-lg shadow-emerald-500/30"
            >
            Sign Up
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;