import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { apiService } from '../services/apiService';
import { mockUsers } from '../data/users';
import { mockColleges } from '../data/colleges';
import { useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  Building2,
  Lock,
  Mail,
  User,
  ArrowRight,
  CheckCircle2,
  X,
  Sparkles,
  UserPlus,
  BookOpen,
  MapPin,
  Phone,
  ShieldCheck,
  AlertCircle,
  LogIn
} from 'lucide-react';

export const SSOLoginModal: React.FC = () => {
  const {
    isLoginModalOpen,
    closeLoginModal,
    loginAsStudent,
    logoutToGuest,
    setSelectedCollege,
    showToast
  } = useApp();

  const navigate = useNavigate();

  const [activeStep, setActiveStep] = useState<'select-role' | 'student-auth' | 'admin-auth' | 'quick-demo'>('select-role');
  const [subTab, setSubTab] = useState<'signup' | 'login'>('signup');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // --- STUDENT SIGNUP STATE ---
  const [studentFullName, setStudentFullName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [studentPhone, setStudentPhone] = useState('');
  const [studentCollegeId, setStudentCollegeId] = useState(mockColleges[0].id);
  const [studentIdNum, setStudentIdNum] = useState('');
  const [studentDepartment, setStudentDepartment] = useState('Computer Science & Engineering');
  const [studentDegree, setStudentDegree] = useState('B.Tech');
  const [studentYear, setStudentYear] = useState('3rd Year');
  const [studentPassword, setStudentPassword] = useState('');
  const [studentConfirmPassword, setStudentConfirmPassword] = useState('');

  // --- COLLEGE ADMIN SIGNUP STATE ---
  const [adminCollegeName, setAdminCollegeName] = useState('');
  const [adminOfficialEmail, setAdminOfficialEmail] = useState('');
  const [adminFullName, setAdminFullName] = useState('');
  const [adminDesignation, setAdminDesignation] = useState('Dean of Infrastructure');
  const [adminPhone, setAdminPhone] = useState('');
  const [adminAddress, setAdminAddress] = useState('');
  const [adminCity, setAdminCity] = useState('');
  const [adminState, setAdminState] = useState('');
  const [adminCountry, setAdminCountry] = useState('India');
  const [adminWebsite, setAdminWebsite] = useState('');
  const [adminAccreditationId, setAdminAccreditationId] = useState('');
  const [adminLogo, setAdminLogo] = useState('https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=200&q=80');
  const [adminBanner, setAdminBanner] = useState('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80');
  const [adminPassword, setAdminPassword] = useState('');
  const [adminConfirmPassword, setAdminConfirmPassword] = useState('');

  // --- LOGIN STATE ---
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [selectedUserIndex, setSelectedUserIndex] = useState(0);

  if (!isLoginModalOpen) return null;

  // 1. STUDENT SIGNUP SUBMIT
  const handleStudentSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (studentPassword !== studentConfirmPassword) {
      setErrorMsg('Passwords do not match. Please verify both password fields.');
      return;
    }

    if (studentPassword.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }

    setIsSubmitting(true);
    const selectedCollegeObj = mockColleges.find((c) => c.id === studentCollegeId) || mockColleges[0];
    setSelectedCollege(selectedCollegeObj);

    try {
      const res = await apiService.auth.register({
        name: studentFullName.trim(),
        email: studentEmail.trim(),
        phone: studentPhone.trim(),
        college: selectedCollegeObj.shortName,
        studentId: studentIdNum.trim(),
        department: studentDepartment.trim(),
        degree: studentDegree,
        year: studentYear,
        password: studentPassword,
        confirmPassword: studentConfirmPassword
      });

      if (res.token) {
        localStorage.setItem('edurent_jwt_token', res.token);
      }

      const registeredUser = {
        id: res.user?.id || `usr-${Date.now()}`,
        name: studentFullName.trim(),
        email: studentEmail.trim(),
        phone: studentPhone.trim(),
        studentId: studentIdNum.trim(),
        collegeId: selectedCollegeObj.id,
        collegeName: selectedCollegeObj.name,
        department: studentDepartment.trim(),
        year: studentYear,
        degree: studentDegree,
        course: studentDepartment.trim(),
        address: 'Campus Hostel',
        city: selectedCollegeObj.city,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
        savedEquipmentIds: [],
        joinedDate: 'August 2026',
        role: 'STUDENT'
      };

      loginAsStudent(registeredUser);
      showToast('success', 'Student Account Registered', `Welcome to EduRent, ${studentFullName}!`);
      closeLoginModal();
    } catch (err: any) {
      setErrorMsg(err.message || 'Registration failed. An account with this email may already exist.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 2. COLLEGE ADMIN SIGNUP SUBMIT
  const handleAdminSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (adminPassword !== adminConfirmPassword) {
      setErrorMsg('Passwords do not match. Please verify both password fields.');
      return;
    }

    if (adminPassword.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await apiService.auth.registerAdmin({
        collegeName: adminCollegeName.trim(),
        officialEmail: adminOfficialEmail.trim(),
        adminName: adminFullName.trim(),
        designation: adminDesignation.trim(),
        phone: adminPhone.trim(),
        address: adminAddress.trim(),
        city: adminCity.trim(),
        state: adminState.trim(),
        country: adminCountry.trim(),
        website: adminWebsite.trim(),
        accreditationId: adminAccreditationId.trim(),
        logo: adminLogo.trim() || 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=200&q=80',
        password: adminPassword,
        confirmPassword: adminConfirmPassword
      });

      if (res.token) {
        localStorage.setItem('edurent_jwt_token', res.token);
      }

      // Add new college to mockColleges list so it immediately appears in Campuses Portal (/colleges)
      const collegeId = `col-${Date.now()}`;
      const shortName = adminCollegeName.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 8) || 'COLLEGE';
      const createdCollege = {
        id: collegeId,
        name: adminCollegeName.trim(),
        shortName: shortName,
        city: adminCity.trim(),
        state: adminState.trim(),
        logo: adminLogo.trim() || 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=200&q=80',
        bannerImage: adminBanner.trim() || 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80',
        equipmentCount: 0,
        availableEquipmentCount: 0,
        departments: [adminDesignation.trim() || 'Engineering'],
        status: 'partner' as const,
        address: adminAddress.trim(),
        verifiedLabsCount: 1,
        nearbyCollegeIds: []
      };

      if (!mockColleges.some(c => c.name.toLowerCase() === createdCollege.name.toLowerCase())) {
        mockColleges.push(createdCollege);
      }
      setSelectedCollege(createdCollege);

      const newAdminUser = {
        id: res.user?.id || `adm-${Date.now()}`,
        name: adminFullName.trim(),
        email: adminOfficialEmail.trim(),
        phone: adminPhone.trim(),
        studentId: `ADM-${Date.now().toString().slice(-6)}`,
        collegeId: createdCollege.id,
        collegeName: createdCollege.name,
        department: adminDesignation.trim(),
        degree: 'Administration',
        year: 'Administrator',
        role: 'COLLEGE_ADMIN',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
        savedEquipmentIds: [],
        joinedDate: 'August 2026'
      };

      loginAsStudent(newAdminUser as any);
      showToast('success', 'College Admin Registered', `Institution account created for ${adminCollegeName}`);
      closeLoginModal();
      navigate('/admin');
    } catch (err: any) {
      setErrorMsg(err.message || 'College Admin Registration failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 3. LOGIN SUBMIT
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setIsSubmitting(true);

    try {
      const res = await apiService.auth.login(loginEmail.trim(), loginPassword);
      if (res.token) {
        localStorage.setItem('edurent_jwt_token', res.token);
      }

      const loggedInUser = {
        id: res.user.id,
        name: res.user.name,
        email: res.user.email,
        phone: res.user.phone || '+91 98765 43210',
        studentId: res.user.studentId || '2026-REG-01',
        collegeId: 'c1',
        collegeName: res.user.college || 'SRM IST',
        department: res.user.department || 'Engineering',
        degree: res.user.degree || 'Engineering',
        year: res.user.year || '3rd Year',
        role: res.user.role || 'STUDENT',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
        savedEquipmentIds: [],
        joinedDate: 'August 2026'
      };

      loginAsStudent(loggedInUser as any);
      showToast('success', 'Login Successful', `Logged in as ${loggedInUser.name}`);
      closeLoginModal();

      if (['COLLEGE_ADMIN', 'LAB_MANAGER', 'SUPER_ADMIN'].includes(loggedInUser.role)) {
        navigate('/admin');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Invalid email or password.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 4. QUICK DEMO LOGIN
  const handleQuickLogin = (index: number) => {
    const user = mockUsers[index];
    if (user) {
      const college = mockColleges.find((c) => c.id === user.collegeId);
      if (college) {
        setSelectedCollege(college);
      }
      loginAsStudent(user);
      showToast('info', 'Demo Profile Switched', `Logged in as ${user.name}`);
      closeLoginModal();
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto font-mono">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeLoginModal}
          className="fixed inset-0 bg-black/80 backdrop-blur-xs transition-opacity"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="relative w-full max-w-2xl bg-black text-white border border-neutral-800 shadow-2xl overflow-hidden z-10 my-6"
        >
          {/* Header Bar */}
          <div className="relative bg-neutral-950 p-6 border-b border-neutral-800 flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs text-neutral-400 font-bold uppercase tracking-[0.2em] mb-1">
                {activeStep !== 'select-role' && (
                  <button
                    onClick={() => { setActiveStep('select-role'); setErrorMsg(null); }}
                    className="text-white underline hover:text-neutral-300 mr-2"
                  >
                    ← BACK
                  </button>
                )}
                <ShieldCheck className="w-4 h-4 text-white" />
                <span>EDURENT AUTHENTICATION PORTAL</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold uppercase font-heading text-white">
                {activeStep === 'select-role' && 'Select Your Account Role'}
                {activeStep === 'student-auth' && 'Student Account Portal'}
                {activeStep === 'admin-auth' && 'College Admin Portal'}
                {activeStep === 'quick-demo' && 'Quick Demo Access'}
              </h3>
              <p className="text-xs text-neutral-400 font-light mt-1 max-w-md">
                {activeStep === 'select-role' && 'Choose whether you are signing in as a Student or a College Administrator.'}
                {activeStep === 'student-auth' && 'Register your student profile or sign in to browse equipment and submit borrowing requests.'}
                {activeStep === 'admin-auth' && 'Register your university/institution or sign in to manage lab equipment and approvals.'}
                {activeStep === 'quick-demo' && 'Select a pre-seeded account profile for 1-click evaluation testing.'}
              </p>
            </div>

            <button
              onClick={closeLoginModal}
              className="p-2 border border-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-900 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Sub-Tabs (Shown when inside Student or Admin Auth step) */}
          {(activeStep === 'student-auth' || activeStep === 'admin-auth') && (
            <div className="grid grid-cols-2 bg-neutral-950 border-b border-neutral-800 text-xs font-bold uppercase tracking-wider">
              <button
                type="button"
                onClick={() => { setSubTab('signup'); setErrorMsg(null); }}
                className={`py-3 px-2 border-r border-neutral-800 text-center transition-all ${
                  subTab === 'signup' ? 'bg-white text-black font-extrabold' : 'text-neutral-400 hover:text-white'
                }`}
              >
                {activeStep === 'student-auth' ? 'Student Registration' : 'College Admin Registration'}
              </button>

              <button
                type="button"
                onClick={() => { setSubTab('login'); setErrorMsg(null); }}
                className={`py-3 px-2 text-center transition-all ${
                  subTab === 'login' ? 'bg-white text-black font-extrabold' : 'text-neutral-400 hover:text-white'
                }`}
              >
                {activeStep === 'student-auth' ? 'Student Sign In' : 'Admin Sign In'}
              </button>
            </div>
          )}

          {/* Body Container */}
          <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto bg-black text-xs">
            
            {/* Error Banner */}
            {errorMsg && (
              <div className="p-3.5 bg-neutral-950 border border-neutral-700 text-white flex items-start gap-3">
                <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="font-bold block uppercase tracking-wider text-[11px] text-rose-400">Authentication Error</span>
                  <span className="font-light leading-relaxed">{errorMsg}</span>
                </div>
              </div>
            )}

            {/* STEP 1: ROLE SELECTION CARDS */}
            {activeStep === 'select-role' && (
              <div className="space-y-4 py-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* CARD 1: STUDENT ACCESS */}
                  <div
                    onClick={() => { setActiveStep('student-auth'); setSubTab('signup'); setErrorMsg(null); }}
                    className="group cursor-pointer p-6 bg-neutral-950 border border-neutral-800 hover:border-white transition-all space-y-4 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="w-12 h-12 border border-neutral-700 bg-black flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-colors">
                        <GraduationCap className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">LEARNER ACCESS</span>
                        <h4 className="text-lg font-bold uppercase font-heading text-white mt-0.5">
                          Student Account
                        </h4>
                      </div>
                      <p className="text-neutral-400 font-light text-xs leading-relaxed">
                        Browse equipment catalog across partner colleges, submit lab borrowing requests, track pickup passes, and manage your student profile.
                      </p>
                    </div>

                    <button
                      type="button"
                      className="w-full btn-sqsp-primary py-3 flex items-center justify-center gap-2 group-hover:bg-white group-hover:text-black transition-all"
                    >
                      <span>CONTINUE AS STUDENT</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* CARD 2: COLLEGE ADMIN ACCESS */}
                  <div
                    onClick={() => { setActiveStep('admin-auth'); setSubTab('signup'); setErrorMsg(null); }}
                    className="group cursor-pointer p-6 bg-neutral-950 border border-neutral-800 hover:border-white transition-all space-y-4 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="w-12 h-12 border border-neutral-700 bg-black flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-colors">
                        <Building2 className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">INSTITUTIONAL ACCESS</span>
                        <h4 className="text-lg font-bold uppercase font-heading text-white mt-0.5">
                          College Admin
                        </h4>
                      </div>
                      <p className="text-neutral-400 font-light text-xs leading-relaxed">
                        Register your university/institution, list laboratory equipment, manage borrowing approvals, and access the dedicated college portal.
                      </p>
                    </div>

                    <button
                      type="button"
                      className="w-full btn-sqsp-primary py-3 flex items-center justify-center gap-2 group-hover:bg-white group-hover:text-black transition-all"
                    >
                      <span>CONTINUE AS COLLEGE ADMIN</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={() => { setActiveStep('quick-demo'); setErrorMsg(null); }}
                    className="text-neutral-400 hover:text-white underline text-xs tracking-wider uppercase font-bold"
                  >
                    ⚡ Or test 1-Click Quick Demo Profiles
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2A: STUDENT AUTHENTICATION FORMS */}
            {activeStep === 'student-auth' && (
              <>
                {subTab === 'signup' ? (
                  /* STUDENT SIGNUP FORM */
                  <form onSubmit={handleStudentSignup} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="font-bold text-neutral-300">Full Name *</label>
                        <input
                          type="text"
                          value={studentFullName}
                          onChange={(e) => setStudentFullName(e.target.value)}
                          placeholder="Aditya Verma"
                          required
                          className="w-full p-2.5 bg-neutral-950 border border-neutral-800 text-white focus:border-white focus:outline-hidden"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-neutral-300">Email Address *</label>
                        <input
                          type="email"
                          value={studentEmail}
                          onChange={(e) => setStudentEmail(e.target.value)}
                          placeholder="aditya@srmist.edu.in"
                          required
                          className="w-full p-2.5 bg-neutral-950 border border-neutral-800 text-white focus:border-white focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="font-bold text-neutral-300">Phone Number *</label>
                        <input
                          type="tel"
                          value={studentPhone}
                          onChange={(e) => setStudentPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          required
                          className="w-full p-2.5 bg-neutral-950 border border-neutral-800 text-white focus:border-white focus:outline-hidden"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-neutral-300">Student ID / Roll No. *</label>
                        <input
                          type="text"
                          value={studentIdNum}
                          onChange={(e) => setStudentIdNum(e.target.value)}
                          placeholder="RA2111003010452"
                          required
                          className="w-full p-2.5 bg-neutral-950 border border-neutral-800 text-white focus:border-white focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-neutral-300">Home College *</label>
                      <select
                        value={studentCollegeId}
                        onChange={(e) => setStudentCollegeId(e.target.value)}
                        className="w-full p-2.5 bg-neutral-950 border border-neutral-800 text-white focus:border-white focus:outline-hidden"
                      >
                        {mockColleges.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name} ({c.shortName}) — {c.city}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="space-y-1">
                        <label className="font-bold text-neutral-300">Department *</label>
                        <input
                          type="text"
                          value={studentDepartment}
                          onChange={(e) => setStudentDepartment(e.target.value)}
                          placeholder="Electronics & Comms"
                          required
                          className="w-full p-2.5 bg-neutral-950 border border-neutral-800 text-white focus:border-white focus:outline-hidden"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-neutral-300">Degree / Course</label>
                        <input
                          type="text"
                          value={studentDegree}
                          onChange={(e) => setStudentDegree(e.target.value)}
                          placeholder="B.Tech ECE"
                          className="w-full p-2.5 bg-neutral-950 border border-neutral-800 text-white focus:border-white focus:outline-hidden"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-neutral-300">Year of Study</label>
                        <select
                          value={studentYear}
                          onChange={(e) => setStudentYear(e.target.value)}
                          className="w-full p-2.5 bg-neutral-950 border border-neutral-800 text-white focus:border-white focus:outline-hidden"
                        >
                          <option value="1st Year">1st Year</option>
                          <option value="2nd Year">2nd Year</option>
                          <option value="3rd Year">3rd Year</option>
                          <option value="4th Year">4th Year</option>
                          <option value="M.Tech / Scholar">M.Tech / Scholar</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="font-bold text-neutral-300">Password *</label>
                        <input
                          type="password"
                          value={studentPassword}
                          onChange={(e) => setStudentPassword(e.target.value)}
                          placeholder="••••••••"
                          required
                          className="w-full p-2.5 bg-neutral-950 border border-neutral-800 text-white focus:border-white focus:outline-hidden"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-neutral-300">Confirm Password *</label>
                        <input
                          type="password"
                          value={studentConfirmPassword}
                          onChange={(e) => setStudentConfirmPassword(e.target.value)}
                          placeholder="••••••••"
                          required
                          className="w-full p-2.5 bg-neutral-950 border border-neutral-800 text-white focus:border-white focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full btn-sqsp-primary py-3.5 mt-2 flex items-center justify-center gap-2"
                    >
                      <span>{isSubmitting ? 'REGISTERING STUDENT...' : 'CREATE STUDENT ACCOUNT'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                ) : (
                  /* STUDENT SIGN IN FORM */
                  <form onSubmit={handleLoginSubmit} className="space-y-4">
                    <div className="space-y-1">
                      <label className="font-bold text-neutral-300 font-mono">Student Email Address *</label>
                      <div className="relative">
                        <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                        <input
                          type="email"
                          value={loginEmail}
                          onChange={(e) => setLoginEmail(e.target.value)}
                          placeholder="student@srmist.edu.in"
                          required
                          className="w-full pl-9 pr-3 py-2.5 bg-neutral-950 border border-neutral-800 text-white focus:border-white focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-neutral-300 font-mono">Password *</label>
                      <div className="relative">
                        <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                        <input
                          type="password"
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          placeholder="••••••••"
                          required
                          className="w-full pl-9 pr-3 py-2.5 bg-neutral-950 border border-neutral-800 text-white focus:border-white focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full btn-sqsp-primary py-3.5 mt-4 flex items-center justify-center gap-2"
                    >
                      <LogIn className="w-4 h-4" />
                      <span>{isSubmitting ? 'VERIFYING CREDENTIALS...' : 'SIGN IN AS STUDENT'}</span>
                    </button>
                  </form>
                )}
              </>
            )}

            {/* STEP 2B: COLLEGE ADMIN AUTHENTICATION FORMS */}
            {activeStep === 'admin-auth' && (
              <>
                {subTab === 'signup' ? (
                  /* COLLEGE ADMIN SIGNUP FORM */
                  <form onSubmit={handleAdminSignup} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="font-bold text-neutral-300">College / Institution Name *</label>
                        <input
                          type="text"
                          value={adminCollegeName}
                          onChange={(e) => setAdminCollegeName(e.target.value)}
                          placeholder="SRM Institute of Science & Tech"
                          required
                          className="w-full p-2.5 bg-neutral-950 border border-neutral-800 text-white focus:border-white focus:outline-hidden"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-neutral-300">Official College Email *</label>
                        <input
                          type="email"
                          value={adminOfficialEmail}
                          onChange={(e) => setAdminOfficialEmail(e.target.value)}
                          placeholder="admin@srmist.edu.in"
                          required
                          className="w-full p-2.5 bg-neutral-950 border border-neutral-800 text-white focus:border-white focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="font-bold text-neutral-300">Admin Full Name *</label>
                        <input
                          type="text"
                          value={adminFullName}
                          onChange={(e) => setAdminFullName(e.target.value)}
                          placeholder="Dr. Meenakshi Ramanathan"
                          required
                          className="w-full p-2.5 bg-neutral-950 border border-neutral-800 text-white focus:border-white focus:outline-hidden"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-neutral-300">Designation *</label>
                        <input
                          type="text"
                          value={adminDesignation}
                          onChange={(e) => setAdminDesignation(e.target.value)}
                          placeholder="Dean of Research & Infrastructure"
                          required
                          className="w-full p-2.5 bg-neutral-950 border border-neutral-800 text-white focus:border-white focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="font-bold text-neutral-300">Phone Number *</label>
                        <input
                          type="tel"
                          value={adminPhone}
                          onChange={(e) => setAdminPhone(e.target.value)}
                          placeholder="+91 94440 12345"
                          required
                          className="w-full p-2.5 bg-neutral-950 border border-neutral-800 text-white focus:border-white focus:outline-hidden"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-neutral-300">Official Website</label>
                        <input
                          type="url"
                          value={adminWebsite}
                          onChange={(e) => setAdminWebsite(e.target.value)}
                          placeholder="https://srmist.edu.in"
                          className="w-full p-2.5 bg-neutral-950 border border-neutral-800 text-white focus:border-white focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-neutral-300">College Address *</label>
                      <input
                        type="text"
                        value={adminAddress}
                        onChange={(e) => setAdminAddress(e.target.value)}
                        placeholder="SRM Nagar, Kattankulathur"
                        required
                        className="w-full p-2.5 bg-neutral-950 border border-neutral-800 text-white focus:border-white focus:outline-hidden"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="space-y-1">
                        <label className="font-bold text-neutral-300">City *</label>
                        <input
                          type="text"
                          value={adminCity}
                          onChange={(e) => setAdminCity(e.target.value)}
                          placeholder="Chennai"
                          required
                          className="w-full p-2.5 bg-neutral-950 border border-neutral-800 text-white focus:border-white focus:outline-hidden"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-neutral-300">State *</label>
                        <input
                          type="text"
                          value={adminState}
                          onChange={(e) => setAdminState(e.target.value)}
                          placeholder="Tamil Nadu"
                          required
                          className="w-full p-2.5 bg-neutral-950 border border-neutral-800 text-white focus:border-white focus:outline-hidden"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-neutral-300">Country</label>
                        <input
                          type="text"
                          value={adminCountry}
                          onChange={(e) => setAdminCountry(e.target.value)}
                          placeholder="India"
                          className="w-full p-2.5 bg-neutral-950 border border-neutral-800 text-white focus:border-white focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="font-bold text-neutral-300">Accreditation ID (Optional)</label>
                        <input
                          type="text"
                          value={adminAccreditationId}
                          onChange={(e) => setAdminAccreditationId(e.target.value)}
                          placeholder="NAAC-A++-2024"
                          className="w-full p-2.5 bg-neutral-950 border border-neutral-800 text-white focus:border-white focus:outline-hidden"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-neutral-300">College Logo URL (Optional)</label>
                        <input
                          type="url"
                          value={adminLogo}
                          onChange={(e) => setAdminLogo(e.target.value)}
                          placeholder="https://..."
                          className="w-full p-2.5 bg-neutral-950 border border-neutral-800 text-white focus:border-white focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="font-bold text-neutral-300">Password *</label>
                        <input
                          type="password"
                          value={adminPassword}
                          onChange={(e) => setAdminPassword(e.target.value)}
                          placeholder="••••••••"
                          required
                          className="w-full p-2.5 bg-neutral-950 border border-neutral-800 text-white focus:border-white focus:outline-hidden"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-neutral-300">Confirm Password *</label>
                        <input
                          type="password"
                          value={adminConfirmPassword}
                          onChange={(e) => setAdminConfirmPassword(e.target.value)}
                          placeholder="••••••••"
                          required
                          className="w-full p-2.5 bg-neutral-950 border border-neutral-800 text-white focus:border-white focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full btn-sqsp-primary py-3.5 mt-2 flex items-center justify-center gap-2"
                    >
                      <span>{isSubmitting ? 'CREATING COLLEGE ADMIN...' : 'CREATE COLLEGE ADMIN ACCOUNT'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                ) : (
                  /* ADMIN SIGN IN FORM */
                  <form onSubmit={handleLoginSubmit} className="space-y-4">
                    <div className="space-y-1">
                      <label className="font-bold text-neutral-300 font-mono">Official College Admin Email *</label>
                      <div className="relative">
                        <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                        <input
                          type="email"
                          value={loginEmail}
                          onChange={(e) => setLoginEmail(e.target.value)}
                          placeholder="admin@srmist.edu.in"
                          required
                          className="w-full pl-9 pr-3 py-2.5 bg-neutral-950 border border-neutral-800 text-white focus:border-white focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-neutral-300 font-mono">Password *</label>
                      <div className="relative">
                        <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                        <input
                          type="password"
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          placeholder="••••••••"
                          required
                          className="w-full pl-9 pr-3 py-2.5 bg-neutral-950 border border-neutral-800 text-white focus:border-white focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full btn-sqsp-primary py-3.5 mt-4 flex items-center justify-center gap-2"
                    >
                      <LogIn className="w-4 h-4" />
                      <span>{isSubmitting ? 'VERIFYING CREDENTIALS...' : 'SIGN IN TO ADMIN PORTAL'}</span>
                    </button>
                  </form>
                )}
              </>
            )}

            {/* STEP 2C: QUICK DEMO ACCOUNTS */}
            {activeStep === 'quick-demo' && (
              <div className="space-y-4">
                <p className="text-neutral-400 font-light">
                  Select a pre-seeded account profile for 1-click evaluation testing:
                </p>

                <div className="space-y-2">
                  {mockUsers.map((user, idx) => (
                    <button
                      key={user.id}
                      onClick={() => setSelectedUserIndex(idx)}
                      className={`w-full p-3.5 border text-left transition-all flex items-center justify-between gap-3 ${
                        selectedUserIndex === idx
                          ? 'border-white bg-neutral-900'
                          : 'border-neutral-800 bg-neutral-950 hover:border-neutral-700'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="w-10 h-10 object-cover border border-neutral-800 shrink-0 bg-black"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-white uppercase truncate font-heading">
                              {user.name}
                            </h4>
                            <span className="px-2 py-0.5 text-[9px] font-bold uppercase bg-white text-black">
                              {user.role || 'STUDENT'}
                            </span>
                          </div>
                          <p className="text-[11px] text-neutral-400 truncate">
                            {user.collegeName} • {user.department}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0">
                        {selectedUserIndex === idx && (
                          <CheckCircle2 className="w-4 h-4 text-white" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => handleQuickLogin(selectedUserIndex)}
                  className="w-full btn-sqsp-primary py-3.5 mt-2 flex items-center justify-center gap-2"
                >
                  <span>LOG IN AS {mockUsers[selectedUserIndex]?.name.split(' ')[0].toUpperCase()}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Modal Bottom Bar */}
            <div className="pt-3 border-t border-neutral-900 flex items-center justify-between text-neutral-400 text-[11px]">
              <button
                type="button"
                onClick={logoutToGuest}
                className="hover:text-white uppercase tracking-wider"
              >
                Browse in Guest Mode
              </button>
              <div className="flex items-center gap-1">
                <Lock className="w-3 h-3 text-white" />
                <span className="uppercase">Simple Hackathon MVP Auth</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
