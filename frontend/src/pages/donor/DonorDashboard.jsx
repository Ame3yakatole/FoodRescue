import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { donorAPI } from '../../services/api';
import DashboardLayout from '../../layouts/DashboardLayout';
import StatCard from '../../components/common/StatCard';
import Spinner from '../../components/common/Spinner';
import { FaPlus, FaBoxOpen, FaClipboardList, FaCheckCircle, FaClock } from 'react-icons/fa';
import { formatDate, statusColor } from '../../utils/helpers';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const COLORS = ['#1a6b3c', '#f39c12', '#3498db', '#9b59b6', '#e74c3c', '#95a5a6'];

export default function DonorDashboard() {
  const [stats, setStats] = useState(null);
  const [donations, setDonations] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([donorAPI.getStats(), donorAPI.getMyDonations(), donorAPI.getIncomingRequests()])
      .then(([s, d, r]) => {
        setStats(s.data.data);
        setDonations(d.data.data || []);
        setRequests(r.data.data || []);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <DashboardLayout><Spinner /></DashboardLayout>;

  const myStats = {
    total: donations.length,
    available: donations.filter(d => d.status === 'AVAILABLE').length,
    claimed: donations.filter(d => ['CLAIMED', 'PICKED_UP', 'DELIVERED'].includes(d.status)).length,
    pending: requests.filter(r => r.status === 'PENDING').length,
  };

  const pieData = ['AVAILABLE', 'REQUESTED', 'CLAIMED', 'PICKED_UP', 'DELIVERED', 'EXPIRED']
    .map(s => ({ name: s, value: donations.filter(d => d.status === s).length }))
    .filter(d => d.value > 0);

  return (
    <DashboardLayout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold mb-0 text-success">Donor Dashboard</h4>
          <p className="text-muted small mb-0">Manage your food donations</p>
        </div>
        <Link to="/donor/donations/new" className="btn btn-success">
          <FaPlus className="me-2" /> New Donation
        </Link>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-6 col-lg-3"><StatCard icon={<FaBoxOpen />} label="My Donations" value={myStats.total} color="success" /></div>
        <div className="col-6 col-lg-3"><StatCard icon={<FaClock />} label="Available" value={myStats.available} color="warning" /></div>
        <div className="col-6 col-lg-3"><StatCard icon={<FaCheckCircle />} label="Claimed/Delivered" value={myStats.claimed} color="primary" /></div>
        <div className="col-6 col-lg-3"><StatCard icon={<FaClipboardList />} label="Pending Requests" value={myStats.pending} color="danger" /></div>
      </div>

      <div className="row g-4 mb-4">
        {pieData.length > 0 && (
          <div className="col-md-5">
            <div className="card border-0 shadow-sm p-3 h-100" style={{ borderRadius: 14 }}>
              <h6 className="fw-bold mb-3">Donations by Status</h6>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                    {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Legend />
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
        <div className="col-md-7">
          <div className="card border-0 shadow-sm p-3 h-100" style={{ borderRadius: 14 }}>
            <h6 className="fw-bold mb-3">Pending Pickup Requests</h6>
            {requests.filter(r => r.status === 'PENDING').length === 0 ? (
              <p className="text-muted small">No pending requests</p>
            ) : (
              <div className="table-responsive">
                <table className="table table-sm table-hover">
                  <thead><tr><th>Food</th><th>NGO</th><th>Requested</th><th>Action</th></tr></thead>
                  <tbody>
                    {requests.filter(r => r.status === 'PENDING').slice(0, 5).map(r => (
                      <tr key={r.id}>
                        <td className="small">{r.donationName}</td>
                        <td className="small">{r.organizationName}</td>
                        <td className="small">{formatDate(r.requestedAt)}</td>
                        <td><Link to="/donor/requests" className="btn btn-xs btn-outline-success btn-sm">Review</Link></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="card border-0 shadow-sm p-3" style={{ borderRadius: 14 }}>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h6 className="fw-bold mb-0">Recent Donations</h6>
          <Link to="/donor/donations" className="btn btn-sm btn-outline-success">View All</Link>
        </div>
        <div className="table-responsive">
          <table className="table table-hover table-sm">
            <thead className="table-light"><tr><th>Food</th><th>Quantity</th><th>Status</th><th>Deadline</th><th>Actions</th></tr></thead>
            <tbody>
              {donations.slice(0, 8).map(d => (
                <tr key={d.id}>
                  <td className="fw-semibold small">{d.foodName}</td>
                  <td className="small">{d.quantity} {d.unit}</td>
                  <td><span className={`badge bg-${statusColor(d.status)}`}>{d.status}</span></td>
                  <td className="small">{formatDate(d.pickupDeadline)}</td>
                  <td>
                    <Link to={`/donor/donations/${d.id}`} className="btn btn-sm btn-outline-secondary me-1">View</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
