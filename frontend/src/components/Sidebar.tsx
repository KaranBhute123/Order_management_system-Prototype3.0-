import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  ChefHat,
  CreditCard,
  BarChart3,
  Truck,
  Menu,
  X,
  Users,
  Package,
  Navigation,
  Calendar,
  Clock,
  Brain,
  Bell,
  MessageCircle,
  Heart,
  Sparkles,
  Mic,
  Radio,
} from 'lucide-react';

const menuItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard, badge: null },
  { path: '/channels', label: 'Order Channels', icon: Radio, badge: 'NEW' },
  { path: '/kitchen', label: 'Kitchen', icon: ChefHat, badge: null },
  { path: '/collaborators', label: 'Collaborators', icon: Users, badge: null },
  { 
    label: '--- Operations ---', 
    icon: null,
    isHeader: true 
  },
  { path: '/inventory', label: 'Inventory', icon: Package, badge: null },
  { path: '/auto-order-chef', label: 'Order to Chef', icon: Clock, badge: null },
  { path: '/delivery-slots', label: 'Delivery Slots', icon: Calendar, badge: null },
  { path: '/delivery-monitoring', label: 'Live Tracking', icon: Navigation, badge: null },
  { path: '/auto-billing', label: 'Auto Billing', icon: CreditCard, badge: 'NEW' },
  { 
    label: '--- AI Intelligence ---', 
    icon: null,
    isHeader: true 
  },
  { path: '/ingredient-forecast', label: 'AI Forecasting', icon: Brain, badge: null },
  { path: '/ai-chef', label: 'AI Chef Generator', icon: Sparkles, badge: 'NEW' },
  { path: '/client-intent', label: 'Client Intent AI', icon: Brain, badge: 'NEW' },
  { path: '/sentiment-analysis', label: 'Sentiment Analysis', icon: Heart, badge: 'NEW' },
  { path: '/speech-to-text', label: 'Speech-to-Text', icon: Mic, badge: 'NEW' },
  { path: '/smart-suggestions', label: 'Smart Suggestions', icon: Sparkles, badge: 'NEW' },
  { path: '/nlp-parser', label: 'NLP Order Parser', icon: MessageCircle, badge: 'NEW' },
  { path: '/notifications', label: 'Notifications', icon: Bell, badge: null },
  { path: '/chatbot', label: 'Chat Assistant', icon: MessageCircle, badge: null },
  { 
    label: '--- Management ---', 
    icon: null,
    isHeader: true 
  },
  { path: '/billing', label: 'Billing', icon: CreditCard, badge: null },
  { path: '/analytics', label: 'Analytics', icon: BarChart3, badge: null },
  { path: '/delivery', label: 'Delivery', icon: Truck, badge: null },
];

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed bottom-6 right-6 z-50 p-3 bg-primary-600 text-white rounded-full shadow-lg hover:bg-primary-700 transition"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 fixed inset-y-0 left-0 z-40 w-64 bg-gradient-to-b from-primary-900 to-primary-800 text-white transition-transform duration-300 flex flex-col`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-primary-700 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <span className="text-lg font-bold text-primary-600">OM</span>
            </div>
            <h1 className="text-xl font-bold">OrderHub</h1>
          </div>
        </div>

        {/* Menu - Scrollable */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {menuItems.map((item, idx) => {
            if (item.isHeader) {
              return (
                <div key={`header-${idx}`} className="pt-2 pb-1">
                  <p className="text-xs font-semibold text-primary-300 px-4 uppercase tracking-widest opacity-70">
                    {item.label}
                  </p>
                </div>
              );
            }

            const Icon = item.icon;
            const isActive = item.path && location.pathname === item.path;

            return (
              <Link
                key={item.path || `item-${idx}`}
                to={item.path || '/'}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition ${
                  isActive
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'text-primary-100 hover:bg-primary-700'
                }`}
              >
                {Icon && <Icon size={20} />}
                <span>{item.label}</span>
                {item.badge && (
                  <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-primary-700 flex-shrink-0">
          <div className="text-xs text-primary-200 space-y-1">
            <p className="font-semibold">System Status</p>
            <p className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              Connected
            </p>
            <p className="text-primary-300 mt-2">v1.0 • Pro</p>
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
}
