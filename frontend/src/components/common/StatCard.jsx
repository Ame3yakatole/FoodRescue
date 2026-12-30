export default function StatCard({ icon, label, value, color = '#1e7a40', iconBg, trend, suffix = '' }) {
  return (
    <div className="stat-card h-100">
      <div className="d-flex align-items-start justify-content-between">
        <div>
          <div style={{
            fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em',
            textTransform: 'uppercase', color: 'var(--gray-500)', marginBottom: 8
          }}>
            {label}
          </div>
          <div style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--gray-900)', lineHeight: 1 }}>
            {value ?? '—'}{suffix}
          </div>
          {trend && (
            <div style={{ fontSize: '0.75rem', color: '#15803d', marginTop: 6, fontWeight: 600 }}>
              ↑ {trend}
            </div>
          )}
        </div>
        <div className="stat-icon" style={{ background: iconBg || `${color}18` }}>
          <span style={{ color, fontSize: 22 }}>{icon}</span>
        </div>
      </div>
    </div>
  );
}
