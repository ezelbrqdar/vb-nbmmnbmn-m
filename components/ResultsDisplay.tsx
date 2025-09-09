
import React from 'react';
import { WordEntry } from '../types';
import SpinnerIcon from './icons/SpinnerIcon';
import WordCard from './WordCard';

interface ResultsDisplayProps {
  results: WordEntry[];
  isLoading: boolean;
  error: string | null;
  currentQuery: string;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ results, isLoading, error, currentQuery }) => {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center">
        <SpinnerIcon className="h-10 w-10 text-indigo-500 mb-4" />
        <p className="text-slate-600 dark:text-slate-300 text-lg">Searching the dictionary...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-500/30 rounded-lg">
        <p className="text-red-600 dark:text-red-400 font-semibold">An error occurred:</p>
        <p className="text-red-500 dark:text-red-400 mt-1">{error}</p>
      </div>
    );
  }
  
  if (currentQuery && results.length === 0) {
    return (
      <div className="p-8 text-center bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-500/30 rounded-lg">
        <p className="text-amber-700 dark:text-amber-400 font-semibold">No results found for "{currentQuery}".</p>
        <p className="text-amber-600 dark:text-amber-500 mt-1">Please check your spelling or try another word.</p>
      </div>
    );
  }
  
  if (results.length === 0) {
      return (
          <div className="p-8 text-center text-slate-500 dark:text-slate-400">
              <h2 className="text-2xl font-semibold text-slate-700 dark:text-slate-200 mb-2">Welcome!</h2>
              <p>Start by searching for a word or browsing a category above.</p>
          </div>
      );
  }


  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {results.map((entry, index) => (
        <WordCard key={`${entry.arabic}-${index}`} entry={entry} />
      ))}
    </div>
  );
};

export default ResultsDisplay;
