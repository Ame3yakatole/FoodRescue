import MainLayout from '../layouts/MainLayout';
import { Link } from 'react-router-dom';
import {
  FaLeaf, FaHeart, FaUsers, FaShieldAlt, FaRocket,
  FaArrowRight, FaCheckCircle, FaLinkedin, FaGithub
} from 'react-icons/fa';

const TEAM = [
  {
    name: 'Ameya Parab',
    role: 'Full-Stack Developer',
    bio: 'Built the entire FoodRescue platform — Spring Boot backend, React frontend, JWT auth and QR verification.',
    img: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80',
    linkedin: '#', github: '#',
  },
  {
    name: 'Priya Sharma',
    role: 'UI/UX Designer',
    bio: 'Designed the visual identity, user flows and responsive interface that makes FoodRescue easy to use.',
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    linkedin: '#', github: '#',
  },
  {
    name: 'Rahul Verma',
    role: 'Backend Architect',
    bio: 'Engineered the donation workflow, QR pickup verification and scheduled expiry system.',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    linkedin: '#', github: '#',
  },
  {
    name: 'Anjali Singh',
    role: 'Community & NGO Relations',
    bio: 'Onboarded NGO partners, gathered field requirements and ensured the platform solves real hunger problems.',
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    linkedin: '#', github: '#',
  },
];

const MILESTONES = [
  { year: '2024 Q1', title: 'Idea & Research', desc: 'Identified the food waste gap between restaurants and NGOs in India.' },
  { year: '2024 Q2', title: 'MVP Built', desc: 'Shipped core donation listing, NGO verification and pickup request workflow.' },
  { year: '2024 Q3', title: 'QR Verification', desc: 'Added QR-based pickup confirmation and end-to-end donation tracking.' },
  { year: '2024 Q4', title: 'Hackathon Launch', desc: 'Presenting FoodRescue as a production-ready platform to judges and partners.' },
];

const VALUES = [
  { icon: '🌱', title: 'Zero Waste', desc: 'Every kilogram of food rescued is a step toward a sustainable food system.' },
  { icon: '🤝', title: 'Trust & Verification', desc: 'Every NGO is admin-verified before accessing donations to ensure integrity.' },
  { icon: '⚡', title: 'Speed Matters', desc: 'Food has a deadline. Our platform is built for urgency — real-time, automated and fast.' },
  { icon: '🔒', title: 'Secure by Design', desc: 'JWT authentication, role-based access and QR verification at every step.' },
  { icon: '📊', title: 'Impact First', desc: 'We measure meals rescued, not just donations listed. Numbers that actually matter.' },
  { icon: '❤️', title: 'Community Driven', desc: 'Built by people who believe technology should solve real human problems.' },
];

