import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Equipment, RentalRequest } from '../types';
import { useApp } from '../context/AppContext';
import {
  Calendar,
  AlertCircle,
  CheckCircle2,
  X,
  ShieldCheck,
  ArrowRight,
  Zap
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface RentalRequestModalProps {
  equipment: Equipment | null;
  isOpen: boolean;
  onClose: () => void;
}

export const RentalRequestModal: React.FC<RentalRequestModalProps> = ({
  equipment,
  isOpen,
  onClose,
}) => {
  const navigate = useNavigate();
  const { currentUser, selectedCollege, createRequest, approveRequest } = useApp();

  // Tomorrow's date helper
  const getTomorrowIso = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  };

  const getFutureIso = (daysAhead: number) => {
    const d = new Date();
    d.setDate(d.getDate() + daysAhead);
    return d.toISOString().split('T')[0];
  };

  const [startDate, setStartDate] = useState(getTomorrowIso());
  const [endDate, setEndDate] = useState(getFutureIso(3));
  const [purpose, setPurpose] = useState('');
  const [projectCourse, setProjectCourse] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRequest, setSubmittedRequest] = useState<RentalRequest | null>(null);

  // Reset form when modal opens with new equipment
  useEffect(() => {
    if (isOpen && equipment) {
      const start = getTomorrowIso();
      const end = getFutureIso(Math.min(equipment.maxRentalDays, 3));
      setStartDate(start);
      setEndDate(end);
      setPurpose('');
      setProjectCourse('');
      setErrors({});
      setSubmittedRequest(null);
    }
  }, [isOpen, equipment]);

  if (!isOpen || !equipment) return null;

  // Calculation of duration & fees
  const calcDuration = () => {
    if (!startDate || !endDate) return 1;
    const s = new Date(startDate);
    const e = new Date(endDate);
    const diffTime = e.getTime() - s.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const durationDays = calcDuration();
  const rentalTotal = equipment.rentalPrice * durationDays;
  const securityDeposit = equipment.securityDeposit;
  const totalCost = rentalTotal + securityDeposit;

  const validate = () => {
    const newErrors: { [key: string]: string } = {};

    if (!startDate || !endDate) {
      newErrors.dates = 'Please select a valid rental period.';
    } else if (new Date(endDate) <= new Date(startDate)) {
      newErrors.dates = 'End date must be after the start date.';
    } else if (durationDays > equipment.maxRentalDays) {
      newErrors.dates = `Maximum rental duration for this equipment is ${equipment.maxRentalDays} days.`;
    }

    if (!purpose.trim()) {
      newErrors.purpose = 'Please tell us what you need the equipment for.';
    } else if (purpose.trim().length < 10) {
      newErrors.purpose = 'Please provide a slightly more descriptive purpose (min 10 characters).';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const newReq = createRequest({
        equipmentId: equipment.id,
        equipmentName: equipment.name,
        equipmentImage: equipment.images[0],
        equipmentCategory: equipment.category,
        collegeId: selectedCollege.id,
        collegeName: selectedCollege.name,
        department: equipment.department,
        userId: currentUser.id,
        userName: currentUser.name,
        userEmail: currentUser.email,
        userPhone: currentUser.phone,
        userStudentId: currentUser.studentId,
        userDept: currentUser.department,
        startDate,
        endDate,
        durationDays,
        purpose,
        projectCourse: projectCourse.trim() || 'Independent Project / Lab Research',
        rentalPricePerDay: equipment.rentalPrice,
        rentalTotal,
        securityDeposit,
        totalCost,
      });

      setIsSubmitting(false);
      setSubmittedRequest(newReq);

      // Trigger Confetti
      try {
        confetti({
          particleCount: 75,
          spread: 60,
          origin: { y: 0.6 },
          colors: ['#2563eb', '#10b981', '#6366f1']
        });
      } catch {
        // ignore
      }
    }, 400);
  };

  const handleSimulateInstantApproval = () => {
    if (submittedRequest) {
      approveRequest(submittedRequest.id);
      onClose();
      navigate(`/request/${submittedRequest.id}/pickup`);
    }
  };

  return (
    <div
      id="rental-request-modal-overlay"
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        id="rental-request-modal-card"
        className="relative bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl w-full max-w-xl overflow-hidden animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
                {submittedRequest ? 'Request Submitted' : 'Submit Rental Request'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[280px] sm:max-w-md">
                {equipment.name}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        {submittedRequest ? (
          /* SUCCESS STATE */
          <div className="p-6 sm:p-8 text-center space-y-5">
            <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-xs">
              <CheckCircle2 className="w-7 h-7" />
            </div>

            <div>
              <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider bg-amber-50 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 rounded-md inline-block mb-2 font-mono">
                Status: Pending Lab Approval
              </span>
              <h4 className="text-xl font-bold text-slate-900 dark:text-white">
                Request #{submittedRequest.requestId} Placed
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto mt-2 leading-relaxed">
                Your request has been routed to{' '}
                <strong className="text-slate-900 dark:text-white">{equipment.provider.name}</strong> (
                {equipment.provider.labName}). You will receive an update once approved.
              </p>
            </div>

            {/* Request Summary Box */}
            <div className="bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Rental Period:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200 font-mono">
                  {submittedRequest.startDate} to {submittedRequest.endDate} ({submittedRequest.durationDays} days)
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Total Payable at Pickup:</span>
                <span className="font-bold text-slate-900 dark:text-white font-mono">₹{submittedRequest.totalCost}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Pickup Lab:</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">{equipment.location}</span>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-2.5 pt-2">
              <button
                id="modal-view-requests-btn"
                onClick={() => {
                  onClose();
                  navigate('/requests');
                }}
                className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-semibold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2"
              >
                <span>View in My Requests</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Demo Fast-Track Simulator Button */}
              <button
                id="modal-simulate-approval-btn"
                onClick={handleSimulateInstantApproval}
                className="w-full py-2.5 px-4 bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <Zap className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Simulate Lab Approval & View Pickup Pass (Demo)</span>
              </button>
            </div>
          </div>
        ) : (
          /* FORM STATE */
          <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-5">
            
            {/* Equipment Quick Card */}
            <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-950/60 rounded-2xl border border-slate-200/80 dark:border-slate-800">
              <img
                src={equipment.images[0]}
                alt={equipment.name}
                className="w-14 h-14 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{equipment.name}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{equipment.location}</p>
                <div className="flex items-center gap-3 mt-1 text-[11px] text-slate-600 dark:text-slate-300 font-medium font-mono">
                  <span>Rate: ₹{equipment.rentalPrice}/day</span>
                  <span>Deposit: ₹{equipment.securityDeposit}</span>
                </div>
              </div>
            </div>

            {/* Date Range Selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider font-mono">
                Rental Period <span className="text-rose-500">*</span>
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 block mb-1">Start Date</span>
                  <input
                    id="rental-start-date"
                    type="date"
                    value={startDate}
                    min={getTomorrowIso()}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs sm:text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl focus:border-blue-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 block mb-1">End Date</span>
                  <input
                    id="rental-end-date"
                    type="date"
                    value={endDate}
                    min={startDate || getTomorrowIso()}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs sm:text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl focus:border-blue-600 focus:outline-hidden"
                  />
                </div>
              </div>
              {errors.dates && (
                <p className="text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1 mt-1 font-medium">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.dates}
                </p>
              )}
              <span className="text-[11px] text-slate-400 dark:text-slate-500 block font-mono">
                Max duration allowed: {equipment.maxRentalDays} days
              </span>
            </div>

            {/* Purpose */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider font-mono">
                Purpose of Rental <span className="text-rose-500">*</span>
              </label>
              <textarea
                id="rental-purpose-input"
                rows={3}
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                placeholder="Describe what project or experiment you need this equipment for..."
                className="w-full px-3 py-2 text-xs sm:text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl focus:border-blue-600 focus:outline-hidden placeholder:text-slate-400 dark:placeholder:text-slate-600 resize-none"
              />
              {errors.purpose && (
                <p className="text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1 mt-0.5 font-medium">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.purpose}
                </p>
              )}
            </div>

            {/* Optional Course / Project */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider font-mono">
                Course / Capstone Project (Optional)
              </label>
              <input
                id="rental-course-input"
                type="text"
                value={projectCourse}
                onChange={(e) => setProjectCourse(e.target.value)}
                placeholder="e.g. ECE 409 Final Year Project / Autonomous Club"
                className="w-full px-3 py-2 text-xs sm:text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl focus:border-blue-600 focus:outline-hidden placeholder:text-slate-400 dark:placeholder:text-slate-600"
              />
            </div>

            {/* Cost Breakdown */}
            <div className="bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-2 text-xs">
              <h5 className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider text-[11px] font-mono">
                Estimated Cost Summary
              </h5>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>
                  Rental Fee (₹{equipment.rentalPrice} × {durationDays} {durationDays === 1 ? 'day' : 'days'}):
                </span>
                <span className="font-semibold text-slate-900 dark:text-white font-mono">₹{rentalTotal}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Security Deposit (Refundable upon inspection):</span>
                <span className="font-semibold text-slate-900 dark:text-white font-mono">₹{securityDeposit}</span>
              </div>
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex justify-between text-sm font-bold text-slate-900 dark:text-white">
                <span>Total Amount at Pickup:</span>
                <span className="text-blue-600 dark:text-blue-400 font-mono">₹{totalCost}</span>
              </div>
            </div>

            {/* Student Info Footer */}
            <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 bg-blue-50/50 dark:bg-blue-950/40 p-2.5 rounded-xl border border-blue-100 dark:border-blue-900/60">
              <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
              <span>
                Applying as <strong className="text-slate-800 dark:text-slate-200">{currentUser.name}</strong> ({currentUser.studentId})
              </span>
            </div>

            {/* Submit Action */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                id="rental-submit-btn"
                disabled={isSubmitting}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:opacity-50 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-xs transition-colors"
              >
                {isSubmitting ? 'Submitting Request...' : 'Submit Rental Request'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
