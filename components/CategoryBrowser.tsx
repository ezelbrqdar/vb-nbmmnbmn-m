
import React from 'react';
import { CATEGORIES } from '../constants';

interface CategoryBrowserProps {
  onSelectCategory: (category: string) => void;
  isLoading: boolean;
  currentQuery: string;
}

const CategoryBrowser: React.FC<CategoryBrowserProps> = ({ onSelectCategory, isLoading, currentQuery }) => {
  return (
    <div className="p-4">
      <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-200 mb-3 text-center">Or browse by category</h3>
      <div className="flex flex-wrap justify-center gap-2">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            disabled={isLoading}
            className={`px-4 py-2 text-sm font-medium rounded-full transition duration-300 
              ${currentQuery.toLowerCase() === category.toLowerCase()
                ? 'bg-indigo-600 text-white'
                : 'bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-200 hover:bg-indigo-100 dark:hover:bg-slate-600'
              }
              disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryBrowser;
