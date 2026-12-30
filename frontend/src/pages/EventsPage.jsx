import { useState } from 'react';
import { Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import { FaCalendarAlt, FaMapMarkerAlt, FaUsers, FaArrowRight, FaSearch, FaLeaf, FaClock } from 'react-icons/fa';

const EVENTS = [
  {
    id: 1, type: 'Mega Drive', status: 'upcoming',
    title: 'Mumbai Food Rescue Marathon 2025',
    date: 'January 18, 2025', time: '8:00 AM – 4:00 PM',
    location: 'Bandra Kurla Complex, Mumbai', city: 'Mumbai',
    img: 'https://images.unsplash.com/photo-1593113630400-ea4288922497?w=600&q=80',
    desc: 'Join 50+ restaurants and 20 NGOs for the biggest single-day food rescue drive in Mumbai. Expected to rescue over 2,000 kg of surplus food.',
    tags: ['Cooked Food', 'Packaged', 'Beverages'],
    attendees: 320, goal: '2000 kg',
    organizer: 'FoodRescue × Brihanmumbai Municipal Corporation',
    featured: true,
  },
  {
    id: 2, type: 'Workshop', status: 'upcoming',
    title: 'NGO Onboarding & Platform Training',
    date: 'January 25, 2025', time: '10:00 AM – 1:00 PM',
    location: 'Online (Zoom)', city: 'Online',
    img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80',
    desc: 'A free hands-on workshop for newly registered NGOs. Learn how to browse donations, request pickups, use QR verification and confirm delivery.',
    tags: ['Training', 'NGO', 'QR Pickup'],
    attendees: 85, goal: '100 participants',
    organizer: 'FoodRescue Team',
    featured: false,
  },
  {
    id: 3, type: 'Community Drive', status: 'upcoming',
    title: 'Pune Surplus Food Rescue Day',
    date: 'February 2, 2025', time: '9:00 AM – 3:00 PM',
    location: 'Shivajinagar, Pune', city: 'Pune',
    img: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&q=80',
    desc: 'Calling all Pune restaurants and caterers! Partner with local NGOs for a city-wide rescue drive targeting wedding-season food surplus.',
    tags: ['Cooked Food', 'Fruits', 'Sweets'],
    attendees: 140, goal: '800 kg',
    organizer: 'Annapurna Trust × FoodRescue',
    featured: false,
  },
  {
    id: 4, type: 'Hackathon', status: 'upcoming',
    title: 'FoodTech Hackathon 2025',
    date: 'February 15–16, 2025', time: '24-hour event',
    location: 'IIT Bombay, Mumbai', city: 'Mumbai',
    img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80',
    desc: 'Build the next feature for FoodRescue or create your own food-waste solution. Cash prizes, mentors and direct incubation opportunity.',
    tags: ['Tech', 'Innovation', 'Prizes'],
    attendees: 200, goal: '50 teams',
    organizer: 'FoodRescue × IIT Bombay',
    featured: true,
  },
  {
    id: 5, type: 'Mega Drive', status: 'past',
    title: 'New Year Food Rescue Drive 2024',
    date: 'December 31, 2024', time: '6:00 PM – 11:00 PM',
    location: 'South Mumbai, Maharashtra', city: 'Mumbai',
    img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80',
    desc: 'Rescued surplus food from New Year parties and hotel banquets across South Mumbai. A massive success.',
    tags: ['Cooked Food', 'Desserts', 'Beverages'],
    attendees: 410, goal: '1500 kg', rescued: '1,820 kg',
    organizer: 'Hope Foundation × FoodRescue',
    featured: false,
  },
  {
    id: 6, type: 'Awareness', status: 'past',
    title: 'Zero Hunger Awareness Walk',
    date: 'December 10, 2024', time: '7:00 AM – 10:00 AM',
    location: 'Marine Drive, Mumbai', city: 'Mumbai',
    img: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600&q=80',
    desc: 'A 5km awareness walk to highlight food waste issues in India. Over 500 participants joined the cause.',
    tags: ['Awareness', 'Community'],
    attendees: 520, goal: '300 walkers', rescued: '500+ participants',
    organizer: 'FoodRescue Community',
    featured: false,
  },
];

const TYPE_COLORS = {
  'Mega Drive':     { bg: '#dcfce7', color: '#15803d' },
  'Workshop':       { bg: '#dbeafe', color: '#1d4ed8' },
  'Community Drive':{ bg: '#fef3c7', color: '#d97706' },
  'Hackathon':      { bg: '#ede9fe', color: '#7c3aed' },
  'Awareness':      { bg: '#fce7f3', color: '#db2777' },
};

function EventCard({ event, featured }) {
  const tc = TYPE_COLORS[event.type] || { bg: '#f1f5f9', color: '#475569' };
  const isPast = event.status === 'past';

  return (
    <div style={{
      background: 'white', borderRadius: 20, overflow: 'hidden',
      border: featured ? '2px solid #1e7a40' : '1px solid #e2e8f0',
      boxShadow: featured ? '0 10px 40px rgba(30,122,64,0.15)' : '0 2px 12px rgba(0,0,0,0.05)',
      transition: 'all 0.25s', height: '100%', display: 'flex', flexDirection: 'column'
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 20px 50px rgba(0,0,0,0.12)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = featured ? '0 10px 40px rgba(30,122,64,0.15)' : '0 2px 12px rgba(0,0,0,0.05)'; }}>

      <div style={{ position: 'relative', height: 200, overflow: 'hidden' }}>
        <img src={event.img} alt={event.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', filter: isPast ? 'grayscale(30%)' : 'none', transition: 'transform 0.4s' }}
          onMouseEnter={e => e.target.style.transform = 'scale(1.06)'}
          onMouseLeave={e => e.target.style.transform = 'scale(1)'}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(0,0,0,0.6) 0%,transparent 55%)' }} />

        <div style={{ position: 'absolute', top: 12, left: 12, display: 'flex', gap: 6 }}>
          <span style={{ ...tc, padding: '4px 10px', borderRadius: 999, fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{event.type}</span>
          {featured && <span style={{ background: '#f39c12', color: 'white', padding: '4px 10px', borderRadius: 999, fontSize: '0.68rem', fontWeight: 700 }}>⭐ Featured</span>}
        </div>

        <div style={{ position: 'absolute', top: 12, right: 12 }}>
          <span style={{
            padding: '4px 12px', borderRadius: 999, fontSize: '0.68rem', fontWeight: 700,
            background: isPast ? 'rgba(0,0,0,0.6)' : 'rgba(30,122,64,0.9)', color: 'white'
          }}>
            {isPast ? '✓ Completed' : '🟢 Upcoming'}
          </span>
        </div>

        <div style={{ position: 'absolute', bottom: 12, left: 12, right: 12, color: 'white' }}>
          <div style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 800, fontSize: '1rem', lineHeight: 1.3 }}>{event.title}</div>
        </div>
      </div>

      <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem', color: '#64748b' }}>
            <FaCalendarAlt style={{ color: '#1e7a40', flexShrink: 0 }} />
            <span>{event.date} · {event.time}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem', color: '#64748b' }}>
            <FaMapMarkerAlt style={{ color: '#dc2626', flexShrink: 0 }} />
            <span>{event.location}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem', color: '#64748b' }}>
            <FaUsers style={{ color: '#7c3aed', flexShrink: 0 }} />
            <span>{event.attendees} {isPast ? 'attended' : 'registered'} · Goal: {event.goal}</span>
          </div>
        </div>

        <p style={{ fontSize: '0.82rem', color: '#64748b', lineHeight: 1.6, flex: 1, marginBottom: 12 }}>
          {event.desc}
        </p>

        {isPast && event.rescued && (
          <div style={{ background: '#dcfce7', borderRadius: 10, padding: '8px 12px', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 16 }}>🏆</span>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#15803d' }}>Achieved: {event.rescued}</span>
          </div>
        )}

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
          {event.tags.map(t => (
            <span key={t} style={{ background: '#f1f5f9', color: '#475569', padding: '3px 10px', borderRadius: 999, fontSize: '0.7rem', fontWeight: 600 }}>{t}</span>
          ))}
        </div>

        <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: 12 }}>
          Organised by: <span style={{ fontWeight: 600, color: '#64748b' }}>{event.organizer}</span>
        </div>

        {!isPast && (
          <Link to="/register" style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            padding: '9px 16px', borderRadius: 10, textDecoration: 'none', fontWeight: 700,
            fontSize: '0.85rem', transition: 'all 0.2s',
            background: featured ? 'linear-gradient(135deg,#1e7a40,#2ecc71)' : 'transparent',
            color: featured ? 'white' : '#1e7a40',
            border: featured ? 'none' : '1.5px solid #1e7a40',
            boxShadow: featured ? '0 4px 15px rgba(30,122,64,0.3)' : 'none'
          }}>
            Register Now <FaArrowRight />
          </Link>
        )}
      </div>
    </div>
  );
}

