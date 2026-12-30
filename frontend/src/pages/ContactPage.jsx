import { useState } from 'react';
import MainLayout from '../layouts/MainLayout';
import toast from 'react-hot-toast';
import {
  FaEnvelope, FaPhone, FaMapMarkerAlt, FaLeaf,
  FaArrowRight, FaTwitter, FaLinkedin, FaGithub,
  FaClock, FaHeadset
} from 'react-icons/fa';

const FAQS = [
  { q: 'Is FoodRescue free to use?', a: 'Yes — completely free for both food donors and NGOs. No listing fees, no commissions.' },
  { q: 'How long does NGO verification take?', a: 'Our admin team reviews applications within 24–48 hours on business days.' },
  { q: 'What types of food can be listed?', a: 'Cooked food, raw vegetables, fruits, bakery, dairy, packaged food, grains and more. Food must be safe for consumption and within pickup deadline.' },
  { q: 'What if a donor wants to cancel a listing?', a: 'Donors can delete listings in AVAILABLE status anytime. Once a request is approved, the donor should contact us.' },
  { q: 'How does the QR pickup work?', a: 'When a donor approves a request, a unique QR code is generated. The NGO scans it at pickup time to verify the handoff — preventing fraud and duplicates.' },
  { q: 'Can I register my restaurant as a donor?', a: "Absolutely. Any restaurant, caterer, event organiser or food business can register as a donor and start listing surplus food immediately." },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '', type: 'general' });
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      toast.success('Message sent! We will get back to you within 24 hours. 🌱');
      setForm({ name: '', email: '', subject: '', message: '', type: 'general' });
      setLoading(false);
    }, 1200);
  };

  return (
    <MainLayout>

      {/* ── Hero ─────────────────────────────────────────── */}
      <section style={{
        background: 'linear-gradient(135deg,#0a2114 0%,#1e7a40 100%)',
        padding: '4.5rem 0 3rem', position: 'relative', overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.04, backgroundImage: 'radial-gradient(circle,white 1px,transparent 1px)', backgroundSize: '28px 28px' }} />
        <div style={{ position: 'absolute', top: '10%', right: '8%', width: 350, height: 350, borderRadius: '50%', background: 'radial-gradient(circle,rgba(46,204,113,0.18),transparent 70%)', pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(46,204,113,0.15)', border: '1px solid rgba(46,204,113,0.3)', borderRadius: 999, padding: '6px 18px', marginBottom: '1.5rem' }}>
            <FaHeadset style={{ color: '#2ecc71' }} />
            <span style={{ color: '#2ecc71', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Get In Touch</span>
          </div>
          <h1 style={{ fontSize: 'clamp(2rem,5vw,3rem)', fontWeight: 900, color: 'white', marginBottom: '1rem' }}>
            We Would Love to <span style={{ background: 'linear-gradient(90deg,#2ecc71,#f39c12)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Hear From You</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.05rem', maxWidth: 540, margin: '0 auto' }}>
            Whether you are a donor, NGO, volunteer or just curious — reach out and we will respond within 24 hours.
          </p>
        </div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
          <svg viewBox="0 0 1440 48" fill="none"><path d="M0 48L720 0L1440 48H0Z" fill="#f8fafc" /></svg>
        </div>
      </section>

      {/* ── Contact cards ─────────────────────────────────── */}
      <section style={{ background: '#f8fafc', padding: '3rem 0' }}>
        <div className="container">
          <div className="row g-4 justify-content-center">
            {[
              { icon: <FaEnvelope />, title: 'Email Us', detail: 'hello@foodrescue.in', sub: 'We reply within 24 hours', color: '#1e7a40', bg: '#dcfce7' },
              { icon: <FaPhone />, title: 'Call Us', detail: '+91 98765 43210', sub: 'Mon–Sat, 9AM – 6PM IST', color: '#1d4ed8', bg: '#dbeafe' },
              { icon: <FaMapMarkerAlt />, title: 'Our Office', detail: 'Mumbai, Maharashtra', sub: 'India 400001', color: '#dc2626', bg: '#fee2e2' },
              { icon: <FaClock />, title: 'Response Time', detail: '< 24 Hours', sub: 'On business days', color: '#d97706', bg: '#fef3c7' },
            ].map(c => (
              <div key={c.title} className="col-6 col-md-3">
                <div style={{
                  background: 'white', borderRadius: 16, padding: '1.5rem', textAlign: 'center',
                  border: '1px solid #e2e8f0', transition: 'all 0.2s'
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.08)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: c.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', color: c.color, fontSize: 20 }}>
                    {c.icon}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.85rem', marginBottom: 4 }}>{c.title}</div>
                  <div style={{ fontWeight: 800, fontSize: '0.95rem', color: c.color }}>{c.detail}</div>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: 4 }}>{c.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Form + Map ────────────────────────────────────── */}
      <section style={{ background: 'white', padding: '5rem 0' }}>
        <div className="container">
          <div className="row g-5 align-items-start">

            {/* Contact Form */}
            <div className="col-lg-7">
              <div style={{ background: 'white', borderRadius: 20, padding: '2.5rem', border: '1px solid #e2e8f0', boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
                <div style={{ marginBottom: '2rem' }}>
                  <h2 style={{ fontWeight: 800, marginBottom: 6, fontSize: '1.6rem' }}>Send Us a Message</h2>
                  <p style={{ color: '#64748b', fontSize: '0.9rem', margin: 0 }}>Fill in the form and we will reach out shortly.</p>
                </div>

                {/* Inquiry type */}
                <div style={{ display: 'flex', gap: 10, marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                  {[
                    { v: 'general', label: '💬 General' },
                    { v: 'donor',   label: '🍱 Donor Query' },
                    { v: 'ngo',     label: '🏢 NGO Query' },
                    { v: 'partner', label: '🤝 Partnership' },
                    { v: 'bug',     label: '🐛 Bug Report' },
                  ].map(t => (
                    <button key={t.v} type="button"
                      onClick={() => set('type', t.v)}
                      style={{
                        padding: '6px 14px', borderRadius: 999, fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer',
                        transition: 'all 0.2s',
                        background: form.type === t.v ? '#1e7a40' : '#f1f5f9',
                        color: form.type === t.v ? 'white' : '#475569',
                        border: form.type === t.v ? '1.5px solid #1e7a40' : '1.5px solid #e2e8f0',
                      }}>
                      {t.label}
                    </button>
                  ))}
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: 6 }}>Your Name *</label>
                      <input className="form-control" required placeholder="Ravi Kumar"
                        value={form.name} onChange={e => set('name', e.target.value)}
                        style={{ borderRadius: 10, border: '1.5px solid #e2e8f0', padding: '0.65rem 1rem', fontSize: '0.9rem' }} />
                    </div>
                    <div className="col-md-6">
                      <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: 6 }}>Email *</label>
                      <input type="email" className="form-control" required placeholder="you@example.com"
                        value={form.email} onChange={e => set('email', e.target.value)}
                        style={{ borderRadius: 10, border: '1.5px solid #e2e8f0', padding: '0.65rem 1rem', fontSize: '0.9rem' }} />
                    </div>
                    <div className="col-12">
                      <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: 6 }}>Subject *</label>
                      <input className="form-control" required placeholder="How can we help?"
                        value={form.subject} onChange={e => set('subject', e.target.value)}
                        style={{ borderRadius: 10, border: '1.5px solid #e2e8f0', padding: '0.65rem 1rem', fontSize: '0.9rem' }} />
                    </div>
                    <div className="col-12">
                      <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: 6 }}>Message *</label>
                      <textarea className="form-control" required rows={5}
                        placeholder="Tell us more about your query..."
                        value={form.message} onChange={e => set('message', e.target.value)}
                        style={{ borderRadius: 10, border: '1.5px solid #e2e8f0', padding: '0.65rem 1rem', fontSize: '0.9rem', resize: 'vertical' }} />
                    </div>
                    <div className="col-12">
                      <button type="submit" disabled={loading}
                        style={{
                          width: '100%', padding: '0.8rem', borderRadius: 10, border: 'none',
                          background: 'linear-gradient(135deg,#1e7a40,#2ecc71)', color: 'white',
                          fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer',
                          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                          boxShadow: '0 4px 15px rgba(30,122,64,0.3)', opacity: loading ? 0.8 : 1,
                          transition: 'all 0.2s'
                        }}>
                        {loading ? <span className="spinner-border spinner-border-sm" /> : <><FaArrowRight /> Send Message</>}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>

            {/* Right side */}
            <div className="col-lg-5">
              {/* Map placeholder */}
              <div style={{ borderRadius: 20, overflow: 'hidden', marginBottom: '1.5rem', border: '1px solid #e2e8f0', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&q=80"
                  alt="Mumbai" style={{ width: '100%', height: 220, objectFit: 'cover' }} />
                <div style={{ padding: '1.25rem', background: 'white' }}>
                  <div style={{ fontWeight: 700, marginBottom: 4 }}>📍 FoodRescue HQ</div>
                  <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Bandra Kurla Complex, Mumbai,<br />Maharashtra 400051, India</div>
                </div>
              </div>

              {/* Social links */}
              <div style={{ background: 'white', borderRadius: 16, padding: '1.5rem', border: '1px solid #e2e8f0', marginBottom: '1.5rem' }}>
                <div style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '0.9rem' }}>Follow Our Journey</div>
                <div style={{ display: 'flex', gap: 10 }}>
                  {[
                    { Icon: FaTwitter, label: 'Twitter', color: '#1da1f2' },
                    { Icon: FaLinkedin, label: 'LinkedIn', color: '#0077b5' },
                    { Icon: FaGithub, label: 'GitHub', color: '#333' },
                  ].map(({ Icon, label, color }) => (
                    <a key={label} href="#"
                      style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, padding: '10px 8px', borderRadius: 10, background: '#f8fafc', border: '1px solid #e2e8f0', textDecoration: 'none', color: '#475569', transition: 'all 0.2s', fontSize: '0.75rem', fontWeight: 600 }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = color; e.currentTarget.style.color = color; e.currentTarget.style.background = `${color}10`; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.color = '#475569'; e.currentTarget.style.background = '#f8fafc'; }}>
                      <Icon style={{ fontSize: 20, color }} />
                      {label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Quick links */}
              <div style={{ background: 'linear-gradient(135deg,#dcfce7,#fef9c3)', borderRadius: 16, padding: '1.5rem', border: '1px solid #bbf7d0' }}>
                <div style={{ fontWeight: 700, marginBottom: '0.75rem', color: '#1e7a40' }}>🚀 Quick Actions</div>
                {[
                  { label: 'Register as Donor', href: '/register', emoji: '🍱' },
                  { label: 'Register as NGO', href: '/register', emoji: '🏢' },
                  { label: 'Browse Available Food', href: '/donations', emoji: '🔍' },
                  { label: 'Read Our Story', href: '/about', emoji: '📖' },
                ].map(l => (
                  <a key={l.label} href={l.href}
                    style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: '1px solid rgba(0,0,0,0.05)', textDecoration: 'none', color: '#374151', fontSize: '0.875rem', fontWeight: 500, transition: 'color 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#1e7a40'}
                    onMouseLeave={e => e.currentTarget.style.color = '#374151'}>
                    <span>{l.emoji}</span> {l.label} <FaArrowRight style={{ marginLeft: 'auto', fontSize: 11, opacity: 0.5 }} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────── */}
      <section style={{ background: '#f8fafc', padding: '5rem 0' }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#dcfce7', borderRadius: 999, padding: '5px 14px', marginBottom: '1rem' }}>
              <span style={{ fontSize: 12 }}>❓</span>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#1e7a40', textTransform: 'uppercase', letterSpacing: '0.08em' }}>FAQ</span>
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Frequently Asked Questions</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {FAQS.map((faq, i) => (
              <div key={i}
                style={{ background: 'white', borderRadius: 14, border: `1.5px solid ${openFaq === i ? '#bbf7d0' : '#e2e8f0'}`, overflow: 'hidden', transition: 'all 0.2s' }}>
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{
                    width: '100%', padding: '1.1rem 1.5rem', background: 'none', border: 'none',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    cursor: 'pointer', textAlign: 'left', gap: 12
                  }}>
                  <span style={{ fontWeight: 700, fontSize: '0.92rem', color: '#1e293b' }}>{faq.q}</span>
                  <span style={{
                    width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
                    background: openFaq === i ? '#1e7a40' : '#f1f5f9',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: openFaq === i ? 'white' : '#64748b', fontWeight: 700, fontSize: '1rem',
                    transition: 'all 0.2s'
                  }}>
                    {openFaq === i ? '−' : '+'}
                  </span>
                </button>
                {openFaq === i && (
                  <div style={{ padding: '0 1.5rem 1.25rem', fontSize: '0.875rem', color: '#64748b', lineHeight: 1.7, borderTop: '1px solid #f1f5f9' }}>
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

    </MainLayout>
  );
}
