import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ngoAPI } from '../../services/api';
import DashboardLayout from '../../layouts/DashboardLayout';
import StatCard from '../../components/common/StatCard';
import Spinner from '../../components/common/Spinner';
import { FaBoxOpen, FaCheckCircle, FaClock, FaSearch } from 'react-icons/fa';
import { formatDate, statusColor } from '../../utils/helpers';

export default function NgoDashboard() {
  const [stats, setStats] = useState(null);
  const [requests, setRequests] = useState([]);
  const [available, setAvailable] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([ngoAPI.getStats(), ngoAPI.getMyRequests(), ngoAPI.getAvailableDonations()])
      .then(([s, r, a]) => {
        setStats(s.data.data);
        setRequests(r.data.data || []);
        setAvailable(a.data.data || []);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <DashboardLayout><Spinner /></DashboardLayout>;

  const myStats = {
    pending: requests.filter(r => r.status === 'PENDING').length,
    approved: requests.filter(r => r.status === 'APPROVED').length,
    delivered: requests.filter(r => r.donation?.status === 'DELIVERED').length,
    available: available.length,
  };

  return (
    <DashboardLayout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold mb-0 text-success">NGO Dashboard</h4>
          <p className="text-muted small mb-0">Find and collect surplus food</p>
        </div>
        <Link to="/ngo/browse" className="btn btn-success">
          <FaSearch className="me-2" /> Browse Food
        </Link>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-6 col-lg-3"><StatCard icon={<FaBoxOpen />} label="Available Food" value={myStats.available} color="success" /></div>
        <div className="col-6 col-lg-3"><StatCard icon={<FaClock />} label="Pending Requests" value={myStats.pending} color="warning" /></div>
        <div className="col-6 col-lg-3"><StatCard icon={<FaCheckCircle />} label="Approved" value={myStats.approved} color="info" /></div>
        <div className="col-6 col-lg-3"><StatCard icon={<FaCheckCircle />} label="Delivered" value={myStats.delivered} color="primary" /></div>
      </div>

      <div className="row g-4">
        <div className="col-md-6">
          <div className="card border-0 shadow-sm p-3 h-100" style={{ borderRadius: 14 }}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="fw-bold mb-0">My Requests</h6>
              <Link to="/ngo/requests" className="btn btn-sm btn-outline-success">View All</Link>
            </div>
            {requests.length === 0 ? (
              <p className="text-muted small">No requests yet. <Link to="/ngo/browse">Browse food</Link> to get started.</p>
            ) : (
              <div className="table-responsive">
                <table className="table table-sm table-hover">
                  <thead><tr><th>Food</th><th>Status</th><th>Date</th></tr></thead>
                  <tbody>
                    {requests.slice(0, 6).map(r => (
                      <tr key={r.id}>
                        <td className="small fw-semibold">{r.donationName}</td>
                        <td><span className={`badge bg-${statusColor(r.status)}`}>{r.status}</span></td>
                        <td className="small text-muted">{formatDate(r.requestedAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        <div className="col-md-6">
          <div className="card border-0 shadow-sm p-3 h-100" style={{ borderRadius: 14 }}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="fw-bold mb-0">Available Near You</h6>
              <Link to="/ngo/browse" className="btn btn-sm btn-outline-success">Browse All</Link>
            </div>
            {available.length === 0 ? (
              <p className="text-muted small">No food available right now.</p>
            ) : (
              <div>
                {available.slice(0, 5).map(d => (
                  <div key={d.id} className="d-flex justify-content-between align-items-center border-bottom py-2">
                    <div>
                      <div className="small fw-semibold">{d.foodName}</div>
                      <div className="text-muted" style={{ fontSize: 11 }}>{d.quantity} {d.unit} · {d.pickupCity}</div>
                    </div>
                    <Link to={`/ngo/donations/${d.id}`} className="btn btn-xs btn-sm btn-outline-success">View</Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {stats && (
        <div className="card border-0 shadow-sm p-4 mt-4" style={{ borderRadius: 14, background: 'linear-gradient(135deg,#e8f5e9,#f1f8e9)' }}>
          <h6 className="fw-bold text-success mb-3">Platform Impact</h6>
          <div className="row g-3 text-center">
            {[
              { label: 'Total Donations', value: stats.totalDonations },
              { label: 'Meals Estimated', value: stats.estimatedMeals },
              { label: 'Kg Rescued', value: stats.totalQuantityRescued?.toFixed(0) },
              { label: 'Active NGOs', value: stats.verifiedNgos },
            ].map(s => (
              <div key={s.label} className="col-6 col-md-3">
                <div className="fw-bold fs-4 text-success">{s.value || 0}</div>
                <div className="text-muted small">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
