import { useEffect, useMemo } from 'react';
import { CreditCard, Download, DollarSign, TrendingUp } from 'lucide-react';
import { useOrders } from '@/hooks/useOrders';
import { formatCurrency, formatDate } from '@/utils/formatters';

export default function BillingView() {
  const { filteredOrders, loading, refetch } = useOrders();

  useEffect(() => {
    refetch();
  }, [refetch]);

  // Calculate billing metrics
  const billingData = useMemo(() => {
    const delivered = filteredOrders.filter((o) => o.order_status === 'delivered' || o.order_status === 'billing');
    
    const totalBilled = delivered.reduce((sum, o) => sum + o.order_total, 0);
    const totalCommissions = delivered.reduce((sum, o) => sum + o.platform_commission, 0);
    const netRevenue = totalBilled - totalCommissions;

    // Group by platform
    const byPlatform = delivered.reduce((acc: any, order) => {
      const platform = order.order_source;
      if (!acc[platform]) {
        acc[platform] = {
          platform,
          count: 0,
          revenue: 0,
          commission: 0,
          orders: [],
        };
      }
      acc[platform].count += 1;
      acc[platform].revenue += order.order_total;
      acc[platform].commission += order.platform_commission;
      acc[platform].orders.push(order);
      return acc;
    }, {});

    return {
      totalBilled,
      totalCommissions,
      netRevenue,
      deliveredCount: delivered.length,
      byPlatform: Object.values(byPlatform),
    };
  }, [filteredOrders]);

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <CreditCard size={32} className="text-primary-600" />
          Billing & Finance
        </h1>
        <p className="text-gray-500 mt-2">Track invoices and platform commissions</p>
      </div>

      {/* Financial Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-lg p-4">
          <p className="text-sm font-medium text-green-900">Total Revenue</p>
          <p className="text-2xl font-bold text-green-600 mt-2">{formatCurrency(billingData.totalBilled)}</p>
          <p className="text-xs text-green-700 mt-2">{billingData.deliveredCount} orders</p>
        </div>

        <div className="bg-gradient-to-br from-red-50 to-red-100 border border-red-200 rounded-lg p-4">
          <p className="text-sm font-medium text-red-900">Platform Commissions</p>
          <p className="text-2xl font-bold text-red-600 mt-2">{formatCurrency(billingData.totalCommissions)}</p>
          <p className="text-xs text-red-700 mt-2">
            {billingData.totalBilled > 0 ? ((billingData.totalCommissions / billingData.totalBilled) * 100).toFixed(1) : 0}% of revenue
          </p>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-lg p-4">
          <p className="text-sm font-medium text-blue-900">Net Revenue</p>
          <p className="text-2xl font-bold text-blue-600 mt-2">{formatCurrency(billingData.netRevenue)}</p>
          <p className="text-xs text-blue-700 mt-2">After all commissions</p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-lg p-4">
          <p className="text-sm font-medium text-purple-900">Avg Invoice</p>
          <p className="text-2xl font-bold text-purple-600 mt-2">
            {formatCurrency(billingData.deliveredCount > 0 ? billingData.totalBilled / billingData.deliveredCount : 0)}
          </p>
          <p className="text-xs text-purple-700 mt-2">Per order value</p>
        </div>
      </div>

      {/* Platform Breakdown */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <TrendingUp size={20} className="text-primary-600" />
          Revenue by Platform
        </h2>

        {loading ? (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600"></div>
          </div>
        ) : billingData.byPlatform.length === 0 ? (
          <p className="text-center text-gray-500 py-8">No billing data available</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b-2 border-gray-200">
                <tr>
                  <th className="text-left py-3 font-semibold text-gray-700 px-4">Platform</th>
                  <th className="text-right py-3 font-semibold text-gray-700 px-4">Orders</th>
                  <th className="text-right py-3 font-semibold text-gray-700 px-4">Revenue</th>
                  <th className="text-right py-3 font-semibold text-gray-700 px-4">Commission</th>
                  <th className="text-right py-3 font-semibold text-gray-700 px-4">Net</th>
                </tr>
              </thead>
              <tbody>
                {(billingData.byPlatform as any[]).map((platform) => (
                  <tr key={platform.platform} className="border-b border-gray-200 hover:bg-gray-50 transition">
                    <td className="py-4 px-4 font-medium text-gray-900 capitalize">
                      {platform.platform.replace('_', ' ')}
                    </td>
                    <td className="py-4 px-4 text-right text-gray-600">{platform.count}</td>
                    <td className="py-4 px-4 text-right text-green-600 font-semibold">
                      {formatCurrency(platform.revenue)}
                    </td>
                    <td className="py-4 px-4 text-right text-red-600 font-semibold">
                      {formatCurrency(platform.commission)}
                    </td>
                    <td className="py-4 px-4 text-right text-blue-600 font-semibold">
                      {formatCurrency(platform.revenue - platform.commission)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Recent Invoices */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <DollarSign size={20} className="text-primary-600" />
          Recent Invoices
        </h2>

        <div className="space-y-2">
          {filteredOrders
            .filter((o) => o.order_status === 'delivered' || o.order_status === 'billing')
            .slice(0, 10)
            .map((order) => (
              <div
                key={order.order_id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
              >
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{order.customer_details.customer_name}</p>
                  <p className="text-sm text-gray-500">
                    Order #{order.order_id.slice(0, 8)} • {formatDate(order.order_timestamp)}
                  </p>
                </div>

                <div className="flex items-center gap-8">
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{formatCurrency(order.order_total)}</p>
                    <p className="text-xs text-gray-500">
                      Commission: {formatCurrency(order.platform_commission)}
                    </p>
                  </div>

                  <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition">
                    <Download size={18} />
                  </button>
                </div>
              </div>
            ))}
        </div>

        {filteredOrders.filter((o) => o.order_status === 'delivered' || o.order_status === 'billing').length === 0 && (
          <p className="text-center text-gray-500 py-8">No invoices to display</p>
        )}
      </div>

      {/* Export Section */}
      <div className="bg-primary-50 border border-primary-200 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Export Financial Reports</h3>
        <div className="flex flex-wrap gap-3">
          <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-medium flex items-center gap-2">
            <Download size={18} />
            Export as CSV
          </button>
          <button className="px-4 py-2 bg-white border border-primary-300 text-primary-600 rounded-lg hover:bg-primary-50 transition font-medium flex items-center gap-2">
            <Download size={18} />
            Export as PDF
          </button>
        </div>
      </div>
    </div>
  );
}
