import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { mockSavingsPresets } from '../data/landingData';
import { useApp } from '../context/AppContext';
import {
  Calculator,
  TrendingDown,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Zap,
  Users,
  Calendar,
  Package
} from 'lucide-react';

export const SavingsCalculator: React.FC = () => {
  const { selectedCollege } = useApp();
  const [selectedPresetId, setSelectedPresetId] = useState(mockSavingsPresets[0].id);
  const [days, setDays] = useState(mockSavingsPresets[0].suggestedDuration);
  const [teamSize, setTeamSize] = useState(3);

  const preset = useMemo(() => {
    return mockSavingsPresets.find((p) => p.id === selectedPresetId) || mockSavingsPresets[0];
  }, [selectedPresetId]);

  // Calculations
  const retailPurchaseCost = preset.marketPurchasePrice;
  const commercialRentalCost = Math.round(preset.marketCommercialLeasePrice * (days / preset.suggestedDuration));
  const edurentCost = preset.edurentPricePerDay * days;

  const totalSavedVsPurchase = retailPurchaseCost - edurentCost;
  const percentageSavings = Math.round((totalSavedVsPurchase / retailPurchaseCost) * 100);
  const costPerTeamMember = Math.round(edurentCost / teamSize);

  const handleSelectPreset = (pId: string) => {
    setSelectedPresetId(pId);
    const found = mockSavingsPresets.find((p) => p.id === pId);
    if (found) {
      setDays(found.suggestedDuration);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xl overflow-hidden">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-blue-950 text-white p-6 sm:p-8 border-b border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-semibold font-mono">
              <Calculator className="w-3.5 h-3.5" />
              <span>Interactive ROI & Student Budget Simulator</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Calculate Your Capstone & Project Savings
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              See how much your student team saves by borrowing calibrated lab instruments through EduRent instead of purchasing or commercial leasing.
            </p>
          </div>

          <div className="bg-blue-600/30 border border-blue-400/40 rounded-2xl p-4 text-center shrink-0">
            <span className="text-[11px] uppercase font-bold text-blue-200 block font-mono">
              Average Team Savings
            </span>
            <span className="text-3xl font-black text-white block mt-0.5 font-sans">
              {percentageSavings}%
            </span>
            <span className="text-[10px] text-emerald-300 font-semibold block">
              vs Buying Retail Equipment
            </span>
          </div>
        </div>
      </div>

      {/* Main Interactive Grid */}
      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Configuration Controls (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* Preset Selector Chips */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 block font-mono">
              1. Select Project Archetype
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {mockSavingsPresets.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSelectPreset(item.id)}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    selectedPresetId === item.id
                      ? 'border-blue-600 dark:border-blue-500 bg-blue-50/70 dark:bg-blue-950/50 ring-2 ring-blue-600/20'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-900/60 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white leading-snug">
                    {item.title}
                  </h4>
                  <span className="text-[10px] font-semibold text-blue-600 dark:text-blue-400 block mt-1 font-mono">
                    {item.category}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Included Instruments in this Kit */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <Package className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>Simulated Lab Kit Hardware:</span>
            </span>
            <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1">
              {preset.equipmentExamples.map((eq, i) => (
                <li key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>{eq}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Sliders: Duration & Team Size */}
          <div className="space-y-4 pt-2">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>Rental Duration</span>
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 font-mono text-xs">
                  {days} {days === 1 ? 'Day' : 'Days'}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={30}
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 dark:text-slate-500 font-mono">
                <span>1 Day (Quick Test)</span>
                <span>14 Days</span>
                <span>30 Days (Full Capstone)</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>Student Team Size</span>
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-mono text-xs">
                  {teamSize} {teamSize === 1 ? 'Student' : 'Students'}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={6}
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 dark:text-slate-500 font-mono">
                <span>Individual (1)</span>
                <span>Lab Pair (2)</span>
                <span>Capstone Group (4-6)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Comparative Cost Breakdown Visualizer (6 cols) */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6 bg-slate-50/80 dark:bg-slate-950/60 rounded-2xl p-6 border border-slate-200 dark:border-slate-800">
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 font-mono">
              Comparative Cost Breakdown
            </h4>

            {/* Cost Comparison Cards */}
            <div className="space-y-3">
              {/* Buy New (CapEx) */}
              <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 block">
                    1. Buying Brand New (Retail Hardware)
                  </span>
                  <span className="text-[11px] text-slate-400 dark:text-slate-500">Personal ownership expense</span>
                </div>
                <div className="text-right">
                  <span className="text-base sm:text-lg font-bold text-slate-400 dark:text-slate-500 line-through font-mono">
                    ₹{retailPurchaseCost.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Commercial Gear Lease */}
              <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 block">
                    2. Commercial Rental House
                  </span>
                  <span className="text-[11px] text-slate-400 dark:text-slate-500">Private rental company rates</span>
                </div>
                <div className="text-right">
                  <span className="text-base sm:text-lg font-bold text-slate-400 dark:text-slate-500 line-through font-mono">
                    ₹{commercialRentalCost.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* EduRent Campus Sharing (Winner) */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-4 sm:p-5 rounded-2xl shadow-md space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-amber-300" />
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-100 font-mono">
                      EduRent Campus Lab Sharing
                    </span>
                  </div>
                  <span className="px-2 py-0.5 bg-emerald-400 text-slate-950 font-black text-[10px] uppercase rounded-full font-mono">
                    Best Academic Rate
                  </span>
                </div>

                <div className="flex items-baseline justify-between pt-1">
                  <div>
                    <span className="text-2xl sm:text-3xl font-black font-sans text-white">
                      ₹{edurentCost.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-blue-200 block">
                      Total fee for {days} days
                    </span>
                  </div>

                  <div className="text-right bg-white/15 px-3 py-1.5 rounded-xl backdrop-blur-xs">
                    <span className="text-xs text-blue-100 block">Per Student</span>
                    <span className="text-lg font-black text-white font-mono">
                      ₹{costPerTeamMember.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Savings Highlight Box */}
            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/80 text-emerald-900 dark:text-emerald-200 space-y-1">
              <div className="flex items-center gap-2 font-bold text-xs">
                <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>You Save ₹{totalSavedVsPurchase.toLocaleString('en-IN')} on this Capstone Project</span>
              </div>
              <p className="text-[11px] text-emerald-800 dark:text-emerald-300 leading-relaxed">
                Lab safety training, faculty endorsement, and refundable deposit guarantee 100% equipment protection.
              </p>
            </div>
          </div>

          {/* Action Link */}
          <Link
            to={`/college/${selectedCollege.id}/equipment`}
            className="w-full py-3 px-4 bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-700 text-white font-bold text-xs sm:text-sm rounded-xl transition-colors flex items-center justify-center gap-2 shadow-xs"
          >
            <span>Browse Available Lab Hardware at {selectedCollege.shortName}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
