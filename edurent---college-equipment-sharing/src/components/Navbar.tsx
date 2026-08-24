import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { mockColleges } from '../data/colleges';
import { mockUsers } from '../data/users';
import {
  GraduationCap,
  Sparkles,
  Compass,
  FileText,
  Bell,
  ChevronDown,
  Building2,
  User,
  LogOut,
  Check,
  Menu,
  X,
  RotateCcw,
  ArrowRight,
  LogIn,
  Sun,
  Moon
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    theme,
    toggleTheme,
    selectedCollege,
    setSelectedCollege,
    currentUser,
    setCurrentUser,
    isGuest,
    openLoginModal,
    logoutToGuest,
    requests,
    notifications,
    unreadNotificationCount,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    resetAllDemoData,
    showToast,
  } = useApp();

  const location = useLocation();
  const navigate = useNavigate();

  const [isCollegeMenuOpen, setIsCollegeMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isNotifMenuOpen, setIsNotifMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const collegeMenuRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const notifMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        collegeMenuRef.current &&
        !collegeMenuRef.current.contains(e.target as Node)
      ) {
        setIsCollegeMenuOpen(false);
      }
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(e.target as Node)
      ) {
        setIsUserMenuOpen(false);
      }
      if (
        notifMenuRef.current &&
        !notifMenuRef.current.contains(e.target as Node)
      ) {
        setIsNotifMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsCollegeMenuOpen(false);
    setIsUserMenuOpen(false);
    setIsNotifMenuOpen(false);
  }, [location.pathname]);

  const activeApprovedCount = requests.filter((r) => r.status === 'APPROVED').length;
  const totalPendingCount = requests.filter((r) => r.status === 'PENDING').length;

  const isExploreActive =
    location.pathname === '/' ||
    location.pathname.startsWith('/college') ||
    location.pathname.startsWith('/equipment') ||
    location.pathname === '/colleges';

  const isRequestsActive =
    location.pathname.startsWith('/requests') ||
    location.pathname.startsWith('/request/');

  const isProfileActive = location.pathname === '/profile';

  return (
    <header className="sticky top-0 z-40 bg-black border-b border-neutral-800 text-white backdrop-blur-md transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* LEFT: Logo & Brand */}
          <div className="flex items-center gap-8 lg:gap-12">
            <Link
              to="/"
              id="nav-brand-logo"
              className="flex items-center gap-3 group focus:outline-hidden"
            >
              <div className="w-9 h-9 bg-white text-black font-mono font-black text-lg flex items-center justify-center tracking-tighter">
                E
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold tracking-tight text-white font-heading uppercase">
                  EduRent
                </span>
              </div>
            </Link>

            {/* CENTER NAVIGATION */}
            <nav className="hidden md:flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] font-bold">
              <Link
                to={`/college/${selectedCollege.id}/equipment`}
                id="nav-link-explore"
                className={`flex items-center gap-2 px-3.5 py-2 transition-all ${
                  isExploreActive
                    ? 'text-white border-b-2 border-white'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Compass className="w-4 h-4" />
                <span>EXPLORE GEAR</span>
              </Link>

              <Link
                to="/colleges"
                id="nav-link-colleges"
                className={`flex items-center gap-2 px-3.5 py-2 transition-all ${
                  location.pathname === '/colleges'
                    ? 'text-white border-b-2 border-white'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span>CAMPUSES</span>
              </Link>

              <Link
                to="/requests"
                id="nav-link-requests"
                className={`relative flex items-center gap-2 px-3.5 py-2 transition-all ${
                  isRequestsActive
                    ? 'text-white border-b-2 border-white'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>MY REQUESTS</span>
                {activeApprovedCount > 0 ? (
                  <span className="inline-flex items-center justify-center px-1.5 py-0.5 text-[9px] font-bold bg-white text-black leading-none font-mono">
                    {activeApprovedCount}
                  </span>
                ) : totalPendingCount > 0 ? (
                  <span className="inline-flex items-center justify-center px-1.5 py-0.5 text-[9px] font-bold bg-neutral-700 text-white leading-none font-mono">
                    {totalPendingCount}
                  </span>
                ) : null}
              </Link>

              <Link
                to="/admin"
                id="nav-link-admin"
                className={`flex items-center gap-2 px-3.5 py-2 transition-all ${
                  location.pathname === '/admin'
                    ? 'text-white border-b-2 border-white'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <RotateCcw className="w-4 h-4 text-white" />
                <span>ADMIN PORTAL</span>
              </Link>
            </nav>
          </div>

          {/* RIGHT CONTROLS: Notifications, SSO / User Menu */}
          <div className="flex items-center gap-2 sm:gap-2.5">

            {/* Notifications Dropdown */}
            <div className="relative" ref={notifMenuRef}>
              <button
                id="nav-notif-btn"
                onClick={() => setIsNotifMenuOpen(!isNotifMenuOpen)}
                className="relative p-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors focus:outline-hidden"
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadNotificationCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-blue-600 dark:bg-blue-500 rounded-full ring-2 ring-white dark:ring-slate-950 animate-pulse" />
                )}
              </button>

              {isNotifMenuOpen && (
                <div
                  id="nav-notif-dropdown"
                  className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl py-2 z-50 animate-in fade-in zoom-in-95 duration-100"
                >
                  <div className="px-4 py-2.5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white font-mono">
                        Campus Notifications
                      </h4>
                      {unreadNotificationCount > 0 && (
                        <span className="px-2 py-0.5 text-[10px] font-bold bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 rounded-full font-mono">
                          {unreadNotificationCount} new
                        </span>
                      )}
                    </div>
                    {unreadNotificationCount > 0 && (
                      <button
                        onClick={markAllNotificationsAsRead}
                        className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>

                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60">
                    {notifications.length === 0 ? (
                      <div className="p-6 text-center text-xs text-slate-500 dark:text-slate-400">
                        No notifications at this time.
                      </div>
                    ) : (
                      notifications.map((n) => (
                        <div
                          key={n.id}
                          onClick={() => {
                            markNotificationAsRead(n.id);
                            if (n.link) {
                              setIsNotifMenuOpen(false);
                              navigate(n.link);
                            }
                          }}
                          className={`p-3.5 transition-colors cursor-pointer flex items-start gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/60 ${
                            !n.read ? 'bg-blue-50/40 dark:bg-blue-950/30' : ''
                          }`}
                        >
                          <div
                            className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                              !n.read ? 'bg-blue-600 dark:bg-blue-400' : 'bg-slate-300 dark:bg-slate-700'
                            }`}
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
                              {n.title}
                            </p>
                            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 line-clamp-2 leading-relaxed">
                              {n.message}
                            </p>
                            <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 block font-mono">
                              {n.time}
                            </span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* GUEST MODE VS AUTHENTICATED USER MENU */}
            {isGuest ? (
              <button
                id="nav-guest-login-btn"
                onClick={openLoginModal}
                className="p-2 sm:px-3.5 sm:py-2 border border-neutral-800 bg-neutral-950 hover:bg-white hover:text-black text-white transition-all flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider"
                title="Sign In / Account Access"
              >
                <User className="w-4 h-4" />
                <span className="hidden sm:inline">ACCOUNT</span>
              </button>
            ) : (
              <div className="relative" ref={userMenuRef}>
                <button
                  id="nav-user-menu-btn"
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-2 p-1 rounded-full sm:rounded-xl sm:px-2.5 sm:py-1.5 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all focus:outline-hidden"
                >
                  <div className="relative">
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.name}
                      className="w-7 h-7 sm:w-8 sm:h-8 rounded-full sm:rounded-lg object-cover ring-1 ring-slate-200 dark:ring-slate-700"
                    />
                    <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white dark:ring-slate-900" />
                  </div>
                  <div className="hidden lg:block text-left">
                    <span className="text-xs font-bold text-slate-900 dark:text-white block truncate max-w-[90px]">
                      {currentUser.name.split(' ')[0]}
                    </span>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono block -mt-0.5">
                      {currentUser.studentId}
                    </span>
                  </div>
                  <ChevronDown className="hidden sm:block w-3.5 h-3.5 text-slate-400" />
                </button>

                {isUserMenuOpen && (
                  <div
                    id="nav-user-dropdown"
                    className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl py-2 z-50 animate-in fade-in zoom-in-95 duration-100"
                  >
                    <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                          {currentUser.name}
                        </p>
                        <span className="px-1.5 py-0.5 rounded text-[9px] font-mono uppercase bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                          SSO Active
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                        ID: {currentUser.studentId}
                      </p>
                      <p className="text-[11px] text-blue-600 dark:text-blue-400 font-medium truncate mt-0.5">
                        {currentUser.collegeName}
                      </p>
                    </div>

                    <div className="py-1">
                      <Link
                        to="/profile"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
                      >
                        <User className="w-4 h-4 text-slate-400" />
                        <span>Student Profile & ID</span>
                      </Link>

                      <Link
                        to="/requests"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
                      >
                        <FileText className="w-4 h-4 text-slate-400" />
                        <span>My Rental Requests</span>
                      </Link>
                    </div>

                    {/* Switch Demo Student */}
                    <div className="border-t border-slate-100 dark:border-slate-800 px-4 py-2">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5 font-mono">
                        Switch Demo Student
                      </p>
                      <div className="space-y-1">
                        {mockUsers.map((u) => (
                          <button
                            key={u.id}
                            onClick={() => {
                              setCurrentUser(u);
                              const matchedCol = mockColleges.find((c) => c.id === u.collegeId);
                              if (matchedCol) setSelectedCollege(matchedCol);
                              setIsUserMenuOpen(false);
                              showToast('info', 'Switched User Profile', `Logged in as ${u.name}`);
                            }}
                            className={`w-full flex items-center justify-between px-2 py-1 rounded-lg text-xs text-left ${
                              u.id === currentUser.id
                                ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-200 font-bold'
                                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                            }`}
                          >
                            <span className="truncate">{u.name} ({u.collegeName.split(' ')[0]})</span>
                            {u.id === currentUser.id && <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-slate-100 dark:border-slate-800 pt-1">
                      <button
                        onClick={() => {
                          resetAllDemoData();
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-4 py-2 text-xs text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
                      >
                        <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
                        <span>Reset All Demo Data</span>
                      </button>
                      <button
                        onClick={() => {
                          setIsUserMenuOpen(false);
                          logoutToGuest();
                        }}
                        className="w-full flex items-center gap-2.5 px-4 py-2 text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 font-semibold"
                      >
                        <LogOut className="w-3.5 h-3.5 text-rose-500" />
                        <span>Sign Out to Guest Mode</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Mobile Menu Hamburger */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl focus:outline-hidden"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      {isMobileMenuOpen && (
        <div id="mobile-nav-menu" className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 pt-3 pb-6 space-y-3">
          <div className="space-y-1">
            <Link
              to={`/college/${selectedCollege.id}/equipment`}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold ${
                isExploreActive
                  ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900'
              }`}
            >
              <Compass className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span>Explore Equipment</span>
            </Link>

            <Link
              to="/colleges"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900"
            >
              <Building2 className="w-5 h-5 text-slate-500 dark:text-slate-400" />
              <span>All Partner Campuses</span>
            </Link>

            <Link
              to="/requests"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold ${
                isRequestsActive
                  ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <span>My Requests</span>
              </div>
              {activeApprovedCount > 0 && (
                <span className="px-2 py-0.5 text-xs font-bold bg-emerald-600 text-white rounded-full font-mono">
                  {activeApprovedCount} ready
                </span>
              )}
            </Link>

            <Link
              to="/profile"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold ${
                isProfileActive
                  ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900'
              }`}
            >
              <User className="w-5 h-5 text-slate-500 dark:text-slate-400" />
              <span>Student Profile</span>
            </Link>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Campus: {selectedCollege.name}</span>
            {isGuest ? (
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  openLoginModal();
                }}
                className="text-blue-600 dark:text-blue-400 font-bold"
              >
                Sign In SSO
              </button>
            ) : (
              <button
                onClick={() => {
                  logoutToGuest();
                  setIsMobileMenuOpen(false);
                }}
                className="text-rose-600 dark:text-rose-400 font-medium"
              >
                Sign Out
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
