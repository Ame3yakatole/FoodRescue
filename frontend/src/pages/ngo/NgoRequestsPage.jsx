import { useEffect, useState } from 'react';
import { ngoAPI } from '../../services/api';
import DashboardLayout from '../../layouts/DashboardLayout';
import Spinner from '../../components/common/Spinner';
import TrackingTimeline from '../../components/common/TrackingTimeline';
import toast from 'react-hot-toast';
import { formatDate, statusColor, getErrorMessage } from '../../utils/helpers';
import { FaTruck, FaChevronDown, FaChevronUp } from 'react-icons/fa';

export default function NgoRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');
  const [expanded, setExpanded] = useState(null);
  const [tracking, setTracking] = useState({});
  const [delivering, setDelivering] = useState(null);

  const load = () => {
    ngoAPI.getMyRequests()
      .then(r => setRequests(r.data.data || []))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const loadTracking = async (donationId) => {
    if (tracking[donationId]) return;
    try {
      const res = await ngoAPI.getTracking(donationId);
      setTracking(t => ({ ...t, [donationId]: res.data.data || [] }));
    } catch {}
  };

  const toggleExpand = (id, donationId) => {
    const next = expanded === id ? null : id;
    setExpanded(next);
    if (next) loadTracking(donationId);
  };

  const handleDeliver = async (requestId) => {
    setDelivering(requestId);
    try {
      await ngoAPI.confirmDelivery(requestId);
      toast.success('Delivery confirmed!');
      load();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setDelivering(null);
    }
  };

  const filtered = filter === 'ALL' ? requests : requests.filter(r => r.status === filter);

  if (loading) return <DashboardLayout><Spinner /></DashboardLayout>;

  return (
    <DashboardLayout>
      <h4 className="fw-bold text-success mb-4">My Pickup Requests</h4>

      <div className="d-flex gap-2 mb-4 flex-wrap">
        {['ALL', 'PENDING', 'APPROVED', 'REJECTED'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`btn btn-sm ${filter === f ? 'btn-success' : 'btn-outline-secondary'}`}>{f}</button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-5 text-muted">
          <div style={{ fontSize: 64 }}>📦</div>
          <h5 className="mt-3">No requests</h5>
        </div>
      ) : (
        <div className="d-flex flex-column gap-3">
          {filtered.map(req => (
            <div key={req.id} className="card border-0 shadow-sm" style={{ borderRadius: 14 }}>
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start">
                  <div className="flex-grow-1">
                    <div className="d-flex gap-2 align-items-center mb-1">
                      <span className={`badge bg-${statusColor(req.status)}`}>{req.status}</span>
                      {req.donation?.status && req.donation.status !== req.status && (
                        <span className={`badge bg-${statusColor(req.donation.status)} bg-opacity-75`}>
                          {req.donation.status}
                        </span>
                      )}
                      <h6 className="mb-0 fw-bold">{req.donationName}</h6>
                    </div>
                    <div className="text-muted small">
                      {req.donation?.quantity} {req.donation?.unit} · {req.donation?.pickupCity} · Deadline: {formatDate(req.donation?.pickupDeadline)}
                    </div>
                    {req.message && <div className="small mt-1">Your message: {req.message}</div>}
                    {req.donorRemarks && <div className="small text-muted mt-1">Donor: {req.donorRemarks}</div>}
                    <div className="text-muted small mt-1">Requested: {formatDate(req.requestedAt)}</div>
                  </div>

                  <div className="d-flex flex-column align-items-end gap-2 ms-3">
                    {req.status === 'APPROVED' && req.qrCode && (
                      <div className="text-center">
                        <div className="small text-success fw-semibold mb-1">Pickup QR</div>
                        <img src={req.qrCode} alt="QR" style={{ width: 100 }} />
                      </div>
                    )}
                    {req.status === 'APPROVED' && req.donation?.status === 'PICKED_UP' && (
                      <button className="btn btn-sm btn-primary" disabled={delivering === req.id}
                        onClick={() => handleDeliver(req.id)}>
                        {delivering === req.id ? <span className="spinner-border spinner-border-sm me-1" /> : <FaTruck className="me-1" />}
                        Confirm Delivery
                      </button>
                    )}
                    <button className="btn btn-sm btn-outline-secondary"
                      onClick={() => toggleExpand(req.id, req.donationId)}>
                      {expanded === req.id ? <FaChevronUp /> : <FaChevronDown />}
                      {' '}Track
                    </button>
                  </div>
                </div>

                {expanded === req.id && (
                  <div className="mt-3">
                    <TrackingTimeline
                      tracking={tracking[req.donationId] || []}
                      currentStatus={req.donation?.status || req.status} />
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
