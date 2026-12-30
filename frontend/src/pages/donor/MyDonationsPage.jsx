import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { donorAPI } from '../../services/api';
import DashboardLayout from '../../layouts/DashboardLayout';
import Spinner from '../../components/common/Spinner';
import DonationCard from '../../components/common/DonationCard';
import toast from 'react-hot-toast';
import { getErrorMessage } from '../../utils/helpers';
import { FaPlus, FaTrash, FaEdit } from 'react-icons/fa';

export default function MyDonationsPage() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    donorAPI.getMyDonations()
      .then(r => setDonations(r.data.data || []))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this donation?')) return;
    try {
      await donorAPI.deleteDonation(id);
      toast.success('Deleted');
      load();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  if (loading) return <DashboardLayout><Spinner /></DashboardLayout>;

  return (
    <DashboardLayout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold text-success mb-0">My Donations</h4>
          <p className="text-muted small mb-0">{donations.length} total</p>
        </div>
        <Link to="/donor/donations/new" className="btn btn-success">
          <FaPlus className="me-2" /> New Donation
        </Link>
      </div>

      {donations.length === 0 ? (
        <div className="text-center py-5 text-muted">
          <div style={{ fontSize: 64 }}>🍱</div>
          <h5 className="mt-3">No donations yet</h5>
          <Link to="/donor/donations/new" className="btn btn-success mt-2">Create First Donation</Link>
        </div>
      ) : (
        <div className="row g-4">
          {donations.map(d => (
            <div key={d.id} className="col-md-6 col-lg-4">
              <DonationCard donation={d} linkPrefix="/donor/donations"
                actions={
                  d.status === 'AVAILABLE' ? (
                    <>
                      <Link to={`/donor/donations/${d.id}/edit`} className="btn btn-sm btn-outline-primary">
                        <FaEdit />
                      </Link>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(d.id)}>
                        <FaTrash />
                      </button>
                    </>
                  ) : null
                }
              />
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
