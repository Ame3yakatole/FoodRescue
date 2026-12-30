import { useEffect, useState } from 'react';
import { adminAPI } from '../../services/api';
import DashboardLayout from '../../layouts/DashboardLayout';
import Spinner from '../../components/common/Spinner';
import { formatDate, statusColor, categoryLabel } from '../../utils/helpers';

export default function AdminDonationsPage() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');
  const [search, setSearch] = useState('');

  useEffect(() => {
    adminAPI.getAllDonations()
      .then(r => setDonations(r.data.data || []))
      .finally(() => setLoading(false));
  }, []);

  const filtered = donations
    .filter(d => filter === 'ALL' || d.status === filter)
    .filter(d => !search || d.foodName.toLowerCase().includes(search.toLowerCase()) ||
      d.donorName?.toLowerCase().includes(search.toLowerCase()) ||
      d.pickupCity?.toLowerCase().includes(search.toLowerCase()));

  if (loading) return <DashboardLayout><Spinner /></DashboardLayout>;

  return (
    <DashboardLayout>
      <h4 className="fw-bold text-success mb-4">All Donations</h4>

      <div className="row g-2 mb-4">
        <div className="col-md-6">
          <input className="form-control" placeholder="Search by food, donor, city..."
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="col-md-6 d-flex gap-2 flex-wrap">
          {['ALL', 'AVAILABLE', 'REQUESTED', 'CLAIMED', 'PICKED_UP', 'DELIVERED', 'EXPIRED'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`btn btn-sm ${filter === f ? 'btn-success' : 'btn-outline-secondary'}`}>{f}</button>
          ))}
        </div>
      </div>

      <div className="card border-0 shadow-sm" style={{ borderRadius: 14 }}>
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>#</th><th>Food</th><th>Category</th><th>Quantity</th>
                <th>Donor</th><th>City</th><th>Status</th><th>Deadline</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(d => (
                <tr key={d.id}>
                  <td className="small text-muted">{d.id}</td>
                  <td className="fw-semibold small">{d.foodName}</td>
                  <td className="small">{categoryLabel(d.category)}</td>
                  <td className="small">{d.quantity} {d.unit}</td>
                  <td className="small">{d.donorName}</td>
                  <td className="small">{d.pickupCity || '-'}</td>
                  <td><span className={`badge bg-${statusColor(d.status)}`}>{d.status}</span></td>
                  <td className="small">{formatDate(d.pickupDeadline)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-4 text-muted small">No donations found</div>
          )}
        </div>
      </div>
      <div className="text-muted small mt-2">{filtered.length} of {donations.length} donations</div>
    </DashboardLayout>
  );
}
