import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, role }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to="/" replace />;

  // Block unverified NGOs from the NGO dashboard/features
  if (
    role === 'NGO' &&
    (user.ngoStatus === 'PENDING' || user.ngoStatus === 'REJECTED')
  ) {
    return <Navigate to="/ngo/pending" replace />;
  }

  return children;
}
