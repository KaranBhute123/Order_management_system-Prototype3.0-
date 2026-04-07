import { useEffect } from 'react';
import { ChefHat, Clock, AlertCircle } from 'lucide-react';
import { useOrders } from '@/hooks/useOrders';
import { useOrderStore } from '@/stores/orderStore';
import { Order } from '@/types';
import { formatTime, formatCurrency } from '@/utils/formatters';

export default function KitchenView() {
  const { filteredOrders, loading, refetch } = useOrders();
  const { updateOrderStatus } = useOrderStore();

  useEffect(() => {
    refetch();
  }, [refetch]);

  // Group orders by status for kitchen view
  const ordersByStatus = {
    confirmed: filteredOrders.filter((o) => o.order_status === 'confirmed'),
    approved: filteredOrders.filter((o) => o.order_status === 'approved'),
    billing: filteredOrders.filter((o) => o.order_status === 'billing'),
  };

  const handleStatusChange = async (orderId: string, newStatus: Order['order_status']) => {
    try {
      await updateOrderStatus(orderId, newStatus);
    } catch (error) {
      console.error('Failed to update order:', error);
    }
  };

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <ChefHat size={32} className="text-primary-600" />
          Kitchen View
        </h1>
        <p className="text-gray-500 mt-2">Manage kitchen operations and preparation status</p>
      </div>

      {/* Kitchen Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm font-semibold text-blue-900">New Orders</p>
          <p className="text-3xl font-bold text-blue-600 mt-2">{ordersByStatus.confirmed.length}</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="text-sm font-semibold text-green-900">In Progress</p>
          <p className="text-3xl font-bold text-green-600 mt-2">{ordersByStatus.approved.length}</p>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-sm font-semibold text-yellow-900">Ready for Billing</p>
          <p className="text-3xl font-bold text-yellow-600 mt-2">{ordersByStatus.billing.length}</p>
        </div>
      </div>

      {/* Kitchen Workflow Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* New Orders */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <div className="bg-blue-50 border-b border-gray-200 px-4 py-3">
            <h2 className="font-semibold text-gray-900">📋 New Orders ({ordersByStatus.confirmed.length})</h2>
          </div>
          <div className="p-4 space-y-3 max-h-[600px] overflow-y-auto">
            {ordersByStatus.confirmed.length === 0 ? (
              <p className="text-gray-500 text-sm text-center py-8">No new orders</p>
            ) : (
              ordersByStatus.confirmed.map((order) => (
                <div
                  key={order.order_id}
                  className="bg-blue-50 border border-blue-200 rounded-lg p-3 hover:shadow-md transition"
                >
                  <div className="flex items-start gap-2 mb-2">
                    <span className="text-xl">🔔</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 text-sm truncate">
                        {order.customer_details.customer_name}
                      </p>
                      <p className="text-xs text-gray-600">#{order.order_id.slice(0, 8)}</p>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="mb-3 pb-3 border-b border-blue-200">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="text-xs text-gray-700 mb-1">
                        <span className="font-medium">{item.quantity}x</span> {item.item_name}
                        {item.special_instructions && (
                          <div className="text-orange-600 mt-1">📝 {item.special_instructions}</div>
                        )}
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => handleStatusChange(order.order_id, 'approved')}
                    className="w-full bg-green-600 text-white py-2 rounded font-medium text-sm hover:bg-green-700 transition"
                  >
                    Start Preparation
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* In Progress */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <div className="bg-green-50 border-b border-gray-200 px-4 py-3">
            <h2 className="font-semibold text-gray-900">👨‍🍳 In Progress ({ordersByStatus.approved.length})</h2>
          </div>
          <div className="p-4 space-y-3 max-h-[600px] overflow-y-auto">
            {ordersByStatus.approved.length === 0 ? (
              <p className="text-gray-500 text-sm text-center py-8">No orders in progress</p>
            ) : (
              ordersByStatus.approved.map((order) => (
                <div
                  key={order.order_id}
                  className="bg-green-50 border border-green-200 rounded-lg p-3 hover:shadow-md transition"
                >
                  <div className="flex items-start gap-2 mb-2">
                    <span className="text-xl">⏳</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 text-sm truncate">
                        {order.customer_details.customer_name}
                      </p>
                      <p className="text-xs text-gray-600">
                        <Clock size={12} className="inline mr-1" />
                        {formatTime(order.order_timestamp)}
                      </p>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="mb-3 pb-3 border-b border-green-200">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="text-xs text-gray-700 mb-1">
                        <span className="font-medium">{item.quantity}x</span> {item.item_name}
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => handleStatusChange(order.order_id, 'billing')}
                    className="w-full bg-yellow-600 text-white py-2 rounded font-medium text-sm hover:bg-yellow-700 transition"
                  >
                    Ready to Pack
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Ready for Billing */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <div className="bg-yellow-50 border-b border-gray-200 px-4 py-3">
            <h2 className="font-semibold text-gray-900">📦 Ready ({ordersByStatus.billing.length})</h2>
          </div>
          <div className="p-4 space-y-3 max-h-[600px] overflow-y-auto">
            {ordersByStatus.billing.length === 0 ? (
              <p className="text-gray-500 text-sm text-center py-8">No orders ready</p>
            ) : (
              ordersByStatus.billing.map((order) => (
                <div
                  key={order.order_id}
                  className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 hover:shadow-md transition"
                >
                  <div className="flex items-start gap-2 mb-2">
                    <span className="text-xl">✅</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 text-sm truncate">
                        {order.customer_details.customer_name}
                      </p>
                      <p className="text-xs text-gray-600 font-medium">{formatCurrency(order.order_total)}</p>
                    </div>
                  </div>

                  {/* Items Summary */}
                  <div className="mb-3 pb-3 border-b border-yellow-200">
                    <p className="text-xs font-medium text-gray-700">{order.items.length} items ready</p>
                  </div>

                  <button
                    disabled
                    className="w-full bg-gray-400 text-white py-2 rounded font-medium text-sm cursor-not-allowed opacity-60"
                  >
                    Awaiting Checkout
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* No Orders Alert */}
      {filteredOrders.length === 0 && !loading && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
          <AlertCircle className="mx-auto text-green-600 mb-2" size={32} />
          <h3 className="text-lg font-semibold text-green-900">All caught up!</h3>
          <p className="text-green-700 mt-2">No pending orders in the kitchen</p>
        </div>
      )}
    </div>
  );
}
