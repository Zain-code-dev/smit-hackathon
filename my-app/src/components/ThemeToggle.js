'use client';

import { useTheme } from '../contexts/ThemeContext';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const { theme, toggleTheme, mounted } = useTheme();

  // Don't render until mounted to prevent hydration issues
  if (!mounted) {
    return (
      <div className="w-14 h-8 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse" />
    );
  }

  return (
    <button
      onClick={toggleTheme}
      className="relative inline-flex items-center justify-center w-14 h-8 bg-gray-200 dark:bg-gray-700 rounded-full transition-all duration-300 ease-in-out hover:shadow-lg hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
      aria-label="Toggle theme"
      title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      {/* Background Track */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-300 to-yellow-300 dark:from-blue-600 dark:to-purple-600 transition-all duration-500 ease-in-out opacity-80" />
      
      {/* Sliding Circle */}
      <div 
        className={`absolute top-1 left-1 w-6 h-6 bg-white dark:bg-gray-800 rounded-full shadow-md transform transition-all duration-300 ease-in-out flex items-center justify-center ${
          theme === 'dark' ? 'translate-x-6' : 'translate-x-0'
        }`}
      >
        {/* Icons with smooth transition */}
        <div className="relative w-4 h-4">
          <Sun 
            className={`absolute inset-0 w-4 h-4 text-orange-500 transition-all duration-300 ease-in-out ${
              theme === 'light' ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-180 scale-75'
            }`}
          />
          <Moon 
            className={`absolute inset-0 w-4 h-4 text-blue-600 transition-all duration-300 ease-in-out ${
              theme === 'dark' ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-180 scale-75'
            }`}
          />
        </div>
      </div>
      
      {/* Glow effect */}
      <div className={`absolute inset-0 rounded-full transition-all duration-300 ${
        theme === 'dark' 
          ? 'shadow-[0_0_20px_rgba(59,130,246,0.3)]' 
          : 'shadow-[0_0_20px_rgba(251,146,60,0.3)]'
      }`} />
    </button>
  );
}