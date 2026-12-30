import { Link } from 'react-router-dom';
import { FaClock, FaMapMarkerAlt, FaWeight } from 'react-icons/fa';
import { timeUntil, categoryLabel } from '../../utils/helpers';

const STATUS_STYLE = {
  AVAILABLE:  { bg: '#dcfce7', color: '#15803d', dot: '#22c55e' },
  REQUESTED:  { bg: '#fef9c3', color: '#a16207', dot: '#eab308' },
  CLAIMED:    { bg: '#dbeafe', color: '#1d4ed8', dot: '#3b82f6' },
  PICKED_UP:  { bg: '#ede9fe', color: '#7c3aed', dot: '#8b5cf6' },
  DELIVERED:  { bg: '#d1fae5', color: '#065f46', dot: '#10b981' },
  EXPIRED:    { bg: '#fee2e2', color: '#b91c1c', dot: '#ef4444' },
};

const CATEGORY_EMOJI = {
  COOKED_FOOD: '🍛', RAW_VEGETABLES: '🥦', FRUITS: '🍎', BAKERY: '🍞',
  DAIRY: '🥛', BEVERAGES: '🧃', PACKAGED_FOOD: '📦', GRAINS: '🌾', SNACKS: '🍿', OTHER: '🥗',
};

// Deterministic Unsplash image per category
const CATEGORY_IMAGE = {
  COOKED_FOOD:    'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=70',
  RAW_VEGETABLES: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&q=70',
  FRUITS:         'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400&q=70',
  BAKERY:         'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=70',
  DAIRY:          'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=70',
  BEVERAGES:      'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&q=70',
  PACKAGED_FOOD:  'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=400&q=70',
  GRAINS:         'https://images.unsplash.com/photo-1587334274328-64186a80aeee?w=400&q=70',
  SNACKS:         'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&q=70',
  OTHER:          'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=70',
};

export default function DonationCard({ donation, linkPrefix = '/donations', actions }) {
  const urgent = donation.minutesUntilExpiry > 0 && donation.minutesUntilExpiry < 120;
  const st = STATUS_STYLE[donation.status] || STATUS_STYLE.AVAILABLE;
  const timeLeft = timeUntil(donation.pickupDeadline);
  const imgSrc = donation.imageUrl
    ? `http://localhost:8080${donation.imageUrl}`
    : CATEGORY_IMAGE[donation.category] || CATEGORY_IMAGE.OTHER;

  return (
    <div className="fr-card h-100 d-flex flex-column" style={{ borderRadius: 16 }}>
      {/* Image */}
      <div style={{ position: 'relative', height: 180, overflow: 'hidden', borderRadius: '16px 16px 0 0' }}>
        <img src={imgSrc} alt={donation.foodName}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
          onError={e => { e.target.src = CATEGORY_IMAGE.OTHER; }}
          onMouseEnter={e => e.target.style.transform = 'scale(1.06)'}
          onMouseLeave={e => e.target.style.transform = 'scale(1)'}
        />
        {/* Gradient overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 55%)'
        }} />
        {/* Status badge */}
        <div style={{
          position: 'absolute', top: 12, right: 12,
          background: st.bg, color: st.color,
          padding: '4px 10px', borderRadius: 20, fontSize: '0.7rem', fontWeight: 700,
          letterSpacing: '0.05em', textTransform: 'uppercase',
          display: 'flex', alignItems: 'center', gap: 5
        }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: st.dot, display: 'inline-block' }} />
          {donation.status}
        </div>
        {/* Category emoji */}
        <div style={{
          position: 'absolute', top: 12, left: 12,
          background: 'rgba(0,0,0,0.5)', borderRadius: 8,
          padding: '4px 8px', fontSize: '0.75rem', color: 'white', fontWeight: 600
        }}>
          {CATEGORY_EMOJI[donation.category] || '🥗'} {categoryLabel(donation.category)}
        </div>
        {/* Urgent banner */}
        {urgent && (
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            background: 'rgba(185,28,28,0.85)', color: 'white',
            textAlign: 'center', fontSize: '0.7rem', fontWeight: 700, padding: '5px',
            letterSpacing: '0.05em'
          }}>
            ⚡ EXPIRING SOON
          </div>
        )}
      </div>

      {/* Content */}
      <div className="d-flex flex-column flex-grow-1 p-3">
        <h6 style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: 6, color: 'var(--gray-900)', lineHeight: 1.3 }}>
          {donation.foodName}
        </h6>

        {donation.description && (
          <p style={{ fontSize: '0.8rem', color: 'var(--gray-500)', marginBottom: 10, lineHeight: 1.5 }}>
            {donation.description.slice(0, 72)}{donation.description.length > 72 ? '…' : ''}
          </p>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: '0.8rem', color: 'var(--gray-600)' }}>
            <FaWeight style={{ color: 'var(--green-600)', flexShrink: 0 }} />
            <span>{donation.quantity} {donation.unit}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: '0.8rem', color: 'var(--gray-600)' }}>
            <FaMapMarkerAlt style={{ color: '#e74c3c', flexShrink: 0 }} />
            <span>{donation.pickupCity || 'Location on listing'}</span>
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 7, fontSize: '0.8rem',
            color: urgent ? '#b91c1c' : 'var(--gray-600)', fontWeight: urgent ? 700 : 400
          }}>
            <FaClock style={{ color: urgent ? '#b91c1c' : 'var(--amber-500)', flexShrink: 0 }} />
            <span>{timeLeft === 'Expired' ? 'Expired' : `${timeLeft} left`}</span>
          </div>
        </div>

        <div className="mt-auto d-flex gap-2">
          <Link to={`${linkPrefix}/${donation.id}`}
            style={{
              flex: 1, padding: '7px 14px', borderRadius: 8, border: '1.5px solid var(--green-600)',
              color: 'var(--green-700)', textDecoration: 'none', textAlign: 'center',
              fontSize: '0.8rem', fontWeight: 600, transition: 'all 0.2s'
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--green-700)'; e.currentTarget.style.color = 'white'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--green-700)'; }}>
            View Details
          </Link>
          {actions}
        </div>
      </div>
    </div>
  );
}
