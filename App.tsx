
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import CategoryBrowser from './components/CategoryBrowser';
import ResultsDisplay from './components/ResultsDisplay';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import { WordEntry, SearchDirection } from './types';
import { fetchDictionaryEntries } from './services/geminiService';

type Page = 'dictionary' | 'login' | 'dashboard';

const DictionaryPage: React.FC = () => {
  const [searchResults, setSearchResults] = useState<WordEntry[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [searchDirection, setSearchDirection] = useState<SearchDirection>(SearchDirection.ARABIC_TO_EZIDI);
  const [currentQuery, setCurrentQuery] = useState<string>('');
  
  const performSearch = useCallback(async (query: string, direction: SearchDirection, isCategory: boolean = false) => {
    setIsLoading(true);
    setError(null);
    setCurrentQuery(query);
    try {
      const results = await fetchDictionaryEntries(query, direction, isCategory);
      setSearchResults(results);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred.');
      }
      setSearchResults([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleSearch = (query: string) => {
    performSearch(query, searchDirection);
  };

  const handleCategorySelect = (category: string) => {
    performSearch(category, searchDirection, true);
  };

  return (
    <main className="container mx-auto p-4 md:p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          <SearchBar 
            onSearch={handleSearch}
            searchDirection={searchDirection}
            onDirectionChange={setSearchDirection}
            isLoading={isLoading}
          />
          <CategoryBrowser 
            onSelectCategory={handleCategorySelect} 
            isLoading={isLoading}
            currentQuery={currentQuery}
          />
          <div className="mt-6">
            <ResultsDisplay 
              results={searchResults}
              isLoading={isLoading}
              error={error}
              currentQuery={currentQuery}
            />
          </div>
        </div>
      </main>
  );
};

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('dictionary');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentPage('dictionary');
  };

  const handleNavigate = (page: 'dictionary' | 'login') => {
    if (page === 'login' && isAuthenticated) {
        setCurrentPage('dashboard');
    } else {
        setCurrentPage(page);
    }
  };

  const renderContent = () => {
    switch(currentPage) {
        case 'login':
            return <LoginPage onLoginSuccess={handleLoginSuccess} />;
        case 'dashboard':
            return isAuthenticated ? <AdminDashboard /> : <LoginPage onLoginSuccess={handleLoginSuccess} />;
        case 'dictionary':
        default:
            return <DictionaryPage />;
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 font-sans">
      <Header 
        isAuthenticated={isAuthenticated}
        onLogout={handleLogout}
        onNavigate={handleNavigate}
      />
      {renderContent()}
      <footer className="text-center p-4 mt-8 text-sm text-slate-500 dark:text-slate-400">
        <p>&copy; {new Date().getFullYear()} Arabic - Ezidi Dictionary. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;