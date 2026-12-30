import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { FaLeaf, FaEye, FaEyeSlash, FaArrowRight } from 'react-icons/fa';
import { getErrorMessage } from '../utils/helpers';
import MainLayout from '../layouts/MainLayout';

const DEMO = [
  { role: 'Admin', email: 'admin@foodrescue.com', password: 'admin123', color: '#dc2626', bg: '#fee2e2', emoji: '⚙️' },
  { role: 'Donor', email: 'donor@foodrescue.com', password: 'donor123', color: '#1e7a40', bg: '#dcfce7', emoji: '🍱' },
  { role: 'NGO',   email: 'ngo@foodrescue.com',   password: 'ngo123',   color: '#d97706', bg: '#fef3c7', emoji: '🏢' },
];

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Welcome back, ${user.name}! 👋`);
      if (user.role === 'ADMIN') navigate('/admin/dashboard');
      else if (user.role === 'DONOR') navigate('/donor/dashboard');
      else if (user.role === 'NGO') {
        if (user.ngoStatus === 'PENDING') navigate('/ngo/pending');
        else navigate('/ngo/dashboard');
      }
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div style={{
        minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'stretch',
        background: 'var(--gray-50)'
      }}>
        {/* Left panel — image */}
        <div className="d-none d-lg-flex" style={{
          width: '45%', position: 'relative', overflow: 'hidden'
        }}>
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80"
            alt="Food"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(135deg, rgba(13,59,30,0.85) 0%, rgba(30,122,64,0.6) 100%)'
          }} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '3rem' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: '2rem'
            }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: 'linear-gradient(135deg,#2ecc71,#f39c12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FaLeaf style={{ color: 'white', fontSize: 18 }} />
              </div>
              <span style={{ color: 'white', fontFamily: 'Poppins,sans-serif', fontWeight: 800, fontSize: '1.3rem' }}>
                Food<span style={{ color: '#2ecc71' }}>Rescue</span>
              </span>
            </div>
            <h2 style={{ color: 'white', fontWeight: 800, fontSize: '2rem', lineHeight: 1.2, marginBottom: '1rem' }}>
              Turning Waste<br />Into <span style={{ color: '#2ecc71' }}>Hope</span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '0.95rem', lineHeight: 1.7 }}>
              Every donation rescued is a meal served. Join the community that's making a real difference.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: '2rem' }}>
              {['100+ Active donations', 'Verified NGO network', 'QR-secured pickups'].map(t => (
                <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#2ecc71', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: 'white', flexShrink: 0 }}>✓</div>
                  <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.875rem' }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right panel — form */}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
          <div style={{ width: '100%', maxWidth: 420 }}>
            <div className="d-lg-none d-flex align-items-center gap-2 mb-4 justify-content-center">
              <FaLeaf style={{ color: 'var(--green-600)', fontSize: 24 }} />
              <span style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: '1.2rem' }}>FoodRescue</span>
            </div>

            <h2 style={{ fontWeight: 800, marginBottom: 6 }}>Welcome Back</h2>
            <p style={{ color: 'var(--gray-500)', marginBottom: '1.75rem', fontSize: '0.9rem' }}>
              Sign in to your account to continue
            </p>

            {/* Demo quick login */}
            <div style={{
              background: 'var(--gray-50)', borderRadius: 12, padding: '14px',
              border: '1px solid var(--gray-200)', marginBottom: '1.5rem'
            }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--gray-500)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>
                Quick Demo Login
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                {DEMO.map(d => (
                  <button key={d.role} onClick={() => setForm({ email: d.email, password: d.password })}
                    style={{
                      flex: 1, padding: '8px 4px', borderRadius: 8, border: `1.5px solid ${d.color}20`,
                      background: d.bg, color: d.color, fontWeight: 700, fontSize: '0.75rem', cursor: 'pointer',
                      transition: 'all 0.2s', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3
                    }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = d.color}
                    onMouseLeave={e => e.currentTarget.style.borderColor = `${d.color}20`}>
                    <span style={{ fontSize: 18 }}>{d.emoji}</span>
                    {d.role}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: 16 }}>
                <label className="fr-label">Email Address</label>
                <input type="email" className="form-control fr-input" required
                  placeholder="you@example.com"
                  value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
              </div>
              <div style={{ marginBottom: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <label className="fr-label" style={{ margin: 0 }}>Password</label>
                </div>
                <div style={{ position: 'relative' }}>
                  <input type={show ? 'text' : 'password'} className="form-control fr-input" required
                    placeholder="••••••••"
                    value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                    style={{ paddingRight: 44 }} />
                  <button type="button" onClick={() => setShow(!show)}
                    style={{
                      position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                      background: 'none', border: 'none', color: 'var(--gray-400)', cursor: 'pointer', padding: 4
                    }}>
                    {show ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>
              <button type="submit" disabled={loading}
                style={{
                  width: '100%', padding: '0.75rem', borderRadius: 10, border: 'none',
                  background: 'linear-gradient(135deg,var(--green-700),var(--green-600))',
                  color: 'white', fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  boxShadow: '0 4px 15px rgba(30,122,64,0.35)', transition: 'all 0.2s',
                  opacity: loading ? 0.8 : 1
                }}>
                {loading ? <span className="spinner-border spinner-border-sm" /> : <>Sign In <FaArrowRight /></>}
              </button>
            </form>

            <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--gray-500)' }}>
              Don't have an account?{' '}
              <Link to="/register" style={{ color: 'var(--green-700)', fontWeight: 700, textDecoration: 'none' }}>
                Create one free →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
