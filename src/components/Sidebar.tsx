import React from 'react';
import { 
  Home, 
  Download, 
  Zap, 
  Layers, 
  BookOpen, 
  Code, 
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { PageId, NavItem } from '../types';

interface SidebarProps {
  currentPage: PageId;
  onSelectPage: (id: PageId) => void;
  mobileMenuOpen?: boolean;
  onCloseMobile?: () => void;
}

export const navItems: NavItem[] = [
  { id: 'home', title: 'Overview & Benchmark', category: 'GETTING STARTED', description: 'Why SchemaSplint & key metrics' },
  { id: 'installation', title: 'Installation', category: 'GETTING STARTED', description: 'Requirements & pip install' },
  { id: 'quickstart', title: 'Quickstart Guide', category: 'GETTING STARTED', badge: '5 min', description: 'Step-by-step tutorial' },
  { id: 'core-concepts', title: 'Core Concepts', category: 'ARCHITECTURE', description: 'Validation, repair, rules & logging' },
  { id: 'api-reference', title: 'API Reference', category: 'ARCHITECTURE', description: 'Full class & method signatures' },
  { id: 'examples', title: 'Worked Examples', category: 'PRACTICE', badge: '3 Demos', description: 'Messy LLM outputs & solutions' },
];

export const Sidebar: React.FC<SidebarProps> = ({
  currentPage,
  onSelectPage,
  onCloseMobile,
}) => {
  const getIcon = (id: PageId) => {
    switch (id) {
      case 'home':
        return <Home className="w-4 h-4" />;
      case 'installation':
        return <Download className="w-4 h-4" />;
      case 'quickstart':
        return <Zap className="w-4 h-4" />;
      case 'core-concepts':
        return <Layers className="w-4 h-4" />;
      case 'api-reference':
        return <BookOpen className="w-4 h-4" />;
      case 'examples':
        return <Code className="w-4 h-4" />;
    }
  };

  const categories = Array.from(new Set(navItems.map((item) => item.category)));

  const handleSelect = (id: PageId) => {
    onSelectPage(id);
    if (onCloseMobile) onCloseMobile();
  };

  return (
    <aside className="w-full md:w-64 flex-shrink-0">
      <div className="sticky top-20 py-6 px-3">
        <div className="space-y-6">
          {categories.map((category) => {
            const items = navItems.filter((i) => i.category === category);
            return (
              <div key={category} className="space-y-1">
                <div className="px-3 pb-2 text-[11px] font-mono font-bold tracking-wider text-ink-400 dark:text-ink-500 uppercase">
                  {category}
                </div>
                {items.map((item) => {
                  const isActive = currentPage === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSelect(item.id)}
                      className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg transition-all cursor-pointer ${
                        isActive
                          ? 'bg-copper-50 dark:bg-copper-950/50 text-copper-700 dark:text-copper-300 font-semibold shadow-xs border border-copper-200/60 dark:border-copper-800/60'
                          : 'text-ink-600 dark:text-ink-400 hover:text-ink-900 dark:hover:text-ink-100 hover:bg-ink-100/80 dark:hover:bg-ink-800/60'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <span className={isActive ? 'text-copper-600 dark:text-copper-400' : 'text-ink-400 dark:text-ink-500'}>
                          {getIcon(item.id)}
                        </span>
                        <span className="truncate">{item.title}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        {item.badge && (
                          <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                            isActive
                              ? 'bg-copper-200/60 dark:bg-copper-900/80 text-copper-800 dark:text-copper-200'
                              : 'bg-ink-100 dark:bg-ink-800 text-ink-500 dark:text-ink-400'
                          }`}>
                            {item.badge}
                          </span>
                        )}
                        {isActive && <ChevronRight className="w-3.5 h-3.5 text-copper-600 dark:text-copper-400" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Sidebar Callout Card */}
        <div className="mt-8 mx-2 p-3.5 rounded-xl bg-gradient-to-b from-ink-50 to-ink-100 dark:from-ink-800/40 dark:to-ink-800/20 border border-ink-200 dark:border-ink-800 text-xs">
          <div className="flex items-center gap-2 font-semibold text-ink-900 dark:text-white mb-1">
            <Sparkles className="w-3.5 h-3.5 text-copper-500" />
            <span>Deterministic Repair</span>
          </div>
          <p className="text-ink-500 dark:text-ink-400 text-[11px] leading-relaxed">
            SchemaSplint fixes broken fences & numeric types without altering business rules or guessing data.
          </p>
        </div>
      </div>
    </aside>
  );
};
