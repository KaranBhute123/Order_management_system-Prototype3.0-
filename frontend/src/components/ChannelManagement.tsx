import React, { useState } from 'react';
import { useOrderStore, CHANNEL_CONFIG } from '@/stores/orderStore';
import { OrderSource } from '@/types';
import { BarChart3, TrendingUp, Users, Package } from 'lucide-react';

export const ChannelManagement: React.FC = () => {
  const { selectedChannel, setSelectedChannel, getChannelStats, filteredOrders } = useOrderStore();
  const [activeTab, setActiveTab] = useState<'all' | 'delivery_platforms' | 'direct' | 'messaging' | 'voice'>('all');

  const renderChannelCard = (channel: any) => {
    const stats = getChannelStats(channel.id);
    const isSelected = selectedChannel === channel.id;

    return (
      <button
        key={channel.id}
        onClick={() => setSelectedChannel(isSelected ? undefined : channel.id as OrderSource)}
        className={`p-4 rounded-lg border-2 transition-all duration-200 ${
          isSelected
            ? `border-${channel.textColor.split('-')[1]}-500 ${channel.color} shadow-lg scale-105`
            : `border-gray-200 hover:border-gray-300 bg-white hover:shadow-md`
        }`}
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-3xl">{channel.icon}</span>
          {stats.status === 'active' && <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />}
        </div>
        <h3 className={`font-semibold text-sm mb-2 ${isSelected ? channel.textColor : 'text-gray-700'}`}>
          {channel.name}
        </h3>
        <div className="space-y-1 text-xs">
          <div className="flex justify-between">
            <span className="text-gray-600">Orders:</span>
            <span className="font-medium text-gray-900">{stats.totalOrders}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Revenue:</span>
            <span className="font-medium text-gray-900">₹{stats.totalRevenue.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Avg Order:</span>
            <span className="font-medium text-gray-900">₹{Math.round(stats.averageOrderValue).toLocaleString()}</span>
          </div>
        </div>
      </button>
    );
  };

  const TabContent = ({ channels, title }: { channels: any[]; title: string }) => (
    <div>
      <h3 className="text-lg font-semibold mb-4 text-gray-800">{title}</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {channels.map((channel) => renderChannelCard(channel))}
      </div>
    </div>
  );

  const renderStats = () => {
    if (selectedChannel) {
      const stats = getChannelStats(selectedChannel);
      return (
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-lg border border-blue-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">{stats.channelName} Stats</h3>
            <button
              onClick={() => setSelectedChannel(undefined)}
              className="text-sm text-gray-500 hover:text-gray-700 bg-white px-3 py-1 rounded border hover:border-gray-300"
            >
              Clear Selection
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatBox
              label="Total Orders"
              value={stats.totalOrders}
              icon={Package}
              color="bg-blue-100 text-blue-700"
            />
            <StatBox
              label="Total Revenue"
              value={`₹${(stats.totalRevenue / 1000).toFixed(1)}K`}
              icon={TrendingUp}
              color="bg-green-100 text-green-700"
            />
            <StatBox
              label="Avg Order Value"
              value={`₹${Math.round(stats.averageOrderValue)}`}
              icon={BarChart3}
              color="bg-purple-100 text-purple-700"
            />
            <StatBox
              label="Status"
              value={stats.status.charAt(0).toUpperCase() + stats.status.slice(1)}
              icon={Users}
              color="bg-orange-100 text-orange-700"
            />
          </div>
          {stats.lastOrderTime && (
            <div className="mt-4 text-sm text-gray-600 bg-white p-3 rounded">
              <span className="font-medium">Last Order:</span> {new Date(stats.lastOrderTime).toLocaleDateString()} at{' '}
              {new Date(stats.lastOrderTime).toLocaleTimeString()}
            </div>
          )}
          <div className="mt-4 p-3 bg-white rounded border border-blue-200">
            <p className="text-sm text-gray-700">
              Showing <span className="font-semibold">{filteredOrders.length}</span> orders from{' '}
              <span className="font-semibold">{stats.channelName}</span>
            </p>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="space-y-6">
      {/* Channel Tabs */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Order Channels</h2>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {[
            { tab: 'all', label: '👁️ All Channels' },
            { tab: 'delivery_platforms', label: '🍔 Delivery Platforms' },
            { tab: 'direct', label: '🏠 Direct Channels' },
            { tab: 'messaging', label: '💬 Messaging' },
            { tab: 'voice', label: '☎️ Voice' },
          ].map(({ tab, label }) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap font-medium transition-all ${
                activeTab === tab
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Channel Cards */}
        <div className="space-y-8">
          {activeTab === 'all' && (
            <>
              <TabContent channels={CHANNEL_CONFIG.delivery_platforms} title="🍔 Delivery Platforms" />
              <TabContent channels={CHANNEL_CONFIG.direct_channels} title="🏠 Direct Channels" />
              <TabContent channels={CHANNEL_CONFIG.messaging_channels} title="💬 Messaging Channels" />
              <TabContent channels={CHANNEL_CONFIG.voice_channels} title="☎️ Voice Channels" />
            </>
          )}
          {activeTab === 'delivery_platforms' && <TabContent channels={CHANNEL_CONFIG.delivery_platforms} title="🍔 Delivery Platforms" />}
          {activeTab === 'direct' && <TabContent channels={CHANNEL_CONFIG.direct_channels} title="🏠 Direct Channels" />}
          {activeTab === 'messaging' && <TabContent channels={CHANNEL_CONFIG.messaging_channels} title="💬 Messaging Channels" />}
          {activeTab === 'voice' && <TabContent channels={CHANNEL_CONFIG.voice_channels} title="☎️ Voice Channels" />}
        </div>
      </div>

      {/* Selected Channel Stats */}
      {renderStats()}
    </div>
  );
};

// Helper component for stat boxes
interface StatBoxProps {
  label: string;
  value: string | number;
  icon: any;
  color: string;
}

const StatBox: React.FC<StatBoxProps> = ({ label, value, icon: Icon, color }) => (
  <div className={`p-4 rounded-lg ${color.split(' ')[0]}`}>
    <div className="flex items-center gap-3">
      <Icon className="w-5 h-5" />
      <div>
        <p className={`text-xs font-medium ${color.split(' ')[1]}`}>{label}</p>
        <p className="text-lg font-bold">{value}</p>
      </div>
    </div>
  </div>
);
