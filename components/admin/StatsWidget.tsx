
import React from 'react';

interface Stat {
  title: string;
  value: string;
  icon: React.ReactNode;
}

const StatsWidget: React.FC = () => {
  const stats: Stat[] = [
    {
      title: 'Total Words',
      value: '1,482',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20V4"/><path d="M4 12h16"/></svg>
    },
    {
      title: 'Categories',
      value: '8',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20l-7-7 7-7 7 7-7 7z"/></svg>
    },
    {
      title: 'Most Searched',
      value: 'Silav (Hello)',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map((stat) => (
        <div key={stat.title} className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md border border-slate-200 dark:border-slate-700 flex items-center gap-4">
          <div className="p-3 bg-indigo-100 dark:bg-indigo-900/50 rounded-full text-indigo-600 dark:text-indigo-400">
            {stat.icon}
          </div>
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">{stat.title}</p>
            <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">{stat.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsWidget;