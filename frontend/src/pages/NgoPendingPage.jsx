import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import { FaHourglassHalf, FaSignOutAlt } from 'react-icons/fa';

export default function NgoPendingPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <MainLayout>
      <div className="min-vh-100 d-flex align-items-center justify-content-center" style={{ background: '#f0faf4' }}>
        <div className="text-center p-5">
          <FaHourglassHalf size={64} className="text-warning mb-4" />
          <h2 className="fw-bold mb-3">Verification Pending</h2>
          <p className="text-muted lead mb-4" style={{ maxWidth: 480, margin: '0 auto' }}>
            Your NGO registration is under review. Our admin team will verify your organization
            within 24–48 hours. You will gain full access once verified.
          </p>
          {user && (
            <div className="card border-0 shadow-sm p-4 mb-4 d-inline-block text-start" style={{ borderRadius: 14, minWidth: 320 }}>
              <div className="small text-muted mb-1">Registered as</div>
              <div className="fw-bold">{user.name}</div>
              <div className="text-muted small">{user.email}</div>
              <span className="badge bg-warning text-dark mt-2">PENDING VERIFICATION</span>
            </div>
          )}
          <br />
          <button className="btn btn-outline-danger mt-2" onClick={handleLogout}>
            <FaSignOutAlt className="me-2" /> Logout
          </button>
        </div>
      </div>
    </MainLayout>
  );
}
