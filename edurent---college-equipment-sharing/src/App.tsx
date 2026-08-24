import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { ToastContainer } from './components/Toast';
import { SSOLoginModal } from './components/SSOLoginModal';

// Pages
import { LandingPage } from './pages/LandingPage';
import { CollegeSelectionPage } from './pages/CollegeSelectionPage';
import { EquipmentFeedPage } from './pages/EquipmentFeedPage';
import { EquipmentDetailPage } from './pages/EquipmentDetailPage';
import { MyRequestsPage } from './pages/MyRequestsPage';
import { PickupDetailsPage } from './pages/PickupDetailsPage';
import { ProfilePage } from './pages/ProfilePage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminEquipmentPage } from './pages/admin/AdminEquipmentPage';
import { AdminRequestsPage } from './pages/admin/AdminRequestsPage';
import { AdminCollegesPage } from './pages/admin/AdminCollegesPage';
import { AdminUsersPage } from './pages/admin/AdminUsersPage';
import { AdminProfilePage } from './pages/admin/AdminProfilePage';
import { NotFoundPage } from './pages/NotFoundPage';

// Admin Route Guard Component
const AdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, isGuest } = useApp();
  const isAdmin = !isGuest && ['COLLEGE_ADMIN', 'LAB_MANAGER', 'SUPER_ADMIN'].includes(currentUser?.role || '');

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export default function App() {
  return (
    <Router>
      <AppProvider>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-black text-white font-sans antialiased selection:bg-white selection:text-black transition-colors duration-200">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/colleges" element={<CollegeSelectionPage />} />
              <Route path="/college/:collegeId/equipment" element={<EquipmentFeedPage />} />
              <Route path="/equipment/:equipmentId" element={<EquipmentDetailPage />} />
              <Route path="/requests" element={<MyRequestsPage />} />
              <Route path="/request/:requestId/pickup" element={<PickupDetailsPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/admin" element={<AdminRoute><AdminDashboardPage /></AdminRoute>} />
              <Route path="/admin/equipment" element={<AdminRoute><AdminEquipmentPage /></AdminRoute>} />
              <Route path="/admin/requests" element={<AdminRoute><AdminRequestsPage /></AdminRoute>} />
              <Route path="/admin/colleges" element={<AdminRoute><AdminCollegesPage /></AdminRoute>} />
              <Route path="/admin/users" element={<AdminRoute><AdminUsersPage /></AdminRoute>} />
              <Route path="/admin/profile" element={<AdminRoute><AdminProfilePage /></AdminRoute>} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
          <SSOLoginModal />
          <ToastContainer />
        </div>
      </AppProvider>
    </Router>
  );
}

