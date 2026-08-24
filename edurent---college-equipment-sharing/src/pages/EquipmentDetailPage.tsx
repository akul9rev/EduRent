import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getEquipmentById, mockEquipment } from '../data/equipment';
import { getCollegeById } from '../data/colleges';
import { useApp } from '../context/AppContext';
import { AvailabilityBadge } from '../components/AvailabilityBadge';
import { SpecificationTable } from '../components/SpecificationTable';
import { RentalRequestModal } from '../components/RentalRequestModal';
import { EquipmentCard } from '../components/EquipmentCard';
import {
  Building2,
  Calendar,
  ShieldCheck,
  MapPin,
  Bookmark,
  ChevronRight,
  Share2,
  User,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Package,
  ArrowRight
} from 'lucide-react';

export const EquipmentDetailPage: React.FC = () => {
  const { equipmentId } = useParams<{ equipmentId: string }>();
  const { isEquipmentSaved, toggleSaveEquipment, showToast } = useApp();

  const equipment = useMemo(() => {
    return equipmentId ? getEquipmentById(equipmentId) : undefined;
  }, [equipmentId]);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isRentModalOpen, setIsRentModalOpen] = useState(false);

  if (!equipment) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Equipment Not Found</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          The requested equipment ID does not exist or has been retired from campus inventory.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl"
        >
          Return to Equipment Catalog
        </Link>
      </div>
    );
  }

  const college = getCollegeById(equipment.collegeId);
  const isSaved = isEquipmentSaved(equipment.id);

  // Related items from same college
  const relatedEquipment = mockEquipment
    .filter((e) => e.collegeId === equipment.collegeId && e.id !== equipment.id)
    .slice(0, 3);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    showToast('info', 'Link Copied', 'Equipment page URL copied to clipboard.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-12">
      
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 overflow-x-auto pb-1">
        <Link to="/" className="hover:text-blue-600 dark:hover:text-blue-400 shrink-0">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <Link to="/colleges" className="hover:text-blue-600 dark:hover:text-blue-400 shrink-0">Colleges</Link>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        {college && (
          <>
            <Link
              to={`/college/${college.id}/equipment`}
              className="hover:text-blue-600 dark:hover:text-blue-400 truncate max-w-[150px] shrink-0"
            >
              {college.shortName}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          </>
        )}
        <span className="font-semibold text-slate-900 dark:text-slate-200 truncate">{equipment.name}</span>
      </nav>

      {/* TOP SECTION: Two-Column Product Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        
        {/* LEFT COLUMN: Gallery & Included Items (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Main Hero Image */}
          <div className="relative aspect-4/3 sm:aspect-16/10 w-full rounded-3xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md">
            <img
              src={equipment.images[activeImageIndex] || equipment.images[0] || 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80'}
              alt={equipment.name}
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80';
              }}
              className="w-full h-full object-cover transition-all duration-300"
            />
            <div className="absolute top-4 left-4">
              <AvailabilityBadge availability={equipment.availability} size="md" />
            </div>
            <div className="absolute top-4 right-4 flex items-center gap-2">
              <button
                onClick={handleShare}
                className="p-2 rounded-xl bg-slate-900/60 hover:bg-slate-900/80 text-white backdrop-blur-md transition-colors border border-white/10"
                title="Share equipment"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => toggleSaveEquipment(equipment.id)}
                className={`p-2 rounded-xl backdrop-blur-md transition-colors border border-white/10 ${
                  isSaved
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-900/60 hover:bg-slate-900/80 text-white'
                }`}
                title={isSaved ? 'Saved' : 'Save equipment'}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          {/* Image Thumbnails (if multiple exist) */}
          {equipment.images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {equipment.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-20 h-16 sm:w-24 sm:h-18 rounded-2xl overflow-hidden border-2 transition-all shrink-0 ${
                    activeImageIndex === idx
                      ? 'border-blue-600 ring-2 ring-blue-600/20'
                      : 'border-slate-200 dark:border-slate-800 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Thumb ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Included Items in Kit */}
          {equipment.includedItems && equipment.includedItems.length > 0 && (
            <div className="bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-3">
              <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm font-mono">
                <Package className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <h4>Included Accessories & Hardware in this Unit</h4>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 dark:text-slate-300">
                {equipment.includedItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Safety & Lab Guidelines */}
          {equipment.safetyGuidelines && equipment.safetyGuidelines.length > 0 && (
            <div className="bg-amber-50/70 dark:bg-amber-950/40 rounded-3xl border border-amber-200/80 dark:border-amber-800/80 p-5 sm:p-6 space-y-2 text-xs text-amber-900 dark:text-amber-200">
              <div className="flex items-center gap-2 font-bold text-amber-950 dark:text-amber-100 font-mono">
                <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                <h4>Mandatory Laboratory Safety Rules</h4>
              </div>
              <ul className="space-y-1.5 pl-6 list-disc">
                {equipment.safetyGuidelines.map((guide, i) => (
                  <li key={i} className="leading-relaxed">
                    {guide}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Details, Pricing Card & CTA (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Category & College Tag */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap text-xs">
              <span className="px-2.5 py-1 rounded-lg font-bold font-mono bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 uppercase tracking-wider text-[10px]">
                {equipment.category}
              </span>
              <span className="px-2.5 py-1 rounded-lg font-bold font-mono bg-blue-50 dark:bg-blue-950 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-[10px]">
                Condition: {equipment.condition}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
              {equipment.name}
            </h1>

            {equipment.tagline && (
              <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 font-mono">
                {equipment.tagline}
              </p>
            )}
          </div>

          {/* Short Description */}
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {equipment.description}
          </p>

          {/* RENTAL PRICING & BOOKING ACTION CARD */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-5 shadow-xl">
            
            {/* Price Row */}
            <div className="flex items-baseline justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-sans">
                  ₹{equipment.rentalPrice}
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400"> / day access fee</span>
              </div>
              <div className="text-right">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 block font-mono">
                  Security Deposit: ₹{equipment.securityDeposit}
                </span>
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                  (Fully Refundable upon Return)
                </span>
              </div>
            </div>

            {/* Access Policy & Terms Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <div className="bg-slate-50 dark:bg-slate-950/60 p-3 rounded-2xl border border-slate-100 dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400 block text-[10px] font-mono">Access Policy</span>
                <span className="font-bold text-blue-700 dark:text-blue-400 text-xs mt-0.5 block font-mono">
                  {equipment.accessPolicy === 'OPEN'
                    ? 'Open to All'
                    : equipment.accessPolicy === 'PARTNER_ONLY'
                    ? 'Partner Colleges'
                    : 'Own College Only'}
                </span>
              </div>

              <div className="bg-slate-50 dark:bg-slate-950/60 p-3 rounded-2xl border border-slate-100 dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400 block text-[10px] font-mono">Available Units</span>
                <span className="font-bold text-slate-900 dark:text-white text-xs mt-0.5 block font-mono">
                  {equipment.availableUnits} of {equipment.totalUnits} Units
                </span>
              </div>

              <div className="bg-slate-50 dark:bg-slate-950/60 p-3 rounded-2xl border border-slate-100 dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400 block text-[10px] font-mono">Max Duration</span>
                <span className="font-bold text-slate-900 dark:text-white text-xs mt-0.5 block font-mono">
                  {equipment.maxRentalDays} Days / Request
                </span>
              </div>
            </div>

            {/* Pickup Location Info */}
            <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400 pt-1">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <span className="font-medium text-slate-800 dark:text-slate-200">{equipment.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{equipment.room} ({equipment.building})</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Last Inspection: {equipment.lastInspection}</span>
              </div>
            </div>

            {/* Request CTA Button */}
            <button
              id="detail-request-access-btn"
              onClick={() => setIsRentModalOpen(true)}
              disabled={equipment.availability === 'UNAVAILABLE' || (equipment.availableUnits !== undefined && equipment.availableUnits <= 0)}
              className="w-full py-3.5 px-6 bg-white text-black hover:bg-neutral-200 disabled:bg-neutral-900 disabled:border disabled:border-neutral-800 disabled:text-neutral-500 font-bold text-sm sm:text-base transition-all flex items-center justify-center gap-2 uppercase font-mono"
            >
              <Calendar className="w-5 h-5" />
              <span>
                {equipment.availability === 'UNAVAILABLE' || (equipment.availableUnits !== undefined && equipment.availableUnits <= 0)
                  ? 'OUT OF STOCK (0 UNITS AVAILABLE)'
                  : 'REQUEST EQUIPMENT ACCESS'}
              </span>
            </button>

            {/* Clear explanation of post-click workflow */}
            <div className="p-3 bg-blue-50/70 dark:bg-blue-950/40 rounded-2xl border border-blue-200/60 dark:border-blue-900/40 text-[11px] text-blue-900 dark:text-blue-200 space-y-1">
              <p className="font-semibold flex items-center gap-1 text-blue-950 dark:text-blue-100">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                How this request works:
              </p>
              <p className="leading-relaxed text-blue-800 dark:text-blue-300">
                Submitting this request sets status to <strong>PENDING</strong> for administrator approval. Pickup details and pass will unlock once approved.
              </p>
            </div>
          </div>

          {/* Provider / Lab In-Charge Card */}
          <div className="bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-5 space-y-3">
            <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider block font-mono">
              Equipment Provider & Lab Administrator
            </span>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 flex items-center justify-center font-bold text-sm shrink-0">
                <User className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                  {equipment.provider.name}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 truncate">{equipment.provider.role}</p>
                <p className="text-[11px] text-blue-600 dark:text-blue-400 truncate">{equipment.provider.labName}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* DETAILED TABS / SPECS SECTION */}
      <div className="border-t border-slate-200 dark:border-slate-800 pt-10 space-y-8">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            Technical Specifications & Operating Parameters
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Standard laboratory hardware configurations verified during last calibration cycle.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left 2 Cols: Full Spec Table */}
          <div className="lg:col-span-2 space-y-4">
            <SpecificationTable specifications={equipment.specifications} />
          </div>

          {/* Right 1 Col: Instructions & Return Protocol */}
          <div className="space-y-4">
            <div className="bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-5 space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 font-mono">
                <Clock className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Rental & Return Instructions
              </h3>
              <ol className="space-y-2 text-xs text-slate-700 dark:text-slate-300 list-decimal pl-4">
                {equipment.instructions.map((inst, i) => (
                  <li key={i} className="leading-relaxed">
                    {inst}
                  </li>
                ))}
              </ol>
            </div>

            <div className="bg-blue-50/50 dark:bg-blue-950/40 rounded-3xl border border-blue-100 dark:border-blue-900/60 p-5 space-y-2 text-xs text-blue-900 dark:text-blue-200">
              <h4 className="font-bold flex items-center gap-1.5 font-mono">
                <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-blue-400" /> Campus Endorsement
              </h4>
              <p className="leading-relaxed text-blue-800 dark:text-blue-300">
                This unit is managed by the {equipment.department} and insured under university laboratory assets.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* RELATED EQUIPMENT SECTION */}
      {relatedEquipment.length > 0 && (
        <div className="border-t border-slate-200 dark:border-slate-800 pt-10 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Other Equipment at {college?.shortName}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Complementary instruments available in nearby laboratory bays.
              </p>
            </div>
            {college && (
              <Link
                to={`/college/${college.id}/equipment`}
                className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 flex items-center gap-1"
              >
                <span>View all</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedEquipment.map((rel) => (
              <EquipmentCard key={rel.id} equipment={rel} />
            ))}
          </div>
        </div>
      )}

      {/* RENTAL REQUEST MODAL */}
      <RentalRequestModal
        equipment={equipment}
        isOpen={isRentModalOpen}
        onClose={() => setIsRentModalOpen(false)}
      />
    </div>
  );
};
