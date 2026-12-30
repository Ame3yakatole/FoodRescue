import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { publicAPI } from '../services/api';
import DonationCard from '../components/common/DonationCard';
import MainLayout from '../layouts/MainLayout';
import {
  FaArrowRight, FaLeaf, FaHandsHelping, FaQrcode,
  FaChartLine, FaCheckCircle, FaStar, FaUtensils,
  FaTruck, FaShieldAlt, FaPlay
} from 'react-icons/fa';

const COUNTER_DURATION = 2000;

function useCountUp(target, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start || !target) return;
    let startTime = null;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / COUNTER_DURATION, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
      else setCount(target);
    };
    requestAnimationFrame(step);
  }, [target, start]);
  return count;
}

function CounterCard({ value, label, suffix = '', prefix = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const count = useCountUp(value, visible);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ textAlign: 'center' }}>
      <div style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, color: 'white', lineHeight: 1 }}>
        {prefix}{count.toLocaleString()}{suffix}
      </div>
      <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.65)', marginTop: 6, fontWeight: 500 }}>{label}</div>
    </div>
  );
}

export default function LandingPage() {
  const [stats, setStats] = useState(null);
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    publicAPI.getStats().then(r => setStats(r.data.data)).catch(() => {});
    publicAPI.getAvailableDonations().then(r => setFeatured(r.data.data?.slice(0, 3) || [])).catch(() => {});
  }, []);

  return (
    <MainLayout>

      {/* ═══ HERO ═══════════════════════════════════════════ */}
      <section style={{
        background: 'linear-gradient(135deg, #0a2114 0%, #0d3b1e 40%, #1a5c32 70%, #1e7a40 100%)',
        minHeight: '92vh', position: 'relative', overflow: 'hidden',
        display: 'flex', alignItems: 'center'
      }}>
        {/* Background pattern */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.04,
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '32px 32px'
        }} />
        {/* Glow blobs */}
        <div style={{
          position: 'absolute', top: '15%', right: '8%',
          width: 500, height: 500, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(46,204,113,0.18) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />
        <div style={{
          position: 'absolute', bottom: '5%', left: '5%',
          width: 300, height: 300, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(243,156,18,0.15) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 2, paddingTop: '3rem', paddingBottom: '3rem' }}>
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="animate-fadeup">
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  background: 'rgba(46,204,113,0.15)', border: '1px solid rgba(46,204,113,0.3)',
                  borderRadius: 999, padding: '6px 16px', marginBottom: '1.5rem'
                }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#2ecc71', animation: 'pulse-green 2s infinite' }} />
                  <span style={{ color: '#2ecc71', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    Fighting Food Waste
                  </span>
                </div>

                <h1 style={{
                  fontSize: 'clamp(2.2rem,5vw,3.6rem)', fontWeight: 900,
                  color: 'white', lineHeight: 1.1, marginBottom: '1.5rem'
                }}>
                  Rescue Food.<br />
                  <span style={{
                    background: 'linear-gradient(90deg,#2ecc71,#f39c12)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
                  }}>
                    Feed Communities.
                  </span><br />
                  Create Impact.
                </h1>

                <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.72)', marginBottom: '2rem', lineHeight: 1.7, maxWidth: 500 }}>
                  FoodRescue connects surplus food from restaurants, caterers and events directly to verified NGOs — before it goes to waste.
                </p>

                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <Link to="/register" className="btn-primary-custom" style={{
                    display: 'inline-flex', alignItems: 'center', gap: 8,
                    textDecoration: 'none', fontSize: '0.95rem'
                  }}>
                    Start Donating <FaArrowRight />
                  </Link>
                  <Link to="/donations" className="btn-ghost" style={{
                    display: 'inline-flex', alignItems: 'center', gap: 8,
                    textDecoration: 'none', fontSize: '0.95rem'
                  }}>
                    Browse Food
                  </Link>
                </div>

                {/* Trust badges */}
                <div style={{ display: 'flex', gap: 24, marginTop: '2.5rem', flexWrap: 'wrap' }}>
                  {[
                    { icon: '🏆', text: 'Hackathon Ready' },
                    { icon: '🔒', text: 'Secure & Verified' },
                    { icon: '⚡', text: 'Real-time Updates' },
                  ].map(b => (
                    <div key={b.text} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                      <span style={{ fontSize: 18 }}>{b.icon}</span>
                      <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', fontWeight: 500 }}>{b.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Hero visual */}
            <div className="col-lg-6 d-none d-lg-block animate-fadeup-delay">
              <div style={{ position: 'relative' }}>
                {/* Main image */}
                <div className="animate-float" style={{
                  borderRadius: 24, overflow: 'hidden',
                  boxShadow: '0 30px 80px rgba(0,0,0,0.5)',
                  border: '2px solid rgba(46,204,113,0.3)'
                }}>
                  <img
                    src="https://images.unsplash.com/photo-1593113630400-ea4288922497?w=680&q=80"
                    alt="Food donation"
                    style={{ width: '100%', height: 420, objectFit: 'cover', display: 'block' }}
                  />
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(135deg, rgba(13,59,30,0.3) 0%, transparent 60%)'
                  }} />
                </div>

                {/* Floating stat cards */}
                <div style={{
                  position: 'absolute', top: 20, left: -30,
                  background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(12px)',
                  borderRadius: 14, padding: '12px 18px', boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
                  border: '1px solid rgba(255,255,255,0.8)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 28 }}>🍱</span>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '1.1rem', color: '#0d3b1e', lineHeight: 1 }}>
                        {stats?.totalDonations || '100+'}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600 }}>Donations Listed</div>
                    </div>
                  </div>
                </div>

                <div style={{
                  position: 'absolute', bottom: 30, right: -20,
                  background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(12px)',
                  borderRadius: 14, padding: '12px 18px', boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
                  border: '1px solid rgba(255,255,255,0.8)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 28 }}>🏢</span>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '1.1rem', color: '#0d3b1e', lineHeight: 1 }}>
                        {stats?.verifiedNgos || '20+'}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600 }}>Verified NGOs</div>
                    </div>
                  </div>
                </div>

                <div style={{
                  position: 'absolute', top: '45%', right: -25,
                  background: 'linear-gradient(135deg,#1e7a40,#2ecc71)',
                  borderRadius: 14, padding: '12px 18px', boxShadow: '0 8px 32px rgba(30,122,64,0.4)',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 24 }}>🍽️</span>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '1rem', color: 'white', lineHeight: 1 }}>
                        {stats?.estimatedMeals || '500+'}
                      </div>
                      <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.8)', fontWeight: 600 }}>Meals Rescued</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave bottom */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H0Z" fill="#f8fafc"/>
          </svg>
        </div>
      </section>



      {/* ═══ HOW IT WORKS ═══════════════════════════════════ */}
      <section style={{ padding: '5rem 0', background: 'white' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <div className="section-label"><FaLeaf /> How It Works</div>
            <h2 className="section-title">Three Steps to Rescue Food</h2>
            <p className="section-subtitle mx-auto mt-3">
              From listing to delivery — a seamless, verified, QR-powered food rescue workflow.
            </p>
          </div>

          <div className="row g-4 align-items-center">
            <div className="col-lg-5 d-none d-lg-block">
              <div style={{ borderRadius: 20, overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.12)' }}>
                <img
                  src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&q=80"
                  alt="Food rescue process"
                  style={{ width: '100%', height: 480, objectFit: 'cover' }}
                />
              </div>
            </div>
            <div className="col-lg-7">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {[
                  {
                    step: '01', icon: <FaUtensils />, color: '#1e7a40', bg: '#dcfce7',
                    title: 'Donor Lists Surplus Food',
                    desc: 'Restaurants and caterers post surplus food with photos, quantity, location and a pickup deadline. It takes under 2 minutes.'
                  },
                  {
                    step: '02', icon: <FaHandsHelping />, color: '#d97706', bg: '#fef3c7',
                    title: 'Verified NGO Requests Pickup',
                    desc: 'Admin-verified NGOs browse available donations by city and category, then send a pickup request to the donor.'
                  },
                  {
                    step: '03', icon: <FaQrcode />, color: '#7c3aed', bg: '#ede9fe',
                    title: 'QR Scan Confirms Handoff',
                    desc: 'Donor approves and a unique QR code is generated. NGO scans it at pickup to verify — then confirms final delivery.'
                  },
                ].map(item => (
                  <div key={item.step} style={{
                    display: 'flex', gap: '1.25rem', alignItems: 'flex-start',
                    background: 'var(--gray-50)', borderRadius: 16, padding: '1.25rem',
                    border: '1px solid var(--gray-200)', transition: 'all 0.2s'
                  }}
                    onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)'; e.currentTarget.style.transform = 'translateX(4px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateX(0)'; }}>
                    <div style={{
                      width: 52, height: 52, borderRadius: 14, flexShrink: 0,
                      background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: item.color, fontSize: 22
                    }}>
                      {item.icon}
                    </div>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                        <span style={{
                          fontSize: '0.68rem', fontWeight: 800, letterSpacing: '0.1em',
                          color: item.color, background: item.bg,
                          padding: '2px 8px', borderRadius: 20
                        }}>{item.step}</span>
                        <h6 style={{ margin: 0, fontWeight: 700, fontSize: '0.95rem' }}>{item.title}</h6>
                      </div>
                      <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--gray-500)', lineHeight: 1.6 }}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

            {/* ═══ IMPACT COUNTERS ════════════════════════════════ */}
      {stats && (
        <section style={{ background: 'linear-gradient(135deg,#0d3b1e,#1e7a40)', padding: '3rem 0' }}>
          <div className="container">
            <div className="row g-4 justify-content-center">
              {[
                { value: stats.totalDonations, label: 'Total Donations', suffix: '+' },
                { value: Math.round(stats.totalQuantityRescued || 0), label: 'Kg Food Rescued', suffix: ' kg' },
                { value: stats.estimatedMeals, label: 'Meals Estimated', suffix: '+' },
                { value: stats.verifiedNgos, label: 'NGOs Connected', suffix: '+' },
              ].map(c => (
                <div key={c.label} className="col-6 col-md-3">
                  <CounterCard {...c} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══ FEATURED DONATIONS ══════════════════════════════ */}
      {featured.length > 0 && (
        <section style={{ padding: '5rem 0', background: 'var(--gray-50)' }}>
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', flexWrap: 'wrap', gap: 16 }}>
              <div>
                <div className="section-label"><FaLeaf /> Live Listings</div>
                <h2 className="section-title" style={{ fontSize: '2rem', margin: 0 }}>Available Right Now</h2>
              </div>
              <Link to="/donations" style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                color: 'var(--green-700)', textDecoration: 'none',
                fontWeight: 700, fontSize: '0.9rem',
                border: '1.5px solid var(--green-700)',
                borderRadius: 999, padding: '8px 20px', transition: 'all 0.2s'
              }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--green-700)'; e.currentTarget.style.color = 'white'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--green-700)'; }}>
                View All <FaArrowRight />
              </Link>
            </div>
            <div className="row g-4">
              {featured.map(d => (
                <div key={d.id} className="col-md-6 col-lg-4">
                  <DonationCard donation={d} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══ BENEFITS ════════════════════════════════════════ */}
      <section style={{ padding: '5rem 0', background: 'white' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <div className="section-label"><FaStar /> Benefits</div>
            <h2 className="section-title">Built for Everyone</h2>
          </div>
          <div className="row g-4">
            {/* Donor side */}
            <div className="col-lg-6">
              <div style={{
                borderRadius: 20, overflow: 'hidden',
                boxShadow: '0 10px 40px rgba(0,0,0,0.1)', height: '100%'
              }}>
                <div style={{ position: 'relative', height: 220 }}>
                  <img
                    src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80"
                    alt="Restaurant donor"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(to top, rgba(13,59,30,0.9) 0%, rgba(13,59,30,0.3) 60%)'
                  }} />
                  <div style={{ position: 'absolute', bottom: 20, left: 24 }}>
                    <span style={{ background: '#2ecc71', color: 'white', borderRadius: 999, padding: '5px 14px', fontSize: '0.75rem', fontWeight: 700 }}>For Donors</span>
                    <h4 style={{ color: 'white', fontWeight: 800, marginTop: 8, marginBottom: 0 }}>Restaurants & Caterers</h4>
                  </div>
                </div>
                <div style={{ padding: '1.75rem', background: 'white' }}>
                  {[
                    { icon: '♻️', t: 'Reduce food waste and disposal costs' },
                    { icon: '📸', t: 'List donations with photos in minutes' },
                    { icon: '🤝', t: 'Choose the NGO that best fits your cause' },
                    { icon: '📊', t: 'Track your donation impact over time' },
                    { icon: '🏆', t: "Build your brand's CSR reputation" },
                  ].map(b => (
                    <div key={b.t} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                      <span style={{
                        width: 34, height: 34, borderRadius: 9, background: '#dcfce7',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0
                      }}>{b.icon}</span>
                      <span style={{ fontSize: '0.875rem', color: 'var(--gray-700)', fontWeight: 500 }}>{b.t}</span>
                    </div>
                  ))}
                  <Link to="/register" className="btn-primary-custom" style={{
                    display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 8,
                    textDecoration: 'none', fontSize: '0.875rem'
                  }}>
                    Register as Donor <FaArrowRight />
                  </Link>
                </div>
              </div>
            </div>

            {/* NGO side */}
            <div className="col-lg-6">
              <div style={{
                borderRadius: 20, overflow: 'hidden',
                boxShadow: '0 10px 40px rgba(0,0,0,0.1)', height: '100%'
              }}>
                <div style={{ position: 'relative', height: 220 }}>
                  <img
                    src="https://images.unsplash.com/photo-1593113616828-6f22bca04804?w=600&q=80"
                    alt="NGO workers"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(to top, rgba(120,53,15,0.9) 0%, rgba(120,53,15,0.3) 60%)'
                  }} />
                  <div style={{ position: 'absolute', bottom: 20, left: 24 }}>
                    <span style={{ background: '#f39c12', color: 'white', borderRadius: 999, padding: '5px 14px', fontSize: '0.75rem', fontWeight: 700 }}>For NGOs</span>
                    <h4 style={{ color: 'white', fontWeight: 800, marginTop: 8, marginBottom: 0 }}>Verified Organizations</h4>
                  </div>
                </div>
                <div style={{ padding: '1.75rem', background: 'white' }}>
                  {[
                    { icon: '🔍', t: 'Browse food by city and category' },
                    { icon: '⏱️', t: 'Real-time expiry countdowns on all listings' },
                    { icon: '📱', t: 'QR-based pickup verification' },
                    { icon: '📦', t: 'Full tracking from approval to delivery' },
                    { icon: '🌍', t: 'Expand your food rescue coverage area' },
                  ].map(b => (
                    <div key={b.t} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                      <span style={{
                        width: 34, height: 34, borderRadius: 9, background: '#fef3c7',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0
                      }}>{b.icon}</span>
                      <span style={{ fontSize: '0.875rem', color: 'var(--gray-700)', fontWeight: 500 }}>{b.t}</span>
                    </div>
                  ))}
                  <Link to="/register" style={{
                    display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 8,
                    textDecoration: 'none', fontSize: '0.875rem', fontWeight: 700,
                    color: '#d97706', border: '1.5px solid #d97706',
                    borderRadius: 999, padding: '8px 20px', transition: 'all 0.2s'
                  }}
                    onMouseEnter={e => { e.currentTarget.style.background = '#d97706'; e.currentTarget.style.color = 'white'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#d97706'; }}>
                    Register as NGO <FaArrowRight />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FEATURES GRID ══════════════════════════════════ */}
      <section style={{ padding: '5rem 0', background: 'var(--gray-50)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <div className="section-label"><FaShieldAlt /> Platform Features</div>
            <h2 className="section-title">Everything You Need</h2>
          </div>
          <div className="row g-4">
            {[
              { emoji: '🔒', title: 'JWT Security', desc: 'Role-based access control with BCrypt passwords and secure JWT tokens.', color: '#1e7a40', bg: '#dcfce7' },
              { emoji: '📱', title: 'QR Verification', desc: 'Unique QR codes for each pickup — scanned at handoff to prevent fraud.', color: '#7c3aed', bg: '#ede9fe' },
              { emoji: '⚡', title: 'Auto-Expiry', desc: 'Donations automatically expire past deadline — no stale listings.', color: '#d97706', bg: '#fef3c7' },
              { emoji: '🗺️', title: 'Location Search', desc: 'Filter available food by city to find donations near your NGO.', color: '#0369a1', bg: '#e0f2fe' },
              { emoji: '📊', title: 'Impact Dashboard', desc: 'Real-time stats — meals rescued, kg saved, NGOs connected.', color: '#dc2626', bg: '#fee2e2' },
              { emoji: '🔄', title: 'Full Tracking', desc: 'End-to-end status tracking from listing to final delivery confirmation.', color: '#0d9488', bg: '#ccfbf1' },
            ].map(f => (
              <div key={f.title} className="col-md-6 col-lg-4">
                <div className="fr-card h-100 p-4" style={{ cursor: 'default' }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: 14, background: f.bg,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 24, marginBottom: 16
                  }}>
                    {f.emoji}
                  </div>
                  <h6 style={{ fontWeight: 700, marginBottom: 8, color: 'var(--gray-900)' }}>{f.title}</h6>
                  <p style={{ fontSize: '0.85rem', color: 'var(--gray-500)', margin: 0, lineHeight: 1.6 }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TESTIMONIAL / STORY ════════════════════════════ */}
      <section style={{ padding: '5rem 0', background: 'white' }}>
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div style={{
                borderRadius: 20, overflow: 'hidden',
                boxShadow: '0 20px 60px rgba(0,0,0,0.12)',
                position: 'relative'
              }}>
                <img
                  src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=600&q=80"
                  alt="Community meal"
                  style={{ width: '100%', height: 400, objectFit: 'cover' }}
                />
                <div style={{
                  position: 'absolute', bottom: 24, left: 24, right: 24,
                  background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(8px)',
                  borderRadius: 14, padding: '16px 20px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ fontSize: 32 }}>❝</span>
                    <div>
                      <div style={{ fontSize: '0.875rem', fontStyle: 'italic', color: 'var(--gray-700)', lineHeight: 1.5 }}>
                        "FoodRescue helped us feed 200 extra families every week from restaurant surplus."
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--green-700)', fontWeight: 700, marginTop: 6 }}>
                        — Hope Foundation, Mumbai
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="section-label"><FaHandsHelping /> Our Mission</div>
              <h2 className="section-title" style={{ fontSize: '2rem' }}>
                Every Meal Matters
              </h2>
              <p style={{ fontSize: '1rem', color: 'var(--gray-500)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                Over 40% of food produced in India is wasted while millions go hungry. FoodRescue bridges that gap by creating a live marketplace where surplus food finds its way to people who need it — fast.
              </p>
              <div className="row g-3">
                {[
                  { n: '40%', t: 'Food wasted in India daily' },
                  { n: '800M', t: 'People face food insecurity globally' },
                  { n: '2.5×', t: 'Meals per kg with our conversion factor' },
                  { n: '0₹', t: 'Cost to donors or NGOs' },
                ].map(s => (
                  <div key={s.t} className="col-6">
                    <div style={{
                      background: 'var(--gray-50)', borderRadius: 12, padding: '14px',
                      border: '1px solid var(--gray-200)'
                    }}>
                      <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--green-700)' }}>{s.n}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--gray-500)', marginTop: 2 }}>{s.t}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CTA BANNER ══════════════════════════════════════ */}
      <section style={{
        margin: '0', padding: '5rem 0',
        background: 'linear-gradient(135deg, #0a2114 0%, #1e7a40 50%, #0a2114 100%)',
        position: 'relative', overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.05,
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }} />
        <div className="container" style={{ position: 'relative', textAlign: 'center' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(46,204,113,0.15)', border: '1px solid rgba(46,204,113,0.3)',
            borderRadius: 999, padding: '6px 16px', marginBottom: '1.5rem'
          }}>
            <FaLeaf style={{ color: '#2ecc71' }} />
            <span style={{ color: '#2ecc71', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Join the Movement
            </span>
          </div>
          <h2 style={{ fontSize: 'clamp(1.8rem,4vw,3rem)', fontWeight: 900, color: 'white', marginBottom: '1rem' }}>
            Ready to Make a Difference?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.05rem', marginBottom: '2rem', maxWidth: 500, margin: '0 auto 2rem' }}>
            Join donors and NGOs already using FoodRescue to redirect surplus food to communities that need it.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn-primary-custom" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              textDecoration: 'none', fontSize: '1rem', padding: '0.75rem 2rem'
            }}>
              🏪 Join as Donor
            </Link>
            <Link to="/register" className="btn-ghost" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              textDecoration: 'none', fontSize: '1rem', padding: '0.75rem 2rem'
            }}>
              🏢 Register as NGO
            </Link>
          </div>
        </div>
      </section>

    </MainLayout>
  );
}
