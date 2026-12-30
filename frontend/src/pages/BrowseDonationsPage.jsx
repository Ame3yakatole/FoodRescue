import { useEffect, useState } from 'react';
import { publicAPI } from '../services/api';
import DonationCard from '../components/common/DonationCard';
import Spinner from '../components/common/Spinner';
import MainLayout from '../layouts/MainLayout';
import { FOOD_CATEGORIES, categoryLabel } from '../utils/helpers';
import { FaSearch, FaFilter } from 'react-icons/fa';

export default function BrowseDonationsPage() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState('');
  const [category, setCategory] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const res = await publicAPI.getAvailableDonations(city || undefined, category || undefined);
      setDonations(res.data.data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  return (
    <MainLayout>
      <div className="container py-5">
        <h2 className="fw-bold text-success mb-1">Available Food Donations</h2>
        <p className="text-muted mb-4">Browse surplus food available for pickup in your area</p>

        {/* Filters */}
        <div className="card border-0 shadow-sm p-3 mb-4" style={{ borderRadius: 14 }}>
          <div className="row g-2 align-items-end">
            <div className="col-md-4">
              <label className="form-label small fw-semibold">City</label>
              <input className="form-control" placeholder="e.g. Mumbai"
                value={city} onChange={e => setCity(e.target.value)} />
            </div>
            <div className="col-md-4">
              <label className="form-label small fw-semibold">Category</label>
              <select className="form-select" value={category} onChange={e => setCategory(e.target.value)}>
                <option value="">All Categories</option>
                {FOOD_CATEGORIES.map(c => <option key={c} value={c}>{categoryLabel(c)}</option>)}
              </select>
            </div>
            <div className="col-md-2">
              <button className="btn btn-success w-100" onClick={load}>
                <FaSearch className="me-1" /> Search
              </button>
            </div>
            <div className="col-md-2">
              <button className="btn btn-outline-secondary w-100" onClick={() => { setCity(''); setCategory(''); setTimeout(load, 50); }}>
                Clear
              </button>
            </div>
          </div>
        </div>

        {loading ? <Spinner /> : (
          donations.length === 0 ? (
            <div className="text-center py-5 text-muted">
              <div style={{ fontSize: 64 }}>🍽️</div>
              <h5 className="mt-3">No donations found</h5>
              <p>Try adjusting your filters</p>
            </div>
          ) : (
            <>
              <p className="text-muted small mb-3">{donations.length} donation{donations.length !== 1 ? 's' : ''} found</p>
              <div className="row g-4">
                {donations.map(d => (
                  <div key={d.id} className="col-md-6 col-lg-4">
                    <DonationCard donation={d} linkPrefix="/donations" />
                  </div>
                ))}
              </div>
            </>
          )
        )}
      </div>
    </MainLayout>
  );
}
