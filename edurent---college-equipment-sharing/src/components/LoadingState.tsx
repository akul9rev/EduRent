import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingStateProps {
  message?: string;
  subMessage?: string;
  variant?: 'fullscreen' | 'card' | 'inline';
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  message = 'Loading equipment data...',
  subMessage = 'Connecting to campus laboratory inventory',
  variant = 'card',
}) => {
  if (variant === 'inline') {
    return (
      <div className="flex items-center gap-2.5 text-sm text-slate-500 py-3">
        <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
        <span>{message}</span>
      </div>
    );
  }

  if (variant === 'fullscreen') {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <div className="relative mb-5">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center">
            <Loader2 className="w-7 h-7 text-blue-600 animate-spin" />
          </div>
        </div>
        <h3 className="text-base font-semibold text-slate-900 mb-1">{message}</h3>
        {subMessage && (
          <p className="text-xs text-slate-500 max-w-xs">{subMessage}</p>
        )}
      </div>
    );
  }

  return (
    <div className="py-16 flex flex-col items-center justify-center text-center">
      <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center mb-3">
        <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
      </div>
      <p className="text-sm font-medium text-slate-800">{message}</p>
      {subMessage && <p className="text-xs text-slate-500 mt-1">{subMessage}</p>}
    </div>
  );
};

export const EquipmentCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs animate-pulse flex flex-col h-full">
      <div className="h-48 bg-slate-200" />
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2.5">
          <div className="flex justify-between items-center">
            <div className="h-5 w-20 bg-slate-200 rounded-md" />
            <div className="h-5 w-16 bg-slate-200 rounded-md" />
          </div>
          <div className="h-6 w-4/5 bg-slate-200 rounded-md" />
          <div className="h-4 w-full bg-slate-200 rounded-md" />
          <div className="h-4 w-2/3 bg-slate-200 rounded-md" />
        </div>
        <div className="pt-3 border-t border-slate-100 flex justify-between items-center">
          <div className="h-5 w-24 bg-slate-200 rounded-md" />
          <div className="h-9 w-28 bg-slate-200 rounded-lg" />
        </div>
      </div>
    </div>
  );
};
