import React, { useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { PickupPass } from '../components/PickupPass';
import {
  MapPin,
  Clock,
  Building2,
  ShieldCheck,
  CheckCircle2,
  ArrowLeft,
  Phone,
  Mail,
  User,
  PackageCheck
} from 'lucide-react';

export const PickupDetailsPage: React.FC = () => {
  const { requestId } = useParams<{ requestId: string }>();
  const navigate = useNavigate();
  const { requests } = useApp();

  const request = useMemo(() => {
    if (!requestId) return undefined;
    return requests.find((r) => r.id === requestId || r.requestId === requestId);
  }, [requestId, requests]);

  if (!request) {
    return (
      <div className="min-h-screen bg-black text-white font-mono max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold uppercase font-heading">Request Not Found</h2>
        <p className="text-xs text-neutral-400 font-light">
          The specified rental request could not be located in your history.
        </p>
        <Link
          to="/requests"
          className="btn-sqsp-primary inline-flex items-center gap-2 text-xs font-bold"
        >
          Return to My Requests
        </Link>
      </div>
    );
  }

  // Security Gate: Pickup details are STRICTLY hidden before laboratory approval
  if (request.status !== 'APPROVED') {
    return (
      <div className="min-h-screen bg-black text-white font-mono max-w-3xl mx-auto px-4 py-16 sm:py-24 text-center space-y-6">
        <div className="w-16 h-16 bg-neutral-950 border border-neutral-800 text-white flex items-center justify-center mx-auto">
          <ShieldCheck className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="px-3 py-1 bg-neutral-900 border border-neutral-800 text-amber-300 text-xs font-mono font-bold uppercase tracking-wider">
            Status: {request.status}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold uppercase font-heading text-white tracking-tight">
            Pickup Details Locked
          </h2>
          <p className="text-xs text-neutral-400 font-light max-w-md mx-auto leading-relaxed">
            Pickup details will become available after approval from the laboratory administrator.
          </p>
        </div>

        <div className="p-4 bg-neutral-950 border border-neutral-800 text-xs text-neutral-400 max-w-md mx-auto space-y-1">
          <p className="font-bold text-white font-mono uppercase">
            Request #{request.requestId} • {request.equipmentName}
          </p>
          <p>
            Submitted on {new Date(request.createdAt).toLocaleDateString()} for {request.collegeName}.
          </p>
        </div>

        <div className="pt-2">
          <Link
            to="/requests"
            className="btn-sqsp-primary inline-flex items-center gap-2 text-xs font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to My Requests</span>
          </Link>
        </div>
      </div>
    );
  }

  const pickup = request.pickupDetails;

  return (
    <div className="min-h-screen bg-black text-white font-mono px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Top Breadcrumb & Return Link */}
        <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
          <Link
            to="/requests"
            className="inline-flex items-center gap-2 text-xs font-bold text-neutral-400 hover:text-white uppercase tracking-wider"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Requests</span>
          </Link>

          <span className="text-xs font-mono font-bold text-white uppercase">
            #{request.requestId}
          </span>
        </div>

        {/* Page Header */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-neutral-400 uppercase tracking-[0.2em]">
            <CheckCircle2 className="w-4 h-4 text-white" />
            <span>LABORATORY CLEARANCE APPROVED</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold uppercase font-heading text-white">
            Equipment Pickup Pass & Instructions
          </h1>
          <p className="text-xs text-neutral-400 font-light max-w-2xl leading-relaxed">
            Present this verified digital pass at the laboratory counter during your authorized pickup window to receive the hardware.
          </p>
        </div>

        {/* Main Grid: Left Digital Pass + Right Location & Checklist */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Digital Pass (5 cols) */}
          <div className="lg:col-span-5 sticky top-24 space-y-4">
            <PickupPass request={request} />

            <div className="bg-neutral-950 border border-neutral-800 p-4 text-xs text-neutral-300 space-y-2">
              <h5 className="font-bold uppercase tracking-wider text-white flex items-center gap-1.5 font-mono">
                <ShieldCheck className="w-4 h-4 text-white" /> Physical Identification Note
              </h5>
              <p className="leading-relaxed text-neutral-400 font-light">
                Lab assistants will verify your physical student ID card (<span className="font-mono text-white">{request.userStudentId}</span>) against this digital pass before handing over the equipment case.
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN: Location, Directions, Return Checklist (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Detailed Lab Location Box */}
            <div className="bg-neutral-950 border border-neutral-800 p-6 space-y-5">
              <div className="flex items-center gap-2 border-b border-neutral-800 pb-3">
                <Building2 className="w-5 h-5 text-white" />
                <h3 className="text-base font-bold uppercase font-heading text-white">
                  Pickup Location & Department Bay
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="bg-black p-4 border border-neutral-800 space-y-1">
                  <span className="text-neutral-500 font-bold uppercase block text-[10px]">Campus & Department</span>
                  <span className="font-bold text-white text-sm block uppercase">
                    {request.collegeName}
                  </span>
                  <span className="text-neutral-400 block">{request.department}</span>
                </div>

                <div className="bg-black p-4 border border-neutral-800 space-y-1">
                  <span className="text-neutral-500 font-bold uppercase block text-[10px]">Building & Room</span>
                  <span className="font-bold text-white text-sm block uppercase">
                    {pickup?.building || 'Main Engineering Block'}
                  </span>
                  <span className="text-white font-bold block uppercase">
                    {pickup?.room || 'Lab Counter Bay 3'}
                  </span>
                </div>
              </div>

              {/* Directions & Landmark */}
              {pickup?.directions && (
                <div className="space-y-1.5 text-xs text-neutral-300 bg-black p-4 border border-neutral-800">
                  <span className="font-bold text-white flex items-center gap-1.5 uppercase">
                    <MapPin className="w-3.5 h-3.5 text-white" /> Navigation Directions:
                  </span>
                  <p className="leading-relaxed text-neutral-400 font-light">
                    {pickup.directions}
                  </p>
                </div>
              )}

              {/* Pickup Window */}
              <div className="flex items-start gap-3 p-4 bg-black border border-white text-xs">
                <Clock className="w-5 h-5 text-white shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="font-bold text-white block uppercase tracking-wider">
                    Authorized Pickup Schedule:
                  </span>
                  <span className="text-white block font-bold">
                    {pickup?.date || request.startDate} • {pickup?.window || '2:00 PM – 5:00 PM'}
                  </span>
                  <span className="text-neutral-400 text-[11px] block font-light">
                    Please arrive during this window to complete the sign-out ledger.
                  </span>
                </div>
              </div>
            </div>

            {/* Lab In-Charge Contact Card */}
            {pickup?.contactPerson && (
              <div className="bg-neutral-950 border border-neutral-800 p-6 space-y-4">
                <h3 className="text-sm font-bold uppercase font-heading text-white flex items-center gap-2">
                  <User className="w-4 h-4 text-white" />
                  Laboratory Coordinator Contact
                </h3>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-3.5 bg-black border border-neutral-800 text-xs">
                  <div className="space-y-0.5">
                    <span className="font-bold text-white block uppercase">{pickup.contactPerson}</span>
                    <span className="text-neutral-400 block font-light">{pickup.contactRole}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-neutral-300">
                    {pickup.contactEmail && (
                      <span className="flex items-center gap-1">
                        <Mail className="w-3.5 h-3.5 text-neutral-400" /> {pickup.contactEmail}
                      </span>
                    )}
                    {pickup.contactPhone && (
                      <span className="flex items-center gap-1 font-mono">
                        <Phone className="w-3.5 h-3.5 text-neutral-400" /> {pickup.contactPhone}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Return Protocol & Inspection Checklist */}
            <div className="bg-neutral-950 border border-neutral-800 p-6 space-y-4">
              <div className="flex items-center gap-2 border-b border-neutral-800 pb-3">
                <PackageCheck className="w-5 h-5 text-white" />
                <h3 className="text-base font-bold uppercase font-heading text-white">
                  Equipment Return Protocol & Inspection Checklist
                </h3>
              </div>

              <p className="text-xs text-neutral-400 font-light leading-relaxed">
                Your security deposit of <strong className="text-white font-bold">₹{request.securityDeposit}</strong> will be refunded immediately upon return inspection. Ensure all items are verified:
              </p>

              <ul className="space-y-2.5 text-xs text-neutral-300">
                <li className="flex items-start gap-2.5 p-3 bg-black border border-neutral-800">
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white uppercase block">Complete Cable & Probe Assembly:</span>
                    <span className="text-neutral-400 font-light">Return all original power adapters, BNC cables, oscilloscope probes, and protective caps.</span>
                  </div>
                </li>

                <li className="flex items-start gap-2.5 p-3 bg-black border border-neutral-800">
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white uppercase block">Cleaning & Storage Box:</span>
                    <span className="text-neutral-400 font-light">Pack the hardware securely into its designated hard carrying case or anti-static sleeve.</span>
                  </div>
                </li>

                <li className="flex items-start gap-2.5 p-3 bg-black border border-neutral-800">
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white uppercase block">On-Time Return:</span>
                    <span className="text-neutral-400 font-light">Return by <span className="font-mono text-white font-bold">{request.endDate}</span> at 5:00 PM to prevent late fees or holding penalties.</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
