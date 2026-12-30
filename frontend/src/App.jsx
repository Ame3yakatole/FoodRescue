import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './layouts/ProtectedRoute';

// Public pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import BrowseDonationsPage from './pages/BrowseDonationsPage';
import DonationDetailPage from './pages/DonationDetailPage';
import NgoPendingPage from './pages/NgoPendingPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import EventsPage from './pages/EventsPage';

// Donor pages
import DonorDashboard from './pages/donor/DonorDashboard';
import MyDonationsPage from './pages/donor/MyDonationsPage';
import CreateDonationPage from './pages/donor/CreateDonationPage';
import EditDonationPage from './pages/donor/EditDonationPage';
import DonorRequestsPage from './pages/donor/DonorRequestsPage';

// NGO pages
import NgoDashboard from './pages/ngo/NgoDashboard';
import NgoBrowsePage from './pages/ngo/NgoBrowsePage';
import NgoRequestsPage from './pages/ngo/NgoRequestsPage';
import NgoPickupPage from './pages/ngo/NgoPickupPage';

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminNgosPage from './pages/admin/AdminNgosPage';
import AdminDonationsPage from './pages/admin/AdminDonationsPage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/donations" element={<BrowseDonationsPage />} />
          <Route path="/donations/:id" element={<DonationDetailPage />} />
          <Route path="/ngo/pending" element={<NgoPendingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/events" element={<EventsPage />} />

          {/* Donor */}
          <Route path="/donor/dashboard" element={<ProtectedRoute role="DONOR"><DonorDashboard /></ProtectedRoute>} />
          <Route path="/donor/donations" element={<ProtectedRoute role="DONOR"><MyDonationsPage /></ProtectedRoute>} />
          <Route path="/donor/donations/new" element={<ProtectedRoute role="DONOR"><CreateDonationPage /></ProtectedRoute>} />
          <Route path="/donor/donations/:id" element={<ProtectedRoute role="DONOR"><DonationDetailPage /></ProtectedRoute>} />
          <Route path="/donor/donations/:id/edit" element={<ProtectedRoute role="DONOR"><EditDonationPage /></ProtectedRoute>} />
          <Route path="/donor/requests" element={<ProtectedRoute role="DONOR"><DonorRequestsPage /></ProtectedRoute>} />

          {/* NGO */}
          <Route path="/ngo/dashboard" element={<ProtectedRoute role="NGO"><NgoDashboard /></ProtectedRoute>} />
          <Route path="/ngo/browse" element={<ProtectedRoute role="NGO"><NgoBrowsePage /></ProtectedRoute>} />
          <Route path="/ngo/donations/:id" element={<ProtectedRoute role="NGO"><DonationDetailPage /></ProtectedRoute>} />
          <Route path="/ngo/requests" element={<ProtectedRoute role="NGO"><NgoRequestsPage /></ProtectedRoute>} />
          <Route path="/ngo/pickup" element={<ProtectedRoute role="NGO"><NgoPickupPage /></ProtectedRoute>} />

          {/* Admin */}
          <Route path="/admin/dashboard" element={<ProtectedRoute role="ADMIN"><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute role="ADMIN"><AdminUsersPage /></ProtectedRoute>} />
          <Route path="/admin/ngos" element={<ProtectedRoute role="ADMIN"><AdminNgosPage /></ProtectedRoute>} />
          <Route path="/admin/donations" element={<ProtectedRoute role="ADMIN"><AdminDonationsPage /></ProtectedRoute>} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
