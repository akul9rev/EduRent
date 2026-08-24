import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { RequestCard } from '../components/RequestCard';
import { EmptyState } from '../components/EmptyState';
import {
  FileText,
  Search,
  PlusCircle
} from 'lucide-react';

type TabType = 'ALL' | 'PENDING' | 'APPROVED' | 'COMPLETED' | 'REJECTED';

export const MyRequestsPage: React.FC = () => {
  const { requests, selectedCollege } = useApp();
  const [activeTab, setActiveTab] = useState<TabType>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Counts for tabs
  const counts = useMemo(() => {
    return {
      ALL: requests.length,
      PENDING: requests.filter((r) => r.status === 'PENDING').length,
      APPROVED: requests.filter((r) => r.status === 'APPROVED').length,
      COMPLETED: requests.filter((r) => r.status === 'COMPLETED').length,
      REJECTED: requests.filter((r) => r.status === 'REJECTED').length,
    };
  }, [requests]);

  // Filter by Tab and Search
  const filteredRequests = useMemo(() => {
    let list = [...requests];

    if (activeTab !== 'ALL') {
      list = list.filter((r) => r.status === activeTab);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (r) =>
          r.equipmentName.toLowerCase().includes(q) ||
          r.requestId.toLowerCase().includes(q) ||
          r.purpose.toLowerCase().includes(q) ||
          r.collegeName.toLowerCase().includes(q)
      );
    }

    // Sort newest first
    list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return list;
  }, [requests, activeTab, searchQuery]);

  return (
    <div className="min-h-screen bg-black text-white font-mono px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-800 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-neutral-400 uppercase tracking-[0.2em] mb-1">
              <FileText className="w-4 h-4 text-white" />
              <span>RENTAL MANAGEMENT PORTAL</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold uppercase font-heading text-white">
              My Rental Requests
            </h1>
            <p className="text-xs text-neutral-400 font-light mt-1">
              Track approvals, pickup windows, digital passes, and return schedules for borrowed hardware.
            </p>
          </div>

          <Link
            to={`/college/${selectedCollege.id}/equipment`}
            id="requests-new-browse-btn"
            className="btn-sqsp-primary flex items-center justify-center gap-2 text-xs font-bold shrink-0"
          >
            <PlusCircle className="w-4 h-4" />
            <span>BORROW MORE EQUIPMENT</span>
          </Link>
        </div>

        {/* Tabs & Search Bar Row */}
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-800 pb-4">
            
            {/* Navigation Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar text-xs font-bold uppercase tracking-wider">
              {[
                { id: 'ALL' as TabType, label: 'All Requests', count: counts.ALL },
                { id: 'PENDING' as TabType, label: 'Pending', count: counts.PENDING },
                { id: 'APPROVED' as TabType, label: 'Approved & Pickup', count: counts.APPROVED },
                { id: 'COMPLETED' as TabType, label: 'Completed', count: counts.COMPLETED },
                { id: 'REJECTED' as TabType, label: 'Declined', count: counts.REJECTED },
              ].map((tab) => (
                <button
                  key={tab.id}
                  id={`requests-tab-${tab.id.toLowerCase()}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 border transition-all whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-white text-black border-white font-extrabold'
                      : 'bg-neutral-950 text-neutral-400 border-neutral-800 hover:border-neutral-700 hover:text-white'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`px-2 py-0.5 text-[10px] ${
                      activeTab === tab.id
                        ? 'bg-black text-white'
                        : 'bg-neutral-900 text-neutral-300'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Quick Search */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="SEARCH EQUIPMENT, ID..."
                className="w-full pl-9 pr-4 py-2 bg-neutral-950 border border-neutral-800 text-white placeholder:text-neutral-500 text-xs focus:border-white focus:outline-hidden font-mono uppercase"
              />
            </div>
          </div>
        </div>

        {/* Requests List */}
        {filteredRequests.length === 0 ? (
          <EmptyState
            icon={FileText}
            title={
              searchQuery
                ? `NO REQUESTS MATCH "${searchQuery}"`
                : activeTab === 'ALL'
                ? 'NO RENTAL REQUESTS SUBMITTED YET'
                : `NO ${activeTab.toUpperCase()} REQUESTS`
            }
            description={
              activeTab === 'ALL'
                ? 'Explore laboratory instruments at your campus and submit your first rental request.'
                : 'Requests will appear here when their status updates.'
            }
            actionLabel={activeTab === 'ALL' ? 'BROWSE CAMPUS EQUIPMENT' : 'VIEW ALL REQUESTS'}
            onAction={
              activeTab === 'ALL'
                ? undefined
                : () => {
                    setActiveTab('ALL');
                    setSearchQuery('');
                  }
            }
          />
        ) : (
          <div className="space-y-4">
            {filteredRequests.map((req) => (
              <RequestCard key={req.id} request={req} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
