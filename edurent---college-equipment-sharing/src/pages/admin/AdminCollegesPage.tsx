import React from 'react';
import { mockColleges } from '../../data/colleges';
import { AdminNavbar } from '../../components/AdminNavbar';
import { Building2, Globe2, ShieldCheck, Plus } from 'lucide-react';

export const AdminCollegesPage: React.FC = () => {
  return (
    <div className="bg-black text-white min-h-screen pb-20">
      <AdminNavbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-neutral-800 pb-6">
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-neutral-400 mb-1">
              PARTICIPATING INSTITUTION NETWORK
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white uppercase font-heading">
              Registered Colleges ({mockColleges.length})
            </h1>
          </div>

          <button className="btn-sqsp-primary flex items-center gap-2">
            <Plus className="w-4 h-4" />
            <span>ADD PARTICIPATING COLLEGE</span>
          </button>
        </div>

        {/* Colleges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-mono text-xs">
          {mockColleges.map((col) => (
            <div key={col.id} className="bg-neutral-950 border border-neutral-800 p-6 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-neutral-900 pb-3">
                  <span className="px-2.5 py-1 bg-white text-black font-bold uppercase text-[10px]">
                    {col.shortName}
                  </span>
                  <span className="text-neutral-500">{col.city}, {col.state}</span>
                </div>

                <div className="text-base font-bold text-white font-heading uppercase leading-snug">
                  {col.name}
                </div>

                <div className="text-neutral-400 font-light text-xs leading-relaxed">
                  {col.address}
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-900 space-y-2">
                <div className="text-[10px] text-neutral-500 uppercase">Partner Network:</div>
                <div className="flex flex-wrap gap-1">
                  {(col.nearbyCollegeIds || ['IIT Madras', 'SRM IST']).map((p) => (
                    <span key={p} className="px-2 py-0.5 border border-neutral-800 bg-black text-neutral-300 text-[10px]">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
