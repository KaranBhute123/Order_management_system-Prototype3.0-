import { Bell, LogOut, User } from 'lucide-react';
import { useOrderStats } from '@/hooks/useOrders';

interface NavbarProps {
  onLogout: () => void;
}

export default function Navbar({ onLogout }: NavbarProps) {
  const stats = useOrderStats();

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    onLogout();
  };

  const handleNotificationClick = () => {
    alert(`Notifications Panel\n\nYou have ${stats.totalOrders} total orders.\n\nNew notifications will appear here.`);
  };

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Left: Title and Stats */}
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900">Order Management System</h1>
          <p className="text-sm text-gray-500 mt-1">
            Total Orders: <span className="font-semibold text-primary-600">{stats.totalOrders}</span>
          </p>
        </div>

        {/* Right: Notifications and Profile */}
        <div className="flex items-center gap-6">
          {/* Notifications */}
          <button
            onClick={handleNotificationClick}
            className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
            title="Click to view notifications"
          >
            <Bell size={20} />
            {stats.totalOrders > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            )}
          </button>

          {/* Divider */}
          <div className="h-6 w-px bg-gray-200"></div>

          {/* User Profile */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center">
              <User size={16} className="text-white" />
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-gray-900">Admin</p>
              <p className="text-xs text-gray-500">Restaurant Manager</p>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="p-2 text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-lg transition"
            title="Logout"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
