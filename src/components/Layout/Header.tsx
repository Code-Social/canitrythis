import React, { useState } from 'react';
import { User, Menu, X, Bell, Search, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../themeContent';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigationItems = [
    { key: 'home', label: 'Home' },
    { key: 'challenges', label: 'Challenges' },
    { key: 'projects', label: 'Projects' },
    { key: 'blog', label: 'Blog' },
    { key: 'community', label: 'Community' },
    { key: 'profile', label: 'Profile' },
    { key: 'submit', label: 'Submit Challenge' }
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 h-16 bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700 transition-colors duration-300">
      <div className="relative w-full h-full px-4 sm:px-6 xl:px-8">
        <div className="flex items-center justify-between gap-4 h-full">
          {/* Logo Section */}
          <div className="flex shrink-0 items-center cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-2 rounded-lg mr-3">
              <span className="font-bold text-xl">CT</span>
            </div>
            <div className="hidden sm:flex flex-col justify-center ml-2">
              <h1 className="whitespace-nowrap text-xl font-bold text-gray-900 dark:text-white leading-none">
                Can I Try This?
              </h1>
              <p className="whitespace-nowrap text-xs text-gray-500 dark:text-gray-400 mt-1 leading-none">
                Real Skills, Real Growth
              </p>
            </div>
          </div>

          <nav className="hidden min-w-0 flex-1 items-center justify-center gap-1 xl:flex 2xl:gap-3">
            {navigationItems.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => onNavigate(key)}
                className={`whitespace-nowrap px-2 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  currentPage === key
                    ? 'text-purple-600 bg-purple-50 dark:bg-purple-900 dark:text-purple-400'
                    : 'text-gray-700 dark:text-gray-300 hover:text-purple-600 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1">
            <div className="relative hidden lg:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
              <input
                type="text"
                placeholder="Search..."
                className="w-36 pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent xl:w-40 2xl:w-56 transition-all"
              />
            </div>
            
            <button className="p-2 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
              <Bell className="h-5 w-5" />
            </button>
            
            <button className="p-2 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
              <User className="h-5 w-5" />
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
              aria-label="Toggle dark mode"
            >
              {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </button>
            
            <button
              className="p-2 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors xl:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              aria-controls="header-navigation-menu"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        <nav
          id="header-navigation-menu"
          hidden={!isMenuOpen}
          className="absolute left-0 top-full w-full border-b border-gray-200 bg-white px-4 py-2 shadow-lg dark:border-gray-700 dark:bg-gray-900 xl:hidden"
        >
          {navigationItems.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => {
                onNavigate(key);
                setIsMenuOpen(false);
              }}
              className={`block w-full rounded-md px-3 py-2 text-left text-sm font-medium transition-colors duration-200 ${
                currentPage === key
                  ? 'text-purple-600 bg-purple-50 dark:bg-purple-900 dark:text-purple-400'
                  : 'text-gray-700 dark:text-gray-300 hover:text-purple-600 hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};