import React from 'react';
import { mockCampusTickers } from '../data/landingData';
import { Activity, Radio, Cpu, Sparkles, CheckCircle2, Clock, RotateCcw } from 'lucide-react';

export const LiveTicker: React.FC = () => {
  // Duplicate array for seamless infinite marquee loop
  const tickerItems = [...mockCampusTickers, ...mockCampusTickers];

  const getActionBadge = (action: string) => {
    switch (action) {
      case 'borrowed':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-200">
            <Cpu className="w-3 h-3 text-blue-600" />
            Borrowed
          </span>
        );
      case 'reserved':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-purple-50 text-purple-700 border border-purple-200">
            <Clock className="w-3 h-3 text-purple-600" />
            Reserved
          </span>
        );
      case 'returned':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            Returned & Checked
          </span>
        );
      case 'calibrated':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">
            <Sparkles className="w-3 h-3 text-amber-600" />
            Calibrated
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full bg-slate-900 border-y border-slate-800 text-slate-200 py-3 overflow-hidden relative shadow-inner">
      {/* Live Badge indicator */}
      <div className="absolute left-0 top-0 bottom-0 z-10 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent pl-4 sm:pl-6 pr-8 flex items-center gap-2 pointer-events-none">
        <span className="flex h-2.5 w-2.5 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
        </span>
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300 whitespace-nowrap">
          Live Campus Feed
        </span>
      </div>

      {/* Right Gradient Fade */}
      <div className="absolute right-0 top-0 bottom-0 z-10 bg-gradient-to-l from-slate-900 via-slate-900/90 to-transparent w-16 pointer-events-none" />

      {/* Marquee Track */}
      <div className="flex animate-marquee pl-36 sm:pl-44 gap-4 items-center">
        {tickerItems.map((item, index) => (
          <div
            key={`${item.id}-${index}`}
            className="inline-flex items-center gap-3 bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 rounded-xl px-3.5 py-1.5 transition-colors whitespace-nowrap text-xs shadow-xs"
          >
            {getActionBadge(item.action)}
            <span className="font-semibold text-slate-100">{item.studentName}</span>
            <span className="text-slate-400 text-[11px]">({item.studentCollege})</span>
            <span className="text-slate-400">•</span>
            <span className="text-blue-300 font-medium">{item.equipmentName}</span>
            <span className="text-slate-400 text-[10px] font-mono">{item.timeAgo}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
