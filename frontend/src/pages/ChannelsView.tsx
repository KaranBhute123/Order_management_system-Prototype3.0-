import React, { useEffect, useState } from 'react';
import { useOrderStore, CHANNEL_CONFIG } from '@/stores/orderStore';
import { ChannelManagement } from '@/components/ChannelManagement';
import { TrendingUp, Users, Package, DollarSign, Activity } from 'lucide-react';

export const ChannelsView: React.FC = () => {
  const { fetchOrders, getAllChannelStats, getStats, filteredOrders, selectedChannel } = useOrderStore();
  const [channelStats, setChannelStats] = useState<any[]>([]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  useEffect(() => {
    const stats = getAllChannelStats();
    setChannelStats(stats);
  }, [filteredOrders]);

  const allStats = getStats();
  const deliveryPlatforms = CHANNEL_CONFIG.delivery_platforms.length;
  const directChannels = CHANNEL_CONFIG.direct_channels.length;
  const messagingChannels = CHANNEL_CONFIG.messaging_channels.length;
  const voiceChannels = CHANNEL_CONFIG.voice_channels.length;

  const getActiveChannels = () => {
    const channels = new Set<string>();
    filteredOrders.forEach((order) => {
      channels.add(order.order_source);
    });
    return channels.size;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Order Channels</h1>
            <p className="text-gray-600 mt-2">Manage and monitor orders from multiple channels</p>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <SummaryCard
            title="Total Orders"
            value={allStats.totalOrders}
            icon={Package}
            color="from-blue-500 to-blue-600"
            change="+12% today"
          />
          <SummaryCard
            title="Total Revenue"
            value={`₹${(allStats.totalRevenue / 1000).toFixed(0)}K`}
            icon={DollarSign}
            color="from-green-500 to-green-600"
            change="+8% this month"
          />
          <SummaryCard
            title="Active Channels"
            value={getActiveChannels()}
            icon={Activity}
            color="from-purple-500 to-purple-600"
            change={`of ${deliveryPlatforms + directChannels + messagingChannels + voiceChannels}`}
          />
          <SummaryCard
            title="Avg Order Value"
            value={`₹${Math.round(allStats.averageOrderValue)}`}
            icon={TrendingUp}
            color="from-orange-500 to-orange-600"
            change="Across all channels"
          />
          <SummaryCard
            title="Delivered"
            value={allStats.ordersOnTime}
            icon={Users}
            color="from-pink-500 to-pink-600"
            change={`${Math.round((allStats.ordersOnTime / Math.max(allStats.totalOrders, 1)) * 100)}% success`}
          />
        </div>

        {/* Channel Categories Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <CategoryCard
            title="Delivery Platforms"
            icon="🍔"
            channels={deliveryPlatforms}
            color="bg-red-50 border-red-200"
            textColor="text-red-700"
          />
          <CategoryCard
            title="Direct Channels"
            icon="🏠"
            channels={directChannels}
            color="bg-amber-50 border-amber-200"
            textColor="text-amber-700"
          />
          <CategoryCard
            title="Messaging"
            icon="💬"
            channels={messagingChannels}
            color="bg-green-50 border-green-200"
            textColor="text-green-700"
          />
          <CategoryCard
            title="Voice"
            icon="☎️"
            channels={voiceChannels}
            color="bg-orange-50 border-orange-200"
            textColor="text-orange-700"
          />
        </div>

        {/* Top Performing Channels */}
        {channelStats.length > 0 && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Top Performing Channels</h2>
            <div className="space-y-3">
              {channelStats
                .sort((a, b) => b.totalRevenue - a.totalRevenue)
                .slice(0, 5)
                .map((stat, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="text-2xl font-bold text-gray-400 w-6">{index + 1}</div>
                      <div>
                        <p className="font-semibold text-gray-900">{stat.channelName}</p>
                        <p className="text-sm text-gray-600">{stat.channelType.replace(/_/g, ' ')}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Orders</p>
                        <p className="font-semibold text-gray-900">{stat.totalOrders}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Revenue</p>
                        <p className="font-semibold text-green-600">₹{(stat.totalRevenue / 1000).toFixed(1)}K</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Avg Order</p>
                        <p className="font-semibold text-gray-900">₹{Math.round(stat.averageOrderValue)}</p>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Channel Management Section */}
        <ChannelManagement />

        {/* Selected Channel Info */}
        {selectedChannel && (
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
            <p className="text-blue-900">
              📊 Now viewing orders from <span className="font-semibold">{selectedChannel}</span> •
              <span className="font-semibold ml-2">{filteredOrders.length} orders</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

// Helper Components
interface SummaryCardProps {
  title: string;
  value: any;
  icon: any;
  color: string;
  change?: string;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ title, value, icon: Icon, color, change }) => (
  <div className={`bg-gradient-to-br ${color} text-white p-6 rounded-lg shadow-md hover:shadow-lg transition`}>
    <div className="flex items-center justify-between mb-2">
      <p className="text-sm font-medium opacity-90">{title}</p>
      <Icon className="w-5 h-5 opacity-70" />
    </div>
    <p className="text-3xl font-bold mb-2">{value}</p>
    {change && <p className="text-xs opacity-75">{change}</p>}
  </div>
);

interface CategoryCardProps {
  title: string;
  icon: string;
  channels: number;
  color: string;
  textColor: string;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ title, icon, channels, color, textColor }) => (
  <div className={`${color} border rounded-lg p-4 text-center`}>
    <div className="text-4xl mb-2">{icon}</div>
    <p className={`font-semibold ${textColor}`}>{title}</p>
    <p className="text-2xl font-bold text-gray-900 mt-1">{channels}</p>
    <p className="text-xs text-gray-600 mt-1">channels</p>
  </div>
);

export default ChannelsView;
