import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { mockEquipment } from '../data/equipment';
import { mockColleges } from '../data/colleges';
import { mockTestimonials } from '../data/landingData';
import { EquipmentCard } from '../components/EquipmentCard';
import { CollegeCard } from '../components/CollegeCard';
import { LiveTicker } from '../components/LiveTicker';
import { SavingsCalculator } from '../components/SavingsCalculator';
import {
  GraduationCap,
  Sparkles,
  Compass,
  ArrowRight,
  ShieldCheck,
  Zap,
  Building2,
  Cpu,
  Layers,
  CircleDollarSign,
  Clock,
  CheckCircle2,
  Search,
  SlidersHorizontal,
  ChevronRight,
  Lock,
  UserCheck,
  ExternalLink,
  Quote,
  Star,
  Activity,
  Flame
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { selectedCollege, currentUser, isGuest, openLoginModal } = useApp();
  const navigate = useNavigate();

  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('ALL');

  // Categories list
  const categories = [
    { id: 'ALL', label: 'All Equipment', count: mockEquipment.length },
    { id: 'Electronics', label: 'Electronics & Test', count: mockEquipment.filter((e) => e.category === 'Electronics').length },
    { id: '3D Prototyping', label: '3D & Prototyping', count: mockEquipment.filter((e) => e.category === '3D Prototyping').length },
    { id: 'Embedded & IoT', label: 'Edge AI & Embedded', count: mockEquipment.filter((e) => e.category === 'Embedded & IoT').length },
    { id: 'Thermal & Optics', label: 'Thermal & Optics', count: mockEquipment.filter((e) => e.category === 'Thermal & Optics').length },
  ];

  // Filtered equipment for the showcase section
  const displayedEquipment = React.useMemo(() => {
    let list = mockEquipment.filter((e) => e.collegeId === selectedCollege.id);
    if (activeCategoryFilter !== 'ALL') {
      list = list.filter((e) => e.category === activeCategoryFilter);
    }
    return list.slice(0, 3);
  }, [selectedCollege.id, activeCategoryFilter]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-black text-white space-y-16 sm:space-y-24 pb-20">
      
      {/* 1. SQUARESPACE HERO SECTION: Stark Monochrome Luxury Editorial */}
      <section className="relative pt-8 sm:pt-12 pb-10 overflow-hidden bg-black border-b border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            
            {/* Micro Category Pill */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-neutral-950 text-white text-[10px] font-mono font-bold tracking-[0.25em] uppercase"
            >
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              <span>EVERYTHING TO CREATE YOUR PROJECT</span>
            </motion.div>

            {/* Syne Headline - Compact Style */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.05] uppercase font-heading"
            >
              Access the equipment you need.{' '}
              <span className="block text-neutral-400 font-light mt-1">
                Without buying it.
              </span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xs sm:text-base text-neutral-400 max-w-2xl mx-auto leading-relaxed font-light font-mono"
            >
              A multi-college educational infrastructure platform. Discover specialized laboratory hardware across participating university campuses and borrow gear for your research.
            </motion.p>

            {/* Sharp Rectangular Squarespace Primary Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2"
            >
              <Link
                to={`/college/${selectedCollege.id}/equipment`}
                id="hero-explore-cta"
                className="w-full sm:w-auto btn-sqsp-primary py-3 px-6 text-xs"
              >
                <span>GET STARTED — EXPLORE GEAR</span>
                <ArrowRight className="w-4 h-4 ml-2 inline" />
              </Link>

              <button
                type="button"
                onClick={() => scrollToSection('how-it-works-section')}
                id="hero-how-it-works-cta"
                className="w-full sm:w-auto btn-sqsp-secondary py-3 px-6 text-xs"
              >
                <span>HOW EDURENT WORKS</span>
                <ArrowRight className="w-4 h-4 ml-2 inline" />
              </button>
            </motion.div>

            {/* Guest Sign-Up Banner */}
            {isGuest && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.4 }}
                className="p-3 bg-neutral-950 border border-neutral-800 text-xs text-neutral-300 flex flex-col sm:flex-row items-center justify-between gap-3 max-w-xl mx-auto text-left shadow-2xl font-mono"
              >
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-white shrink-0" />
                  <span className="text-[11px]">
                    <strong className="text-white">Guest Mode:</strong> Register your student profile to submit access requests.
                  </span>
                </div>
                <button
                  onClick={openLoginModal}
                  className="px-4 py-2 bg-white text-black font-bold uppercase tracking-wider text-[10px] hover:bg-neutral-200 transition-colors shrink-0"
                >
                  Student Sign Up
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* 2. REAL-TIME LIVE ACTIVITY TICKER */}
      <LiveTicker />

      {/* 3. ACTIVE INVENTORY SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-neutral-800 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.2em] text-neutral-400 mb-1">
              <Flame className="w-4 h-4 text-white" />
              <span>Available at {selectedCollege.shortName}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight uppercase font-heading">
              Featured Laboratory Equipment
            </h2>
            <p className="text-sm text-neutral-400 mt-1 max-w-xl font-light font-mono">
              Standard university hardware configurations ready for student capstone and research checkout.
            </p>
          </div>

          <Link
            to={`/college/${selectedCollege.id}/equipment`}
            className="inline-flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-[0.2em] text-white hover:text-neutral-300 transition-colors"
          >
            <span>View all {selectedCollege.equipmentCount} items at {selectedCollege.shortName}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategoryFilter(cat.id)}
              className={`px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] transition-all font-mono whitespace-nowrap ${
                activeCategoryFilter === cat.id
                  ? 'bg-white text-black'
                  : 'bg-neutral-950 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-600'
              }`}
            >
              <span>{cat.label} ({cat.count})</span>
            </button>
          ))}
        </div>

        {/* Grid of Equipment Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {displayedEquipment.map((item) => (
            <EquipmentCard key={item.id} equipment={item} />
          ))}
        </div>
      </section>

      {/* 4. HOW IT WORKS SECTION (SQUARESPACE MONOCHROME) */}
      <section id="how-it-works-section" className="bg-black border-t border-neutral-900 py-16 font-mono">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400">
              5-STEP INFRASTRUCTURE SHARING PROCESS
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight uppercase font-heading">
              How EduRent Works
            </h2>
            <p className="text-xs text-neutral-400 font-light">
              Borrowing specialized lab gear across participating colleges is transparent, simple, and secure.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Step 1 */}
            <div className="bg-neutral-950 border border-neutral-800 p-5 space-y-3 flex flex-col justify-between">
              <div className="text-xs font-bold text-white uppercase tracking-wider border-b border-neutral-900 pb-2">
                01. DISCOVER GEAR
              </div>
              <p className="text-xs text-neutral-400 font-light leading-relaxed">
                Find specialized equipment at your home campus or explore open listings across participating partner universities.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-neutral-950 border border-neutral-800 p-5 space-y-3 flex flex-col justify-between">
              <div className="text-xs font-bold text-white uppercase tracking-wider border-b border-neutral-900 pb-2">
                02. SUBMIT REQUEST
              </div>
              <p className="text-xs text-neutral-400 font-light leading-relaxed">
                Select your rental period, enter your project purpose, and submit your borrowing request.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-neutral-950 border border-neutral-800 p-5 space-y-3 flex flex-col justify-between">
              <div className="text-xs font-bold text-white uppercase tracking-wider border-b border-neutral-900 pb-2">
                03. FACULTY APPROVAL
              </div>
              <p className="text-xs text-neutral-400 font-light leading-relaxed">
                The equipment or lab administrator reviews your request and approves access for your schedule.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-neutral-950 border border-neutral-800 p-5 space-y-3 flex flex-col justify-between">
              <div className="text-xs font-bold text-white uppercase tracking-wider border-b border-neutral-900 pb-2">
                04. DIGITAL PASS
              </div>
              <p className="text-xs text-neutral-400 font-light leading-relaxed">
                Once approved, view verified pickup location details and present your digital pass at the lab.
              </p>
            </div>

            {/* Step 5 */}
            <div className="bg-neutral-950 border border-neutral-800 p-5 space-y-3 flex flex-col justify-between">
              <div className="text-xs font-bold text-white uppercase tracking-wider border-b border-neutral-900 pb-2">
                05. RETURN EQUIPMENT
              </div>
              <p className="text-xs text-neutral-400 font-light leading-relaxed">
                Use the equipment for your research project, then return it to the laboratory in good condition.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
