import { useState } from 'react';
import { ngoAPI } from '../../services/api';
import DashboardLayout from '../../layouts/DashboardLayout';
import toast from 'react-hot-toast';
import { getErrorMessage } from '../../utils/helpers';
import { FaQrcode, FaCheck } from 'react-icons/fa';

export default function NgoPickupPage() {
  const [qrCode, setQrCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleVerify = async (e) => {
    e.preventDefault();
    if (!qrCode.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await ngoAPI.verifyPickup(qrCode.trim());
      setResult(res.data.data);
      toast.success('Pickup verified successfully!');
      setQrCode('');
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <h4 className="fw-bold text-success mb-1">QR Pickup Verification</h4>
          <p className="text-muted mb-4">Enter the QR code value shown on your approved request to verify pickup</p>

          <div className="card border-0 shadow-sm p-4 mb-4" style={{ borderRadius: 16 }}>
            <div className="text-center mb-4">
              <FaQrcode size={80} className="text-success opacity-50" />
            </div>
            <form onSubmit={handleVerify}>
              <label className="form-label fw-semibold">QR Code Value</label>
              <div className="input-group mb-3">
                <input className="form-control form-control-lg" placeholder="FR-XXXXXXXXXXXXXXXX"
                  value={qrCode} onChange={e => setQrCode(e.target.value)} required />
                <button className="btn btn-success" disabled={loading}>
                  {loading ? <span className="spinner-border spinner-border-sm" /> : <FaCheck />}
                </button>
              </div>
              <button type="submit" className="btn btn-success w-100 fw-bold py-2" disabled={loading}>
                {loading ? <span className="spinner-border spinner-border-sm me-2" /> : null}
                Verify Pickup
              </button>
            </form>
          </div>

          {result && (
            <div className="card border-0 border-success border shadow-sm p-4" style={{ borderRadius: 14 }}>
              <div className="text-success fw-bold mb-2">✅ Pickup Verified!</div>
              <div className="small"><strong>Donation:</strong> {result.donationName}</div>
              <div className="small"><strong>Status:</strong> {result.donation?.status}</div>
            </div>
          )}

          <div className="card border-0 bg-light p-3 mt-4" style={{ borderRadius: 14 }}>
            <h6 className="fw-semibold mb-2">How to use</h6>
            <ol className="small text-muted mb-0">
              <li>Get your pickup approved by the donor</li>
              <li>Go to My Requests and find the QR code image</li>
              <li>The donor will also share the QR code text with you</li>
              <li>Enter the code above (starts with FR-) to verify pickup</li>
            </ol>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