export default function EventsPage() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('');

  const filtered = EVENTS.filter(e => {
    const matchStatus = filter === 'all' || e.status === filter;
    const matchSearch = !search || e.title.toLowerCase().includes(search.toLowerCase()) || e.desc.toLowerCase().includes(search.toLowerCase());
    const matchCity = !city || e.city.toLowerCase().includes(city.toLowerCase());
    return matchStatus && matchSearch && matchCity;
  });

  const upcoming = EVENTS.filter(e => e.status === 'upcoming').length;
  const past = EVENTS.filter(e => e.status === 'past').length;

  return (
    <MainLayout>

      {/* ── Hero ─────────────────────────────────────────── */}
      <section style={{
        background: 'linear-gradient(135deg,#0a2114 0%,#1a5c32 50%,#1e7a40 100%)',
        padding: '5rem 0 4rem', position: 'relative', overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.04, backgroundImage: 'radial-gradient(circle,white 1px,transparent 1px)', backgroundSize: '28px 28px' }} />
        <div style={{ position: 'absolute', top: '15%', right: '5%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle,rgba(46,204,113,0.2),transparent 70%)', pointerEvents: 'none' }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(46,204,113,0.15)', border: '1px solid rgba(46,204,113,0.3)', borderRadius: 999, padding: '6px 18px', marginBottom: '1.5rem' }}>
                <FaCalendarAlt style={{ color: '#2ecc71' }} />
                <span style={{ color: '#2ecc71', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Events & Drives</span>
              </div>
              <h1 style={{ fontSize: 'clamp(2rem,5vw,3rem)', fontWeight: 900, color: 'white', lineHeight: 1.15, marginBottom: '1.25rem' }}>
                Community Events That<br />
                <span style={{ background: 'linear-gradient(90deg,#2ecc71,#f39c12)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  Move the Needle
                </span>
              </h1>
              <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '1rem', lineHeight: 1.75, marginBottom: '2rem' }}>
                From city-wide rescue drives and NGO workshops to hackathons and awareness walks — here is everything happening in the FoodRescue community.
              </p>
              <div style={{ display: 'flex', gap: 16 }}>
                <div style={{ textAlign: 'center', background: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: '14px 24px', backdropFilter: 'blur(8px)' }}>
                  <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#2ecc71' }}>{upcoming}</div>
                  <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.7)' }}>Upcoming Events</div>
                </div>
                <div style={{ textAlign: 'center', background: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: '14px 24px', backdropFilter: 'blur(8px)' }}>
                  <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#f39c12' }}>{past}</div>
                  <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.7)' }}>Past Events</div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 d-none d-lg-block">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {EVENTS.slice(0, 4).map(e => (
                  <div key={e.id} style={{ borderRadius: 14, overflow: 'hidden', boxShadow: '0 8px 24px rgba(0,0,0,0.3)', border: '1.5px solid rgba(255,255,255,0.1)' }}>
                    <img src={e.img} alt={e.title} style={{ width: '100%', height: 100, objectFit: 'cover' }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
          <svg viewBox="0 0 1440 48" fill="none"><path d="M0 48L720 0L1440 48H0Z" fill="#f8fafc" /></svg>
        </div>
      </section>

      {/* ── Filters ───────────────────────────────────────── */}
      <section style={{ background: '#f8fafc', padding: '2rem 0 1rem' }}>
        <div className="container">
          <div className="row g-3 align-items-center">
            <div className="col-md-4">
              <div style={{ position: 'relative' }}>
                <FaSearch style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', fontSize: 14 }} />
                <input className="form-control" placeholder="Search events..."
                  value={search} onChange={e => setSearch(e.target.value)}
                  style={{ paddingLeft: 38, borderRadius: 10, border: '1.5px solid #e2e8f0', fontSize: '0.9rem' }} />
              </div>
            </div>
            <div className="col-md-3">
              <div style={{ position: 'relative' }}>
                <FaMapMarkerAlt style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', fontSize: 14 }} />
                <input className="form-control" placeholder="Filter by city..."
                  value={city} onChange={e => setCity(e.target.value)}
                  style={{ paddingLeft: 38, borderRadius: 10, border: '1.5px solid #e2e8f0', fontSize: '0.9rem' }} />
              </div>
            </div>
            <div className="col-md-5 d-flex gap-2 flex-wrap">
              {[
                { v: 'all', label: 'All Events' },
                { v: 'upcoming', label: '🟢 Upcoming' },
                { v: 'past', label: '✓ Past' },
              ].map(f => (
                <button key={f.v} onClick={() => setFilter(f.v)}
                  style={{
                    padding: '8px 18px', borderRadius: 999, fontSize: '0.82rem', fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.2s',
                    background: filter === f.v ? '#1e7a40' : 'white',
                    color: filter === f.v ? 'white' : '#475569',
                    boxShadow: filter === f.v ? '0 4px 12px rgba(30,122,64,0.3)' : '0 1px 4px rgba(0,0,0,0.08)'
                  }}>
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Events Grid ───────────────────────────────────── */}
      <section style={{ background: '#f8fafc', padding: '1.5rem 0 5rem' }}>
        <div className="container">
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '5rem 0', color: '#94a3b8' }}>
              <div style={{ fontSize: 64, marginBottom: 16 }}>📅</div>
              <h5 style={{ fontWeight: 700 }}>No events found</h5>
              <p>Try adjusting your search or filters</p>
            </div>
          ) : (
            <>
              <div style={{ fontSize: '0.82rem', color: '#94a3b8', marginBottom: '1.5rem' }}>
                Showing {filtered.length} event{filtered.length !== 1 ? 's' : ''}
              </div>

              {/* Featured events */}
              {filter !== 'past' && filtered.some(e => e.featured && e.status === 'upcoming') && (
                <div style={{ marginBottom: '2.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '1.25rem' }}>
                    <span style={{ fontSize: 18 }}>⭐</span>
                    <h5 style={{ margin: 0, fontWeight: 800, color: '#1e7a40' }}>Featured Events</h5>
                  </div>
                  <div className="row g-4">
                    {filtered.filter(e => e.featured && e.status === 'upcoming').map(e => (
                      <div key={e.id} className="col-md-6">
                        <EventCard event={e} featured />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* All other events */}
              <div className="row g-4">
                {filtered.filter(e => !e.featured || e.status === 'past' || filter === 'past').map(e => (
                  <div key={e.id} className="col-md-6 col-lg-4">
                    <EventCard event={e} />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* ── Host an Event CTA ─────────────────────────────── */}
      <section style={{ background: 'white', padding: '5rem 0' }}>
        <div className="container">
          <div style={{
            background: 'linear-gradient(135deg,#0a2114,#1e7a40)',
            borderRadius: 24, padding: '3rem', display: 'flex',
            flexDirection: 'column', alignItems: 'center', textAlign: 'center',
            position: 'relative', overflow: 'hidden'
          }}>
            <div style={{ position: 'absolute', inset: 0, opacity: 0.05, backgroundImage: 'radial-gradient(circle,white 1px,transparent 1px)', backgroundSize: '24px 24px' }} />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ fontSize: 48, marginBottom: '1rem' }}>🎪</div>
              <h2 style={{ color: 'white', fontWeight: 800, fontSize: '1.8rem', marginBottom: '1rem' }}>
                Want to Organise a Food Rescue Event?
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.72)', maxWidth: 500, margin: '0 auto 2rem', lineHeight: 1.7 }}>
                We partner with restaurants, NGOs, colleges and corporates to run community drives. We provide the platform, logistics support and publicity.
              </p>
              <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link to="/contact" style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none',
                  background: 'linear-gradient(135deg,#2ecc71,#1e7a40)', color: 'white',
                  borderRadius: 999, padding: '0.75rem 2rem', fontWeight: 700,
                  boxShadow: '0 8px 25px rgba(46,204,113,0.35)'
                }}>
                  Propose an Event <FaArrowRight />
                </Link>
                <Link to="/register" style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none',
                  color: 'rgba(255,255,255,0.85)', border: '1.5px solid rgba(255,255,255,0.35)',
                  borderRadius: 999, padding: '0.75rem 2rem', fontWeight: 700
                }}>
                  Join as Volunteer
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </MainLayout>
  );
}
