export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const formatTime = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
};

export const getStatusColor = (status: string): string => {
  const colors: Record<string, string> = {
    draft: 'bg-gray-100 text-gray-800',
    confirmed: 'bg-blue-100 text-blue-800',
    approved: 'bg-green-100 text-green-800',
    billing: 'bg-yellow-100 text-yellow-800',
    delivered: 'bg-green-500 text-white',
    pending: 'bg-orange-100 text-orange-800',
    completed: 'bg-green-100 text-green-800',
    failed: 'bg-red-100 text-red-800',
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
};

export const getStatusBadge = (status: string): string => {
  const badges: Record<string, string> = {
    draft: '📝',
    confirmed: '✓',
    approved: '✓✓',
    billing: '💳',
    delivered: '🚚',
    pending: '⏳',
    completed: '✓',
    failed: '❌',
  };
  return badges[status] || '•';
};

export const getPlatformIcon = (platform: string): string => {
  const icons: Record<string, string> = {
    swiggy: '🍕',
    zomato: '🍔',
    own_delivery: '🏪',
    email: '📧',
  };
  return icons[platform] || '🏢';
};

export const calculateMetrics = (orders: any[]): Record<string, number> => {
  return {
    totalOrders: orders.length,
    totalRevenue: orders.reduce((sum, o) => sum + o.order_total, 0),
    platformCommissions: orders.reduce((sum, o) => sum + o.platform_commission, 0),
    averageOrderValue: orders.length > 0 ? orders.reduce((sum, o) => sum + o.order_total, 0) / orders.length : 0,
  };
};
