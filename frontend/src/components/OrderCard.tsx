import { Clock, MapPin, DollarSign, ChefHat } from 'lucide-react';
import { Order } from '@/types';
import { formatDate, getStatusColor, getPlatformIcon, formatCurrency } from '@/utils/formatters';

interface OrderCardProps {
  order: Order;
  onClick?: () => void;
  onStatusChange?: (status: Order['order_status']) => void;
}

export default function OrderCard({ order, onClick, onStatusChange }: OrderCardProps) {
  const statusOptions: Order['order_status'][] = [
    'draft',
    'confirmed',
    'approved',
    'billing',
    'delivered',
  ];

  const handleStatusChange = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextStatus = statusOptions[(statusOptions.indexOf(order.order_status) + 1) % statusOptions.length];
    onStatusChange?.(nextStatus);
  };

  return (
    <div
      onClick={onClick}
      className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md hover:border-primary-300 transition cursor-pointer"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{getPlatformIcon(order.order_source)}</span>
            <div>
              <p className="font-semibold text-gray-900">{order.customer_details.customer_name}</p>
              <p className="text-xs text-gray-500">Order #{order.order_id.slice(0, 8)}</p>
            </div>
          </div>
        </div>

        {/* Status Badge */}
        <div
          onClick={handleStatusChange}
          className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer hover:opacity-75 transition ${getStatusColor(
            order.order_status
          )}`}
        >
          {order.order_status.charAt(0).toUpperCase() + order.order_status.slice(1)}
        </div>
      </div>

      {/* Items */}
      <div className="mb-3 pb-3 border-b border-gray-200">
        <p className="text-sm font-medium text-gray-600 mb-2">Items</p>
        <div className="space-y-1">
          {order.items.slice(0, 2).map((item, idx) => (
            <p key={idx} className="text-sm text-gray-700">
              • {item.item_name} <span className="text-gray-500">x{item.quantity}</span>
            </p>
          ))}
          {order.items.length > 2 && (
            <p className="text-sm text-gray-500">+{order.items.length - 2} more items</p>
          )}
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        {/* Delivery Address */}
        <div className="flex items-start gap-2">
          <MapPin size={16} className="text-primary-600 mt-0.5 flex-shrink-0" />
          <div className="min-w-0">
            <p className="text-xs text-gray-500">Delivery</p>
            <p className="text-sm text-gray-700 truncate">{order.customer_details.delivery_address.slice(0, 20)}...</p>
          </div>
        </div>

        {/* Time */}
        <div className="flex items-start gap-2">
          <Clock size={16} className="text-primary-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-xs text-gray-500">Ordered</p>
            <p className="text-sm text-gray-700">{new Date(order.order_timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</p>
          </div>
        </div>
      </div>

      {/* Footer - Price and Action */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-200">
        <div className="flex items-center gap-6">
          <div>
            <p className="text-xs text-gray-500">Total Amount</p>
            <p className="text-lg font-bold text-gray-900">{formatCurrency(order.order_total)}</p>
          </div>
          {order.delivery_platform && (
            <div className="text-center">
              <p className="text-xs text-gray-500">Platform</p>
              <p className="text-sm font-semibold text-primary-600 capitalize">{order.delivery_platform}</p>
            </div>
          )}
        </div>

        <button className="flex items-center gap-2 px-3 py-2 bg-primary-50 text-primary-600 rounded-lg hover:bg-primary-100 transition text-sm font-medium">
          <ChefHat size={16} />
          <span>View</span>
        </button>
      </div>
    </div>
  );
}
