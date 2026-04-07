import { Search, Filter, X } from 'lucide-react';
import { useState } from 'react';
import { FilterOptions } from '@/types';

interface FilterBarProps {
  onFilterChange: (filters: FilterOptions) => void;
  onReset?: () => void;
}

export default function FilterBar({ onFilterChange, onReset }: FilterBarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);

  const platforms = ['swiggy', 'zomato', 'own_delivery', 'email'];
  const statuses = ['draft', 'confirmed', 'approved', 'billing', 'delivered'];

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onFilterChange({
      platform: selectedPlatform || undefined,
      status: selectedStatus || undefined,
      searchQuery: query || undefined,
    });
  };

  const handlePlatformChange = (platform: string) => {
    const newPlatform = selectedPlatform === platform ? '' : platform;
    setSelectedPlatform(newPlatform);
    onFilterChange({
      platform: newPlatform || undefined,
      status: selectedStatus || undefined,
      searchQuery: searchQuery || undefined,
    });
  };

  const handleStatusChange = (status: string) => {
    const newStatus = selectedStatus === status ? '' : status;
    setSelectedStatus(newStatus);
    onFilterChange({
      platform: selectedPlatform || undefined,
      status: newStatus || undefined,
      searchQuery: searchQuery || undefined,
    });
  };

  const handleReset = () => {
    setSearchQuery('');
    setSelectedPlatform('');
    setSelectedStatus('');
    onReset?.();
  };

  const hasActiveFilters = searchQuery || selectedPlatform || selectedStatus;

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
        <div className="pt-4 border-t border-gray-200">
          {/* Platform Filter */}
          <div className="mb-4">
            <p className="text-sm font-semibold text-gray-700 mb-3">Delivery Platform</p>
            <div className="flex flex-wrap gap-2">
              {platforms.map((platform) => (
                <button
                  key={platform}
                  onClick={() => handlePlatformChange(platform)}
                  className={`px-3 py-2 rounded-lg font-medium transition text-sm ${
                    selectedPlatform === platform
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {platform.charAt(0).toUpperCase() + platform.slice(1).replace('_', ' ')}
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
