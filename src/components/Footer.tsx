import React from 'react';
import { ArrowLeft, ArrowRight, Github, ExternalLink, ShieldCheck } from 'lucide-react';
import { PageId } from '../types';
import { navItems } from './Sidebar';

interface FooterProps {
  currentPage: PageId;
  onSelectPage: (id: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ currentPage, onSelectPage }) => {
  const currentIndex = navItems.findIndex((item) => item.id === currentPage);
  const prevPage = currentIndex > 0 ? navItems[currentIndex - 1] : null;
  const nextPage = currentIndex < navItems.length - 1 ? navItems[currentIndex + 1] : null;

  return (
    <footer className="mt-16 pt-8 pb-12 border-t border-ink-200 dark:border-ink-800">
      {/* Page Pagination Links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
        {prevPage ? (
          <button
            onClick={() => onSelectPage(prevPage.id)}
            className="flex flex-col items-start p-4 rounded-xl border border-ink-200 dark:border-ink-800 hover:border-copper-500/50 dark:hover:border-copper-500/50 hover:bg-ink-50 dark:hover:bg-ink-800/40 transition-all text-left group cursor-pointer"
          >
            <span className="flex items-center gap-1.5 text-xs text-ink-400 font-mono mb-1">
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform text-copper-500" />
              PREVIOUS
            </span>
            <span className="text-sm font-semibold text-ink-800 dark:text-ink-200 group-hover:text-copper-600 dark:group-hover:text-copper-400">
              {prevPage.title}
            </span>
          </button>
        ) : <div />}

        {nextPage ? (
          <button
            onClick={() => onSelectPage(nextPage.id)}
            className="flex flex-col items-end p-4 rounded-xl border border-ink-200 dark:border-ink-800 hover:border-copper-500/50 dark:hover:border-copper-500/50 hover:bg-ink-50 dark:hover:bg-ink-800/40 transition-all text-right group cursor-pointer sm:col-start-2"
          >
            <span className="flex items-center gap-1.5 text-xs text-ink-400 font-mono mb-1">
              NEXT
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-copper-500" />
            </span>
            <span className="text-sm font-semibold text-ink-800 dark:text-ink-200 group-hover:text-copper-600 dark:group-hover:text-copper-400">
              {nextPage.title}
            </span>
          </button>
        ) : <div />}
      </div>

      {/* Main Footer Info */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 text-xs text-ink-500 dark:text-ink-400">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-copper-500" />
          <span className="font-semibold text-ink-700 dark:text-ink-300">SchemaSplint</span>
          <span>— Open-Source Python JSON Validation & Auto-Repair Library.</span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href="https://github.com/azeemtechdev/schemasplint"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-ink-900 dark:hover:text-white transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>

          <a
            href="https://pypi.org/project/schemasplint/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-ink-900 dark:hover:text-white transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>PyPI</span>
          </a>

          <span className="px-2 py-0.5 rounded bg-ink-100 dark:bg-ink-800 text-ink-600 dark:text-ink-400 font-mono text-[10px] border border-ink-200 dark:border-ink-700">
            MIT License
          </span>
        </div>
      </div>
    </footer>
  );
};
