import { FaCheckCircle, FaCircle, FaClock } from 'react-icons/fa';
import { formatDate } from '../../utils/helpers';

const STEPS = [
  { key: 'AVAILABLE',  label: 'Listed',    icon: '📋' },
  { key: 'REQUESTED',  label: 'Requested', icon: '🤝' },
  { key: 'CLAIMED',    label: 'Approved',  icon: '✅' },
  { key: 'PICKED_UP',  label: 'Picked Up', icon: '📦' },
  { key: 'DELIVERED',  label: 'Delivered', icon: '🎉' },
];

export default function TrackingTimeline({ tracking = [], currentStatus }) {
  const curIdx = STEPS.findIndex(s => s.key === currentStatus);

  return (
    <div style={{ background: 'white', borderRadius: 16, padding: '1.5rem', border: '1px solid var(--gray-200)' }}>
      <h6 style={{ fontWeight: 700, color: 'var(--green-700)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: 8 }}>
        <FaClock /> Donation Journey
      </h6>

      {/* Step indicators */}
      <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 24, overflowX: 'auto', paddingBottom: 4 }}>
        {STEPS.map((step, i) => {
          const done = i <= curIdx;
          const current = i === curIdx;
          return (
            <div key={step.key} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
              {/* connector line */}
              {i < STEPS.length - 1 && (
                <div style={{
                  position: 'absolute', top: 20, left: '50%', width: '100%', height: 2,
                  background: done && i < curIdx ? 'var(--green-500)' : 'var(--gray-200)',
                  transition: 'background 0.3s', zIndex: 0
                }} />
              )}
              {/* dot */}
              <div style={{
                width: 40, height: 40, borderRadius: '50%', zIndex: 1,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 16, fontWeight: 700,
                background: done ? (current ? 'var(--amber-400)' : 'var(--green-600)') : 'var(--gray-200)',
                color: done ? 'white' : 'var(--gray-400)',
                boxShadow: current ? '0 0 0 5px rgba(243,156,18,0.25)' : done ? '0 0 0 4px rgba(46,204,113,0.15)' : 'none',
                transition: 'all 0.3s'
              }}>
                {step.icon}
              </div>
              <span style={{
                fontSize: '0.65rem', fontWeight: 700, marginTop: 6, textAlign: 'center',
                color: done ? (current ? 'var(--amber-500)' : 'var(--green-700)') : 'var(--gray-400)',
                letterSpacing: '0.03em', textTransform: 'uppercase'
              }}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Activity log */}
      {tracking.length > 0 && (
        <div style={{ borderTop: '1px solid var(--gray-100)', paddingTop: 16 }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--gray-500)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>
            Activity Log
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {tracking.map((t, i) => (
              <div key={t.id || i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <div style={{
                  width: 8, height: 8, borderRadius: '50%',
                  background: 'var(--green-500)', flexShrink: 0, marginTop: 5
                }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--gray-800)' }}>
                    {t.status?.replace('_', ' ')}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>{t.notes}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--gray-400)', marginTop: 2 }}>
                    {formatDate(t.timestamp)} · {t.updatedBy}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
