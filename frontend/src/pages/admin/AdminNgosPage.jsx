import { useEffect, useState } from 'react';
import { adminAPI } from '../../services/api';
import DashboardLayout from '../../layouts/DashboardLayout';
import Spinner from '../../components/common/Spinner';
import toast from 'react-hot-toast';
import { formatDate, getErrorMessage } from '../../utils/helpers';
import { FaCheck, FaTimes } from 'react-icons/fa';

export default function AdminNgosPage() {
  const [pending, setPending] = useState([]);
  const [verified, setVerified] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('pending');
  const [remarks, setRemarks] = useState({});
  const [processing, setProcessing] = useState(null);

  const load = () => {
    Promise.all([adminAPI.getPendingNgos(), adminAPI.getVerifiedNgos()])
      .then(([p, v]) => {
        setPending(p.data.data || []);
        setVerified(v.data.data || []);
      })
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleVerify = async (userId, approve) => {
    setProcessing(userId);
    try {
      await adminAPI.verifyNgo(userId, approve, remarks[userId] || '');
      toast.success(approve ? 'NGO verified!' : 'NGO rejected');
      load();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setProcessing(null);
    }
  };

  if (loading) return <DashboardLayout><Spinner /></DashboardLayout>;

  const list = tab === 'pending' ? pending : verified;

  return (
    <DashboardLayout>
      <h4 className="fw-bold text-success mb-4">NGO Verification</h4>

      <div className="d-flex gap-2 mb-4">
        <button onClick={() => setTab('pending')}
          className={`btn btn-sm ${tab === 'pending' ? 'btn-warning' : 'btn-outline-secondary'}`}>
          Pending <span className="badge bg-dark ms-1">{pending.length}</span>
        </button>
        <button onClick={() => setTab('verified')}
          className={`btn btn-sm ${tab === 'verified' ? 'btn-success' : 'btn-outline-secondary'}`}>
          Verified <span className="badge bg-dark ms-1">{verified.length}</span>
        </button>
      </div>

      {list.length === 0 ? (
        <div className="text-center py-5 text-muted">
          <div style={{ fontSize: 64 }}>🏢</div>
          <h5 className="mt-3">No {tab} NGOs</h5>
        </div>
      ) : (
        <div className="d-flex flex-column gap-3">
          {list.map(ngo => (
            <div key={ngo.id} className="card border-0 shadow-sm p-4" style={{ borderRadius: 14 }}>
              <div className="row align-items-start">
                <div className="col-md-8">
                  <h6 className="fw-bold mb-1">{ngo.organizationName}</h6>
                  <div className="text-muted small mb-1">{ngo.description}</div>
                  <div className="d-flex flex-wrap gap-3 small text-muted">
                    <span>👤 {ngo.contactPerson}</span>
                    <span>📞 {ngo.contactPhone}</span>
                    <span>📍 {[ngo.city, ngo.state].filter(Boolean).join(', ')}</span>
                    {ngo.registrationNumber && <span>🏛 {ngo.registrationNumber}</span>}
                    {ngo.website && <span>🌐 {ngo.website}</span>}
                  </div>
                  {ngo.adminRemarks && (
                    <div className="mt-2 small"><strong>Remarks:</strong> {ngo.adminRemarks}</div>
                  )}
                </div>
                {tab === 'pending' && (
                  <div className="col-md-4 mt-3 mt-md-0">
                    <input className="form-control form-control-sm mb-2"
                      placeholder="Remarks (optional)"
                      value={remarks[ngo.userId] || ''}
                      onChange={e => setRemarks(r => ({ ...r, [ngo.userId]: e.target.value }))} />
                    <div className="d-flex gap-2">
                      <button className="btn btn-success btn-sm flex-fill"
                        disabled={processing === ngo.userId}
                        onClick={() => handleVerify(ngo.userId, true)}>
                        {processing === ngo.userId ? <span className="spinner-border spinner-border-sm me-1" /> : <FaCheck className="me-1" />}
                        Verify
                      </button>
                      <button className="btn btn-danger btn-sm flex-fill"
                        disabled={processing === ngo.userId}
                        onClick={() => handleVerify(ngo.userId, false)}>
                        <FaTimes className="me-1" /> Reject
                      </button>
                    </div>
                  </div>
                )}
                {tab === 'verified' && (
                  <div className="col-md-4 text-end">
                    <span className="badge bg-success px-3 py-2">✓ Verified</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
