import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminAPI } from '../../services/api';
import DashboardLayout from '../../layouts/DashboardLayout';
import StatCard from '../../components/common/StatCard';
import Spinner from '../../components/common/Spinner';
import { FaUsers, FaBoxOpen, FaCheckCircle, FaClock, FaLeaf, FaUtensils } from 'react-icons/fa';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const COLORS = ['#1a6b3c', '#f39c12', '#3498db', '#e74c3c', '#9b59b6', '#95a5a6'];

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminAPI.getStats()
      .then(r => setStats(r.data.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <DashboardLayout><Spinner /></DashboardLayout>;

  const barData = stats ? [
    { name: 'Donors', value: stats.totalDonors },
    { name: 'NGOs', value: stats.totalNgos },
    { name: 'Donations', value: stats.totalDonations },
    { name: 'Completed', value: stats.completedDonations },
    { name: 'Requests', value: stats.totalRequests },
  ] : [];

  const pieData = stats ? [
    { name: 'Available', value: stats.availableDonations },
    { name: 'Completed', value: stats.completedDonations },
    { name: 'Others', value: Math.max(0, stats.totalDonations - stats.availableDonations - stats.completedDonations) },
  ].filter(d => d.value > 0) : [];

  return (
    <DashboardLayout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold mb-0 text-success">Admin Dashboard</h4>
          <p className="text-muted small mb-0">Platform overview and management</p>
        </div>
        <Link to="/admin/ngos" className="btn btn-warning">
          Pending NGOs {stats?.pendingNgos > 0 && <span className="badge bg-dark ms-1">{stats.pendingNgos}</span>}
        </Link>
      </div>

      {stats && (
        <>
          <div className="row g-3 mb-4">
            <div className="col-6 col-md-4 col-lg-2"><StatCard icon={<FaBoxOpen />} label="Total Donations" value={stats.totalDonations} color="success" /></div>
            <div className="col-6 col-md-4 col-lg-2"><StatCard icon={<FaCheckCircle />} label="Completed" value={stats.completedDonations} color="primary" /></div>
            <div className="col-6 col-md-4 col-lg-2"><StatCard icon={<FaUsers />} label="Donors" value={stats.totalDonors} color="info" /></div>
            <div className="col-6 col-md-4 col-lg-2"><StatCard icon={<FaLeaf />} label="NGOs" value={stats.totalNgos} color="warning" /></div>
            <div className="col-6 col-md-4 col-lg-2"><StatCard icon={<FaUtensils />} label="Meals Est." value={stats.estimatedMeals} color="danger" /></div>
            <div className="col-6 col-md-4 col-lg-2"><StatCard icon={<FaClock />} label="Pending NGOs" value={stats.pendingNgos} color="warning" /></div>
          </div>

          <div className="row g-4 mb-4">
            <div className="col-md-6">
              <div className="card border-0 shadow-sm p-3 h-100" style={{ borderRadius: 14 }}>
                <h6 className="fw-bold mb-3">Platform Overview</h6>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={barData}>
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="value" fill="#1a6b3c" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card border-0 shadow-sm p-3 h-100" style={{ borderRadius: 14 }}>
                <h6 className="fw-bold mb-3">Donation Distribution</h6>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                      {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                    </Pie>
                    <Legend />
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="row g-3">
            {[
              { label: 'Food Rescued', value: `${stats.totalQuantityRescued?.toFixed(1) || 0} kg`, color: 'success' },
              { label: 'Available Food', value: `${stats.availableQuantity?.toFixed(1) || 0} kg`, color: 'warning' },
              { label: 'Verified NGOs', value: stats.verifiedNgos, color: 'info' },
              { label: 'Meal Conversion', value: `${stats.mealConversionFactor}x`, color: 'secondary' },
            ].map(s => (
              <div key={s.label} className="col-6 col-md-3">
                <div className={`card border-0 shadow-sm p-3 text-center border-top border-${s.color} border-3`} style={{ borderRadius: 12 }}>
                  <div className="fw-bold fs-5">{s.value}</div>
                  <div className="small text-muted">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </DashboardLayout>
  );
}
