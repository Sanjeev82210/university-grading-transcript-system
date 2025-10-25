
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

interface HeaderProps {
    onNavigateHome: () => void;
    currentPage: 'home' | 'dashboard';
    onOpenProfile: () => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigateHome, currentPage, onOpenProfile }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-50 border-b border-slate-200/80 dark:bg-slate-900/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto py-3 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={onNavigateHome}>
            <i className="fas fa-graduation-cap text-2xl text-slate-800 dark:text-slate-200"></i>
            <h1 className="text-xl font-bold text-slate-900 hidden sm:block dark:text-slate-100">University Transcript System</h1>
        </div>
        <div className="flex items-center space-x-4">
            {currentPage === 'dashboard' && (
                 <button
                    onClick={onNavigateHome}
                    aria-label="Go to Homepage"
                    className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition"
                 >
                    <i className="fas fa-home"></i>
                    <span className="font-semibold hidden sm:inline">Home</span>
                 </button>
            )}
             {user && (
                <div className="flex items-center space-x-2 sm:space-x-4">
                    <button
                      onClick={toggleTheme}
                      aria-label="Toggle theme"
                      className="w-10 h-10 flex items-center justify-center rounded-full text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800 transition"
                    >
                      {theme === 'light' ? <i className="fas fa-moon"></i> : <i className="fas fa-sun"></i>}
                    </button>
                    <button
                        className="text-right hidden sm:block p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
                        onClick={onOpenProfile}
                        aria-label="Open profile modal"
                    >
                        <p className="font-semibold text-slate-800 dark:text-slate-200">{user.name}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-medium">{user.role}</p>
                    </button>
                    <button
                        onClick={logout}
                        aria-label="Logout"
                        className="flex items-center space-x-2 text-slate-600 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-500 transition"
                    >
                        <i className="fas fa-sign-out-alt"></i>
                        <span className="font-semibold hidden sm:inline">Logout</span>
                    </button>
                </div>
            )}
        </div>
      </div>
    </header>
  );
};

export default Header;