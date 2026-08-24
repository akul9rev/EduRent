import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { mockUsers } from '../data/users';
import { mockEquipment } from '../data/equipment';
import { EquipmentCard } from '../components/EquipmentCard';
import {
  User,
  GraduationCap,
  Mail,
  Phone,
  Bookmark,
  ArrowRight,
  Edit2,
  Save
} from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const {
    currentUser,
    setCurrentUser,
    savedEquipmentIds,
    requests,
    selectedCollege,
    showToast
  } = useApp();

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);
  const [phone, setPhone] = useState(currentUser.phone);
  const [studentId, setStudentId] = useState(currentUser.studentId);
  const [department, setDepartment] = useState(currentUser.department);
  const [year, setYear] = useState(currentUser.year);

  // Saved equipment items
  const savedEquipment = mockEquipment.filter((e) =>
    savedEquipmentIds.includes(e.id)
  );

  // Statistics calculation
  const totalRequests = requests.length;
  const activeRequests = requests.filter((r) => r.status === 'APPROVED' || r.status === 'PENDING').length;
  const completedRequests = requests.filter((r) => r.status === 'COMPLETED').length;
  const totalDepositHeld = requests
    .filter((r) => r.status === 'APPROVED')
    .reduce((sum, r) => sum + r.securityDeposit, 0);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentUser({
      ...currentUser,
      name,
      email,
      phone,
      studentId,
      department,
      year,
    });
    setIsEditing(false);
    showToast('success', 'Profile Updated', 'Your student details were saved successfully.');
  };

  const handleSwitchUser = (user: (typeof mockUsers)[0]) => {
    setCurrentUser(user);
    setName(user.name);
    setEmail(user.email);
    setPhone(user.phone);
    setStudentId(user.studentId);
    setDepartment(user.department);
    setYear(user.year);
    setIsEditing(false);
    showToast('info', 'Demo Profile Switched', `Logged in as ${user.name}`);
  };

  return (
    <div className="bg-black text-white min-h-screen pb-20 font-mono">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
        
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-800 pb-6">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400 mb-1">
              VERIFIED STUDENT ACCOUNT
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white uppercase font-heading">
              Student Profile & Campus Credentials
            </h1>
          </div>

          {/* Demo Switcher Pill */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-neutral-400">Switch Profile:</span>
            <div className="flex items-center gap-1">
              {mockUsers.map((u) => (
                <button
                  key={u.id}
                  onClick={() => handleSwitchUser(u)}
                  className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
                    currentUser.id === u.id
                      ? 'bg-white text-black'
                      : 'bg-neutral-950 border border-neutral-800 text-neutral-400 hover:text-white'
                  }`}
                >
                  {u.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Profile Overview Card & Quick Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Digital Student ID Card (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-neutral-950 text-white p-6 sm:p-7 border border-neutral-800 relative space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-neutral-900 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 bg-white text-black font-black flex items-center justify-center font-heading text-sm uppercase">
                    ID
                  </div>
                  <span className="font-bold text-sm tracking-wide uppercase font-heading">
                    EduRent Student Pass
                  </span>
                </div>
                <span className="text-[10px] font-mono uppercase bg-white text-black font-bold px-2 py-0.5">
                  VERIFIED SSO
                </span>
              </div>

              {/* User Avatar & Info */}
              <div className="flex items-center gap-4">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-16 h-16 object-cover border border-neutral-800 shrink-0 bg-black"
                />
                <div className="space-y-0.5 min-w-0">
                  <h3 className="text-lg font-bold text-white uppercase font-heading truncate">
                    {currentUser.name}
                  </h3>
                  <p className="text-xs text-neutral-400">{currentUser.studentId}</p>
                  <p className="text-xs text-neutral-500 truncate">{currentUser.department}</p>
                </div>
              </div>

              {/* Institution details */}
              <div className="grid grid-cols-2 gap-3 text-xs bg-black p-3.5 border border-neutral-900">
                <div>
                  <span className="text-[10px] uppercase text-neutral-500 block">
                    Campus
                  </span>
                  <span className="font-bold text-white truncate block mt-0.5">
                    {selectedCollege.shortName}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-neutral-500 block">
                    Academic Year
                  </span>
                  <span className="font-bold text-white block mt-0.5">
                    {currentUser.year}
                  </span>
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-neutral-300 pt-1">
                <div className="flex items-center gap-2 truncate">
                  <Mail className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                  <span className="truncate">{currentUser.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                  <span>{currentUser.phone}</span>
                </div>
              </div>
            </div>

            {/* Quick Rental Stats Summary */}
            <div className="bg-neutral-950 border border-neutral-800 p-5 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                Rental Activity Ledger
              </h4>
              <div className="grid grid-cols-2 gap-3 text-center text-xs">
                <div className="bg-black p-3 border border-neutral-900">
                  <span className="text-xl font-bold text-white block">{totalRequests}</span>
                  <span className="text-[10px] text-neutral-500 uppercase">Total Bookings</span>
                </div>
                <div className="bg-black p-3 border border-neutral-900">
                  <span className="text-xl font-bold text-white block">{activeRequests}</span>
                  <span className="text-[10px] text-neutral-500 uppercase">Active / Pending</span>
                </div>
                <div className="bg-black p-3 border border-neutral-900">
                  <span className="text-xl font-bold text-white block">{completedRequests}</span>
                  <span className="text-[10px] text-neutral-500 uppercase">Completed</span>
                </div>
                <div className="bg-black p-3 border border-neutral-900">
                  <span className="text-xl font-bold text-white block">₹{totalDepositHeld}</span>
                  <span className="text-[10px] text-neutral-500 uppercase">Deposit Held</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Profile Details & Edit Form (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-neutral-950 border border-neutral-800 p-6 sm:p-7 space-y-6">
              <div className="flex items-center justify-between border-b border-neutral-900 pb-4">
                <div>
                  <h3 className="text-base font-bold text-white uppercase font-heading">
                    Student Account Credentials
                  </h3>
                  <p className="text-xs text-neutral-400 font-light">
                    Information automatically attached to your laboratory rental requests.
                  </p>
                </div>

                {!isEditing && (
                  <button
                    id="profile-edit-btn"
                    onClick={() => setIsEditing(true)}
                    className="px-4 py-2 text-xs font-bold border border-neutral-800 text-white uppercase hover:bg-neutral-900"
                  >
                    Edit Profile
                  </button>
                )}
              </div>

            {isEditing ? (
              <form onSubmit={handleSaveProfile} className="space-y-4 text-xs sm:text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 font-mono">Full Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="w-full px-3 py-2 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl focus:border-blue-600 focus:outline-hidden"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 font-mono">Student Roll / Reg ID</label>
                    <input
                      type="text"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      required
                      className="w-full px-3 py-2 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl focus:border-blue-600 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 font-mono">University Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full px-3 py-2 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl focus:border-blue-600 focus:outline-hidden"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 font-mono">Phone Number</label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="w-full px-3 py-2 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl focus:border-blue-600 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 font-mono">Academic Department</label>
                    <input
                      type="text"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      required
                      className="w-full px-3 py-2 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl focus:border-blue-600 focus:outline-hidden"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 font-mono">Academic Year</label>
                    <select
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl focus:border-blue-600 focus:outline-hidden"
                    >
                      <option value="1st Year Undergrad">1st Year Undergrad</option>
                      <option value="2nd Year Undergrad">2nd Year Undergrad</option>
                      <option value="3rd Year Undergrad">3rd Year Undergrad</option>
                      <option value="4th Year Undergrad">4th Year Undergrad</option>
                      <option value="Postgraduate / M.Tech">Postgraduate / M.Tech</option>
                      <option value="PhD Research Scholar">PhD Research Scholar</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl shadow-xs"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save Changes</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-4 text-xs sm:text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-3.5 bg-black border border-neutral-900 space-y-1">
                    <span className="text-neutral-500 text-[10px] block uppercase">Full Name</span>
                    <span className="font-bold text-white block">{currentUser.name}</span>
                  </div>

                  <div className="p-3.5 bg-black border border-neutral-900 space-y-1">
                    <span className="text-neutral-500 text-[10px] block uppercase">Student Roll / Reg ID</span>
                    <span className="font-bold text-white block">{currentUser.studentId}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-3.5 bg-black border border-neutral-900 space-y-1">
                    <span className="text-neutral-500 text-[10px] block uppercase">University Email</span>
                    <span className="text-white block">{currentUser.email}</span>
                  </div>

                  <div className="p-3.5 bg-black border border-neutral-900 space-y-1">
                    <span className="text-neutral-500 text-[10px] block uppercase">Phone Number</span>
                    <span className="text-white block">{currentUser.phone}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-3.5 bg-black border border-neutral-900 space-y-1">
                    <span className="text-neutral-500 text-[10px] block uppercase">Degree & Major</span>
                    <span className="text-white block">{currentUser.degree || 'B.Tech'} in {currentUser.course || currentUser.department}</span>
                  </div>

                  <div className="p-3.5 bg-black border border-neutral-900 space-y-1">
                    <span className="text-neutral-500 text-[10px] block uppercase">Academic Year</span>
                    <span className="text-white block">{currentUser.year}</span>
                  </div>

                  <div className="p-3.5 bg-black border border-neutral-900 space-y-1">
                    <span className="text-neutral-500 text-[10px] block uppercase">Date of Birth</span>
                    <span className="text-white block">{currentUser.dob || '15 May 2004'}</span>
                  </div>
                </div>

                <div className="p-3.5 bg-black border border-neutral-900 space-y-1">
                  <span className="text-neutral-500 text-[10px] block uppercase">Residential Address</span>
                  <span className="text-white block">{currentUser.address || 'Hostel Block C, Campus Hostel'}, {currentUser.city || 'Chennai'}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Saved Equipment / Bookmarks Section */}
      <div className="space-y-6 pt-8 border-t border-neutral-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bookmark className="w-5 h-5 text-white" />
            <h2 className="text-xl font-bold text-white uppercase font-heading">
              Saved Equipment ({savedEquipment.length})
            </h2>
          </div>

          <Link
            to={`/college/${selectedCollege.id}/equipment`}
            className="text-xs font-bold text-white hover:text-neutral-300 flex items-center gap-1 uppercase tracking-wider"
          >
            <span>Explore Catalog</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {savedEquipment.length === 0 ? (
          <div className="bg-neutral-950 border border-neutral-800 p-10 text-center space-y-3">
            <Bookmark className="w-8 h-8 text-neutral-500 mx-auto" />
            <h4 className="text-sm font-bold text-white uppercase font-heading">No equipment saved yet</h4>
            <p className="text-xs text-neutral-400 max-w-sm mx-auto font-light">
              Bookmark laboratory equipment while browsing to easily compare specifications and reserve slots later.
            </p>
            <Link
              to={`/college/${selectedCollege.id}/equipment`}
              className="inline-flex items-center gap-1 px-5 py-2.5 bg-white text-black font-bold uppercase text-xs"
            >
              Browse Equipment Catalog
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedEquipment.map((item) => (
              <EquipmentCard key={item.id} equipment={item} />
            ))}
          </div>
        )}
      </div>
    </div>
    </div>
  );
};
