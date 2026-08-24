import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { AdminNavbar } from '../../components/AdminNavbar';
import {
  Package,
  FileText,
  Building2,
  CheckCircle2,
  Clock,
  ArrowRight,
  TrendingUp,
  Activity,
  Plus
} from 'lucide-react';

export const AdminDashboardPage: React.FC = () => {
  const { allEquipment, requests, selectedCollege } = useApp();

  const collegeEquipment = allEquipment.filter((e) => e.collegeId === selectedCollege.id);
  const collegeRequests = requests.filter((r) => r.collegeId === selectedCollege.id);

  const availableCount = collegeEquipment.filter((e) => e.availability === 'AVAILABLE').length;
  const pendingCount = collegeRequests.filter((r) => r.status === 'PENDING').length;
  const approvedCount = collegeRequests.filter((r) => r.status === 'APPROVED').length;
  const completedCount = collegeRequests.filter((r) => r.status === 'COMPLETED').length;

  return (
    <div className="bg-black text-white min-h-screen pb-20">
      <AdminNavbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
        
        {/* Header Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-neutral-800 pb-8">
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-neutral-400 mb-2">
              EQUIPMENT INFRASTRUCTURE MANAGEMENT
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white uppercase font-heading">
              {selectedCollege.name} ({selectedCollege.shortName})
            </h1>
            <p className="text-sm text-neutral-400 mt-2 font-light max-w-2xl">
              Laboratory equipment inventory, student access permission approvals, and campus utilization statistics.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/admin/equipment"
              className="btn-sqsp-primary flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>LIST NEW EQUIPMENT</span>
            </Link>
          </div>
        </div>

        {/* Overview Stat Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 font-mono">
          <div className="bg-neutral-950 border border-neutral-800 p-6 space-y-2">
            <div className="text-[11px] text-neutral-400 uppercase tracking-widest flex items-center justify-between">
              <span>TOTAL ITEMS</span>
              <Package className="w-4 h-4 text-white" />
            </div>
            <div className="text-3xl font-bold text-white font-sans">{collegeEquipment.length}</div>
            <div className="text-[10px] text-neutral-500">Registered inventory</div>
          </div>

          <div className="bg-neutral-950 border border-neutral-800 p-6 space-y-2">
            <div className="text-[11px] text-neutral-400 uppercase tracking-widest flex items-center justify-between">
              <span>AVAILABLE</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-3xl font-bold text-white font-sans">{availableCount}</div>
            <div className="text-[10px] text-neutral-500">Ready for borrowing</div>
          </div>

          <div className="bg-neutral-950 border border-neutral-800 p-6 space-y-2">
            <div className="text-[11px] text-neutral-400 uppercase tracking-widest flex items-center justify-between">
              <span>PENDING</span>
              <Clock className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-3xl font-bold text-amber-400 font-sans">{pendingCount}</div>
            <div className="text-[10px] text-neutral-500">Awaiting approval</div>
          </div>

          <div className="bg-neutral-950 border border-neutral-800 p-6 space-y-2">
            <div className="text-[11px] text-neutral-400 uppercase tracking-widest flex items-center justify-between">
              <span>ACTIVE RENTALS</span>
              <Activity className="w-4 h-4 text-white" />
            </div>
            <div className="text-3xl font-bold text-white font-sans">{approvedCount}</div>
            <div className="text-[10px] text-neutral-500">Currently out on loan</div>
          </div>

          <div className="bg-neutral-950 border border-neutral-800 p-6 space-y-2">
            <div className="text-[11px] text-neutral-400 uppercase tracking-widest flex items-center justify-between">
              <span>COMPLETED</span>
              <TrendingUp className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-3xl font-bold text-white font-sans">{completedCount}</div>
            <div className="text-[10px] text-neutral-500">Returned safely</div>
          </div>
        </div>

        {/* Quick Actions & Recent Requests Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Recent Requests Queue Table */}
          <div className="lg:col-span-2 bg-neutral-950 border border-neutral-800 p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-neutral-900 pb-4">
              <h2 className="text-xl font-bold uppercase tracking-tight font-heading">
                Recent Borrowing Requests
              </h2>
              <Link
                to="/admin/requests"
                className="text-xs font-mono uppercase tracking-wider text-white hover:underline flex items-center gap-1"
              >
                <span>VIEW ALL QUEUE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {collegeRequests.length === 0 ? (
              <div className="text-center py-10 text-neutral-500 font-mono text-xs">
                No recent borrowing requests for {selectedCollege.shortName}.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs font-mono">
                  <thead>
                    <tr className="border-b border-neutral-800 text-neutral-500 uppercase tracking-wider">
                      <th className="py-3 px-2">Student</th>
                      <th className="py-3 px-2">Equipment</th>
                      <th className="py-3 px-2">Dates</th>
                      <th className="py-3 px-2">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-900">
                    {collegeRequests.slice(0, 5).map((req) => (
                      <tr key={req.id} className="hover:bg-neutral-900/50 transition-colors">
                        <td className="py-3 px-2 text-white font-bold">{req.userName || req.studentName}</td>
                        <td className="py-3 px-2 text-neutral-300">{req.equipmentName}</td>
                        <td className="py-3 px-2 text-neutral-400">{req.startDate} → {req.endDate}</td>
                        <td className="py-3 px-2">
                          <span
                            className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                              req.status === 'APPROVED'
                                ? 'bg-white text-black'
                                : req.status === 'PENDING'
                                ? 'bg-neutral-800 text-amber-300'
                                : req.status === 'REJECTED'
                                ? 'bg-neutral-800 text-neutral-500 line-through'
                                : 'bg-neutral-900 text-emerald-400'
                            }`}
                          >
                            {req.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Quick Actions Panel */}
          <div className="bg-neutral-950 border border-neutral-800 p-6 space-y-6">
            <h2 className="text-xl font-bold uppercase tracking-tight font-heading border-b border-neutral-900 pb-4">
              Admin Quick Actions
            </h2>

            <div className="space-y-3 font-mono text-xs">
              <Link
                to="/admin/equipment"
                className="block p-4 border border-neutral-800 hover:border-white transition-all bg-black group"
              >
                <div className="font-bold text-white uppercase group-hover:underline flex items-center justify-between">
                  <span>List New Equipment</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
                <div className="text-[11px] text-neutral-500 mt-1 font-light">
                  Add new laboratory instruments and access policies.
                </div>
              </Link>

              <Link
                to="/admin/requests"
                className="block p-4 border border-neutral-800 hover:border-white transition-all bg-black group"
              >
                <div className="font-bold text-white uppercase group-hover:underline flex items-center justify-between">
                  <span>Review Pending Queue ({pendingCount})</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
                <div className="text-[11px] text-neutral-500 mt-1 font-light">
                  Approve student passes or specify rejection reasons.
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
