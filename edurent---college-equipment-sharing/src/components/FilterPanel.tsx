import React from 'react';
import { FilterState } from '../types';
import {
  SlidersHorizontal,
  RotateCcw,
  Check,
  Tag,
  ShieldCheck,
  Building2,
  DollarSign,
  ArrowUpDown,
  X
} from 'lucide-react';

interface FilterPanelProps {
  filters: FilterState;
  onFilterChange: (newFilters: FilterState) => void;
  onReset: () => void;
  categories: string[];
  departments: string[];
  totalResults: number;
  isMobileModal?: boolean;
  onCloseMobileModal?: () => void;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  filters,
  onFilterChange,
  onReset,
  categories,
  departments,
  totalResults,
  isMobileModal = false,
  onCloseMobileModal,
}) => {
  const updateField = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    onFilterChange({
      ...filters,
      [key]: value,
    });
  };

  const hasActiveFilters =
    Boolean(filters.search) ||
    filters.category !== 'all' ||
    filters.availability !== 'all' ||
    filters.condition !== 'all' ||
    filters.department !== 'all' ||
    filters.maxPrice < 500 ||
    filters.sortBy !== 'recommended';

  return (
    <div
      id="equipment-filter-panel"
      className={`bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-6 ${
        isMobileModal ? 'border-none p-0' : 'shadow-xs'
      }`}
    >
      {/* Header with Active Indicator & Reset */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider font-mono">
            Filters
          </h3>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-normal">
            ({totalResults} items)
          </span>
        </div>

        {hasActiveFilters && (
          <button
            onClick={onReset}
            id="filter-reset-btn"
            className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 flex items-center gap-1 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset All</span>
          </button>
        )}

        {isMobileModal && onCloseMobileModal && (
          <button
            onClick={onCloseMobileModal}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* SORT BY */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5 font-mono">
          <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
          Sort Order
        </label>
        <select
          id="filter-sort-select"
          value={filters.sortBy}
          onChange={(e) => updateField('sortBy', e.target.value as FilterState['sortBy'])}
          className="w-full bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-xs sm:text-sm rounded-xl px-3 py-2.5 focus:border-blue-600 dark:focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 focus:outline-hidden transition-colors"
        >
          <option value="recommended">Recommended (Popular First)</option>
          <option value="available">Most Available Units</option>
          <option value="newest">Recently Added & Calibrated</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>

      {/* CATEGORY FILTER */}
      <div className="space-y-2.5">
        <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5 font-mono">
          <Tag className="w-3.5 h-3.5 text-slate-400" />
          Equipment Category
        </label>
        <div className="space-y-1 max-h-56 overflow-y-auto pr-1">
          <button
            id="filter-category-all"
            onClick={() => updateField('category', 'all')}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-colors ${
              filters.category === 'all'
                ? 'bg-blue-50 dark:bg-blue-950/70 text-blue-800 dark:text-blue-200 font-semibold'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60'
            }`}
          >
            <span>All Categories</span>
            {filters.category === 'all' && <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />}
          </button>

          {categories.map((cat) => (
            <button
              key={cat}
              id={`filter-category-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              onClick={() => updateField('category', cat)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-colors ${
                filters.category === cat
                  ? 'bg-blue-50 dark:bg-blue-950/70 text-blue-800 dark:text-blue-200 font-semibold'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60'
              }`}
            >
              <span className="truncate text-left">{cat}</span>
              {filters.category === cat && <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />}
            </button>
          ))}
        </div>
      </div>

      {/* AVAILABILITY */}
      <div className="space-y-2.5">
        <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5 font-mono">
          <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
          Availability Status
        </label>
        <div className="grid grid-cols-2 gap-2">
          {[
            { id: 'all', label: 'All Status' },
            { id: 'AVAILABLE', label: 'Available' },
            { id: 'LIMITED', label: 'Limited' },
            { id: 'UNAVAILABLE', label: 'Unavailable' }
          ].map((item) => (
            <button
              key={item.id}
              id={`filter-availability-${item.id.toLowerCase()}`}
              onClick={() => updateField('availability', item.id)}
              className={`px-3 py-2 rounded-lg text-xs font-medium border text-center transition-all ${
                filters.availability === item.id
                  ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                  : 'bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* ACCESS POLICY FILTER */}
      <div className="space-y-2.5">
        <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5 font-mono">
          Access Policy
        </label>
        <div className="space-y-1">
          {[
            { id: 'all', label: 'All Access Policies' },
            { id: 'OPEN', label: 'Open to All Students' },
            { id: 'PARTNER_ONLY', label: 'Partner Colleges Only' },
            { id: 'OWN_COLLEGE_ONLY', label: 'Own College Only' },
          ].map((policy) => (
            <button
              key={policy.id}
              id={`filter-access-policy-${policy.id.toLowerCase()}`}
              onClick={() => updateField('accessPolicy', policy.id)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-colors ${
                filters.accessPolicy === policy.id
                  ? 'bg-blue-50 dark:bg-blue-950/70 text-blue-800 dark:text-blue-200 font-semibold'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60'
              }`}
            >
              <span>{policy.label}</span>
              {filters.accessPolicy === policy.id && <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />}
            </button>
          ))}
        </div>
      </div>

      {/* CONDITION */}
      <div className="space-y-2.5">
        <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5 font-mono">
          Equipment Condition
        </label>
        <div className="flex gap-2">
          {['all', 'Excellent', 'Good'].map((cond) => (
            <button
              key={cond}
              id={`filter-condition-${cond.toLowerCase()}`}
              onClick={() => updateField('condition', cond)}
              className={`flex-1 py-1.5 rounded-lg text-xs font-medium border text-center transition-all ${
                filters.condition === cond
                  ? 'bg-blue-600 border-blue-600 text-white'
                  : 'bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {cond === 'all' ? 'Any' : cond}
            </button>
          ))}
        </div>
      </div>

      {/* MAX PRICE SLIDER */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5 font-mono">
            <DollarSign className="w-3.5 h-3.5 text-slate-400" />
            Max Daily Rate
          </label>
          <span className="text-xs font-bold text-slate-900 dark:text-white font-mono">
            {filters.maxPrice >= 500 ? 'Any Price' : `Up to ₹${filters.maxPrice}/day`}
          </span>
        </div>
        <input
          id="filter-price-range"
          type="range"
          min="30"
          max="500"
          step="10"
          value={filters.maxPrice}
          onChange={(e) => updateField('maxPrice', Number(e.target.value))}
          className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
        />
        <div className="flex justify-between text-[10px] text-slate-400 dark:text-slate-500 font-mono">
          <span>₹30/d</span>
          <span>₹250/d</span>
          <span>₹500+/d</span>
        </div>
      </div>

      {/* DEPARTMENT SELECTOR */}
      {departments.length > 0 && (
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5 font-mono">
            <Building2 className="w-3.5 h-3.5 text-slate-400" />
            Academic Department
          </label>
          <select
            id="filter-department-select"
            value={filters.department}
            onChange={(e) => updateField('department', e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-xs rounded-xl px-3 py-2.5 focus:border-blue-600 dark:focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 focus:outline-hidden transition-colors"
          >
            <option value="all">All Departments & Labs</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
};
