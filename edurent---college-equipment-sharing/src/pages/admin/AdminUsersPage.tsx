import React from 'react';
import { useApp } from '../../context/AppContext';
import { AdminNavbar } from '../../components/AdminNavbar';
import { Users, Shield, CheckCircle2, UserX } from 'lucide-react';

export const AdminUsersPage: React.FC = () => {
  const { selectedCollege, currentUser } = useApp();

  const demoUsers = [
    { id: '1', name: 'Aditya Verma', email: 'student@srmist.edu.in', role: 'STUDENT', college: 'SRM IST', studentId: 'RA2111003010452', status: 'ACTIVE' },
    { id: '2', name: 'Priya Sundaram', email: 'priya@vit.ac.in', role: 'STUDENT', college: 'VIT Vellore', studentId: '21BME0312', status: 'ACTIVE' },
    { id: '3', name: 'Dr. S. K. Raman', email: 'labadmin@srmist.edu.in', role: 'LAB_MANAGER', college: 'SRM IST', studentId: 'EMP-SRM-8890', status: 'ACTIVE' },
    { id: '4', name: 'Dr. Meenakshi Ramanathan', email: 'admin@srmist.edu.in', role: 'COLLEGE_ADMIN', college: 'SRM IST', studentId: 'ADM-SRM-001', status: 'ACTIVE' },
    { id: '5', name: 'Platform Director', email: 'superadmin@edurent.edu', role: 'SUPER_ADMIN', college: 'SRM IST', studentId: 'SUPER-001', status: 'ACTIVE' }
  ];

  return (
    <div className="bg-black text-white min-h-screen pb-20">
      <AdminNavbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-neutral-800 pb-6">
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-neutral-400 mb-1">
              PLATFORM USER DIRECTORY
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white uppercase font-heading">
              Registered Accounts ({demoUsers.length})
            </h1>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-neutral-950 border border-neutral-800 overflow-hidden font-mono text-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-neutral-800 text-neutral-500 uppercase tracking-wider bg-black">
                  <th className="py-4 px-4">User Name</th>
                  <th className="py-4 px-4">Email</th>
                  <th className="py-4 px-4">Assigned Role</th>
                  <th className="py-4 px-4">Institution</th>
                  <th className="py-4 px-4">Student/Employee ID</th>
                  <th className="py-4 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-900">
                {demoUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-neutral-900/60 transition-colors">
                    <td className="py-4 px-4 font-bold text-white">{u.name}</td>
                    <td className="py-4 px-4 text-neutral-400">{u.email}</td>
                    <td className="py-4 px-4">
                      <span
                        className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                          u.role === 'SUPER_ADMIN'
                            ? 'bg-white text-black font-extrabold'
                            : u.role === 'COLLEGE_ADMIN' || u.role === 'LAB_MANAGER'
                            ? 'border border-white/40 text-white'
                            : 'bg-neutral-900 text-neutral-400'
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-neutral-300">{u.college}</td>
                    <td className="py-4 px-4 text-neutral-400">{u.studentId}</td>
                    <td className="py-4 px-4">
                      <span className="px-2 py-0.5 bg-white text-black font-bold uppercase text-[10px]">
                        {u.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
