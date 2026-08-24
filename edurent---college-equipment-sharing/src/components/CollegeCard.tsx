import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { College } from '../types';
import { useApp } from '../context/AppContext';
import { MapPin, ArrowRight, Check } from 'lucide-react';

interface CollegeCardProps {
  college: College;
  isSelected?: boolean;
  isNearbyMatch?: boolean;
}

export const CollegeCard: React.FC<CollegeCardProps> = ({ college, isSelected = false, isNearbyMatch = false }) => {
  const navigate = useNavigate();
  const { setSelectedCollege, showToast } = useApp();

  const handleSelect = () => {
    setSelectedCollege(college);
    showToast('info', 'Campus Selected', `Switched to ${college.name}`);
    navigate(`/college/${college.id}/equipment`);
  };

  return (
    <motion.div
      id={`college-card-${college.id}`}
      onClick={handleSelect}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={`group relative bg-neutral-950 text-white border transition-all duration-200 cursor-pointer overflow-hidden flex flex-col justify-between font-mono ${
        isSelected
          ? 'border-white ring-1 ring-white shadow-xl'
          : 'border-neutral-800 hover:border-neutral-500'
      }`}
    >
      {/* Top Banner Image with Overlay */}
      <div className="relative h-40 w-full overflow-hidden bg-black">
        <img
          src={college.bannerImage || 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80'}
          alt={college.name}
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80';
          }}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent" />
        
        {/* Availability Badge / Nearby Badge */}
        <div className="absolute top-3 right-3 flex flex-col items-end gap-1">
          {isNearbyMatch && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-[9px] font-bold uppercase bg-white text-black tracking-wider">
              📍 Nearby Match ({college.city})
            </span>
          )}
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider bg-black border border-neutral-800 text-neutral-300">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            Active Labs
          </span>
        </div>

        {/* Floating College Logo & Acronym */}
        <div className="absolute bottom-3 left-4 flex items-end gap-3">
          <div className="w-12 h-12 bg-black border border-neutral-800 p-1 shrink-0">
            <img
              src={college.logo || 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=200&q=80'}
              alt={college.name}
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=200&q=80';
              }}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-white pb-0.5">
            <span className="text-xs font-bold tracking-wider uppercase text-neutral-300 font-heading">
              {college.shortName}
            </span>
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="text-base font-bold text-white uppercase font-heading leading-snug group-hover:underline">
            {college.name}
          </h3>
          <div className="flex items-center gap-1.5 text-xs text-neutral-400 mt-2">
            <MapPin className="w-3.5 h-3.5 text-white shrink-0" />
            <span className="truncate">{college.city}, {college.state}</span>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-2 pt-3 border-t border-neutral-900 text-xs">
          <div className="bg-black p-2.5 border border-neutral-900">
            <span className="text-[9px] uppercase font-bold text-neutral-500 block">Equipment</span>
            <span className="text-sm font-bold text-white">
              {college.equipmentCount} items
            </span>
          </div>
          <div className="bg-black p-2.5 border border-neutral-900">
            <span className="text-[9px] uppercase font-bold text-neutral-500 block">Verified Labs</span>
            <span className="text-sm font-bold text-white">
              {college.verifiedLabsCount} Labs
            </span>
          </div>
        </div>

        {/* Action button */}
        <div className="pt-2 flex items-center justify-between border-t border-neutral-900">
          <span className="text-xs text-white font-bold uppercase tracking-wider group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
            Browse Campus Gear <ArrowRight className="w-3.5 h-3.5" />
          </span>
          {isSelected && (
            <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase text-black bg-white px-2 py-0.5">
              <Check className="w-3 h-3" /> Selected
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};
