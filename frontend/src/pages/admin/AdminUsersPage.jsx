import { useEffect, useState } from 'react';
import { adminAPI } from '../../services/api';
import DashboardLayout from '../../layouts/DashboardLayout';
import Spinner from '../../components/common/Spinner';
import toast from 'react-hot-toast';
import { formatDate, getErrorMessage } from '../../utils/helpers';
import { FaToggleOn, FaToggleOff } from 'react-icons/fa';

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');

  const load = () => {
    adminAPI.getAllUsers()
      .then(r => setUsers(r.data.data || []))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const toggleStatus = async (userId) => {
    try {
      await adminAPI.toggleUserStatus(userId);
      toast.success('Status updated');
      load();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const filtered = filter === 'ALL' ? users : users.filter(u => u.role === filter);

  if (loading) return <DashboardLayout><Spinner /></DashboardLayout>;

  return (
    <DashboardLayout>
      <h4 className="fw-bold text-success mb-4">Users</h4>

      <div className="d-flex gap-2 mb-4">
        {['ALL', 'DONOR', 'NGO', 'ADMIN'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`btn btn-sm ${filter === f ? 'btn-success' : 'btn-outline-secondary'}`}>
            {f} {f !== 'ALL' && `(${users.filter(u => u.role === f).length})`}
          </button>
        ))}
      </div>

      <div className="card border-0 shadow-sm" style={{ borderRadius: 14 }}>
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr><th>Name</th><th>Email</th><th>Role</th><th>City</th><th>Status</th><th>Joined</th><th>Action</th></tr>
            </thead>
            <tbody>
              {filtered.map(u => (
                <tr key={u.id}>
                  <td className="fw-semibold small">{u.name}</td>
                  <td className="small text-muted">{u.email}</td>
                  <td><span className={`badge bg-${u.role === 'ADMIN' ? 'danger' : u.role === 'NGO' ? 'warning' : 'success'}`}>{u.role}</span></td>
                  <td className="small">{u.city || '-'}</td>
                  <td>
                    {u.role === 'NGO' && u.ngoProfile && (
                      <span className={`badge bg-${u.ngoProfile.status === 'VERIFIED' ? 'success' : u.ngoProfile.status === 'REJECTED' ? 'danger' : 'warning'}`}>
                        {u.ngoProfile.status}
                      </span>
                    )}
                    <span className={`badge ms-1 bg-${u.enabled ? 'success' : 'secondary'}`}>
                      {u.enabled ? 'Active' : 'Disabled'}
                    </span>
                  </td>
                  <td className="small text-muted">{formatDate(u.createdAt)}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-secondary" onClick={() => toggleStatus(u.id)}
                      title={u.enabled ? 'Disable' : 'Enable'}>
                      {u.enabled ? <FaToggleOn className="text-success" /> : <FaToggleOff className="text-muted" />}
                    </button>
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
