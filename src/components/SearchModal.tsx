import React, { useState, useEffect } from 'react';
import { Search, X, ChevronRight, FileText, Zap, BookOpen, Layers, Code, Download } from 'lucide-react';
import { PageId } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPage: (id: PageId) => void;
}

interface SearchItem {
  id: PageId;
  title: string;
  category: string;
  keywords: string;
  snippet: string;
}

const searchableContent: SearchItem[] = [
  {
    id: 'home',
    title: 'Benchmark Results & Overview',
    category: 'GETTING STARTED',
    keywords: 'benchmark results 120 examples 20% 60% +40% pass rate repair layer business rules',
    snippet: '+40 percentage point improvement (20% -> 60% pass rate) tested across 120 messy LLM outputs.',
  },
  {
    id: 'installation',
    title: 'Installing SchemaSplint',
    category: 'GETTING STARTED',
    keywords: 'pip install schemasplint requirements python 3.10 pydantic v2 dependencies',
    snippet: 'pip install schemasplint (Requires Python 3.10+ and Pydantic v2+). Zero additional dependencies.',
  },
  {
    id: 'quickstart',
    title: '5-Minute Quickstart',
    category: 'GETTING STARTED',
    keywords: 'quickstart pydantic guard validate auto_repair success parsed_data errors fielderror',
    snippet: 'Define a Pydantic schema, create a Guard, call guard.validate(raw_output, auto_repair=True).',
  },
  {
    id: 'core-concepts',
    title: 'Validation & Pydantic Engine',
    category: 'CORE CONCEPTS',
    keywords: 'validation pydantic v2 schema shape type coercion validate_json',
    snippet: 'Strict schema validation using Pydantic v2 under the hood for type checking and validation.',
  },
  {
    id: 'core-concepts',
    title: 'Error Types (MissingField, TypeMismatch, etc.)',
    category: 'CORE CONCEPTS',
    keywords: 'error types missingfield typemismatch malformedjson businessruleviolation fielderror',
    snippet: 'MissingField, TypeMismatch, MalformedJSON, and BusinessRuleViolation error classifications.',
  },
  {
    id: 'core-concepts',
    title: 'Deterministic Repair Engine',
    category: 'CORE CONCEPTS',
    keywords: 'deterministic repair markdown fences trailing commas numeric strings auto_repair conversational text',
    snippet: 'Fixes markdown code fences, trailing commas, and numeric string coercion without guessing ambiguous values.',
  },
  {
    id: 'core-concepts',
    title: 'Pluggable Business Rules (GuardrailRule)',
    category: 'CORE CONCEPTS',
    keywords: 'business rules guardrailrule overlaprule rangerule time range bounds subclassing check',
    snippet: 'Extend validation beyond schemas with GuardrailRule, OverlapRule, and RangeRule.',
  },
  {
    id: 'core-concepts',
    title: 'SQLite Logging (Logger & schemasplint.db)',
    category: 'CORE CONCEPTS',
    keywords: 'logger logging sqlite schemasplint.db log_attempt get_summary duration_ms pass rate',
    snippet: 'Log validation attempts to SQLite database and query pass rate summaries via get_summary().',
  },
  {
    id: 'api-reference',
    title: 'Guard & ValidationResult Class API',
    category: 'API REFERENCE',
    keywords: 'guard validationresult fielderror validate raw_output auto_repair parsed_data repaired repair_changes',
    snippet: 'Detailed parameter specs for Guard, ValidationResult, FieldError, and repair metadata.',
  },
  {
    id: 'api-reference',
    title: 'GuardrailRule, OverlapRule & RangeRule API',
    category: 'API REFERENCE',
    keywords: 'guardrailrule overlaprule rangerule items_field start_field end_field min_value max_value',
    snippet: 'Signatures and constructors for OverlapRule and RangeRule custom checkers.',
  },
  {
    id: 'examples',
    title: 'Example 1: Markdown Fence & Trailing Comma Repair',
    category: 'EXAMPLES',
    keywords: 'example markdown fence trailing comma repair auto_repair true json formatted',
    snippet: 'LLM returned JSON wrapped in ```json fences with a trailing comma repaired automatically.',
  },
  {
    id: 'examples',
    title: 'Example 2: Missing Field Validation Failure',
    category: 'EXAMPLES',
    keywords: 'example missing field validation failure fielderror provided_value None label missing',
    snippet: 'Strict validation when essential field is missing from LLM JSON output.',
  },
  {
    id: 'examples',
    title: 'Example 3: OverlapRule Business Rule Failure',
    category: 'EXAMPLES',
    keywords: 'example overlaprule business rule failure time range overlap start_time end_time guardrailrule',
    snippet: 'Preventing scheduling conflicts using OverlapRule on time-based list items.',
  },
];

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onSelectPage }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else setQuery('');
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filtered = query.trim()
    ? searchableContent.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.keywords.toLowerCase().includes(query.toLowerCase()) ||
          item.snippet.toLowerCase().includes(query.toLowerCase())
      )
    : searchableContent.slice(0, 6);

  const handleSelect = (id: PageId) => {
    onSelectPage(id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-ink-900/60 backdrop-blur-xs">
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-xl bg-white dark:bg-ink-900 rounded-2xl shadow-2xl border border-ink-200 dark:border-ink-800 overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-150">
        {/* Search Header */}
        <div className="flex items-center px-4 py-3 border-b border-ink-200 dark:border-ink-800 bg-ink-50/50 dark:bg-ink-800/40">
          <Search className="w-5 h-5 text-ink-400 mr-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search SchemaSplint docs, rules, API signatures..."
            className="w-full bg-transparent border-none outline-none text-ink-900 dark:text-white placeholder-ink-400 text-sm font-medium"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-ink-400 hover:text-ink-600 dark:hover:text-ink-200"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-ink-500 text-sm">
              No documentation pages found matching &quot;{query}&quot;.
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleSelect(item.id)}
                className="w-full flex items-start gap-3 p-3 rounded-xl hover:bg-ink-100 dark:hover:bg-ink-800/70 transition-colors text-left group cursor-pointer"
              >
                <div className="p-2 rounded-lg bg-copper-50 dark:bg-copper-950/60 text-copper-600 dark:text-copper-400 mt-0.5">
                  <FileText className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-copper-600 dark:text-copper-400 uppercase">
                      {item.category}
                    </span>
                    <span className="text-ink-300 dark:text-ink-700">•</span>
                    <span className="text-sm font-semibold text-ink-900 dark:text-white group-hover:text-copper-600 dark:group-hover:text-copper-400">
                      {item.title}
                    </span>
                  </div>
                  <p className="text-xs text-ink-500 dark:text-ink-400 line-clamp-1 mt-0.5">
                    {item.snippet}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-ink-400 opacity-0 group-hover:opacity-100 transition-opacity self-center" />
              </button>
            ))
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2.5 bg-ink-50 dark:bg-ink-950/50 border-t border-ink-200 dark:border-ink-800 flex items-center justify-between text-[11px] text-ink-400">
          <span>
            Navigate with <kbd className="px-1 py-0.5 rounded bg-ink-200 dark:bg-ink-800 text-ink-600 dark:text-ink-300 font-mono">↑</kbd> <kbd className="px-1 py-0.5 rounded bg-ink-200 dark:bg-ink-800 text-ink-600 dark:text-ink-300 font-mono">↓</kbd>
          </span>
          <span>
            Press <kbd className="px-1 py-0.5 rounded bg-ink-200 dark:bg-ink-800 text-ink-600 dark:text-ink-300 font-mono">ESC</kbd> to exit
          </span>
        </div>
      </div>
    </div>
  );
};
