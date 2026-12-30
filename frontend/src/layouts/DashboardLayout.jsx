import { Link, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from '../components/common/Navbar';
import { useAuth } from '../context/AuthContext';
import {
  FaHome, FaPlusCircle, FaBoxOpen, FaClipboardList,
  FaSearch, FaQrcode, FaUsers, FaChartBar, FaLeaf, FaTruck
} from 'react-icons/fa';

const donorLinks = [
  { to: '/donor/dashboard',      label: 'Dashboard',      icon: <FaHome /> },
  { to: '/donor/donations',      label: 'My Donations',   icon: <FaBoxOpen /> },
  { to: '/donor/donations/new',  label: 'Add Donation',   icon: <FaPlusCircle /> },
  { to: '/donor/requests',       label: 'Pickup Requests',icon: <FaClipboardList /> },
];
const ngoLinks = [
  { to: '/ngo/dashboard', label: 'Dashboard',   icon: <FaHome /> },
  { to: '/ngo/browse',    label: 'Browse Food', icon: <FaSearch /> },
  { to: '/ngo/requests',  label: 'My Requests', icon: <FaTruck /> },
  { to: '/ngo/pickup',    label: 'Scan QR',     icon: <FaQrcode /> },
];
const adminLinks = [
  { to: '/admin/dashboard', label: 'Dashboard',  icon: <FaChartBar /> },
  { to: '/admin/users',     label: 'Users',      icon: <FaUsers /> },
  { to: '/admin/ngos',      label: 'NGO Verify', icon: <FaLeaf /> },
  { to: '/admin/donations', label: 'Donations',  icon: <FaBoxOpen /> },
];

export default function DashboardLayout({ children, title }) {
  const { user } = useAuth();
  const { pathname } = useLocation();

  const links = user?.role === 'DONOR' ? donorLinks
    : user?.role === 'NGO'   ? ngoLinks
    : adminLinks;

  const roleGradients = {
    DONOR: 'linear-gradient(135deg,#1e7a40,#2ecc71)',
    NGO:   'linear-gradient(135deg,#b7791f,#f6ad55)',
    ADMIN: 'linear-gradient(135deg,#9b2335,#e53e3e)',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'var(--gray-50)' }}>
      <Navbar />
      <div style={{ display: 'flex', flex: 1 }}>

        {/* Sidebar */}
        <aside className="fr-sidebar d-none d-md-flex flex-column" style={{ width: 220, flexShrink: 0 }}>
          {/* User card */}
          {user && (
            <div className="fr-sidebar-brand">
              <div style={{
                display: 'flex', alignItems: 'center', gap: 10,
                background: 'var(--gray-50)', borderRadius: 10, padding: '10px 12px'
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
                  background: roleGradients[user.role] || roleGradients.DONOR,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white', fontWeight: 800, fontSize: 15
                }}>
                  {user.name?.charAt(0).toUpperCase()}
                </div>
                <div style={{ overflow: 'hidden' }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--gray-800)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {user.name?.split(' ').slice(0, 2).join(' ')}
                  </div>
                  <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--green-600)' }}>
                    {user.role}
                  </div>
                </div>
              </div>
            </div>
          )}

          <nav style={{ flex: 1 }}>
            <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gray-400)', padding: '0 0.75rem', marginBottom: 8 }}>
              Navigation
            </div>
            {links.map(({ to, label, icon }) => {
              const active = pathname === to;
              return (
                <Link key={to} to={to}
                  className={`nav-link${active ? ' active' : ''}`}
                  style={active ? {
                    background: 'linear-gradient(135deg,var(--green-700),var(--green-600))',
                    color: 'white', boxShadow: '0 4px 12px rgba(30,122,64,0.3)'
                  } : {}}>
                  <span style={{ fontSize: 14 }}>{icon}</span>
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* Help box */}
          <div style={{
            margin: '1rem 0.5rem 0',
            background: 'linear-gradient(135deg,var(--green-50),var(--amber-100))',
            borderRadius: 12, padding: '14px',
            border: '1px solid var(--green-100)'
          }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--green-800)', marginBottom: 4 }}>
              🌱 Making Impact
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--gray-600)', lineHeight: 1.5 }}>
              Every donation reduces waste and feeds communities.
            </div>
          </div>
        </aside>

        {/* Main */}
        <main style={{ flex: 1, padding: '2rem', overflowX: 'hidden' }}>
          {children}
        </main>
      </div>
      <Toaster position="top-right" toastOptions={{
        duration: 3500,
        style: { borderRadius: 10, fontSize: '0.875rem', fontWeight: 500 }
      }} />
    </div>
  );
}
