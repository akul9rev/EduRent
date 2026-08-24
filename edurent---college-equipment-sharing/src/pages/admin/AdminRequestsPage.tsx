import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AdminNavbar } from '../../components/AdminNavbar';
import { RentalRequest } from '../../types';
import {
  FileText,
  CheckCircle2,
  XCircle,
  Clock,
  RotateCcw,
  User,
  Building2,
  Calendar
} from 'lucide-react';

export const AdminRequestsPage: React.FC = () => {
  const { requests, selectedCollege, approveRequest, rejectRequest, showToast } = useApp();

  const collegeRequests = requests.filter((r) => r.collegeId === selectedCollege.id);

  const [activeTab, setActiveTab] = useState<'PENDING' | 'APPROVED' | 'REJECTED' | 'COMPLETED'>('PENDING');
  const [selectedRequest, setSelectedRequest] = useState<RentalRequest | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);

  const filteredRequests = collegeRequests.filter((r) => r.status === activeTab);

  const handleApprove = (req: RentalRequest) => {
    approveRequest(req.id);
    showToast('success', 'Request Approved', `Digital pickup pass generated for ${req.studentName}.`);
  };

  const handleRejectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRequest || !rejectionReason.trim()) {
      showToast('error', 'Reason Required', 'Please provide a valid rejection reason.');
      return;
    }

    rejectRequest(selectedRequest.id, rejectionReason.trim());
    showToast('info', 'Request Rejected', `Student ${selectedRequest.studentName} notified.`);
    setIsRejectModalOpen(false);
    setSelectedRequest(null);
    setRejectionReason('');
  };

  return (
    <div className="bg-black text-white min-h-screen pb-20">
      <AdminNavbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-neutral-800 pb-6">
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-neutral-400 mb-1">
              PERMISSION QUEUE MANAGEMENT
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white uppercase font-heading">
              Student Borrowing Requests ({collegeRequests.length})
            </h1>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 border-b border-neutral-800 pb-4 font-mono text-xs overflow-x-auto">
          {(['PENDING', 'APPROVED', 'REJECTED', 'COMPLETED'] as const).map((tab) => {
            const count = collegeRequests.filter((r) => r.status === tab).length;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  activeTab === tab
                    ? 'bg-white text-black'
                    : 'bg-neutral-950 border border-neutral-800 text-neutral-400 hover:text-white'
                }`}
              >
                {tab} ({count})
              </button>
            );
          })}
        </div>

        {/* Request Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredRequests.length === 0 ? (
            <div className="col-span-2 text-center py-16 bg-neutral-950 border border-neutral-800 text-neutral-500 font-mono text-xs">
              No requests found in '{activeTab}' queue for {selectedCollege.shortName}.
            </div>
          ) : (
            filteredRequests.map((req) => (
              <div key={req.id} className="bg-neutral-950 border border-neutral-800 p-6 space-y-5 flex flex-col justify-between font-mono">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-neutral-900 pb-3">
                    <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                      <User className="w-4 h-4 text-neutral-400" />
                      <span>{req.userName || req.studentName} ({req.collegeName || req.studentCollege})</span>
                    </span>
                    <span className="text-[10px] bg-white text-black px-2 py-0.5 font-bold uppercase">
                      {req.status}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="text-sm font-bold text-white uppercase font-heading">{req.equipmentName}</div>
                    <div className="text-xs text-neutral-400 flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{req.startDate} to {req.endDate}</span>
                    </div>
                  </div>

                  <div className="p-3 bg-black border border-neutral-900 text-xs text-neutral-300">
                    <span className="text-neutral-500 block uppercase text-[10px]">Project Purpose:</span>
                    <p className="mt-0.5 font-light">{req.purpose}</p>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-2">
                    <span className="text-neutral-400">Total Deposit & Rental Fee:</span>
                    <span className="text-white font-bold font-sans text-sm">₹{req.totalCost}</span>
                  </div>
                </div>

                {/* Manager Action Buttons */}
                {req.status === 'PENDING' && (
                  <div className="flex items-center gap-3 pt-4 border-t border-neutral-900">
                    <button
                      onClick={() => handleApprove(req)}
                      className="flex-1 py-2.5 bg-white text-black font-bold uppercase text-xs hover:bg-neutral-200"
                    >
                      APPROVE & ISSUE PASS
                    </button>
                    <button
                      onClick={() => {
                        setSelectedRequest(req);
                        setIsRejectModalOpen(true);
                      }}
                      className="flex-1 py-2.5 border border-white/30 text-white font-bold uppercase text-xs hover:bg-neutral-900"
                    >
                      REJECT REQUEST
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Reject Modal */}
      {isRejectModalOpen && selectedRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs font-mono">
          <div className="bg-neutral-950 border border-neutral-800 text-white w-full max-w-md p-6 space-y-6">
            <h2 className="text-xl font-bold uppercase font-heading border-b border-neutral-900 pb-3">
              Reject Borrowing Request
            </h2>

            <form onSubmit={handleRejectSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-neutral-400 uppercase mb-1">Rejection Reason *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="e.g. Equipment required for internal laboratory session during your requested period."
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  className="w-full bg-black border border-neutral-800 p-3 text-white focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsRejectModalOpen(false)}
                  className="px-4 py-2 border border-neutral-800 text-white uppercase"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-white text-black font-bold uppercase"
                >
                  SUBMIT REJECTION
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
