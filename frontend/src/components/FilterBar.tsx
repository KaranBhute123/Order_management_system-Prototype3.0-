import { Search, Filter, X } from 'lucide-react';
import { useState } from 'react';
import { FilterOptions, OrderSource } from '@/types';
import { CHANNEL_CONFIG } from '@/stores/orderStore';

interface FilterBarProps {
  onFilterChange: (filters: FilterOptions) => void;
  onReset?: () => void;
}

export default function FilterBar({ onFilterChange, onReset }: FilterBarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedChannel, setSelectedChannel] = useState<OrderSource | ''>('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [channelCategory, setChannelCategory] = useState<'all' | 'delivery' | 'direct' | 'messaging' | 'voice'>('all');

  const statuses = ['draft', 'confirmed', 'approved', 'billing', 'delivered'];

  const getAllChannels = () => [
    ...CHANNEL_CONFIG.delivery_platforms,
    ...CHANNEL_CONFIG.direct_channels,
    ...CHANNEL_CONFIG.messaging_channels,
    ...CHANNEL_CONFIG.voice_channels,
  ];

  const getChannelsByCategory = () => {
    switch (channelCategory) {
      case 'delivery':
        return CHANNEL_CONFIG.delivery_platforms;
      case 'direct':
        return CHANNEL_CONFIG.direct_channels;
      case 'messaging':
        return CHANNEL_CONFIG.messaging_channels;
      case 'voice':
        return CHANNEL_CONFIG.voice_channels;
      default:
        return getAllChannels();
    }
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onFilterChange({
      source: selectedChannel || undefined,
      status: selectedStatus || undefined,
      searchQuery: query || undefined,
    });
  };

  const handleChannelChange = (channelId: string) => {
    const newChannel = selectedChannel === channelId ? '' : channelId;
    setSelectedChannel(newChannel as OrderSource);
    onFilterChange({
      source: (newChannel as OrderSource) || undefined,
      status: selectedStatus || undefined,
      searchQuery: searchQuery || undefined,
    });
  };

  const handleStatusChange = (status: string) => {
    const newStatus = selectedStatus === status ? '' : status;
    setSelectedStatus(newStatus);
    onFilterChange({
      source: selectedChannel || undefined,
      status: newStatus || undefined,
      searchQuery: searchQuery || undefined,
    });
  };

  const handleReset = () => {
    setSearchQuery('');
    setSelectedChannel('');
    setSelectedStatus('');
    setChannelCategory('all');
    onReset?.();
  };

  const hasActiveFilters = searchQuery || selectedChannel || selectedStatus;

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-4">
      {/* Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search by customer name or order ID..."
            value={searchQuery}
            onChange={handleSearch}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
          />
        </div>

        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="flex items-center gap-2 px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg hover:bg-gray-100 transition font-medium text-gray-700"
        >
          <Filter size={18} />
          <span>Filters</span>
        </button>

        {hasActiveFilters && (
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition font-medium"
          >
            <X size={18} />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Advanced Filters */}
      {showAdvanced && (
        <div className="pt-4 border-t border-gray-200 space-y-6">
          {/* Channel Filter */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-semibold text-gray-700">Order Channels</p>
              <div className="flex gap-1">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'delivery', label: '🍔 Delivery' },
                  { id: 'direct', label: '🏠 Direct' },
                  { id: 'messaging', label: '💬 Messaging' },
                  { id: 'voice', label: '☎️ Voice' },
                ].map(({ id, label }) => (
                  <button
                    key={id}
                    onClick={() => setChannelCategory(id as any)}
                    className={`px-2 py-1 text-xs rounded font-medium transition ${
                      channelCategory === id
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {getChannelsByCategory().map((channel) => (
                <button
                  key={channel.id}
                  onClick={() => handleChannelChange(channel.id)}
                  className={`px-3 py-2 rounded-lg font-medium transition text-sm flex items-center gap-2 ${
                    selectedChannel === channel.id
                      ? `${channel.color} ${channel.textColor} border-2 border-current`
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <span>{channel.icon}</span>
                  {channel.name}
                </button>
              ))}
            </div>
          </div>

          {/* Status Filter */}
          <div>
            <p className="text-sm font-semibold text-gray-700 mb-3">Order Status</p>
            <div className="flex flex-wrap gap-2">
              {statuses.map((status) => (
                <button
                  key={status}
                  onClick={() => handleStatusChange(status)}
                  className={`px-3 py-2 rounded-lg font-medium transition text-sm ${
                    selectedStatus === status
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
