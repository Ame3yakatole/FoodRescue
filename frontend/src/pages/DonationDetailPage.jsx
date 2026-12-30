import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { publicAPI, ngoAPI } from '../services/api';
import MainLayout from '../layouts/MainLayout';
import Spinner from '../components/common/Spinner';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { formatDate, timeUntil, categoryLabel, statusColor, getErrorMessage } from '../utils/helpers';
import { FaMapMarkerAlt, FaClock, FaWeight, FaTag, FaUser } from 'react-icons/fa';

export default function DonationDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [donation, setDonation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [requesting, setRequesting] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    publicAPI.getDonation(id)
      .then(r => setDonation(r.data.data))
      .catch(() => toast.error('Donation not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleRequest = async () => {
    setRequesting(true);
    try {
      await ngoAPI.requestPickup(id, message);
      toast.success('Pickup request sent!');
      navigate('/ngo/requests');
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setRequesting(false);
    }
  };

  if (loading) return <MainLayout><Spinner /></MainLayout>;
  if (!donation) return <MainLayout><div className="container py-5 text-center text-muted">Donation not found.</div></MainLayout>;

  return (
    <MainLayout>
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-lg-7">
            {donation.imageUrl ? (
              <img src={`http://localhost:8080${donation.imageUrl}`} alt={donation.foodName}
                className="img-fluid rounded-4 shadow mb-4" style={{ maxHeight: 360, width: '100%', objectFit: 'cover' }}
                onError={e => e.target.style.display = 'none'} />
            ) : (
              <div className="bg-success bg-opacity-10 rounded-4 d-flex align-items-center justify-content-center mb-4"
                style={{ height: 240, fontSize: 80 }}>🍱</div>
            )}

            <h2 className="fw-bold mb-2">{donation.foodName}</h2>
            <div className="d-flex gap-2 flex-wrap mb-3">
              <span className={`badge bg-${statusColor(donation.status)} fs-6`}>{donation.status}</span>
              <span className="badge bg-success bg-opacity-15 border">
                <FaTag className="me-1" />{categoryLabel(donation.category)}
              </span>
            </div>

            <p className="text-muted">{donation.description || 'No description provided.'}</p>

            <div className="row g-3 mt-2">
              <div className="col-sm-6">
                <div className="card border-0 bg-light p-3 rounded-3">
                  <div className="small text-muted mb-1"><FaWeight className="me-1" />Quantity</div>
                  <div className="fw-bold">{donation.quantity} {donation.unit}</div>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="card border-0 bg-light p-3 rounded-3">
                  <div className="small text-muted mb-1"><FaClock className="me-1" />Pickup Deadline</div>
                  <div className="fw-bold">{formatDate(donation.pickupDeadline)}</div>
                  <div className={`small ${donation.expired ? 'text-danger' : 'text-warning'}`}>
                    {donation.expired ? 'Expired' : `Expires in ${timeUntil(donation.pickupDeadline)}`}
                  </div>
                </div>
              </div>
              <div className="col-12">
                <div className="card border-0 bg-light p-3 rounded-3">
                  <div className="small text-muted mb-1"><FaMapMarkerAlt className="me-1" />Pickup Location</div>
                  <div className="fw-bold">{donation.pickupAddress}</div>
                  <div className="text-muted small">{[donation.pickupCity, donation.pickupState, donation.pickupPincode].filter(Boolean).join(', ')}</div>
                </div>
              </div>
              <div className="col-12">
                <div className="card border-0 bg-light p-3 rounded-3">
                  <div className="small text-muted mb-1"><FaUser className="me-1" />Donor</div>
                  <div className="fw-bold">{donation.donorName}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="card border-0 shadow-sm p-4 sticky-top" style={{ top: 80, borderRadius: 16 }}>
              <h5 className="fw-bold mb-3 text-success">Request This Donation</h5>
              {!user && (
                <div className="alert alert-info small">
                  <a href="/login" className="fw-bold">Sign in</a> as a verified NGO to request pickup.
                </div>
              )}
              {user?.role === 'NGO' && donation.status === 'AVAILABLE' && !donation.expired && (
                <>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold">Message to Donor (optional)</label>
                    <textarea className="form-control" rows={3} placeholder="Describe your need..."
                      value={message} onChange={e => setMessage(e.target.value)} />
                  </div>
                  <button className="btn btn-success w-100 fw-bold" onClick={handleRequest} disabled={requesting}>
                    {requesting ? <span className="spinner-border spinner-border-sm me-2" /> : null}
                    Request Pickup
                  </button>
                </>
              )}
              {donation.status !== 'AVAILABLE' && (
                <div className="alert alert-secondary small mb-0">
                  This donation is <strong>{donation.status}</strong> and not available for new requests.
                </div>
              )}
              {donation.expired && donation.status === 'AVAILABLE' && (
                <div className="alert alert-danger small mb-0">This donation has expired.</div>
              )}

              <hr className="my-4" />
              <div className="small text-muted">
                <div className="mb-1">Posted: {formatDate(donation.createdAt)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
