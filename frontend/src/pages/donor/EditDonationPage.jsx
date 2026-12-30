import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { donorAPI } from '../../services/api';
import DashboardLayout from '../../layouts/DashboardLayout';
import Spinner from '../../components/common/Spinner';
import toast from 'react-hot-toast';
import { FOOD_CATEGORIES, UNITS, categoryLabel, getErrorMessage } from '../../utils/helpers';

export default function EditDonationPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [image, setImage] = useState(null);
  const [form, setForm] = useState(null);

  useEffect(() => {
    donorAPI.getDonation(id)
      .then(r => {
        const d = r.data.data;
        const dl = d.pickupDeadline ? new Date(d.pickupDeadline).toISOString().slice(0, 16) : '';
        setForm({
          foodName: d.foodName || '', category: d.category || 'COOKED_FOOD',
          description: d.description || '', quantity: d.quantity || '',
          unit: d.unit || 'kg', pickupAddress: d.pickupAddress || '',
          pickupCity: d.pickupCity || '', pickupState: d.pickupState || '',
          pickupPincode: d.pickupPincode || '', pickupDeadline: dl,
        });
      })
      .finally(() => setLoading(false));
  }, [id]);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append('donation', new Blob([JSON.stringify({
        ...form, quantity: parseFloat(form.quantity),
        pickupDeadline: new Date(form.pickupDeadline).toISOString().slice(0, 19),
      })], { type: 'application/json' }));
      if (image) fd.append('image', image);
      await donorAPI.updateDonation(id, fd);
      toast.success('Donation updated!');
      navigate('/donor/donations');
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  if (loading || !form) return <DashboardLayout><Spinner /></DashboardLayout>;

  return (
    <DashboardLayout>
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <h4 className="fw-bold text-success mb-4">Edit Donation</h4>
          <form onSubmit={handleSubmit}>
            <div className="card border-0 shadow-sm p-4 mb-4" style={{ borderRadius: 14 }}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Food Name *</label>
                  <input className="form-control" required value={form.foodName} onChange={e => set('foodName', e.target.value)} />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Category *</label>
                  <select className="form-select" value={form.category} onChange={e => set('category', e.target.value)}>
                    {FOOD_CATEGORIES.map(c => <option key={c} value={c}>{categoryLabel(c)}</option>)}
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Quantity *</label>
                  <div className="input-group">
                    <input type="number" className="form-control" required min="0.1" step="0.1"
                      value={form.quantity} onChange={e => set('quantity', e.target.value)} />
                    <select className="form-select" style={{ maxWidth: 100 }} value={form.unit} onChange={e => set('unit', e.target.value)}>
                      {UNITS.map(u => <option key={u} value={u}>{u}</option>)}
                    </select>
                  </div>
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Pickup Deadline *</label>
                  <input type="datetime-local" className="form-control" required
                    value={form.pickupDeadline} onChange={e => set('pickupDeadline', e.target.value)} />
                </div>
                <div className="col-12">
                  <label className="form-label fw-semibold">Description</label>
                  <textarea className="form-control" rows={3} value={form.description} onChange={e => set('description', e.target.value)} />
                </div>
                <div className="col-12">
                  <label className="form-label fw-semibold">New Photo (optional)</label>
                  <input type="file" className="form-control" accept="image/*" onChange={e => setImage(e.target.files[0])} />
                </div>
                <div className="col-12">
                  <label className="form-label fw-semibold">Address *</label>
                  <input className="form-control" required value={form.pickupAddress} onChange={e => set('pickupAddress', e.target.value)} />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">City</label>
                  <input className="form-control" value={form.pickupCity} onChange={e => set('pickupCity', e.target.value)} />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">State</label>
                  <input className="form-control" value={form.pickupState} onChange={e => set('pickupState', e.target.value)} />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Pincode</label>
                  <input className="form-control" value={form.pickupPincode} onChange={e => set('pickupPincode', e.target.value)} />
                </div>
              </div>
            </div>
            <div className="d-flex gap-3">
              <button type="submit" className="btn btn-success fw-bold px-5" disabled={saving}>
                {saving ? <span className="spinner-border spinner-border-sm me-2" /> : null} Save Changes
              </button>
              <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/donor/donations')}>Cancel</button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}
