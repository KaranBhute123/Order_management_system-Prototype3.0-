import { useEffect } from 'react';
import { TrendingUp, ShoppingCart, DollarSign, Clock } from 'lucide-react';
import StatCard from '@/components/StatCard';
import OrderCard from '@/components/OrderCard';
import FilterBar from '@/components/FilterBar';
import { useOrders, useOrderStats } from '@/hooks/useOrders';
import { useOrderStore } from '@/stores/orderStore';
import { formatCurrency } from '@/utils/formatters';

export default function Dashboard() {
  const { filteredOrders, loading, refetch } = useOrders();
  const stats = useOrderStats();
  const { setFilters, setError } = useOrderStore();
  const { updateOrderStatus } = useOrderStore();

  useEffect(() => {
    refetch();
  }, [refetch]);

  const handleFilterChange = (filters: any) => {
    setFilters(filters);
  };

  const handleStatusChange = async (orderId: string, status: any) => {
    try {
      await updateOrderStatus(orderId, status);
    } catch (error) {
      setError('Failed to update order status');
    }
  };

  const handleCreateNewOrder = () => {
    alert('Create New Order modal would open here.\n\nYou can now add a new order from this form.');
  };

  const handleExportReports = () => {
    alert('Exporting reports...\n\nThis would generate a downloadable report of all current orders.');
  };

  const handleViewAnalytics = () => {
    // In a real app, this would navigate to analytics page
    window.location.hash = '/analytics';
  };

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-2">Welcome back! Here's your order summary.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Orders"
          value={stats.totalOrders}
          icon={ShoppingCart}
          trend={{ value: 12, direction: 'up' }}
          color="blue"
        />
        <StatCard
          title="Total Revenue"
          value={formatCurrency(stats.totalRevenue)}
          icon={DollarSign}
          trend={{ value: 8, direction: 'up' }}
          color="green"
        />
        <StatCard
          title="Platform Commissions"
          value={formatCurrency(stats.platformCommissions)}
          icon={TrendingUp}
          trend={{ value: 5, direction: 'down' }}
          color="yellow"
        />
        <StatCard
          title="Avg Order Value"
          value={formatCurrency(stats.averageOrderValue)}
          icon={Clock}
          color="purple"
        />
      </div>

      {/* Filters */}
      <FilterBar onFilterChange={handleFilterChange} onReset={() => setFilters({})} />

      {/* Orders Section */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-900">Recent Orders</h2>
          <p className="text-sm text-gray-500 mt-1">
            Showing {filteredOrders.length} of {stats.totalOrders} orders
          </p>
        </div>

        {loading ? (
          <div className="p-8 text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            <p className="mt-4 text-gray-500 font-medium">Loading orders...</p>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-gray-500 font-medium">No orders found</p>
            <p className="text-sm text-gray-400 mt-1">Try adjusting your filters</p>
          </div>
        ) : (
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredOrders.map((order) => (
              <OrderCard
                key={order.order_id}
                order={order}
                onStatusChange={(status) => handleStatusChange(order.order_id, status)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Activity Timeline (Placeholder) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-start gap-4 pb-4 last:pb-0 last:border-b-0 border-b border-gray-200">
                <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">Order status updated</p>
                  <p className="text-xs text-gray-500 mt-1">Just now</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button
              onClick={handleCreateNewOrder}
              className="w-full px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-medium text-sm"
            >
              Create New Order
            </button>
            <button
              onClick={handleExportReports}
              className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-medium text-sm"
            >
              Export Reports
            </button>
            <button
              onClick={handleViewAnalytics}
              className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-medium text-sm"
            >
              View Analytics
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