export default function AboutPage() {
  return (
    <MainLayout>

      {/* ── Hero ─────────────────────────────────────────── */}
      <section style={{
        background: 'linear-gradient(135deg,#0a2114 0%,#0d3b1e 50%,#1e7a40 100%)',
        padding: '5rem 0 4rem', position: 'relative', overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.04,
          backgroundImage: 'radial-gradient(circle,white 1px,transparent 1px)',
          backgroundSize: '30px 30px'
        }} />
        <div style={{ position: 'absolute', top: '20%', right: '10%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle,rgba(46,204,113,0.15),transparent 70%)', pointerEvents: 'none' }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(46,204,113,0.15)', border: '1px solid rgba(46,204,113,0.3)',
              borderRadius: 999, padding: '6px 18px', marginBottom: '1.5rem'
            }}>
              <FaLeaf style={{ color: '#2ecc71' }} />
              <span style={{ color: '#2ecc71', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Our Story
              </span>
            </div>
            <h1 style={{ fontSize: 'clamp(2rem,5vw,3.2rem)', fontWeight: 900, color: 'white', lineHeight: 1.15, marginBottom: '1.25rem' }}>
              We Built FoodRescue to<br />
              <span style={{ background: 'linear-gradient(90deg,#2ecc71,#f39c12)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                End Preventable Hunger
              </span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.05rem', lineHeight: 1.75 }}>
              Every day, tonnes of perfectly edible food is discarded by restaurants and caterers while millions go to bed hungry.
              FoodRescue bridges that gap — one verified pickup at a time.
            </p>
          </div>
        </div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
          <svg viewBox="0 0 1440 48" fill="none"><path d="M0 48L720 0L1440 48H0Z" fill="#f8fafc" /></svg>
        </div>
      </section>

      {/* ── Mission Stats ─────────────────────────────────── */}
      <section style={{ background: '#f8fafc', padding: '4rem 0' }}>
        <div className="container">
          <div className="row g-4 justify-content-center">
            {[
              { n: '40%', label: 'Food wasted in India daily', icon: '♻️' },
              { n: '800M+', label: 'People face food insecurity', icon: '🌍' },
              { n: '2.5×', label: 'Meals rescued per kg of food', icon: '🍽️' },
              { n: '₹0', label: 'Cost to donors or NGOs', icon: '💚' },
            ].map(s => (
              <div key={s.label} className="col-6 col-md-3">
                <div style={{
                  background: 'white', borderRadius: 16, padding: '1.75rem', textAlign: 'center',
                  border: '1px solid #e2e8f0', boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
                  transition: 'all 0.2s'
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.1)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.05)'; }}>
                  <div style={{ fontSize: 32, marginBottom: 8 }}>{s.icon}</div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#1e7a40', lineHeight: 1 }}>{s.n}</div>
                  <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: 6 }}>{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Our Story ─────────────────────────────────────── */}
      <section style={{ background: 'white', padding: '5rem 0' }}>
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div style={{ position: 'relative' }}>
                <div style={{ borderRadius: 20, overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.12)' }}>
                  <img src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&q=80"
                    alt="Volunteers" style={{ width: '100%', height: 420, objectFit: 'cover' }} />
                </div>
                <div style={{
                  position: 'absolute', bottom: -20, right: -20,
                  background: 'linear-gradient(135deg,#1e7a40,#2ecc71)',
                  borderRadius: 16, padding: '1.25rem 1.5rem', boxShadow: '0 8px 30px rgba(30,122,64,0.4)',
                  color: 'white', textAlign: 'center', minWidth: 140
                }}>
                  <div style={{ fontSize: '2rem', fontWeight: 900, lineHeight: 1 }}>500+</div>
                  <div style={{ fontSize: '0.78rem', opacity: 0.85, marginTop: 4 }}>Meals Rescued</div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#dcfce7', borderRadius: 999, padding: '5px 14px', marginBottom: '1rem' }}>
                <FaHeart style={{ color: '#1e7a40', fontSize: 12 }} />
                <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#1e7a40', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Why We Built This</span>
              </div>
              <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1.25rem', lineHeight: 1.2 }}>
                The Problem We Saw Every Day
              </h2>
              <p style={{ color: '#64748b', lineHeight: 1.8, marginBottom: '1rem' }}>
                Our team witnessed restaurants throwing away perfectly good food at the end of every shift — not out of negligence, but because there was no easy way to connect with the NGOs just a few kilometres away who desperately needed it.
              </p>
              <p style={{ color: '#64748b', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                FoodRescue is our answer. A platform where a donor can list surplus food in under 2 minutes, a verified NGO can request it instantly, and a QR code confirms the handoff — all tracked from listing to final delivery.
              </p>
              {['Built for speed — food expires fast', 'Admin-verified NGOs only — no fraud', 'Full tracking from listing to delivery', 'Free for every donor and NGO'].map(p => (
                <div key={p} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  <FaCheckCircle style={{ color: '#1e7a40', flexShrink: 0 }} />
                  <span style={{ fontSize: '0.9rem', color: '#374151' }}>{p}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ────────────────────────────────────────── */}
      <section style={{ background: '#f8fafc', padding: '5rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#dcfce7', borderRadius: 999, padding: '5px 14px', marginBottom: '1rem' }}>
              <FaShieldAlt style={{ color: '#1e7a40', fontSize: 12 }} />
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#1e7a40', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Our Values</span>
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>What Drives Us</h2>
          </div>
          <div className="row g-4">
            {VALUES.map(v => (
              <div key={v.title} className="col-md-6 col-lg-4">
                <div style={{
                  background: 'white', borderRadius: 16, padding: '1.75rem',
                  border: '1px solid #e2e8f0', height: '100%',
                  transition: 'all 0.2s', position: 'relative', overflow: 'hidden'
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.08)'; e.currentTarget.style.borderColor = '#bbf7d0'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = '#e2e8f0'; }}>
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg,#1e7a40,#2ecc71)' }} />
                  <div style={{ fontSize: 32, marginBottom: 12 }}>{v.icon}</div>
                  <h6 style={{ fontWeight: 700, marginBottom: 8 }}>{v.title}</h6>
                  <p style={{ fontSize: '0.85rem', color: '#64748b', margin: 0, lineHeight: 1.6 }}>{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ──────────────────────────────────────── */}
      <section style={{ background: 'white', padding: '5rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#dcfce7', borderRadius: 999, padding: '5px 14px', marginBottom: '1rem' }}>
              <FaRocket style={{ color: '#1e7a40', fontSize: 12 }} />
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#1e7a40', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Our Journey</span>
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>How We Got Here</h2>
          </div>
          <div style={{ position: 'relative', maxWidth: 700, margin: '0 auto' }}>
            <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 2, background: 'linear-gradient(to bottom,#1e7a40,#2ecc71)', transform: 'translateX(-50%)' }} className="d-none d-md-block" />
            {MILESTONES.map((m, i) => (
              <div key={m.year} className="row mb-4 align-items-center" style={{ position: 'relative' }}>
                <div className={`col-md-5 ${i % 2 === 0 ? 'text-md-end' : 'order-md-last'}`}>
                  <div style={{ background: i % 2 === 0 ? '#dcfce7' : '#fef3c7', borderRadius: 14, padding: '1.25rem 1.5rem' }}>
                    <div style={{ fontSize: '0.72rem', fontWeight: 700, color: i % 2 === 0 ? '#15803d' : '#d97706', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{m.year}</div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: 4 }}>{m.title}</div>
                    <div style={{ fontSize: '0.82rem', color: '#64748b' }}>{m.desc}</div>
                  </div>
                </div>
                <div className="col-md-2 d-flex justify-content-center">
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#1e7a40,#2ecc71)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: '0.85rem', boxShadow: '0 0 0 5px rgba(30,122,64,0.15)', zIndex: 1 }}>
                    {i + 1}
                  </div>
                </div>
                <div className={`col-md-5 ${i % 2 === 0 ? '' : ''}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ──────────────────────────────────────────── */}
      <section style={{ background: '#f8fafc', padding: '5rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#dcfce7', borderRadius: 999, padding: '5px 14px', marginBottom: '1rem' }}>
              <FaUsers style={{ color: '#1e7a40', fontSize: 12 }} />
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#1e7a40', textTransform: 'uppercase', letterSpacing: '0.08em' }}>The Team</span>
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Built by Passionate People</h2>
          </div>
          <div className="row g-4 justify-content-center">
            {TEAM.map(m => (
              <div key={m.name} className="col-md-6 col-lg-3">
                <div style={{ background: 'white', borderRadius: 20, overflow: 'hidden', border: '1px solid #e2e8f0', textAlign: 'center', transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.1)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
                  <div style={{ position: 'relative', height: 180, overflow: 'hidden' }}>
                    <img src={m.img} alt={m.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(13,59,30,0.6),transparent 50%)' }} />
                  </div>
                  <div style={{ padding: '1.25rem' }}>
                    <h6 style={{ fontWeight: 800, marginBottom: 2 }}>{m.name}</h6>
                    <div style={{ fontSize: '0.75rem', color: '#1e7a40', fontWeight: 700, marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{m.role}</div>
                    <p style={{ fontSize: '0.8rem', color: '#64748b', lineHeight: 1.5, margin: 0 }}>{m.bio}</p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 14 }}>
                      {[FaLinkedin, FaGithub].map((Icon, i) => (
                        <a key={i} href="#" style={{ width: 32, height: 32, borderRadius: 8, background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#475569', textDecoration: 'none', transition: 'all 0.2s' }}
                          onMouseEnter={e => { e.currentTarget.style.background = '#1e7a40'; e.currentTarget.style.color = 'white'; }}
                          onMouseLeave={e => { e.currentTarget.style.background = '#f1f5f9'; e.currentTarget.style.color = '#475569'; }}>
                          <Icon style={{ fontSize: 14 }} />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────── */}
      <section style={{ background: 'linear-gradient(135deg,#0a2114,#1e7a40)', padding: '5rem 0', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: 600 }}>
          <h2 style={{ color: 'white', fontWeight: 800, fontSize: '2rem', marginBottom: '1rem' }}>Ready to Join Our Mission?</h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '2rem' }}>Become part of the solution. Register as a donor or NGO and start making an impact today.</p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/register" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none',
              background: 'linear-gradient(135deg,#2ecc71,#1e7a40)', color: 'white',
              borderRadius: 999, padding: '0.75rem 2rem', fontWeight: 700, fontSize: '0.95rem',
              boxShadow: '0 8px 25px rgba(46,204,113,0.35)'
            }}>Get Started <FaArrowRight /></Link>
            <Link to="/contact" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none',
              color: 'rgba(255,255,255,0.85)', border: '1.5px solid rgba(255,255,255,0.35)',
              borderRadius: 999, padding: '0.75rem 2rem', fontWeight: 700, fontSize: '0.95rem'
            }}>Contact Us</Link>
          </div>
        </div>
      </section>

    </MainLayout>
  );
}
