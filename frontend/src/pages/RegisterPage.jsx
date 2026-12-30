import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { FaLeaf, FaArrowRight, FaCheck, FaEye, FaEyeSlash } from 'react-icons/fa';
import { getErrorMessage } from '../utils/helpers';
import MainLayout from '../layouts/MainLayout';

const inputStyle = {
  width: '100%',
  padding: '0.65rem 1rem',
  borderRadius: 10,
  border: '1.5px solid #e2e8f0',
  fontSize: '0.9rem',
  outline: 'none',
  transition: 'border-color 0.2s, box-shadow 0.2s',
  background: 'white',
  color: '#1e293b',
};

const labelStyle = {
  display: 'block',
  fontSize: '0.78rem',
  fontWeight: 700,
  color: '#475569',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  marginBottom: 6,
};

const sectionHeadStyle = {
  fontSize: '0.72rem',
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  marginBottom: 12,
  paddingBottom: 8,
  borderBottom: '1px solid #f1f5f9',
};

export default function RegisterPage() {
  const [role, setRole] = useState('DONOR');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState('');
  const [form, setForm] = useState({
    name: '', email: '', password: '', phone: '',
    address: '', city: '', state: '', pincode: '',
    organizationName: '', registrationNumber: '',
    description: '', website: '',
    contactPerson: '', contactPhone: '',
  });

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const getFocusStyle = (name) => focused === name
    ? { ...inputStyle, borderColor: '#1e7a40', boxShadow: '0 0 0 3px rgba(30,122,64,0.12)' }
    : inputStyle;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await register({ ...form, role });
      toast.success('Account created! Welcome to FoodRescue 🌱');
      if (user.role === 'DONOR') navigate('/donor/dashboard');
      else if (user.role === 'NGO') navigate('/ngo/pending');
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div style={{ background: '#f8fafc', minHeight: 'calc(100vh - 64px)', padding: '3rem 0' }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-7 col-xl-6">

              {/* Header */}
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg,#1e7a40,#2ecc71)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <FaLeaf style={{ color: 'white', fontSize: 16 }} />
                  </div>
                  <span style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 800, fontSize: '1.15rem' }}>
                    Food<span style={{ color: '#1e7a40' }}>Rescue</span>
                  </span>
                </div>
                <h2 style={{ fontWeight: 800, fontSize: '1.6rem', marginBottom: 6 }}>Create Your Account</h2>
                <p style={{ color: '#64748b', fontSize: '0.875rem', margin: 0 }}>
                  Already registered?{' '}
                  <Link to="/login" style={{ color: '#1e7a40', fontWeight: 700, textDecoration: 'none' }}>
                    Sign in →
                  </Link>
                </p>
              </div>

              {/* Role selector */}
              <div style={{ display: 'flex', gap: 14, marginBottom: '1.75rem' }}>
                {[
                  { r: 'DONOR', emoji: '🏪', title: 'Food Donor', sub: 'Restaurant / Caterer / Event Organizer', img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=300&q=60' },
                  { r: 'NGO',   emoji: '🏢', title: 'NGO',        sub: 'Verified Organization helping communities', img: 'https://images.unsplash.com/photo-1593113616828-6f22bca04804?w=300&q=60' },
                ].map(({ r, emoji, title, sub, img }) => {
                  const active = role === r;
                  return (
                    <div key={r} onClick={() => setRole(r)}
                      style={{
                        flex: 1, borderRadius: 14, overflow: 'hidden', cursor: 'pointer',
                        border: `2px solid ${active ? '#1e7a40' : '#e2e8f0'}`,
                        boxShadow: active ? '0 0 0 4px rgba(30,122,64,0.12)' : 'none',
                        transition: 'all 0.2s', background: 'white',
                      }}>
                      <div style={{ position: 'relative', height: 72, overflow: 'hidden' }}>
                        <img src={img} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <div style={{ position: 'absolute', inset: 0, background: active ? 'rgba(30,122,64,0.55)' : 'rgba(0,0,0,0.38)' }} />
                        {active && (
                          <div style={{ position: 'absolute', top: 8, right: 8, width: 20, height: 20, borderRadius: '50%', background: '#2ecc71', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <FaCheck style={{ color: 'white', fontSize: 10 }} />
                          </div>
                        )}
                        <div style={{ position: 'absolute', bottom: 8, left: 12, color: 'white', fontWeight: 700, fontSize: '0.95rem' }}>
                          {emoji} {title}
                        </div>
                      </div>
                      <div style={{ padding: '8px 12px', fontSize: '0.75rem', color: '#64748b' }}>{sub}</div>
                    </div>
                  );
                })}
              </div>

              {/* Form card */}
              <div style={{ background: 'white', borderRadius: 20, padding: '2rem', border: '1px solid #e2e8f0', boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
                <form onSubmit={handleSubmit} noValidate>

                  {/* ── Basic Info ── */}
                  <div style={{ ...sectionHeadStyle, color: '#1e7a40' }}>📋 Basic Information</div>
                  <div className="row g-3 mb-3">

                    <div className="col-md-6">
                      <label style={labelStyle}>Full Name *</label>
                      <input
                        type="text" name="name" required autoComplete="name"
                        placeholder="Ravi Kumar"
                        value={form.name}
                        onChange={handleChange}
                        onFocus={() => setFocused('name')}
                        onBlur={() => setFocused('')}
                        style={getFocusStyle('name')}
                      />
                    </div>

                    <div className="col-md-6">
                      <label style={labelStyle}>Email Address *</label>
                      <input
                        type="email" name="email" required autoComplete="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={handleChange}
                        onFocus={() => setFocused('email')}
                        onBlur={() => setFocused('')}
                        style={getFocusStyle('email')}
                      />
                    </div>

                    <div className="col-md-6">
                      <label style={labelStyle}>Password *</label>
                      <div style={{ position: 'relative' }}>
                        <input
                          type={showPass ? 'text' : 'password'}
                          name="password" required autoComplete="new-password"
                          placeholder="Min 6 characters"
                          value={form.password}
                          onChange={handleChange}
                          onFocus={() => setFocused('password')}
                          onBlur={() => setFocused('')}
                          style={{ ...getFocusStyle('password'), paddingRight: 44 }}
                        />
                        <button type="button" onClick={() => setShowPass(s => !s)}
                          style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: 4, fontSize: 15 }}>
                          {showPass ? <FaEyeSlash /> : <FaEye />}
                        </button>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <label style={labelStyle}>Phone Number</label>
                      <input
                        type="tel" name="phone" autoComplete="tel"
                        placeholder="+91 98765 43210"
                        value={form.phone}
                        onChange={handleChange}
                        onFocus={() => setFocused('phone')}
                        onBlur={() => setFocused('')}
                        style={getFocusStyle('phone')}
                      />
                    </div>

                    <div className="col-12">
                      <label style={labelStyle}>Street Address</label>
                      <input
                        type="text" name="address" autoComplete="street-address"
                        placeholder="Building / Street / Area"
                        value={form.address}
                        onChange={handleChange}
                        onFocus={() => setFocused('address')}
                        onBlur={() => setFocused('')}
                        style={getFocusStyle('address')}
                      />
                    </div>

                    <div className="col-md-4">
                      <label style={labelStyle}>City</label>
                      <input
                        type="text" name="city" autoComplete="address-level2"
                        placeholder="Mumbai"
                        value={form.city}
                        onChange={handleChange}
                        onFocus={() => setFocused('city')}
                        onBlur={() => setFocused('')}
                        style={getFocusStyle('city')}
                      />
                    </div>

                    <div className="col-md-4">
                      <label style={labelStyle}>State</label>
                      <input
                        type="text" name="state" autoComplete="address-level1"
                        placeholder="Maharashtra"
                        value={form.state}
                        onChange={handleChange}
                        onFocus={() => setFocused('state')}
                        onBlur={() => setFocused('')}
                        style={getFocusStyle('state')}
                      />
                    </div>

                    <div className="col-md-4">
                      <label style={labelStyle}>Pincode</label>
                      <input
                        type="text" name="pincode" autoComplete="postal-code"
                        placeholder="400001"
                        value={form.pincode}
                        onChange={handleChange}
                        onFocus={() => setFocused('pincode')}
                        onBlur={() => setFocused('')}
                        style={getFocusStyle('pincode')}
                      />
                    </div>
                  </div>

                  {/* ── NGO Extra Fields ── */}
                  {role === 'NGO' && (
                    <>
                      <div style={{ ...sectionHeadStyle, color: '#d97706', marginTop: 8 }}>🏢 Organization Details</div>
                      <div className="row g-3 mb-3">

                        <div className="col-md-6">
                          <label style={labelStyle}>Organization Name *</label>
                          <input
                            type="text" name="organizationName" required
                            placeholder="Hope Foundation"
                            value={form.organizationName}
                            onChange={handleChange}
                            onFocus={() => setFocused('organizationName')}
                            onBlur={() => setFocused('')}
                            style={getFocusStyle('organizationName')}
                          />
                        </div>

                        <div className="col-md-6">
                          <label style={labelStyle}>Registration Number</label>
                          <input
                            type="text" name="registrationNumber"
                            placeholder="NGO/MH/2024/XXX"
                            value={form.registrationNumber}
                            onChange={handleChange}
                            onFocus={() => setFocused('registrationNumber')}
                            onBlur={() => setFocused('')}
                            style={getFocusStyle('registrationNumber')}
                          />
                        </div>

                        <div className="col-md-6">
                          <label style={labelStyle}>Contact Person</label>
                          <input
                            type="text" name="contactPerson"
                            placeholder="Coordinator name"
                            value={form.contactPerson}
                            onChange={handleChange}
                            onFocus={() => setFocused('contactPerson')}
                            onBlur={() => setFocused('')}
                            style={getFocusStyle('contactPerson')}
                          />
                        </div>

                        <div className="col-md-6">
                          <label style={labelStyle}>Contact Phone</label>
                          <input
                            type="tel" name="contactPhone"
                            placeholder="+91 XXXXXXXXXX"
                            value={form.contactPhone}
                            onChange={handleChange}
                            onFocus={() => setFocused('contactPhone')}
                            onBlur={() => setFocused('')}
                            style={getFocusStyle('contactPhone')}
                          />
                        </div>

                        <div className="col-12">
                          <label style={labelStyle}>About Your Organization</label>
                          <textarea
                            name="description" rows={3}
                            placeholder="Tell us about your NGO and what communities you serve..."
                            value={form.description}
                            onChange={handleChange}
                            onFocus={() => setFocused('description')}
                            onBlur={() => setFocused('')}
                            style={{ ...getFocusStyle('description'), resize: 'vertical', minHeight: 90 }}
                          />
                        </div>

                        <div className="col-12">
                          <label style={labelStyle}>Website</label>
                          <input
                            type="url" name="website"
                            placeholder="https://yourorg.org"
                            value={form.website}
                            onChange={handleChange}
                            onFocus={() => setFocused('website')}
                            onBlur={() => setFocused('')}
                            style={getFocusStyle('website')}
                          />
                        </div>

                        {/* Verification notice */}
                        <div className="col-12">
                          <div style={{ background: '#fefce8', borderRadius: 10, padding: '12px 16px', border: '1px solid #fde68a', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                            <span style={{ fontSize: 20, flexShrink: 0 }}>⏳</span>
                            <div>
                              <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#92400e' }}>Verification Required</div>
                              <div style={{ fontSize: '0.78rem', color: '#78350f', marginTop: 3, lineHeight: 1.5 }}>
                                NGO accounts are reviewed by our admin team within 24–48 hours. You will gain full access once verified.
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    style={{
                      width: '100%', padding: '0.8rem 1.5rem',
                      borderRadius: 10, border: 'none',
                      background: loading ? '#94a3b8' : 'linear-gradient(135deg,#1e7a40,#2ecc71)',
                      color: 'white', fontWeight: 700, fontSize: '0.95rem',
                      cursor: loading ? 'not-allowed' : 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                      boxShadow: loading ? 'none' : '0 4px 15px rgba(30,122,64,0.3)',
                      transition: 'all 0.2s',
                      marginTop: 4,
                    }}>
                    {loading
                      ? <><span className="spinner-border spinner-border-sm" /> Creating account...</>
                      : <><FaArrowRight /> Create {role === 'NGO' ? 'NGO' : 'Donor'} Account</>
                    }
                  </button>

                  <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.78rem', color: '#94a3b8' }}>
                    By registering you agree to our Terms of Service and Privacy Policy.
                  </p>
                </form>
              </div>

            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
