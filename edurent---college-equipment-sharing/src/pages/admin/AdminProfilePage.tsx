import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AdminNavbar } from '../../components/AdminNavbar';
import { User, ShieldCheck, Mail, Building2, Phone } from 'lucide-react';

export const AdminProfilePage: React.FC = () => {
  const { currentUser, selectedCollege, showToast } = useApp();

  const [name, setName] = useState(currentUser?.name || 'Dr. S. K. Raman');
  const [email, setEmail] = useState(currentUser?.email || 'labadmin@srmist.edu.in');
  const [phone, setPhone] = useState('+91 94440 12345');
  const [department, setDepartment] = useState('Electrical Engineering Central Lab');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('success', 'Profile Updated', 'Lab Administrator settings saved successfully.');
  };

  return (
    <div className="bg-black text-white min-h-screen pb-20">
      <AdminNavbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        
        {/* Header */}
        <div className="border-b border-neutral-800 pb-6">
          <div className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-neutral-400 mb-1">
            LABORATORY ADMINISTRATOR SETTINGS
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white uppercase font-heading">
            Admin Profile & Credentials
          </h1>
        </div>

        {/* Profile Card */}
        <div className="bg-neutral-950 border border-neutral-800 p-6 sm:p-8 space-y-6 font-mono text-xs">
          <div className="flex items-center gap-4 border-b border-neutral-900 pb-6">
            <div className="w-16 h-16 bg-white text-black font-black text-2xl flex items-center justify-center font-heading uppercase">
              {name.charAt(0)}
            </div>
            <div>
              <div className="text-lg font-bold text-white uppercase font-heading">{name}</div>
              <div className="text-neutral-400">{currentUser?.role || 'LAB_MANAGER'} • {selectedCollege.shortName}</div>
              <div className="text-[11px] text-neutral-500 mt-0.5">{department}</div>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-neutral-400 uppercase mb-1">Full Name *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-black border border-neutral-800 px-3 py-2.5 text-white focus:outline-none focus:border-white"
                />
              </div>

              <div>
                <label className="block text-neutral-400 uppercase mb-1">Official Email *</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-black border border-neutral-800 px-3 py-2.5 text-white focus:outline-none focus:border-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-neutral-400 uppercase mb-1">Phone Number</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-black border border-neutral-800 px-3 py-2.5 text-white focus:outline-none focus:border-white"
                />
              </div>

              <div>
                <label className="block text-neutral-400 uppercase mb-1">Assigned Campus (Fixed)</label>
                <input
                  type="text"
                  disabled
                  value={selectedCollege.name}
                  className="w-full bg-neutral-900 border border-neutral-800 px-3 py-2.5 text-neutral-500 cursor-not-allowed"
                />
              </div>
            </div>

            <div>
              <label className="block text-neutral-400 uppercase mb-1">Department / Lab Name</label>
              <input
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full bg-black border border-neutral-800 px-3 py-2.5 text-white focus:outline-none focus:border-white"
              />
            </div>

            <div className="pt-4 border-t border-neutral-900 flex justify-end">
              <button
                type="submit"
                className="btn-sqsp-primary"
              >
                SAVE PROFILE SETTINGS
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
