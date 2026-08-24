import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { RentalRequest } from '../types';
import { StatusBadge } from './StatusBadge';
import { useApp } from '../context/AppContext';
import {
  Calendar,
  Building2,
  FileText,
  AlertCircle,
  ArrowRight,
  CheckCircle,
  XCircle,
  Trash2,
  Zap,
  QrCode
} from 'lucide-react';

interface RequestCardProps {
  request: RentalRequest;
}

export const RequestCard: React.FC<RequestCardProps> = ({ request }) => {
  const { approveRequest, rejectRequest, completeRequest, cancelRequest } = useApp();

  const isApproved = request.status === 'APPROVED';
  const isPending = request.status === 'PENDING';
  const isRejected = request.status === 'REJECTED';
  const isCompleted = request.status === 'COMPLETED';

  return (
    <div
      id={`request-card-${request.id}`}
      className="bg-neutral-950 text-white border border-neutral-800 transition-all duration-200 overflow-hidden font-mono"
    >
      {/* Top Meta Bar */}
      <div className="bg-black px-4 sm:px-6 py-3 border-b border-neutral-800 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-3">
          <span className="font-bold text-white uppercase tracking-wider">
            #{request.requestId}
          </span>
          <span className="text-neutral-600">•</span>
          <span className="text-neutral-400">
            {new Date(request.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
          </span>
        </div>
        <span className={`px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
          isApproved ? 'bg-white text-black' : isPending ? 'bg-neutral-800 text-amber-300' : isRejected ? 'bg-neutral-800 text-neutral-500 line-through' : 'bg-neutral-900 text-emerald-400'
        }`}>
          {request.status}
        </span>
      </div>

      {/* Main Card Content */}
      <div className="p-4 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row items-start gap-4">
          {/* Equipment Image Thumbnail */}
          <img
            src={request.equipmentImage || 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80'}
            alt={request.equipmentName}
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80';
            }}
            className="w-20 h-20 sm:w-24 sm:h-24 object-cover border border-neutral-800 shrink-0"
          />

          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-[10px]">
              <span className="px-2 py-0.5 border border-neutral-800 bg-black text-neutral-300 uppercase font-bold">
                {request.equipmentCategory}
              </span>
              <span className="text-neutral-400 truncate">
                {request.collegeName}
              </span>
            </div>

            <Link
              to={`/equipment/${request.equipmentId}`}
              className="text-base font-bold text-white hover:underline uppercase font-heading truncate block"
            >
              {request.equipmentName}
            </Link>

            {/* Purpose */}
            <p className="text-xs text-neutral-400 font-light line-clamp-2">
              <span className="text-neutral-500 uppercase text-[10px]">Project Purpose:</span> {request.purpose}
            </p>
          </div>

          {/* Price Box */}
          <div className="sm:text-right shrink-0 bg-black border border-neutral-900 p-3 sm:p-0 sm:border-0 rounded-none w-full sm:w-auto flex sm:flex-col justify-between items-center sm:items-end">
            <span className="text-[10px] text-neutral-400 uppercase">Total Deposit & Fee:</span>
            <span className="text-lg font-bold text-white font-sans">₹{request.totalCost}</span>
            <span className="text-[10px] text-neutral-500">
              ₹{request.rentalPricePerDay}/day + ₹{request.securityDeposit} dep.
            </span>
          </div>
        </div>

        {/* Schedule & Location Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 p-3.5 bg-black border border-neutral-900 text-xs text-neutral-300">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-white shrink-0" />
            <div>
              <span className="text-neutral-500 block text-[10px] uppercase">Duration</span>
              <span className="font-semibold text-white">
                {request.startDate} to {request.endDate} ({request.durationDays} {request.durationDays === 1 ? 'day' : 'days'})
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-white shrink-0" />
            <div className="truncate">
              <span className="text-neutral-500 block text-[10px] uppercase">Department</span>
              <span className="font-semibold text-white truncate block">
                {request.department}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-white shrink-0" />
            <div className="truncate">
              <span className="text-neutral-500 block text-[10px] uppercase">Course / Project</span>
              <span className="font-semibold text-white truncate block">
                {request.projectCourse || 'Academic Capstone'}
              </span>
            </div>
          </div>
        </div>

        {/* PENDING STATE: Information Banner */}
        {isPending && (
          <div className="bg-black border border-neutral-800 p-4 flex items-center gap-3 text-xs text-amber-300">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <div className="space-y-0.5">
              <span className="font-bold text-white block uppercase">
                Waiting for Laboratory Administrator Approval
              </span>
              <p className="text-neutral-400 font-light">
                Pickup details and authorization pass will become available immediately upon faculty approval.
              </p>
            </div>
          </div>
        )}

        {/* APPROVED STATE: Pickup Info Banner */}
        {isApproved && request.pickupDetails && (
          <div className="bg-black border border-white/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <h5 className="text-xs font-bold text-white uppercase tracking-wider">
                  Pickup Pass Active at Campus Lab
                </h5>
              </div>
              <p className="text-xs text-neutral-300">
                Location: <strong className="font-semibold text-white">{request.pickupDetails.location}</strong> ({request.pickupDetails.building}, {request.pickupDetails.room})
              </p>
              <p className="text-xs text-neutral-400">
                Pickup Window: <strong className="font-semibold text-white">{request.pickupDetails.date}</strong> during {request.pickupDetails.window}
              </p>
            </div>

            <Link
              to={`/request/${request.id}/pickup`}
              id={`view-pickup-btn-${request.id}`}
              className="btn-sqsp-primary flex items-center gap-2 text-xs font-bold shrink-0"
            >
              <QrCode className="w-4 h-4" />
              <span>VIEW DIGITAL PICKUP PASS</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {/* REJECTED STATE: Reason Display */}
        {isRejected && request.rejectionReason && (
          <div className="bg-black border border-neutral-800 p-3.5 text-xs text-neutral-300 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-white uppercase">
              <AlertCircle className="w-4 h-4 text-neutral-400 shrink-0" />
              <span>Lab Feedback & Reason:</span>
            </div>
            <p className="leading-relaxed text-neutral-400 font-light">
              {request.rejectionReason}
            </p>
          </div>
        )}

        {/* COMPLETED STATE: Summary */}
        {isCompleted && (
          <div className="bg-black border border-neutral-900 p-3 text-xs text-neutral-400 flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-medium text-white">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              Equipment inspected and returned successfully.
            </span>
            <span className="text-neutral-500 uppercase text-[10px]">Archived</span>
          </div>
        )}

        {/* TOOLBAR */}
        <div className="pt-2 border-t border-neutral-900 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold text-neutral-500 tracking-wider">
              Quick Controls:
            </span>
            {isPending && (
              <>
                <button
                  onClick={() => approveRequest(request.id)}
                  className="px-2.5 py-1 bg-white text-black font-bold uppercase text-[10px] hover:bg-neutral-200"
                  title="Simulate approval"
                >
                  <Zap className="w-3 h-3 inline mr-1" /> Approve
                </button>
                <button
                  onClick={() => rejectRequest(request.id)}
                  className="px-2.5 py-1 border border-neutral-800 text-white font-bold uppercase text-[10px] hover:bg-neutral-900"
                  title="Simulate rejection"
                >
                  <XCircle className="w-3 h-3 inline mr-1" /> Reject
                </button>
              </>
            )}
            {isApproved && (
              <button
                onClick={() => completeRequest(request.id)}
                className="px-2.5 py-1 border border-neutral-800 text-white font-bold uppercase text-[10px] hover:bg-neutral-900"
                title="Mark return complete"
              >
                Mark Returned
              </button>
            )}
          </div>

          {/* Cancel Option */}
          <button
            onClick={() => cancelRequest(request.id)}
            className="text-neutral-500 hover:text-white transition-colors flex items-center gap-1 text-[10px] uppercase font-bold"
            title="Cancel and remove request"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Cancel</span>
          </button>
        </div>
      </div>
    </div>
  );
};
