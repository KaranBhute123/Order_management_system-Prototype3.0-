import { useEffect } from 'react';
import { Truck, MapPin, Phone, Zap, Filter } from 'lucide-react';
import { useOrders } from '@/hooks/useOrders';
import { useOrderStore } from '@/stores/orderStore';
import { Order } from '@/types';
import { formatTime, formatCurrency, getPlatformIcon } from '@/utils/formatters';
import { useState } from 'react';

export default function DeliveryView() {
  const { filteredOrders, loading, refetch } = useOrders();
  const { updateOrderStatus } = useOrderStore();
  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null);

  useEffect(() => {
    refetch();
  }, [refetch]);

  // Group orders by platform
  const ordersByPlatform = filteredOrders.reduce((acc: any, order) => {
    if (!acc[order.order_source]) {
      acc[order.order_source] = [];
    }
    acc[order.order_source].push(order);
    return acc;
  }, {});

  const platforms = Object.keys(ordersByPlatform);
  const activePlatform = selectedPlatform || (platforms.length > 0 ? platforms[0] : null);
  const activeOrders = activePlatform ? ordersByPlatform[activePlatform] : [];

  const handleStatusChange = async (orderId: string, newStatus: Order['order_status']) => {
    try {
      await updateOrderStatus(orderId, newStatus);
    } catch (error) {
      console.error('Failed to update order:', error);
    }
  };

  // Platform statistics
  const platformStats = platforms.map((platform) => {
    const orders = ordersByPlatform[platform];
    return {
      platform,
      totalOrders: orders.length,
      totalRevenue: orders.reduce((sum: number, o: any) => sum + o.order_total, 0),
      commission: orders.reduce((sum: number, o: any) => sum + o.platform_commission, 0),
      pending: orders.filter((o: any) => o.order_status !== 'delivered').length,
      delivered: orders.filter((o: any) => o.order_status === 'delivered').length,
    };
  });

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <Truck size={32} className="text-primary-600" />
          Delivery Management
        </h1>
        <p className="text-gray-500 mt-2">Manage orders across all delivery platforms</p>
      </div>

      {/* Platform Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {platformStats.map((stats) => (
          <div
            key={stats.platform}
            onClick={() => setSelectedPlatform(stats.platform)}
            className={`border rounded-lg p-4 cursor-pointer transition ${
              activePlatform === stats.platform
                ? 'border-primary-500 bg-primary-50 shadow-md'
                : 'border-gray-200 hover:shadow-md'
            }`}
          >
            <div className="text-3xl mb-2">{getPlatformIcon(stats.platform)}</div>
            <p className="font-semibold text-gray-900 capitalize">{stats.platform.replace('_', ' ')}</p>
            <div className="mt-3 space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Orders:</span>
                <span className="font-semibold text-gray-900">{stats.totalOrders}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Pending:</span>
                <span className="font-semibold text-orange-600">{stats.pending}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Revenue:</span>
                <span className="font-semibold text-green-600">{formatCurrency(stats.totalRevenue)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Active Platform Details */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        {/* Platform Header */}
        <div className="bg-gradient-to-r from-primary-50 to-blue-50 border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-3">
              <span className="text-3xl">{getPlatformIcon(activePlatform || '')}</span>
              {activePlatform?.replace('_', ' ').toUpperCase()}
            </h2>
            <div className="flex items-center gap-4 text-sm">
              <div className="text-right">
                <p className="text-gray-600">Total Orders</p>
                <p className="text-2xl font-bold text-primary-600">{activeOrders.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Orders List */}
        <div className="p-6">
          {loading ? (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600"></div>
              <p className="mt-2 text-gray-500">Loading orders...</p>
            </div>
          ) : activeOrders.length === 0 ? (
            <div className="text-center py-8">
              <Truck size={32} className="mx-auto text-gray-300 mb-2" />
              <p className="text-gray-500">No orders for this platform</p>
            </div>
          ) : (
            <div className="space-y-3">
              {activeOrders.map((order: any) => (
                <div
                  key={order.order_id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Order Info */}
                    <div>
                      <p className="font-semibold text-gray-900">{order.customer_details.customer_name}</p>
                      <p className="text-sm text-gray-500">Order #{order.order_id.slice(0, 8)}</p>
                      <div className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                        <Zap size={16} className="text-orange-500" />
                        <span>{formatTime(order.order_timestamp)}</span>
                      </div>
                    </div>

                    {/* Delivery Details */}
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">Delivery Address</p>
                      <div className="flex gap-2">
                        <MapPin size={16} className="text-primary-600 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-gray-700">{order.customer_details.delivery_address}</p>
                      </div>
                      <p className="text-sm font-medium text-gray-600 mt-2 mb-1">Phone</p>
                      <div className="flex gap-2">
                        <Phone size={16} className="text-primary-600 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-gray-700">{order.customer_details.phone_number}</p>
                      </div>
                    </div>

                    {/* Amount & Status */}
                    <div className="flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between mb-3">
                          <span className="text-sm text-gray-600">Amount</span>
                          <span className="font-bold text-gray-900">{formatCurrency(order.order_total)}</span>
                        </div>
                        <div className="flex justify-between mb-3">
                          <span className="text-sm text-gray-600">Commission</span>
                          <span className="font-semibold text-red-600">{formatCurrency(order.platform_commission)}</span>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        {order.order_status !== 'delivered' && (
                          <button
                            onClick={() => handleStatusChange(order.order_id, 'delivered')}
                            className="flex-1 px-3 py-2 bg-green-600 text-white rounded font-medium text-sm hover:bg-green-700 transition"
                          >
                            Mark Delivered
                          </button>
                        )}
                        {order.order_status === 'delivered' && (
                          <div className="flex-1 px-3 py-2 bg-green-100 text-green-700 rounded font-medium text-sm text-center">
                            ✓ Delivered
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Items Summary */}
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <p className="text-xs font-medium text-gray-600 mb-2">Items</p>
                    <div className="flex flex-wrap gap-2">
                      {order.items.map((item: any, idx: number) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                        >
                          {item.quantity}x {item.item_name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Delivery Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm font-medium text-blue-900">Total Platform Commissions</p>
          <p className="text-2xl font-bold text-blue-600 mt-2">
            {formatCurrency(
              platformStats.reduce((sum, s) => sum + s.commission, 0)
            )}
          </p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="text-sm font-medium text-green-900">Delivered Orders</p>
          <p className="text-2xl font-bold text-green-600 mt-2">
            {platformStats.reduce((sum, s) => sum + s.delivered, 0)}
          </p>
        </div>
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
          <p className="text-sm font-medium text-orange-900">Pending Deliveries</p>
          <p className="text-2xl font-bold text-orange-600 mt-2">
            {platformStats.reduce((sum, s) => sum + s.pending, 0)}
          </p>
        </div>
      </div>
    </div>
  );
}
