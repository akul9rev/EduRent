import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  LayoutDashboard,
  Package,
  FileText,
  ShieldCheck
} from 'lucide-react';

export const AdminNavbar: React.FC = () => {
  const location = useLocation();
  const { selectedCollege, currentUser } = useApp();

  const navItems = [
    { label: 'OVERVIEW', path: '/admin', icon: LayoutDashboard },
    { label: 'EQUIPMENT', path: '/admin/equipment', icon: Package },
    { label: 'REQUEST QUEUE', path: '/admin/requests', icon: FileText }
  ];

  return (
    <div className="bg-neutral-950 border-b border-neutral-800 text-white py-4 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4 font-mono">
        
        {/* Active College Badge */}
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 bg-white text-black font-bold text-xs uppercase tracking-widest">
            {currentUser?.role || 'LAB_MANAGER'}
          </span>
          <span className="text-xs text-neutral-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-white" />
            <span>PORTAL LOCKED: {selectedCollege.shortName}</span>
          </span>
        </div>

        {/* Admin Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-white text-black font-extrabold'
                    : 'text-neutral-400 hover:text-white hover:bg-neutral-900 border border-neutral-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};
