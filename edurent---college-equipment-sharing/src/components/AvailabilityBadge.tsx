import React from 'react';
import { EquipmentAvailability } from '../types';
import { CheckCircle2, AlertCircle, XCircle } from 'lucide-react';

interface AvailabilityBadgeProps {
  availability: EquipmentAvailability;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
}

export const AvailabilityBadge: React.FC<AvailabilityBadgeProps> = ({
  availability,
  className = '',
  size = 'md',
  showIcon = true,
}) => {
  const getStyles = () => {
    switch (availability) {
      case 'AVAILABLE':
        return {
          bg: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
          dot: 'bg-emerald-500',
          icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />,
          label: 'AVAILABLE',
        };
      case 'LIMITED':
        return {
          bg: 'bg-amber-50 text-amber-700 border-amber-200/80',
          dot: 'bg-amber-500',
          icon: <AlertCircle className="w-3.5 h-3.5 text-amber-600" />,
          label: 'LIMITED',
        };
      case 'UNAVAILABLE':
        return {
          bg: 'bg-rose-50 text-rose-700 border-rose-200/80',
          dot: 'bg-rose-500',
          icon: <XCircle className="w-3.5 h-3.5 text-rose-600" />,
          label: 'UNAVAILABLE',
        };
      default:
        return {
          bg: 'bg-slate-50 text-slate-700 border-slate-200',
          dot: 'bg-slate-500',
          icon: null,
          label: availability,
        };
    }
  };

  const style = getStyles();

  const sizeClasses = {
    sm: 'text-[10px] font-semibold px-2 py-0.5 tracking-wider gap-1',
    md: 'text-xs font-semibold px-2.5 py-1 tracking-wider gap-1.5',
    lg: 'text-sm font-semibold px-3 py-1.5 tracking-wider gap-2',
  };

  return (
    <span
      id={`availability-badge-${availability.toLowerCase()}`}
      className={`inline-flex items-center rounded-md border font-mono uppercase transition-colors whitespace-nowrap ${style.bg} ${sizeClasses[size]} ${className}`}
    >
      {showIcon ? (
        style.icon
      ) : (
        <span className={`w-1.5 h-1.5 rounded-full ${style.dot} animate-pulse`} />
      )}
      <span>{style.label}</span>
    </span>
  );
};
