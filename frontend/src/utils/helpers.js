export const formatDate = (dt) => {
  if (!dt) return '-';
  return new Date(dt).toLocaleString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
};

export const formatDateOnly = (dt) => {
  if (!dt) return '-';
  return new Date(dt).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
  });
};

export const timeUntil = (deadline) => {
  if (!deadline) return 'Expired';
  const diff = new Date(deadline) - new Date();
  if (diff <= 0) return 'Expired';
  const hours = Math.floor(diff / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  if (hours >= 24) return `${Math.floor(hours / 24)}d ${hours % 24}h`;
  if (hours > 0) return `${hours}h ${mins}m`;
  return `${mins}m`;
};

export const statusColor = (status) => {
  const map = {
    AVAILABLE: 'success',
    REQUESTED: 'warning',
    CLAIMED: 'info',
    PICKED_UP: 'primary',
    DELIVERED: 'secondary',
    EXPIRED: 'danger',
    PENDING: 'warning',
    APPROVED: 'success',
    REJECTED: 'danger',
    CANCELLED: 'secondary',
    VERIFIED: 'success',
  };
  return map[status] || 'secondary';
};

export const categoryLabel = (cat) =>
  cat ? cat.replace(/_/g, ' ') : '';

export const FOOD_CATEGORIES = [
  'COOKED_FOOD', 'RAW_VEGETABLES', 'FRUITS', 'BAKERY',
  'DAIRY', 'BEVERAGES', 'PACKAGED_FOOD', 'GRAINS', 'SNACKS', 'OTHER',
];

export const UNITS = ['kg', 'g', 'litres', 'packets', 'boxes', 'plates', 'pieces'];

export const getErrorMessage = (err) =>
  err?.response?.data?.message || err?.message || 'Something went wrong';
