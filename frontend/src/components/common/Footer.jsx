import { Link } from 'react-router-dom';
import { FaLeaf, FaHeart, FaTwitter, FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer style={{ background: '#0a2114', color: 'rgba(255,255,255,0.7)' }} className="pt-5 pb-3 mt-auto">
      <div className="container">
        <div className="row g-5 pb-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>

          {/* Brand */}
          <div className="col-lg-4">
            <div className="d-flex align-items-center gap-2 mb-3">
              <div style={{
                width: 38, height: 38, borderRadius: 10,
                background: 'linear-gradient(135deg,#2ecc71,#f39c12)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <FaLeaf style={{ color: 'white', fontSize: 16 }} />
              </div>
              <span style={{ color: 'white', fontFamily: 'Poppins,sans-serif', fontWeight: 800, fontSize: '1.2rem' }}>
                Food<span style={{ color: '#2ecc71' }}>Rescue</span>
              </span>
            </div>
            <p style={{ fontSize: '0.875rem', lineHeight: 1.7, maxWidth: 280 }}>
              Connecting surplus food from restaurants and events to verified NGOs — turning waste into hope, one meal at a time.
            </p>
            <div className="d-flex gap-3 mt-3">
              {[FaTwitter, FaLinkedin, FaGithub, FaEnvelope].map((Icon, i) => (
                <div key={i} style={{
                  width: 36, height: 36, borderRadius: 8,
                  background: 'rgba(255,255,255,0.08)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', transition: 'all 0.2s'
                }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(46,204,113,0.3)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}>
                  <Icon style={{ fontSize: 15 }} />
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="col-6 col-lg-2">
            <h6 style={{ color: 'white', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 16 }}>Platform</h6>
            {[['/', 'Home'], ['/donations', 'Browse Food'], ['/events', 'Events'], ['/about', 'About Us'], ['/contact', 'Contact'], ['/register', 'Register']].map(([to, label]) => (
              <div key={to} className="mb-2">
                <Link to={to} style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.875rem', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = '#2ecc71'}
                  onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}>
                  {label}
                </Link>
              </div>
            ))}
          </div>

          <div className="col-6 col-lg-2">
            <h6 style={{ color: 'white', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 16 }}>For Donors</h6>
            {['Create Listings', 'Manage Requests', 'Track Donations', 'View Impact'].map(t => (
              <div key={t} className="mb-2" style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem' }}>{t}</div>
            ))}
          </div>

          <div className="col-6 col-lg-2">
            <h6 style={{ color: 'white', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 16 }}>For NGOs</h6>
            {['Browse Food', 'QR Verification', 'Delivery Tracking', 'Impact Reports'].map(t => (
              <div key={t} className="mb-2" style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem' }}>{t}</div>
            ))}
          </div>

          {/* Impact */}
          <div className="col-6 col-lg-2">
            <h6 style={{ color: 'white', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 16 }}>Impact</h6>
            <div style={{ background: 'rgba(46,204,113,0.1)', border: '1px solid rgba(46,204,113,0.2)', borderRadius: 12, padding: '14px 16px' }}>
              <div style={{ color: '#2ecc71', fontWeight: 800, fontSize: '1.5rem', lineHeight: 1 }}>2.5x</div>
              <div style={{ fontSize: '0.75rem', marginTop: 4 }}>Meals per kg<br />of rescued food</div>
            </div>
          </div>
        </div>

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center pt-4 gap-2">
          <p style={{ fontSize: '0.8rem', margin: 0 }}>
            © 2024 FoodRescue · Built with <FaHeart style={{ color: '#e74c3c' }} /> for a better world
          </p>
          <p style={{ fontSize: '0.8rem', margin: 0 }}>
            Hackathon Project · Full-Stack · React + Spring Boot
          </p>
        </div>
      </div>
    </footer>
  );
}
