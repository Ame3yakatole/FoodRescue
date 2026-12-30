import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FaLeaf, FaSignOutAlt, FaTachometerAlt, FaBars } from 'react-icons/fa';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const handleLogout = () => { logout(); navigate('/'); };

  const dashPath = user?.role === 'ADMIN' ? '/admin/dashboard'
    : user?.role === 'DONOR' ? '/donor/dashboard'
    : user?.role === 'NGO'   ? '/ngo/dashboard' : '/';

  const roleColor = { ADMIN: '#e74c3c', DONOR: '#1e7a40', NGO: '#f39c12' };

  return (
    <nav className="fr-navbar navbar navbar-expand-lg sticky-top" style={{ zIndex: 1030 }}>
      <div className="container">
        {/* Brand */}
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/"
          style={{ color: 'white', textDecoration: 'none' }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg,#2ecc71,#f39c12)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <FaLeaf style={{ color: 'white', fontSize: 16 }} />
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.5px', color: 'white' }}>
            Food<span style={{ color: '#2ecc71' }}>Rescue</span>
          </span>
        </Link>

        <button className="navbar-toggler border-0" type="button"
          data-bs-toggle="collapse" data-bs-target="#navMenu"
          style={{ color: 'white' }}>
          <FaBars />
        </button>

        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav me-auto ms-3 gap-1">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/donations">Browse Food</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/events">Events</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">About</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">Contact</Link>
            </li>
            {user && (
              <li className="nav-item">
                <Link className="nav-link" to={dashPath}>Dashboard</Link>
              </li>
            )}
          </ul>

          <div className="d-flex align-items-center gap-2">
            {user ? (
              <>
                <div className="d-none d-md-flex align-items-center gap-2 me-2">
                  <div style={{
                    width: 32, height: 32, borderRadius: '50%',
                    background: `linear-gradient(135deg,${roleColor[user.role] || '#1e7a40'},#2ecc71)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'white', fontSize: 12, fontWeight: 700
                  }}>
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div style={{ color: 'white', fontSize: 13, fontWeight: 600, lineHeight: 1.2 }}>
                      {user.name?.split(' ')[0]}
                    </div>
                    <div style={{
                      fontSize: 10, fontWeight: 700, letterSpacing: '0.08em',
                      color: roleColor[user.role] || '#2ecc71', textTransform: 'uppercase'
                    }}>
                      {user.role}
                    </div>
                  </div>
                </div>
                <Link to={dashPath} className="btn btn-sm d-flex align-items-center gap-1"
                  style={{ background: 'rgba(255,255,255,0.12)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 8, fontSize: 13 }}>
                  <FaTachometerAlt /> Dashboard
                </Link>
                <button className="btn btn-sm d-flex align-items-center gap-1" onClick={handleLogout}
                  style={{ background: 'rgba(231,76,60,0.2)', color: '#ff7675', border: '1px solid rgba(231,76,60,0.3)', borderRadius: 8, fontSize: 13 }}>
                  <FaSignOutAlt /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-sm"
                  style={{ color: 'rgba(255,255,255,0.85)', border: '1px solid rgba(255,255,255,0.25)', borderRadius: 8, fontSize: 13, padding: '6px 16px' }}>
                  Sign In
                </Link>
                <Link to="/register" className="btn btn-sm btn-primary-custom" style={{ fontSize: 13, padding: '6px 18px' }}>
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
