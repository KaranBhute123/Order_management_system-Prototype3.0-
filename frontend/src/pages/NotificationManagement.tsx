import React, { useState } from 'react';
import { Bell, CheckCircle, XCircle, AlertCircle, Package, Trash2, Archive, Star } from 'lucide-react';

interface Notification {
  id: string;
  type: 'order-confirmed' | 'order-cancelled' | 'status-update' | 'auto-order' | 'delivery-update' | 'alert';
  title: string;
  message: string;
  orderId?: string;
  timestamp: string;
  read: boolean;
  priority: 'low' | 'medium' | 'high' | 'critical';
  icon?: React.ReactNode;
}

const NotificationManagement: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'order-confirmed',
      title: '✅ Order Confirmed',
      message: 'Order ORD-001 has been confirmed and sent to kitchen',
      orderId: 'ORD-001',
      timestamp: '2 min ago',
      read: false,
      priority: 'high',
    },
    {
      id: '2',
      type: 'auto-order',
      title: '🤖 Auto-Order Placed',
      message: 'Automatic order placed: 60 kg Tomato from Fresh Farm Co. - ₹2,700',
      orderId: 'AUTO-001',
      timestamp: '5 min ago',
      read: false,
      priority: 'medium',
    },
    {
      id: '3',
      type: 'status-update',
      title: '📦 Order Status Update',
      message: 'Order ORD-002 moved to "In Preparation" status',
      orderId: 'ORD-002',
      timestamp: '8 min ago',
      read: true,
      priority: 'low',
    },
    {
      id: '4',
      type: 'delivery-update',
      title: '🚚 Delivery Started',
      message: 'Order ORD-001 has left the restaurant. Delivery agent: John (DLVRY001)',
      orderId: 'ORD-001',
      timestamp: '15 min ago',
      read: true,
      priority: 'medium',
    },
    {
      id: '5',
      type: 'order-cancelled',
      title: '❌ Order Cancelled',
      message: 'Order ORD-003 has been cancelled by customer. Refund processed.',
      orderId: 'ORD-003',
      timestamp: '20 min ago',
      read: true,
      priority: 'critical',
    },
    {
      id: '6',
      type: 'alert',
      title: '⚠️ Inventory Alert',
      message: 'Chicken Breast stock is low. Current: 25kg | Threshold: 30kg',
      timestamp: '25 min ago',
      read: true,
      priority: 'critical',
    },
    {
      id: '7',
      type: 'auto-order',
      title: '🤖 Auto-Order Placed',
      message: 'Automatic order placed: 50 kg Chicken Breast from Meat Masters - ₹14,000',
      orderId: 'AUTO-002',
      timestamp: '26 min ago',
      read: true,
      priority: 'medium',
    },
    {
      id: '8',
      type: 'status-update',
      title: '✓ Order Ready',
      message: 'Order ORD-004 is ready for delivery',
      orderId: 'ORD-004',
      timestamp: '35 min ago',
      read: true,
      priority: 'high',
    },
  ]);

  const [filter, setFilter] = useState<'all' | 'unread' | 'order-confirmed' | 'auto-order' | 'alert'>('all');
  const [showSettings, setShowSettings] = useState(false);

  const filteredNotifications = notifications.filter((n) => {
    if (filter === 'unread') return !n.read;
    if (filter === 'all') return true;
    return n.type === filter || (filter === 'alert' && n.type === 'alert');
  });

  const unreadCount = notifications.filter((n) => !n.read).length;
  const autoOrderCount = notifications.filter((n) => n.type === 'auto-order').length;
  const cancellationCount = notifications.filter((n) => n.type === 'order-cancelled').length;

  const handleMarkAsRead = (id: string) => {
    setNotifications(
      notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      )
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
    alert('✅ All notifications marked as read!');
  };

  const handleDeleteNotification = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const handleClearAll = () => {
    if (confirm('Are you sure you want to clear all notifications?')) {
      setNotifications([]);
      alert('✅ All notifications cleared!');
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical':
        return 'border-red-500 bg-red-50';
      case 'high':
        return 'border-orange-500 bg-orange-50';
      case 'medium':
        return 'border-yellow-500 bg-yellow-50';
      default:
        return 'border-blue-500 bg-blue-50';
    }
  };

  const getPriorityBadgeColor = (priority: string) => {
    switch (priority) {
      case 'critical':
        return 'bg-red-100 text-red-800';
      case 'high':
        return 'bg-orange-100 text-orange-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'order-confirmed':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'order-cancelled':
        return <XCircle className="w-5 h-5 text-red-600" />;
      case 'auto-order':
        return <Package className="w-5 h-5 text-blue-600" />;
      case 'alert':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      default:
        return <Bell className="w-5 h-5 text-blue-600" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 flex items-center gap-3">
            <Bell className="w-10 h-10 text-blue-600" />
            Smart Notifications & Alerts
          </h1>
          <p className="text-slate-600 mt-2">Order confirmations, cancellations, and real-time status updates</p>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500">
            <p className="text-slate-600 text-sm">Unread</p>
            <p className="text-3xl font-bold text-red-600">{unreadCount}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
            <p className="text-slate-600 text-sm">Auto-Orders</p>
            <p className="text-3xl font-bold text-blue-600">{autoOrderCount}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
            <p className="text-slate-600 text-sm">Cancellations</p>
            <p className="text-3xl font-bold text-yellow-600">{cancellationCount}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <p className="text-slate-600 text-sm">Total</p>
            <p className="text-3xl font-bold text-green-600">{notifications.length}</p>
          </div>
        </div>

        {/* Filter and Actions */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-2 flex-wrap">
            {['all', 'unread', 'order-confirmed', 'auto-order', 'alert'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f as any)}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  filter === f
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300'
                }`}
              >
                {f === 'all' && 'All Notifications'}
                {f === 'unread' && `Unread (${unreadCount})`}
                {f === 'order-confirmed' && '✅ Confirmed'}
                {f === 'auto-order' && '🤖 Auto-Order'}
                {f === 'alert' && '⚠️ Alerts'}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleMarkAllAsRead}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition"
            >
              Mark All Read
            </button>
            <button
              onClick={handleClearAll}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition"
            >
              Clear All
            </button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="space-y-4">
          {filteredNotifications.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <Bell className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500 font-semibold">No notifications</p>
              <p className="text-slate-400 text-sm mt-1">You're all caught up!</p>
            </div>
          ) : (
            filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`border-2 rounded-lg p-4 transition ${getPriorityColor(
                  notification.priority
                )}`}
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="flex-shrink-0 mt-1">
                    {getTypeIcon(notification.type)}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className={`font-bold ${!notification.read ? 'text-slate-900' : 'text-slate-700'}`}>
                          {notification.title}
                        </h3>
                        <p className="text-sm text-slate-600 mt-1">{notification.message}</p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${getPriorityBadgeColor(notification.priority)}`}>
                          {notification.priority.toUpperCase()}
                        </span>
                        {!notification.read && (
                          <span className="w-3 h-3 bg-red-600 rounded-full"></span>
                        )}
                      </div>
                    </div>

                    {/* Order ID and Timestamp */}
                    <div className="flex items-center justify-between text-xs text-slate-500 mt-3">
                      <div className="flex items-center gap-3">
                        {notification.orderId && (
                          <span className="font-semibold text-blue-600">{notification.orderId}</span>
                        )}
                        <span>{notification.timestamp}</span>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2">
                        {!notification.read && (
                          <button
                            onClick={() => handleMarkAsRead(notification.id)}
                            className="text-blue-600 hover:text-blue-700 font-semibold"
                          >
                            Mark Read
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteNotification(notification.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Notification Settings */}
        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Notification Preferences</h2>
          <div className="space-y-4">
            {[
              { name: 'Order Confirmations', enabled: true },
              { name: 'Order Cancellations', enabled: true },
              { name: 'Auto-Order Placements', enabled: true },
              { name: 'Delivery Status Updates', enabled: true },
              { name: 'Inventory Alerts', enabled: true },
              { name: 'Payment Notifications', enabled: false },
            ].map((pref, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                <span className="font-medium text-slate-900">{pref.name}</span>
                <input
                  type="checkbox"
                  defaultChecked={pref.enabled}
                  className="w-5 h-5 rounded border-slate-300 text-blue-600 cursor-pointer"
                />
              </div>
            ))}
          </div>

          <button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg font-bold transition">
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotificationManagement;
