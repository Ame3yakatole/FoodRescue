import { useEffect, useState } from 'react';
import { donorAPI } from '../../services/api';
import DashboardLayout from '../../layouts/DashboardLayout';
import Spinner from '../../components/common/Spinner';
import toast from 'react-hot-toast';
import { formatDate, statusColor, getErrorMessage } from '../../utils/helpers';
import { FaCheck, FaTimes } from 'react-icons/fa';

export default function DonorRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');
  const [remarks, setRemarks] = useState({});

  const load = () => {
    donorAPI.getIncomingRequests()
      .then(r => setRequests(r.data.data || []))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const respond = async (id, approve) => {
    try {
      if (approve) await donorAPI.approveRequest(id, remarks[id] || '');
      else await donorAPI.rejectRequest(id, remarks[id] || '');
      toast.success(approve ? 'Request approved!' : 'Request rejected');
      load();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const filtered = filter === 'ALL' ? requests : requests.filter(r => r.status === filter);

  if (loading) return <DashboardLayout><Spinner /></DashboardLayout>;

  return (
    <DashboardLayout>
      <h4 className="fw-bold text-success mb-4">Pickup Requests</h4>

      <div className="d-flex gap-2 mb-4 flex-wrap">
        {['ALL', 'PENDING', 'APPROVED', 'REJECTED'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`btn btn-sm ${filter === f ? 'btn-success' : 'btn-outline-secondary'}`}>{f}</button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-5 text-muted">
          <div style={{ fontSize: 64 }}>📋</div>
          <h5 className="mt-3">No requests</h5>
        </div>
      ) : (
        <div className="row g-3">
          {filtered.map(req => (
            <div key={req.id} className="col-12">
              <div className="card border-0 shadow-sm p-4" style={{ borderRadius: 14 }}>
                <div className="row align-items-start">
                  <div className="col-md-8">
                    <div className="d-flex gap-2 align-items-center mb-2">
                      <span className={`badge bg-${statusColor(req.status)}`}>{req.status}</span>
                      <h6 className="mb-0 fw-bold">{req.donationName}</h6>
                    </div>
                    <div className="text-muted small mb-1">
                      <strong>NGO:</strong> {req.organizationName} ({req.ngoEmail})
                    </div>
                    {req.message && (
                      <div className="small mb-1">
                        <strong>Message:</strong> {req.message}
                      </div>
                    )}
                    <div className="text-muted small">Requested: {formatDate(req.requestedAt)}</div>
                    {req.respondedAt && <div className="text-muted small">Responded: {formatDate(req.respondedAt)}</div>}
                    {req.donorRemarks && <div className="small mt-1"><strong>Your remarks:</strong> {req.donorRemarks}</div>}
                    {req.donation && (
                      <div className="mt-2 p-2 bg-light rounded small">
                        <strong>{req.donation.quantity} {req.donation.unit}</strong> · {req.donation.pickupCity}
                        · Deadline: {formatDate(req.donation.pickupDeadline)}
                      </div>
                    )}
                  </div>
                  {req.status === 'PENDING' && (
                    <div className="col-md-4 mt-3 mt-md-0">
                      <input className="form-control form-control-sm mb-2" placeholder="Remarks (optional)"
                        value={remarks[req.id] || ''}
                        onChange={e => setRemarks(r => ({ ...r, [req.id]: e.target.value }))} />
                      <div className="d-flex gap-2">
                        <button className="btn btn-success btn-sm flex-fill" onClick={() => respond(req.id, true)}>
                          <FaCheck className="me-1" /> Approve
                        </button>
                        <button className="btn btn-danger btn-sm flex-fill" onClick={() => respond(req.id, false)}>
                          <FaTimes className="me-1" /> Reject
                        </button>
                      </div>
                    </div>
                  )}
                  {req.status === 'APPROVED' && req.qrCode && (
                    <div className="col-md-4 mt-3 mt-md-0 text-center">
                      <div className="small text-success fw-semibold mb-1">QR Code for Pickup</div>
                      <img src={req.qrCode} alt="QR" className="img-fluid" style={{ maxWidth: 120 }} />
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
