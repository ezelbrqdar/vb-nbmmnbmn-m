
import React from 'react';
import LoginIcon from './icons/LoginIcon';
import LogoutIcon from './icons/LogoutIcon';

interface HeaderProps {
    isAuthenticated: boolean;
    onNavigate: (page: 'dictionary' | 'login') => void;
    onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ isAuthenticated, onNavigate, onLogout }) => {
  return (
    <header className="w-full bg-white dark:bg-slate-800 shadow-md p-4 sticky top-0 z-10">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-center flex-1 cursor-pointer" onClick={() => onNavigate('dictionary')}>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-slate-100">
            <span className="text-indigo-600 dark:text-indigo-400">Arabic</span> - <span className="text-amber-600 dark:text-amber-400">Ezidi</span> Dictionary
            </h1>
            <p className="hidden md:block text-sm text-slate-500 dark:text-slate-400 mt-1">AI-Powered Translations</p>
        </div>
        
        {isAuthenticated ? (
             <button onClick={onLogout} title="Logout" className="flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                <LogoutIcon className="w-6 h-6" />
                <span className="hidden md:inline">Logout</span>
            </button>
        ) : (
            <button onClick={() => onNavigate('login')} title="Admin Login" className="flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                <LoginIcon className="w-6 h-6" />
                <span className="hidden md:inline">Admin</span>
            </button>
        )}

      </div>
    </header>
  );
};

export default Header;