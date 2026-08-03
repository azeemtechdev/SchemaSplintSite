import React from 'react';
import { ShieldCheck, Github, ExternalLink, Sun, Moon, Search, Menu, X } from 'lucide-react';
import { PageId } from '../types';

interface NavbarProps {
  currentPage: PageId;
  onSelectPage: (id: PageId) => void;
  isDark: boolean;
  onToggleDark: () => void;
  onOpenSearch: () => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onSelectPage,
  isDark,
  onToggleDark,
  onOpenSearch,
  mobileMenuOpen,
  setMobileMenuOpen,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/90 dark:bg-ink-900/90 border-b border-ink-200 dark:border-ink-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Mobile Toggle & Brand Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800 rounded-lg cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <button
            onClick={() => onSelectPage('home')}
            className="flex items-center gap-2.5 group cursor-pointer text-left"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-copper-600 to-teal-500 flex items-center justify-center text-white shadow-sm shadow-copper-500/20 group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg text-ink-900 dark:text-white tracking-tight group-hover:text-copper-600 dark:group-hover:text-copper-400 transition-colors">
                  SchemaSplint
                </span>
                <span className="px-1.5 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider bg-ink-100 dark:bg-ink-800 text-ink-600 dark:text-ink-400 rounded border border-ink-200 dark:border-ink-700">
                  v0.1.0
                </span>
              </div>
            </div>
          </button>
        </div>

        {/* Center: Search Trigger (Desktop) */}
        <div className="hidden sm:flex items-center flex-1 max-w-md mx-4">
          <button
            onClick={onOpenSearch}
            className="w-full flex items-center justify-between px-3.5 py-1.5 text-sm text-ink-500 dark:text-ink-400 bg-ink-100/80 dark:bg-ink-800/80 hover:bg-ink-200/60 dark:hover:bg-ink-800 border border-ink-200 dark:border-ink-700/60 rounded-lg transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-ink-400 group-hover:text-ink-600 dark:group-hover:text-ink-300" />
              <span>Search docs...</span>
            </div>
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono font-semibold bg-white dark:bg-ink-900 text-ink-500 dark:text-ink-400 rounded border border-ink-200 dark:border-ink-700">
              ⌘K
            </kbd>
          </button>
        </div>

        {/* Right Actions: Dark Toggle, GitHub */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={onOpenSearch}
            className="sm:hidden p-2 text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800 rounded-lg cursor-pointer"
            aria-label="Search docs"
          >
            <Search className="w-5 h-5" />
          </button>

          <a
            href="https://pypi.org/project/schemasplint/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-ink-700 dark:text-ink-300 bg-ink-100 dark:bg-ink-800 hover:bg-ink-200 dark:hover:bg-ink-700 rounded-lg border border-ink-200 dark:border-ink-700 transition-colors"
          >
            <span>PyPI</span>
            <ExternalLink className="w-3 h-3 text-ink-400" />
          </a>

          <a
            href="https://github.com/azeemtechdev/schemasplint"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-ink-700 dark:text-ink-200 bg-ink-100 dark:bg-ink-800 hover:bg-ink-200 dark:hover:bg-ink-700 rounded-lg border border-ink-200 dark:border-ink-700 transition-colors"
          >
            <Github className="w-4 h-4" />
            <span className="hidden sm:inline">GitHub</span>
          </a>

          <button
            onClick={onToggleDark}
            className="p-2 text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800 rounded-lg cursor-pointer transition-colors"
            aria-label="Toggle light/dark theme"
          >
            {isDark ? <Sun className="w-5 h-5 text-copper-400" /> : <Moon className="w-5 h-5 text-ink-600" />}
          </button>
        </div>
      </div>
    </header>
  );
};
