import { FaLeaf } from 'react-icons/fa';

export default function Spinner({ text = 'Loading...' }) {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-5" style={{ minHeight: 300 }}>
      <div style={{ position: 'relative', width: 56, height: 56 }}>
        <div style={{
          width: 56, height: 56, border: '3px solid var(--green-100)',
          borderTopColor: 'var(--green-600)', borderRadius: '50%',
          animation: 'spin 0.8s linear infinite'
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <FaLeaf style={{ color: 'var(--green-600)', fontSize: 20 }} />
        </div>
      </div>
      <p style={{ marginTop: 16, color: 'var(--gray-500)', fontSize: '0.875rem' }}>{text}</p>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
