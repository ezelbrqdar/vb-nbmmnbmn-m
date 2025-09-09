
import React from 'react';
import { WordEntry } from '../types';

interface WordCardProps {
  entry: WordEntry;
}

const WordCard: React.FC<WordCardProps> = ({ entry }) => {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md border border-slate-200 dark:border-slate-700 transition-transform duration-300 hover:scale-105 hover:shadow-xl">
      <div className="mb-4">
        <div className="flex justify-between items-baseline">
          <h3 className="text-xl font-bold text-indigo-600 dark:text-indigo-400">{entry.arabic}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Arabic</p>
        </div>
        <div className="flex justify-between items-baseline">
          <h3 className="text-xl font-bold text-amber-600 dark:text-amber-400">{entry.ezidi}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Ezidi</p>
        </div>
      </div>
      <div>
        <h4 className="font-semibold text-slate-600 dark:text-slate-300 mb-1">Example:</h4>
        <p className="text-slate-500 dark:text-slate-400 italic">"{entry.example}"</p>
      </div>
    </div>
  );
};

export default WordCard;
