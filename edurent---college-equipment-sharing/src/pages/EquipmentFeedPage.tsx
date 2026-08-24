import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { getCollegeById, mockColleges } from '../data/colleges';
import { mockEquipment } from '../data/equipment';
import { Equipment, FilterState } from '../types';
import { SearchBar } from '../components/SearchBar';
import { FilterPanel } from '../components/FilterPanel';
import { EquipmentGrid } from '../components/EquipmentGrid';
import { RentalRequestModal } from '../components/RentalRequestModal';
import {
  Building2,
  SlidersHorizontal,
  ChevronRight,
  Globe2,
  GraduationCap,
  Sparkles,
  Search
} from 'lucide-react';

const INITIAL_FILTERS: FilterState = {
  search: '',
  category: 'all',
  availability: 'all',
  condition: 'all',
  department: 'all',
  accessPolicy: 'all',
  minPrice: 0,
  maxPrice: 500,
  sortBy: 'recommended',
};

type FeedTab = 'MY_COLLEGE' | 'OTHER_COLLEGES';

export const EquipmentFeedPage: React.FC = () => {
  const { collegeId } = useParams<{ collegeId: string }>();
  const { selectedCollege, setSelectedCollege, allEquipment } = useApp();

  const [activeTab, setActiveTab] = useState<FeedTab>('MY_COLLEGE');
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [rentModalEquipment, setRentModalEquipment] = useState<Equipment | null>(null);

  // Sync selected college from route param
  useEffect(() => {
    if (collegeId) {
      const matched = getCollegeById(collegeId);
      if (matched && matched.id !== selectedCollege.id) {
        setSelectedCollege(matched);
      }
    }
  }, [collegeId, selectedCollege.id, setSelectedCollege]);

  const activeCollege = useMemo(() => {
    if (collegeId) {
      return getCollegeById(collegeId) || selectedCollege;
    }
    return selectedCollege;
  }, [collegeId, selectedCollege]);

  // Nearby Colleges list computed automatically from active college's nearby ids
  const nearbyColleges = useMemo(() => {
    const ids = activeCollege.nearbyCollegeIds || [];
    return ids.map((id) => getCollegeById(id)).filter(Boolean);
  }, [activeCollege]);

  const nearbyCollegesNamesStr = useMemo(() => {
    return nearbyColleges.map((c) => c?.shortName).join(', ');
  }, [nearbyColleges]);

  // Base equipment dataset by tab selection
  const rawBaseEquipment = useMemo(() => {
    if (activeTab === 'MY_COLLEGE') {
      return allEquipment.filter((e) => e.collegeId === activeCollege.id);
    } else {
      // Nearby & Partner Colleges Feed
      const nearbyIds = activeCollege.nearbyCollegeIds || [];
      return allEquipment.filter(
        (e) => e.collegeId !== activeCollege.id && (nearbyIds.includes(e.collegeId) || e.accessPolicy !== 'OWN_COLLEGE_ONLY')
      );
    }
  }, [activeTab, activeCollege, allEquipment]);

  const myCollegeTotalCount = useMemo(() => {
    return allEquipment.filter((e) => e.collegeId === activeCollege.id).length;
  }, [activeCollege.id, allEquipment]);

  const otherCollegesTotalCount = useMemo(() => {
    const nearbyIds = activeCollege.nearbyCollegeIds || [];
    return allEquipment.filter(
      (e) => e.collegeId !== activeCollege.id && (nearbyIds.includes(e.collegeId) || e.accessPolicy !== 'OWN_COLLEGE_ONLY')
    ).length;
  }, [activeCollege, allEquipment]);

  // Available categories and departments
  const availableCategories = useMemo(() => {
    const cats = new Set(rawBaseEquipment.map((e) => e.category));
    return Array.from(cats);
  }, [rawBaseEquipment]);

  const availableDepartments = useMemo(() => {
    if (activeTab === 'MY_COLLEGE') {
      return activeCollege.departments || [];
    }
    const depts = new Set(rawBaseEquipment.map((e) => e.department));
    return Array.from(depts);
  }, [activeTab, activeCollege, rawBaseEquipment]);

  // Filter and Sort calculation
  const filteredAndSortedEquipment = useMemo(() => {
    let result = [...rawBaseEquipment];

    // 1. Text Search
    if (filters.search.trim()) {
      const q = filters.search.toLowerCase().trim();
      result = result.filter((item) => {
        const itemCollege = getCollegeById(item.collegeId);
        const collegeNameStr = itemCollege ? itemCollege.name.toLowerCase() : '';
        const collegeShortStr = itemCollege ? itemCollege.shortName.toLowerCase() : '';
        
        const inName = item.name.toLowerCase().includes(q);
        const inDesc = item.description.toLowerCase().includes(q);
        const inCat = item.category.toLowerCase().includes(q);
        const inTagline = item.tagline ? item.tagline.toLowerCase().includes(q) : false;
        const inLocation = item.location.toLowerCase().includes(q);
        const inBuilding = item.building.toLowerCase().includes(q);
        const inCollege = collegeNameStr.includes(q) || collegeShortStr.includes(q);
        const inSpecs = Object.values(item.specifications).some((val) =>
          String(val).toLowerCase().includes(q)
        );
        return inName || inDesc || inCat || inTagline || inLocation || inBuilding || inCollege || inSpecs;
      });
    }

    // 2. Category
    if (filters.category !== 'all') {
      result = result.filter((item) => item.category === filters.category);
    }

    // 3. Availability
    if (filters.availability !== 'all') {
      result = result.filter((item) => item.availability === filters.availability);
    }

    // 4. Condition
    if (filters.condition !== 'all') {
      result = result.filter((item) => item.condition === filters.condition);
    }

    // 5. Department
    if (filters.department !== 'all') {
      result = result.filter((item) => item.department === filters.department);
    }

    // 6. Access Policy
    if (filters.accessPolicy !== 'all') {
      result = result.filter((item) => item.accessPolicy === filters.accessPolicy);
    }

    // 7. Max Price
    if (filters.maxPrice < 500) {
      result = result.filter((item) => item.rentalPrice <= filters.maxPrice);
    }

    // 8. Sorting
    result.sort((a, b) => {
      switch (filters.sortBy) {
        case 'available':
          return b.availableUnits - a.availableUnits;
        case 'newest':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'price_asc':
          return a.rentalPrice - b.rentalPrice;
        case 'price_desc':
          return b.rentalPrice - a.rentalPrice;
        case 'recommended':
        default:
          if (a.popular && !b.popular) return -1;
          if (!a.popular && b.popular) return 1;
          return b.rating - a.rating;
      }
    });

    return result;
  }, [rawBaseEquipment, filters]);

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  const activeFilterCount =
    (filters.search ? 1 : 0) +
    (filters.category !== 'all' ? 1 : 0) +
    (filters.availability !== 'all' ? 1 : 0) +
    (filters.condition !== 'all' ? 1 : 0) +
    (filters.department !== 'all' ? 1 : 0) +
    (filters.accessPolicy !== 'all' ? 1 : 0) +
    (filters.maxPrice < 500 ? 1 : 0) +
    (filters.sortBy !== 'recommended' ? 1 : 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8">
      
      {/* Top Breadcrumb & Section Title */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <Link to="/" className="hover:text-blue-600 dark:hover:text-blue-400">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/colleges" className="hover:text-blue-600 dark:hover:text-blue-400">Colleges</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-semibold text-slate-800 dark:text-slate-200">{activeCollege.shortName} Catalog</span>
        </div>

        {/* Page Title & Campus Switcher Card */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <img
              src={activeCollege.logo}
              alt={activeCollege.name}
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover border border-slate-200 dark:border-slate-700 p-1 shrink-0 bg-white dark:bg-slate-800"
            />
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 rounded-lg font-mono">
                  HOME CAMPUS
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">{activeCollege.city}, {activeCollege.state}</span>
              </div>
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                Equipment Available To You
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                Explore specialized gear at <strong className="text-slate-900 dark:text-white">{activeCollege.name}</strong> and discover cross-campus shared infrastructure.
              </p>
            </div>
          </div>

          <Link
            to="/colleges"
            id="switch-campus-header-btn"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold rounded-xl transition-colors shrink-0"
          >
            <Building2 className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            <span>Select Different College</span>
          </Link>
        </div>
      </div>

      {/* DISTINCT SECTION TABS: "MY CAMPUS" VS "NEARBY & PARTNER CAMPUSES" */}
      <div className="space-y-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          
          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800/80 p-1.5 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 shrink-0">
            <button
              id="tab-my-college"
              onClick={() => {
                setActiveTab('MY_COLLEGE');
                setFilters(INITIAL_FILTERS);
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'MY_COLLEGE'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>MY CAMPUS ({activeCollege.shortName})</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                activeTab === 'MY_COLLEGE' ? 'bg-blue-700 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
              }`}>
                {myCollegeTotalCount}
              </span>
            </button>

            <button
              id="tab-other-colleges"
              onClick={() => {
                setActiveTab('OTHER_COLLEGES');
                setFilters(INITIAL_FILTERS);
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'OTHER_COLLEGES'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Globe2 className="w-4 h-4" />
              <span>NEARBY & PARTNER CAMPUSES</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                activeTab === 'OTHER_COLLEGES' ? 'bg-indigo-700 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
              }`}>
                {otherCollegesTotalCount}
              </span>
            </button>
          </div>
        </div>

        {/* AUTOMATED NEARBY COLLEGES DISCOVERY BANNER */}
        {activeTab === 'OTHER_COLLEGES' && nearbyCollegesNamesStr && (
          <div className="p-3.5 bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200/80 dark:border-indigo-900/60 rounded-2xl flex items-center justify-between text-xs text-indigo-900 dark:text-indigo-200 animate-in fade-in duration-200">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
              <span>
                <strong>Automated Proximity Detection:</strong> Nearby partner campuses identified for {activeCollege.shortName}: <strong className="font-mono">{nearbyCollegesNamesStr}</strong>
              </span>
            </div>
            <span className="hidden sm:inline-block px-2 py-0.5 bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 rounded font-mono text-[10px]">
              Cross-Campus Sharing Enabled
            </span>
          </div>
        )}
      </div>

        {/* Tab Context Subtext */}
        <div className="text-xs text-slate-500 dark:text-slate-400 pt-1">
          {activeTab === 'MY_COLLEGE' ? (
            <span className="flex items-center gap-1.5 text-blue-700 dark:text-blue-300 font-semibold">
              <Sparkles className="w-3.5 h-3.5" /> Direct priority checkout at your home campus
            </span>
          ) : (
            <span className="flex items-center gap-1.5 text-indigo-700 dark:text-indigo-300 font-semibold">
              <Globe2 className="w-3.5 h-3.5" /> Cross-campus discoverable educational infrastructure
            </span>
          )}
        </div>

      {/* Large Search Bar */}
      <SearchBar
        value={filters.search}
        onChange={(val) => setFilters((prev) => ({ ...prev, search: val }))}
        placeholder={
          activeTab === 'MY_COLLEGE'
            ? `Search ${myCollegeTotalCount} instruments at ${activeCollege.shortName} by name, category, or lab...`
            : `Search ${otherCollegesTotalCount} discoverable instruments across partner universities...`
        }
      />

      {/* Layout Grid: Left Filters Sidebar + Right Equipment Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* Desktop Filter Sidebar */}
        <div className="hidden lg:block lg:col-span-1 sticky top-24">
          <FilterPanel
            filters={filters}
            onFilterChange={setFilters}
            onReset={handleResetFilters}
            categories={availableCategories}
            departments={availableDepartments}
            totalResults={filteredAndSortedEquipment.length}
          />
        </div>

        {/* Mobile Filter Trigger Button & Results Count Bar */}
        <div className="lg:col-span-3 space-y-6">
          <div className="flex items-center justify-between gap-4 pb-2 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                Showing {filteredAndSortedEquipment.length} of {rawBaseEquipment.length} items
              </span>
              {activeFilterCount > 0 && (
                <span className="px-2 py-0.5 text-[11px] font-semibold bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 rounded-full font-mono">
                  {activeFilterCount} active
                </span>
              )}
            </div>

            {/* Mobile Filter Toggle */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                id="mobile-filter-open-btn"
                onClick={() => setIsMobileFilterOpen(true)}
                className="inline-flex items-center gap-2 px-3.5 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold rounded-xl transition-colors"
              >
                <SlidersHorizontal className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Filters {activeFilterCount > 0 && `(${activeFilterCount})`}</span>
              </button>
            </div>
          </div>

          {/* Active Filter Chips (if any) */}
          {activeFilterCount > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">Applied:</span>
              
              {filters.search && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-200 border border-blue-200 dark:border-blue-800">
                  Search: "{filters.search}"
                  <button onClick={() => setFilters((p) => ({ ...p, search: '' }))} className="hover:text-rose-600 ml-1">×</button>
                </span>
              )}

              {filters.category !== 'all' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                  Category: {filters.category}
                  <button onClick={() => setFilters((p) => ({ ...p, category: 'all' }))} className="hover:text-rose-600 ml-1">×</button>
                </span>
              )}

              {filters.accessPolicy !== 'all' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                  Policy: {filters.accessPolicy}
                  <button onClick={() => setFilters((p) => ({ ...p, accessPolicy: 'all' }))} className="hover:text-rose-600 ml-1">×</button>
                </span>
              )}

              {filters.availability !== 'all' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                  Status: {filters.availability}
                  <button onClick={() => setFilters((p) => ({ ...p, availability: 'all' }))} className="hover:text-rose-600 ml-1">×</button>
                </span>
              )}

              {filters.condition !== 'all' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                  Condition: {filters.condition}
                  <button onClick={() => setFilters((p) => ({ ...p, condition: 'all' }))} className="hover:text-rose-600 ml-1">×</button>
                </span>
              )}

              {filters.maxPrice < 500 && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                  Max: ₹{filters.maxPrice}/d
                  <button onClick={() => setFilters((p) => ({ ...p, maxPrice: 500 }))} className="hover:text-rose-600 ml-1">×</button>
                </span>
              )}

              <button
                onClick={handleResetFilters}
                className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-semibold underline pl-1"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Equipment Grid */}
          <EquipmentGrid
            equipment={filteredAndSortedEquipment}
            onOpenRentModal={(eq) => setRentModalEquipment(eq)}
            onResetFilters={handleResetFilters}
          />
        </div>
      </div>

      {/* MOBILE FILTER MODAL / DRAWER */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white dark:bg-slate-900 w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl max-h-[85vh] overflow-y-auto p-6 space-y-6 border border-slate-200 dark:border-slate-800">
            <FilterPanel
              filters={filters}
              onFilterChange={setFilters}
              onReset={handleResetFilters}
              categories={availableCategories}
              departments={availableDepartments}
              totalResults={filteredAndSortedEquipment.length}
              isMobileModal={true}
              onCloseMobileModal={() => setIsMobileFilterOpen(false)}
            />
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-sm"
              >
                Apply Filters ({filteredAndSortedEquipment.length} Results)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RENTAL REQUEST MODAL */}
      <RentalRequestModal
        equipment={rentModalEquipment}
        isOpen={Boolean(rentModalEquipment)}
        onClose={() => setRentModalEquipment(null)}
      />
    </div>
  );
};
