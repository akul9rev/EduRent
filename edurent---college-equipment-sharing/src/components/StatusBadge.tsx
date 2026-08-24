import React from 'react';
import { RequestStatus } from '../types';
import { Clock, CheckCircle2, XCircle, CheckCheck } from 'lucide-react';

interface StatusBadgeProps {
  status: RequestStatus;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  className = '',
  size = 'md',
}) => {
  const getStyles = () => {
    switch (status) {
      case 'PENDING':
        return {
          bg: 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-200/80 dark:border-amber-800/80',
          icon: <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 animate-pulse" />,
          label: 'Waiting for Approval',
        };
      case 'APPROVED':
        return {
          bg: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-800/80',
          icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />,
          label: 'Pickup Available',
        };
      case 'REJECTED':
        return {
          bg: 'bg-rose-50 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 border-rose-200/80 dark:border-rose-900/80',
          icon: <XCircle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />,
          label: 'Request Declined',
        };
      case 'COMPLETED':
        return {
          bg: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700',
          icon: <CheckCheck className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />,
          label: 'Completed / Returned',
        };
      default:
        return {
          bg: 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700',
          icon: null,
          label: status,
        };
    }
  };

  const style = getStyles();

  const sizeClasses = {
    sm: 'text-[11px] font-medium px-2 py-0.5 gap-1',
    md: 'text-xs font-medium px-2.5 py-1 gap-1.5',
    lg: 'text-sm font-semibold px-3 py-1.5 gap-2',
  };

  return (
    <span
      className={`inline-flex items-center rounded-lg border font-mono tracking-tight ${style.bg} ${sizeClasses[size]} ${className}`}
    >
      {style.icon}
      <span>{style.label}</span>
    </span>
  );
};
