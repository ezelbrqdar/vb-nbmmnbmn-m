
import React from 'react';
import StatsWidget from '../components/admin/StatsWidget';
import WordManager from '../components/admin/WordManager';
import { CATEGORIES } from '../constants';
import PlusIcon from '../components/icons/PlusIcon';

const CategoryManager = () => {
    // This is a placeholder for category management functionality
    return (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md border border-slate-200 dark:border-slate-700">
            <div className="flex justify-between items-center mb-4">
                 <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Manage Categories</h2>
                 <button className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-indigo-700 transition duration-300">
                    <PlusIcon className="w-5 h-5"/>
                    <span>Add Category</span>
                </button>
            </div>
            <div className="flex flex-wrap gap-2">
                {CATEGORIES.map(cat => (
                    <div key={cat} className="bg-slate-200 dark:bg-slate-700 text-sm font-medium px-3 py-1 rounded-full flex items-center gap-2">
                        <span>{cat}</span>
                        <button className="text-red-500 hover:text-red-700 text-xs">✖</button>
                    </div>
                ))}
            </div>
        </div>
    )
}


const AdminDashboard: React.FC = () => {
  return (
    <div className="container mx-auto p-4 md:p-6">
      <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-6">
        Admin Dashboard
      </h1>
      <div className="space-y-8">
        <StatsWidget />
        <WordManager />
        <CategoryManager />
      </div>
    </div>
  );
};

export default AdminDashboard;