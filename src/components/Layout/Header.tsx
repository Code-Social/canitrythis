import React, { useState, useEffect, useRef } from 'react';
import { User, Menu, X, Bell, Search, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../themeContent';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const NAV_ITEMS = [
  { key: 'home', label: 'Home' },
  { key: 'challenges', label: 'Challenges' },
  { key: 'projects', label: 'Projects' },
  { key: 'blog', label: 'Blog' },
  { key: 'community', label: 'Community' },
  { key: 'profile', label: 'Profile' },
  { key: 'submit', label: 'Submit Challenge' },
];

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const handleNavigate = (page: string) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700 transition-colors duration-300 motion-reduce:transition-none">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-full">
        <div className="flex justify-between items-center gap-2 sm:gap-4 h-full min-w-0">
          {/* Logo Section */}
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            aria-label="Can I Try This? Home"
            className="flex items-center gap-2.5 sm:gap-3 shrink-0 min-w-0 text-left rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
          >
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center shrink-0">
              <span className="font-bold text-base sm:text-lg leading-none">CT</span>
            </div>
            <div className="flex flex-col justify-center min-w-0">
              <span className="text-sm sm:text-base lg:text-lg font-bold text-gray-900 dark:text-white leading-tight whitespace-nowrap">
                Can I Try This?
              </span>
              <span className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 leading-tight whitespace-nowrap">
                Real Skills, Real Growth
              </span>
            </div>
          </button>

          {/* Desktop Navigation (1024px+) */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1 xl:gap-2 min-w-0">
            {NAV_ITEMS.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                onClick={() => handleNavigate(key)}
                aria-current={currentPage === key ? 'page' : undefined}
                className={`px-2.5 xl:px-3 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors duration-200 motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
                  currentPage === key
                    ? 'text-purple-600 bg-purple-50 dark:bg-purple-900/60 dark:text-purple-300'
                    : 'text-gray-700 dark:text-gray-300 hover:text-purple-600 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <div className="hidden sm:block lg:hidden xl:block relative">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500"
                aria-hidden="true"
              />
              <input
                type="text"
                aria-label="Search"
                placeholder="Search..."
                className="pl-9 pr-3 py-1.5 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent w-40 md:w-44 2xl:w-56 transition-all motion-reduce:transition-none"
              />
            </div>

            <button
              type="button"
              aria-label="Notifications"
              className="hidden sm:inline-flex items-center justify-center min-w-[40px] min-h-[40px] p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
            >
              <Bell className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              aria-label="User profile"
              onClick={() => handleNavigate('profile')}
              className="hidden sm:inline-flex items-center justify-center min-w-[40px] min-h-[40px] p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
            >
              <User className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            >
              {theme === 'light' ? <Moon className="h-5 w-5" aria-hidden="true" /> : <Sun className="h-5 w-5" aria-hidden="true" />}
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-menu"
              className="lg:hidden inline-flex items-center justify-center min-w-[40px] min-h-[40px] p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer (<1024px) */}
      {isMobileMenuOpen && (
        <div
          id="mobile-navigation-menu"
          className="lg:hidden fixed inset-x-0 top-16 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-lg max-h-[calc(100vh-4rem)] overflow-y-auto"
        >
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-3">
            <div className="sm:hidden relative">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500"
                aria-hidden="true"
              />
              <input
                type="text"
                aria-label="Search"
                placeholder="Search..."
                className="w-full pl-9 pr-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {NAV_ITEMS.map(({ key, label }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleNavigate(key)}
                  aria-current={currentPage === key ? 'page' : undefined}
                  className={`w-full text-left px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-medium transition-colors duration-200 motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
                    currentPage === key
                      ? 'text-purple-600 bg-purple-50 dark:bg-purple-900/60 dark:text-purple-300'
                      : 'text-gray-700 dark:text-gray-300 hover:text-purple-600 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                >
                  {label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};