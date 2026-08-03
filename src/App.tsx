import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { HomePage } from './pages/HomePage';
import { InstallationPage } from './pages/InstallationPage';
import { QuickstartPage } from './pages/QuickstartPage';
import { CoreConceptsPage } from './pages/CoreConceptsPage';
import { ApiReferencePage } from './pages/ApiReferencePage';
import { ExamplesPage } from './pages/ExamplesPage';
import { PageId } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [isDark, setIsDark] = useState<boolean>(true);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Sync dark class on root document element
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Scroll to top when page changes
  const handleSelectPage = (id: PageId) => {
    setCurrentPage(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onSelectPage={handleSelectPage} />;
      case 'installation':
        return <InstallationPage />;
      case 'quickstart':
        return <QuickstartPage onSelectPage={handleSelectPage} />;
      case 'core-concepts':
        return <CoreConceptsPage />;
      case 'api-reference':
        return <ApiReferencePage />;
      case 'examples':
        return <ExamplesPage />;
      default:
        return <HomePage onSelectPage={handleSelectPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-ink-50 dark:bg-ink-950 text-ink-900 dark:text-ink-50 selection:bg-copper-500/25 font-sans transition-colors antialiased">
      {/* Navigation Bar */}
      <Navbar
        currentPage={currentPage}
        onSelectPage={handleSelectPage}
        isDark={isDark}
        onToggleDark={() => setIsDark(!isDark)}
        onOpenSearch={() => setSearchOpen(true)}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-8">
        {/* Sidebar Navigation */}
        <div className={`md:block ${mobileMenuOpen ? 'block' : 'hidden'}`}>
          <Sidebar
            currentPage={currentPage}
            onSelectPage={handleSelectPage}
            mobileMenuOpen={mobileMenuOpen}
            onCloseMobile={() => setMobileMenuOpen(false)}
          />
        </div>

        {/* Main View Area */}
        <main className="flex-1 min-w-0 py-8 space-y-8">
          {renderCurrentPage()}
          <Footer currentPage={currentPage} onSelectPage={handleSelectPage} />
        </main>
      </div>

      {/* Global Command/Search Modal */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectPage={handleSelectPage}
      />
    </div>
  );
}
