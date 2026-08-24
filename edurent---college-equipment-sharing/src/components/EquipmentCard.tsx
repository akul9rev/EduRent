import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Equipment } from '../types';
import { AvailabilityBadge } from './AvailabilityBadge';
import { useApp } from '../context/AppContext';
import { getCollegeById } from '../data/colleges';
import {
  Building2,
  Bookmark,
  ShieldCheck,
  ArrowRight,
  Globe2,
  Users2,
  Lock,
  MapPin
} from 'lucide-react';

interface EquipmentCardProps {
  equipment: Equipment;
  onOpenRentModal?: (equipment: Equipment) => void;
}

export const EquipmentCard: React.FC<EquipmentCardProps> = ({
  equipment,
  onOpenRentModal,
}) => {
  const { isEquipmentSaved, toggleSaveEquipment } = useApp();
  const isSaved = isEquipmentSaved(equipment.id);
  const college = getCollegeById(equipment.collegeId);

  const getConditionBadge = (cond: string) => {
    switch (cond) {
      case 'Excellent':
        return 'text-emerald-700 dark:text-emerald-300 bg-emerald-50/90 dark:bg-emerald-950/80 border-emerald-200 dark:border-emerald-800';
      case 'Good':
        return 'text-blue-700 dark:text-blue-300 bg-blue-50/90 dark:bg-blue-950/80 border-blue-200 dark:border-blue-800';
      default:
        return 'text-slate-700 dark:text-slate-300 bg-slate-100/90 dark:bg-slate-800 border-slate-200 dark:border-slate-700';
    }
  };

  const getAccessPolicyBadge = (policy?: string) => {
    switch (policy) {
      case 'OPEN':
        return {
          label: 'Open to All Students',
          icon: Globe2,
          className: 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
        };
      case 'PARTNER_ONLY':
        return {
          label: 'Partner Colleges Only',
          icon: Users2,
          className: 'bg-indigo-50 dark:bg-indigo-950/70 text-indigo-800 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800',
        };
      case 'OWN_COLLEGE_ONLY':
      default:
        return {
          label: 'Own College Only',
          icon: Lock,
          className: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700',
        };
    }
  };

  const policyInfo = getAccessPolicyBadge(equipment.accessPolicy);
  const PolicyIcon = policyInfo.icon;

  return (
    <motion.div
      id={`equipment-card-${equipment.id}`}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="group bg-neutral-950 rounded-none border border-neutral-800 shadow-xl hover:border-neutral-600 transition-all duration-300 flex flex-col justify-between overflow-hidden relative"
    >
      {/* Top Image Section */}
      <div className="relative h-56 w-full overflow-hidden bg-black">
        <img
          src={equipment.images[0] || 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80'}
          alt={equipment.name}
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80';
          }}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent pointer-events-none" />

        {/* Top Badges & Bookmark */}
        <div className="absolute top-3 inset-x-3 flex items-center justify-between z-10">
          <AvailabilityBadge availability={equipment.availability} size="sm" />

          <button
            id={`bookmark-btn-${equipment.id}`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleSaveEquipment(equipment.id);
            }}
            className={`w-9 h-9 backdrop-blur-md flex items-center justify-center transition-all ${
              isSaved
                ? 'bg-white text-black shadow-md'
                : 'bg-black/70 text-white hover:bg-black border border-white/20'
            }`}
            title={isSaved ? 'Remove from Saved' : 'Save Equipment'}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Bottom Image Overlay: Category & Condition */}
        <div className="absolute bottom-3 inset-x-3 flex items-center justify-between gap-2 text-xs">
          <span className="px-3 py-1 bg-black/90 backdrop-blur-md text-white font-mono text-[10px] font-bold uppercase tracking-wider border border-white/20">
            {equipment.category}
          </span>
          <span className="px-3 py-1 bg-black/90 backdrop-blur-md text-neutral-300 font-mono text-[10px] font-bold uppercase tracking-wider border border-white/20">
            {equipment.condition}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
        
        {/* College Name Header */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold font-mono text-neutral-400 uppercase tracking-wider truncate flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-white shrink-0" />
              <span className="truncate">{college ? college.shortName : equipment.collegeId}</span>
            </span>
          </div>

          <Link
            to={`/equipment/${equipment.id}`}
            className="block hover:text-neutral-300 transition-colors"
          >
            <h3 className="text-lg font-bold text-white leading-snug line-clamp-2 uppercase font-heading tracking-tight">
              {equipment.name}
            </h3>
          </Link>
          <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed font-light">
            {equipment.description}
          </p>
        </div>

        {/* Access Policy Pill & Location Info */}
        <div className="space-y-2.5 text-xs text-neutral-400 pt-3 border-t border-neutral-900 font-mono">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 border border-neutral-700 bg-neutral-900 text-white text-[10px] font-bold uppercase tracking-wider">
              <PolicyIcon className="w-3 h-3 shrink-0" />
              <span>{policyInfo.label}</span>
            </span>
            {/* STOCK DISPLAY */}
            <span className={`px-2 py-0.5 text-[10px] font-bold uppercase ${
              (equipment.availableUnits !== undefined && equipment.availableUnits <= 0) || equipment.availability === 'UNAVAILABLE'
                ? 'bg-red-950 text-red-400 border border-red-800 font-extrabold'
                : 'bg-black text-emerald-400 border border-neutral-800'
            }`}>
              Stock: {equipment.availableUnits ?? equipment.totalUnits ?? 1} Units
            </span>
          </div>

          <div className="flex items-center justify-between text-xs text-neutral-400 truncate">
            <div className="flex items-center gap-1.5 truncate">
              <MapPin className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
              <span className="truncate">{equipment.building} • {equipment.room}</span>
            </div>
            <span className="text-[10px] text-neutral-500 truncate">{equipment.department}</span>
          </div>
        </div>

        {/* Pricing & CTA Section */}
        <div className="pt-4 border-t border-neutral-900 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-bold text-white font-sans">
                ₹{equipment.rentalPrice}
              </span>
              <span className="text-xs text-neutral-400 font-medium">/ day</span>
            </div>
            <span className="text-[10px] text-neutral-500 block font-mono">
              Deposit: ₹{equipment.securityDeposit}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to={`/equipment/${equipment.id}`}
              id={`view-details-${equipment.id}`}
              className="inline-flex items-center justify-center px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider bg-white text-black hover:bg-neutral-200 transition-colors"
            >
              <span>DETAILS</span>
              <ArrowRight className="w-3 h-3 ml-1" />
            </Link>

            {onOpenRentModal && (
              (equipment.availableUnits !== undefined && equipment.availableUnits <= 0) || equipment.availability === 'UNAVAILABLE' ? (
                <button
                  disabled
                  className="inline-flex items-center justify-center px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider bg-neutral-900 border border-neutral-800 text-neutral-500 cursor-not-allowed"
                >
                  OUT OF STOCK
                </button>
              ) : (
                <button
                  onClick={() => onOpenRentModal(equipment)}
                  className="inline-flex items-center justify-center px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider border border-white/40 text-white hover:bg-white hover:text-black transition-colors"
                >
                  REQUEST
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
