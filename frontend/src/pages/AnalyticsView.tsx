import { useEffect, useMemo } from 'react';
import { BarChart3, TrendingUp } from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { useOrders } from '@/hooks/useOrders';
import { formatCurrency } from '@/utils/formatters';

export default function AnalyticsView() {
  const { filteredOrders, loading, refetch } = useOrders();

  useEffect(() => {
    refetch();
  }, [refetch]);

  // Process data for charts
  const chartData = useMemo(() => {
    // 1. Orders by Platform (Pie Chart)
    const byPlatform = filteredOrders.reduce((acc: any, order) => {
      const existing = acc.find((x: any) => x.name === order.order_source);
      if (existing) {
        existing.value += 1;
      } else {
        acc.push({ name: order.order_source.replace('_', ' '), value: 1 });
      }
      return acc;
    }, []);

    // 2. Orders by Status (Pie Chart)
    const byStatus = filteredOrders.reduce((acc: any, order) => {
      const existing = acc.find((x: any) => x.name === order.order_status);
      if (existing) {
        existing.value += 1;
      } else {
        acc.push({ name: order.order_status, value: 1 });
      }
      return acc;
    }, []);

    // 3. Revenue Trend (Last 7 days - simulated)
    const revenueTrend = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dayOrders = filteredOrders.filter((o) => {
        const orderDate = new Date(o.order_timestamp);
        return orderDate.toDateString() === date.toDateString();
      });
      return {
        date: date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
        revenue: dayOrders.reduce((sum, o) => sum + o.order_total, 0),
        commission: dayOrders.reduce((sum, o) => sum + o.platform_commission, 0),
      };
    }).reverse();

    // 4. Platform Comparison (Bar Chart)
    const platformComparison = filteredOrders.reduce((acc: any, order) => {
      const existing = acc.find((x: any) => x.platform === order.order_source);
      if (existing) {
        existing.revenue += order.order_total;
        existing.commission += order.platform_commission;
        existing.orders += 1;
      } else {
        acc.push({
          platform: order.order_source.replace('_', ' '),
          revenue: order.order_total,
          commission: order.platform_commission,
          orders: 1,
        });
      }
      return acc;
    }, []);

    return {
      byPlatform,
      byStatus,
      revenueTrend,
      platformComparison,
    };
  }, [filteredOrders]);

  const COLORS = ['#0ea5e9', '#f97316', '#8b5cf6', '#ec4899', '#14b8a6'];

  const metrics = useMemo(() => {
    const totalOrders = filteredOrders.length;
    const totalRevenue = filteredOrders.reduce((sum, o) => sum + o.order_total, 0);
    const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
    const maxOrder = filteredOrders.length > 0 ? Math.max(...filteredOrders.map((o) => o.order_total)) : 0;

    return { totalOrders, totalRevenue, avgOrderValue, maxOrder };
  }, [filteredOrders]);

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <BarChart3 size={32} className="text-primary-600" />
          Analytics & Reports
        </h1>
        <p className="text-gray-500 mt-2">Performance metrics and business insights</p>
      </div>

      {/* Quick Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-sm font-medium text-gray-600">Total Orders</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{metrics.totalOrders}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-sm font-medium text-gray-600">Total Revenue</p>
          <p className="text-3xl font-bold text-green-600 mt-2">{formatCurrency(metrics.totalRevenue)}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-sm font-medium text-gray-600">Avg. Order Value</p>
          <p className="text-3xl font-bold text-blue-600 mt-2">{formatCurrency(metrics.avgOrderValue)}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-sm font-medium text-gray-600">Highest Order</p>
          <p className="text-3xl font-bold text-purple-600 mt-2">{formatCurrency(metrics.maxOrder)}</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Orders by Platform */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Orders by Platform</h2>
          {loading ? (
            <div className="h-64 flex items-center justify-center">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600"></div>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={chartData.byPlatform}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} (${value})`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {chartData.byPlatform.map((_: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Orders by Status */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Orders by Status</h2>
          {loading ? (
            <div className="h-64 flex items-center justify-center">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600"></div>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={chartData.byStatus}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} (${value})`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {chartData.byStatus.map((_: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Revenue Trend Chart */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <TrendingUp size={20} className="text-primary-600" />
          Revenue Trend (Last 7 Days)
        </h2>
        {loading ? (
          <div className="h-64 flex items-center justify-center">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData.revenueTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip formatter={(value) => formatCurrency(Number(value))} />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="#22c55e" strokeWidth={2} name="Revenue" />
              <Line type="monotone" dataKey="commission" stroke="#ef4444" strokeWidth={2} name="Commission" />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Platform Comparison */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Platform Performance Comparison</h2>
        {loading ? (
          <div className="h-64 flex items-center justify-center">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData.platformComparison}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="platform" />
              <YAxis />
              <Tooltip formatter={(value) => formatCurrency(Number(value))} />
              <Legend />
              <Bar dataKey="revenue" fill="#3b82f6" name="Revenue" />
              <Bar dataKey="commission" fill="#ef4444" name="Commission" />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Export Options */}
      <div className="bg-primary-50 border border-primary-200 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Export Analytics</h3>
        <div className="flex flex-wrap gap-3">
          <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-medium">
            Download PDF Report
          </button>
          <button className="px-4 py-2 bg-white border border-primary-300 text-primary-600 rounded-lg hover:bg-primary-50 transition font-medium">
            Download CSV Data
          </button>
        </div>
      </div>
    </div>
  );
}
