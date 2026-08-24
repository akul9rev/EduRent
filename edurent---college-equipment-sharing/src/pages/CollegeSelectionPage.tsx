import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { mockColleges } from '../data/colleges';
import { CollegeCard } from '../components/CollegeCard';
import {
  Building2,
  Search,
  CheckCircle2,
  ArrowRight,
  X,
  MapPin,
  Navigation
} from 'lucide-react';

export const CollegeSelectionPage: React.FC = () => {
  const navigate = useNavigate();
  const { selectedCollege, setSelectedCollege, currentUser, showToast } = useApp();
  const [searchQuery, setSearchQuery] = useState('');

  // Determine user's location (City/State) from student profile or selected college
  const userCity = currentUser?.city || selectedCollege?.city || 'Chennai';
  const userState = (currentUser as any)?.state || selectedCollege?.state || 'Tamil Nadu';

  // 1. Direct search matching
  const directMatches = useMemo(() => {
    if (!searchQuery.trim()) return mockColleges;
    const q = searchQuery.toLowerCase();
    return mockColleges.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.shortName.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.state.toLowerCase().includes(q) ||
        c.departments.some((d) => d.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  // 2. Nearby colleges in same City or State when no direct match or for recommendations
  const nearbyColleges = useMemo(() => {
    if (directMatches.length > 0) return [];
    return mockColleges.filter(
      (c) =>
        c.city.toLowerCase() === userCity.toLowerCase() ||
        c.state.toLowerCase() === userState.toLowerCase()
    );
  }, [directMatches, userCity, userState]);

  return (
    <div className="min-h-screen bg-black text-white font-mono px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      
      {/* Header Section */}
      <div className="max-w-2xl mx-auto text-center space-y-3">
        <div className="flex items-center justify-center gap-2 text-xs font-bold text-neutral-400 uppercase tracking-[0.2em] mb-1">
          <Building2 className="w-4 h-4 text-white" />
          <span>INSTITUTIONAL CAMPUS DIRECTORY</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold uppercase font-heading text-white">
          Where Do You Study?
        </h1>
        <p className="text-xs sm:text-sm text-neutral-400 font-light max-w-xl mx-auto">
          Select your university campus to explore specialized lab instruments, research gear, and inter-college equipment sharing.
        </p>
      </div>

      {/* Search Input Box */}
      <div className="max-w-xl mx-auto space-y-3">
        <div className="relative">
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            id="college-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="SEARCH BY COLLEGE NAME, CITY, STATE, OR DEPT..."
            className="w-full pl-12 pr-10 py-4 bg-neutral-950 border border-neutral-800 text-white placeholder:text-neutral-500 text-xs sm:text-sm focus:border-white focus:outline-hidden font-mono uppercase"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-neutral-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Popular Tags */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          <span className="text-neutral-500 font-bold uppercase text-[10px] shrink-0">POPULAR CAMPUSES:</span>
          {['SRM IST', 'VIT Vellore', 'IIT Madras', 'Anna University', 'BITS Pilani'].map((tag) => (
            <button
              key={tag}
              onClick={() => setSearchQuery(tag)}
              className="px-2.5 py-1 bg-neutral-950 border border-neutral-800 hover:border-white text-neutral-300 font-bold uppercase text-[10px] whitespace-nowrap"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Active Selected Campus Banner */}
      {selectedCollege && (
        <div className="max-w-6xl mx-auto bg-neutral-950 border border-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={selectedCollege.logo}
              alt={selectedCollege.name}
              className="w-14 h-14 object-cover border border-neutral-800 bg-black p-1 shrink-0"
            />
            <div>
              <div className="flex items-center gap-2 text-[10px] uppercase font-bold text-neutral-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                <span>CURRENTLY SELECTED CAMPUS</span>
              </div>
              <h3 className="text-lg font-bold uppercase font-heading text-white leading-snug mt-0.5">
                {selectedCollege.name}
              </h3>
              <p className="text-xs text-neutral-400 font-light">
                {selectedCollege.city}, {selectedCollege.state} • {selectedCollege.equipmentCount} Equipment Items
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate(`/college/${selectedCollege.id}/equipment`)}
            id="continue-to-selected-college-btn"
            className="btn-sqsp-primary flex items-center justify-center gap-2 text-xs font-bold shrink-0"
          >
            <span>BROWSE {selectedCollege.shortName} GEAR</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* DIRECT MATCHES OR NEARBY FALLBACK SECTION */}
      <div className="max-w-6xl mx-auto space-y-6">
        {directMatches.length > 0 ? (
          <>
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <h2 className="text-sm font-bold uppercase font-heading text-white">
                {searchQuery ? `MATCHING CAMPUSES (${directMatches.length})` : 'PARTNER UNIVERSITY NETWORK'}
              </h2>
              <span className="text-xs text-neutral-500 font-mono">
                {directMatches.length} CAMPUSES AVAILABLE
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {directMatches.map((col) => (
                <CollegeCard
                  key={col.id}
                  college={col}
                  isSelected={col.id === selectedCollege?.id}
                />
              ))}
            </div>
          </>
        ) : (
          /* NO DIRECT MATCH — NEARBY CAMPUS FALLBACK BY CITY/STATE */
          <div className="space-y-6">
            <div className="p-6 bg-neutral-950 border border-neutral-800 space-y-3 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2 text-white font-bold uppercase text-xs">
                <Navigation className="w-4 h-4 text-white" />
                <span>NO DIRECT MATCH FOUND FOR "{searchQuery.toUpperCase()}"</span>
              </div>
              <p className="text-xs text-neutral-400 font-light max-w-xl">
                We couldn't find an exact partner campus matching your search. However, EduRent found nearby partner institutions operating in your location: <strong className="text-white">{userCity}, {userState}</strong>.
              </p>
            </div>

            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <h2 className="text-sm font-bold uppercase font-heading text-white flex items-center gap-2">
                <MapPin className="w-4 h-4 text-white" />
                <span>NEARBY PARTNER CAMPUSES IN {userCity.toUpperCase()} ({nearbyColleges.length})</span>
              </h2>
              <button
                onClick={() => setSearchQuery('')}
                className="text-xs text-neutral-400 hover:text-white underline font-mono uppercase"
              >
                Clear Search
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {nearbyColleges.map((col) => (
                <CollegeCard
                  key={col.id}
                  college={col}
                  isSelected={col.id === selectedCollege?.id}
                  isNearbyMatch={true}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
