import React from 'react';
import { Search, X, Sparkles } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

const QUICK_TAGS = [
  'Oscilloscope',
  '3D Printer',
  'Multimeter',
  'Arduino',
  'Microscope',
  'Raspberry Pi',
  'Thermal Camera',
  'Logic Analyzer'
];

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = 'Search laboratory equipment, models, instruments...',
  className = '',
}) => {
  return (
    <div className={`w-full space-y-3 ${className}`}>
      {/* Search Input Box */}
      <div className="relative flex items-center">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
          <Search className="w-5 h-5 text-slate-400" />
        </div>
        
        <input
          id="equipment-search-input"
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-11 pr-10 py-3.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-700 focus:border-blue-600 dark:focus:border-blue-500 focus:ring-3 focus:ring-blue-600/15 rounded-xl text-sm sm:text-base text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-all shadow-xs outline-hidden"
        />

        {value && (
          <button
            onClick={() => onChange('')}
            className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
            aria-label="Clear search"
          >
            <X className="w-4 h-4 p-0.5 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700" />
          </button>
        )}
      </div>

      {/* Suggested Quick Search Tags */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
        <span className="text-slate-400 dark:text-slate-500 flex items-center gap-1 shrink-0 font-medium pl-0.5 font-mono text-[11px]">
          <Sparkles className="w-3.5 h-3.5 text-blue-500" /> Popular:
        </span>
        <div className="flex items-center gap-1.5 flex-wrap">
          {QUICK_TAGS.map((tag) => (
            <button
              key={tag}
              id={`quick-search-tag-${tag.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => onChange(tag)}
              className={`px-2.5 py-1 rounded-lg border text-xs transition-all whitespace-nowrap ${
                value.toLowerCase() === tag.toLowerCase()
                  ? 'bg-blue-600 border-blue-600 text-white font-medium shadow-xs'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
