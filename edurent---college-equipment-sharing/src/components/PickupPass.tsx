import React, { useState } from 'react';
import { RentalRequest } from '../types';
import {
  GraduationCap,
  Copy,
  Check,
  MapPin,
  Clock,
  Printer
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface PickupPassProps {
  request: RentalRequest;
}

export const PickupPass: React.FC<PickupPassProps> = ({ request }) => {
  const { showToast } = useApp();
  const [copied, setCopied] = useState(false);

  const pickup = request.pickupDetails;
  const pickupCode = pickup?.pickupCode || `EDR-${request.requestId.replace('REQ-2026-', '')}`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(pickupCode);
    setCopied(true);
    showToast('success', 'Pass Code Copied', `${pickupCode} copied to clipboard.`);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      id="digital-pickup-pass"
      className="bg-white dark:bg-slate-900 border-2 border-slate-800 dark:border-slate-700 rounded-3xl overflow-hidden shadow-2xl max-w-lg mx-auto print:shadow-none print:border-black"
    >
      {/* Top Header Card */}
      <div className="bg-slate-900 dark:bg-slate-950 text-white p-6 relative overflow-hidden border-b border-slate-800">
        <div className="absolute -right-8 -top-8 w-32 h-32 bg-blue-600/20 rounded-full blur-2xl" />
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white">
              <GraduationCap className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-sm font-bold tracking-tight">EduRent Digital Pickup Pass</h4>
              <p className="text-[10px] text-blue-300 uppercase tracking-widest font-mono">
                Official Campus Laboratory Pass
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 text-[11px] font-bold bg-emerald-500 text-slate-950 rounded-lg uppercase tracking-wider font-mono">
            APPROVED
          </span>
        </div>
      </div>

      {/* Pass Content */}
      <div className="p-6 sm:p-7 space-y-6">
        {/* Pass ID & QR Row */}
        <div className="flex items-center justify-between gap-4 p-4 bg-slate-50 dark:bg-slate-950/60 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider block font-mono">
              Digital Authorization Code
            </span>
            <div className="flex items-center gap-2">
              <span className="text-lg sm:text-xl font-mono font-black text-slate-900 dark:text-white tracking-wider">
                {pickupCode}
              </span>
              <button
                onClick={handleCopyCode}
                className="p-1 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                title="Copy Pickup Code"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block font-mono">
              Ref: {request.requestId}
            </span>
          </div>

          {/* SVG Custom QR Code Graphic */}
          <div className="w-20 h-20 sm:w-24 sm:h-24 p-2 bg-white rounded-xl border border-slate-300 shrink-0 shadow-xs flex flex-col items-center justify-center">
            <svg
              className="w-full h-full text-slate-900"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M2 2h7v7H2V2zm2 2v3h3V4H4zm9-2h7v7h-7V2zm2 2v3h3V4h-3zM2 13h7v7H2v-7zm2 2v3h3v-3H4zm13 0h2v2h-2v-2zm-4 0h2v2h-2v-2zm2 4h4v2h-4v-2zm2-2h2v2h-2v-2zm-4 2h2v2h-2v-2zM9 11H7V9h2v2zm4 0h-2V9h2v2zm2 2h-2v-2h2v2zm2-4h-2V7h2v2zm2 2h-2V9h2v2zm-6 2h-2v-2h2v2z" />
            </svg>
            <span className="text-[8px] font-mono text-slate-500 font-bold uppercase mt-0.5">
              SCAN AT LAB
            </span>
          </div>
        </div>

        {/* Student Verification Box */}
        <div className="grid grid-cols-2 gap-3 text-xs border-b border-slate-100 dark:border-slate-800 pb-5">
          <div>
            <span className="text-slate-400 dark:text-slate-500 text-[11px] block font-mono">Authorized Student</span>
            <span className="font-bold text-slate-900 dark:text-white block mt-0.5">{request.userName}</span>
            <span className="text-slate-500 dark:text-slate-400 font-mono text-[11px]">{request.userStudentId}</span>
          </div>
          <div>
            <span className="text-slate-400 dark:text-slate-500 text-[11px] block font-mono">Department / Year</span>
            <span className="font-medium text-slate-800 dark:text-slate-200 block mt-0.5">{request.userDept}</span>
            <span className="text-blue-600 dark:text-blue-400 text-[11px] font-medium truncate block">{request.collegeName}</span>
          </div>
        </div>

        {/* Equipment Information */}
        <div className="space-y-1 text-xs border-b border-slate-100 dark:border-slate-800 pb-5">
          <span className="text-slate-400 dark:text-slate-500 text-[11px] block font-mono">Authorized Equipment Unit</span>
          <div className="flex items-center gap-3 pt-1">
            <img
              src={request.equipmentImage}
              alt={request.equipmentName}
              className="w-12 h-12 rounded-xl object-cover border border-slate-200 dark:border-slate-800 shrink-0"
            />
            <div className="flex-1 min-w-0">
              <span className="font-bold text-slate-900 dark:text-white block leading-tight truncate">
                {request.equipmentName}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                Duration: {request.startDate} to {request.endDate} ({request.durationDays} days)
              </span>
            </div>
          </div>
        </div>

        {/* Pickup Location & Hours */}
        <div className="space-y-2.5 text-xs">
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-900 dark:text-white block">
                {pickup?.location || 'Campus Laboratory Bay'}
              </span>
              <span className="text-slate-600 dark:text-slate-400 block">
                {pickup?.building}, {pickup?.room}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-900 dark:text-white block">
                Pickup Window: {pickup?.date || request.startDate}
              </span>
              <span className="text-emerald-700 dark:text-emerald-400 font-semibold block">
                {pickup?.window || '2:00 PM – 5:00 PM'}
              </span>
            </div>
          </div>
        </div>

        {/* Print & Share Actions */}
        <div className="pt-2 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Pass</span>
          </button>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">
            Digital Ledger Verified
          </span>
        </div>
      </div>
    </div>
  );
};
