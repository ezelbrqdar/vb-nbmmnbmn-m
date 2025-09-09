
import React, { useState } from 'react';
import { SearchDirection } from '../types';
import SearchIcon from './icons/SearchIcon';
import SwapIcon from './icons/SwapIcon';

interface SearchBarProps {
  onSearch: (query: string) => void;
  searchDirection: SearchDirection;
  onDirectionChange: (direction: SearchDirection) => void;
  isLoading: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, searchDirection, onDirectionChange, isLoading }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  const toggleDirection = () => {
    onDirectionChange(
      searchDirection === SearchDirection.ARABIC_TO_EZIDI
        ? SearchDirection.EZIDI_TO_ARABIC
        : SearchDirection.ARABIC_TO_EZIDI
    );
  };

  const getPlaceholder = () => {
    return searchDirection === SearchDirection.ARABIC_TO_EZIDI
      ? 'Search for a word in Arabic...'
      : 'Search for a word in Ezidi...';
  };
  
  const getDirectionText = () => {
    const parts = searchDirection.split(' to ');
    return (
      <div className="flex items-center space-x-2 text-sm md:text-base">
        <span className="font-semibold text-indigo-600 dark:text-indigo-400">{parts[0]}</span>
        <span className="text-slate-400 dark:text-slate-500">to</span>
        <span className="font-semibold text-amber-600 dark:text-amber-400">{parts[1]}</span>
      </div>
    );
  }

  return (
    <div className="p-4 bg-white dark:bg-slate-800 rounded-lg shadow-lg">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-3">
        <div className="flex-grow w-full relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={getPlaceholder()}
            className="w-full p-3 pl-10 text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-700 border-2 border-transparent focus:border-indigo-500 focus:ring-indigo-500 rounded-md transition duration-300"
            disabled={isLoading}
          />
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            type="button"
            onClick={toggleDirection}
            className="p-3 bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-md hover:bg-slate-300 dark:hover:bg-slate-600 transition duration-300 flex-1 sm:flex-none"
            title="Swap search direction"
            disabled={isLoading}
          >
            <SwapIcon />
          </button>
          <button
            type="submit"
            className="w-full sm:w-auto bg-indigo-600 text-white p-3 rounded-md font-semibold hover:bg-indigo-700 transition duration-300 disabled:bg-indigo-400 disabled:cursor-not-allowed"
            disabled={isLoading}
          >
            Search
          </button>
        </div>
      </form>
       <div className="flex justify-center mt-3">
        {getDirectionText()}
       </div>
    </div>
  );
};

export default SearchBar;
