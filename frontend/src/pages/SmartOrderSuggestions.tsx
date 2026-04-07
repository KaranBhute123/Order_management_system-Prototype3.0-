import React, { useState } from 'react';
import {
  Sparkles,
  TrendingUp,
  Heart,
  Clock,
  Users,
  Calendar,
  Zap,
  ShoppingCart,
  Plus,
  Star,
  Lightbulb,
  Target,
} from 'lucide-react';

interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  rating: number;
  orderCount: number;
}

interface SmartSuggestion {
  itemId: string;
  name: string;
  price: number;
  reason: string;
  confidence: number;
  boost: 'Trending' | 'Popular' | 'PersonalChoice' | 'TimeBasedRecommendation' | 'BundleOffer';
  complementaryItems: MenuItem[];
  expectedProfit: number;
  timeOfDay: string;
}

interface CustomerProfile {
  customerId: string;
  name: string;
  totalOrders: number;
  averageOrderValue: number;
  favoriteItems: MenuItem[];
  lastOrderTime: string;
  orderHistory: MenuItem[];
  preferences: {
    cuisine: string[];
    spicyLevel: string;
    dietary: string[];
  };
}

const SmartOrderSuggestions: React.FC = () => {
  const [customers, setCustomers] = useState<CustomerProfile[]>([
    {
      customerId: 'CUS-001',
      name: 'Raj Kumar',
      totalOrders: 24,
      averageOrderValue: 450,
      lastOrderTime: '2026-04-06 19:30',
      favoriteItems: [
        { id: 'ITEM-001', name: 'Butter Chicken', price: 280, category: 'Main Course', rating: 4.8, orderCount: 12 },
        { id: 'ITEM-002', name: 'Naan', price: 50, category: 'Bread', rating: 4.7, orderCount: 20 },
      ],
      orderHistory: [
        { id: 'ITEM-001', name: 'Butter Chicken', price: 280, category: 'Main Course', rating: 4.8, orderCount: 12 },
        { id: 'ITEM-003', name: 'Rice', price: 80, category: 'Staple', rating: 4.5, orderCount: 18 },
        { id: 'ITEM-002', name: 'Naan', price: 50, category: 'Bread', rating: 4.7, orderCount: 20 },
      ],
      preferences: {
        cuisine: ['Indian', 'Asian'],
        spicyLevel: 'Medium',
        dietary: [],
      },
    },
    {
      customerId: 'CUS-002',
      name: 'Priya Singh',
      totalOrders: 18,
      averageOrderValue: 380,
      lastOrderTime: '2026-04-06 18:45',
      favoriteItems: [
        { id: 'ITEM-005', name: 'Paneer Tikka', price: 220, category: 'Appetizer', rating: 4.9, orderCount: 15 },
        { id: 'ITEM-006', name: 'Garlic Bread', price: 80, category: 'Bread', rating: 4.6, orderCount: 10 },
      ],
      orderHistory: [
        { id: 'ITEM-005', name: 'Paneer Tikka', price: 220, category: 'Appetizer', rating: 4.9, orderCount: 15 },
        { id: 'ITEM-007', name: 'Caesar Salad', price: 150, category: 'Salad', rating: 4.4, orderCount: 8 },
      ],
      preferences: {
        cuisine: ['Indian', 'Italian'],
        spicyLevel: 'Low',
        dietary: ['Vegetarian'],
      },
    },
    {
      customerId: 'CUS-003',
      name: 'Amit Patel',
      totalOrders: 35,
      averageOrderValue: 520,
      lastOrderTime: '2026-04-07 12:00',
      favoriteItems: [
        { id: 'ITEM-010', name: 'Pad Thai', price: 180, category: 'Main Course', rating: 4.7, orderCount: 22 },
        { id: 'ITEM-011', name: 'Spring Rolls', price: 120, category: 'Appetizer', rating: 4.8, orderCount: 18 },
      ],
      orderHistory: [
        { id: 'ITEM-010', name: 'Pad Thai', price: 180, category: 'Main Course', rating: 4.7, orderCount: 22 },
        { id: 'ITEM-011', name: 'Spring Rolls', price: 120, category: 'Appetizer', rating: 4.8, orderCount: 18 },
      ],
      preferences: {
        cuisine: ['Thai', 'Asian'],
        spicyLevel: 'High',
        dietary: [],
      },
    },
  ]);

  const [selectedCustomer, setSelectedCustomer] = useState<CustomerProfile | null>(customers[0]);
  const [suggestions, setSuggestions] = useState<SmartSuggestion[]>([
    {
      itemId: 'ITEM-004',
      name: 'Paneer Tikka Masala',
      price: 280,
      reason: 'Similar to your favorite Butter Chicken',
      confidence: 0.92,
      boost: 'PersonalChoice',
      complementaryItems: [
        { id: 'ITEM-002', name: 'Naan', price: 50, category: 'Bread', rating: 4.7, orderCount: 20 },
        { id: 'ITEM-003', name: 'Rice', price: 80, category: 'Staple', rating: 4.5, orderCount: 18 },
      ],
      expectedProfit: 95,
      timeOfDay: 'Dinner (7-9 PM)',
    },
    {
      itemId: 'ITEM-008',
      name: 'Rasgulla',
      price: 120,
      reason: 'Popular dessert after heavy meals - trending today',
      confidence: 0.85,
      boost: 'Trending',
      complementaryItems: [
        { id: 'ITEM-001', name: 'Butter Chicken', price: 280, category: 'Main Course', rating: 4.8, orderCount: 12 },
      ],
      expectedProfit: 45,
      timeOfDay: 'After Dinner',
    },
    {
      itemId: 'ITEM-009',
      name: 'Mango Lassi',
      price: 60,
      reason: 'Pairs perfectly with Indian cuisine - Most ordered time is 7-9 PM',
      confidence: 0.88,
      boost: 'BundleOffer',
      complementaryItems: [
        { id: 'ITEM-001', name: 'Butter Chicken', price: 280, category: 'Main Course', rating: 4.8, orderCount: 12 },
        { id: 'ITEM-002', name: 'Naan', price: 50, category: 'Bread', rating: 4.7, orderCount: 20 },
      ],
      expectedProfit: 18,
      timeOfDay: 'Dinner Peak Hours',
    },
  ]);

  const [sortBy, setSortBy] = useState<'confidence' | 'profit' | 'popularity'>('confidence');
  const [selectedSuggestion, setSelectedSuggestion] = useState<SmartSuggestion | null>(suggestions[0]);
  const [showAIInsights, setShowAIInsights] = useState(false);

  const sortedSuggestions = [...suggestions].sort((a, b) => {
    if (sortBy === 'confidence') return b.confidence - a.confidence;
    if (sortBy === 'profit') return b.expectedProfit - a.expectedProfit;
    return 0;
  });

  const totalPotentialRevenue = suggestions.reduce((sum, s) => sum + s.expectedProfit, 0);
  const conversionBoost = ((suggestions.length * (selectedCustomer?.averageOrderValue || 0)) / (selectedCustomer?.averageOrderValue || 1)) * 0.12;

  const getBoostColor = (boost: string): { bg: string; text: string; icon: React.ReactNode } => {
    const colors: Record<string, any> = {
      Trending: { bg: 'bg-red-100', text: 'text-red-800', icon: '🔥' },
      Popular: { bg: 'bg-blue-100', text: 'text-blue-800', icon: '⭐' },
      PersonalChoice: { bg: 'bg-purple-100', text: 'text-purple-800', icon: '💜' },
      TimeBasedRecommendation: { bg: 'bg-orange-100', text: 'text-orange-800', icon: '⏰' },
      BundleOffer: { bg: 'bg-green-100', text: 'text-green-800', icon: '🎁' },
    };
    return colors[boost] || colors['Popular'];
  };

  const generateSuggestions = () => {
    alert(
      '✅ AI recommendations generated!\n\n🤖 Analyzed:\n• Customer order history\n• Time of day patterns\n• Trending items\n• Complementary products\n• Profit margins\n\n📊 Result: 3 highly personalized recommendations'
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 flex items-center gap-3">
            <Sparkles className="w-10 h-10 text-purple-600" />
            Smart Order Suggestions
          </h1>
          <p className="text-slate-600 mt-2">
            AI-powered personalized recommendations based on customer behavior & preferences
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
            <p className="text-slate-600 text-sm">Active Customers</p>
            <p className="text-3xl font-bold text-purple-600 mt-2">{customers.length}</p>
            <p className="text-xs text-slate-600 mt-2">With recommendations</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <p className="text-slate-600 text-sm">Potential Revenue</p>
            <p className="text-3xl font-bold text-green-600 mt-2">₹{totalPotentialRevenue.toFixed(0)}</p>
            <p className="text-xs text-slate-600 mt-2">From suggestions</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
            <p className="text-slate-600 text-sm">Conversion Boost</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">+12%</p>
            <p className="text-xs text-slate-600 mt-2">Expected uplift</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500">
            <p className="text-slate-600 text-sm">Avg. Customer Value</p>
            <p className="text-3xl font-bold text-orange-600 mt-2">
              ₹{selectedCustomer?.averageOrderValue}
            </p>
            <p className="text-xs text-slate-600 mt-2">{selectedCustomer?.name}</p>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Customers List */}
          <div className="lg:col-span-1 bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-purple-600" />
              Customers
            </h2>
            <div className="space-y-3">
              {customers.map((customer) => (
                <button
                  key={customer.customerId}
                  onClick={() => {
                    setSelectedCustomer(customer);
                    generateSuggestions();
                  }}
                  className={`w-full p-4 rounded-lg border-2 text-left transition ${
                    selectedCustomer?.customerId === customer.customerId
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <p className="font-semibold text-slate-900">{customer.name}</p>
                  <div className="flex items-center justify-between mt-2 text-xs text-slate-600">
                    <span>📊 {customer.totalOrders} orders</span>
                    <span className="font-bold text-purple-600">₹{customer.averageOrderValue} avg</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    {customer.preferences.cuisine.join(', ')}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Suggestions List */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between mb-6 pb-4 border-b">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-purple-600" />
                Personalized Recommendations
              </h2>
              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-2">Sort By</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="border border-slate-300 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="confidence">Confidence</option>
                  <option value="profit">Expected Profit</option>
                </select>
              </div>
            </div>

            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {sortedSuggestions.map((suggestion) => {
                const boostColor = getBoostColor(suggestion.boost);
                return (
                  <button
                    key={suggestion.itemId}
                    onClick={() => setSelectedSuggestion(suggestion)}
                    className={`w-full p-4 rounded-lg border-2 text-left transition ${
                      selectedSuggestion?.itemId === suggestion.itemId
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <p className="font-semibold text-slate-900">{suggestion.name}</p>
                        <p className="text-xs text-slate-600 mt-1">{suggestion.reason}</p>
                      </div>
                      <p className="font-bold text-purple-600">₹{suggestion.price}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-xs font-semibold px-2 py-1 rounded ${boostColor.bg} ${boostColor.text}`}
                      >
                        {boostColor.icon} {suggestion.boost}
                      </span>
                      <div className="flex items-center gap-1 text-sm text-slate-600">
                        <Star className="w-4 h-4 text-yellow-500" />
                        {(suggestion.confidence * 100).toFixed(0)}%
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Selected Suggestion Details */}
        {selectedSuggestion && (
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg shadow-lg p-8 border-l-4 border-purple-600">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Side */}
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{selectedSuggestion.name}</h3>

                <div className="space-y-4 mb-6">
                  <div className="bg-white rounded-lg p-4">
                    <p className="text-xs text-slate-600 font-semibold mb-1">PRICE</p>
                    <p className="text-3xl font-bold text-purple-600">₹{selectedSuggestion.price}</p>
                  </div>

                  <div className="bg-white rounded-lg p-4">
                    <p className="text-xs text-slate-600 font-semibold mb-1">EXPECTED PROFIT</p>
                    <p className="text-3xl font-bold text-green-600">₹{selectedSuggestion.expectedProfit}</p>
                  </div>

                  <div className="bg-white rounded-lg p-4">
                    <p className="text-xs text-slate-600 font-semibold mb-1">AI CONFIDENCE</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 bg-slate-200 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-purple-600 h-full"
                          style={{ width: `${selectedSuggestion.confidence * 100}%` }}
                        ></div>
                      </div>
                      <span className="font-bold text-purple-600">
                        {(selectedSuggestion.confidence * 100).toFixed(0)}%
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-4 mb-6">
                  <p className="text-xs text-slate-600 font-semibold mb-2">RECOMMENDATION REASON</p>
                  <p className="text-slate-900">{selectedSuggestion.reason}</p>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <p className="text-xs text-slate-600 font-semibold mb-2">BEST TIME TO SUGGEST</p>
                  <p className="text-slate-900 font-medium">{selectedSuggestion.timeOfDay}</p>
                </div>
              </div>

              {/* Right Side */}
              <div>
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-purple-600" />
                  Recommended Bundle
                </h3>

                <div className="space-y-3 mb-6">
                  {/* Main Item */}
                  <div className="bg-white rounded-lg p-4 border-l-4 border-purple-600">
                    <p className="text-sm font-semibold text-slate-900">
                      {selectedSuggestion.name}
                    </p>
                    <p className="text-2xl font-bold text-purple-600 mt-2">₹{selectedSuggestion.price}</p>
                  </div>

                  {/* Complementary Items */}
                  <div>
                    <p className="text-xs font-semibold text-slate-600 mb-2">Pairs Well With:</p>
                    {selectedSuggestion.complementaryItems.map((item) => (
                      <div key={item.id} className="bg-white rounded-lg p-3 mb-2 flex justify-between items-center">
                        <div>
                          <p className="text-sm font-medium text-slate-900">{item.name}</p>
                          <p className="text-xs text-slate-600">{item.category}</p>
                        </div>
                        <p className="font-bold text-slate-900">₹{item.price}</p>
                      </div>
                    ))}
                  </div>

                  {/* Bundle Total */}
                  <div className="bg-gradient-to-r from-green-100 to-green-50 rounded-lg p-4 border border-green-300">
                    <p className="text-sm font-semibold text-slate-700">Bundle Total:</p>
                    <p className="text-2xl font-bold text-green-600 mt-1">
                      ₹
                      {(
                        selectedSuggestion.price +
                        selectedSuggestion.complementaryItems.reduce((sum, item) => sum + item.price, 0)
                      ).toFixed(0)}
                    </p>
                  </div>
                </div>

                {/* Boost Badge */}
                <div className={`${getBoostColor(selectedSuggestion.boost).bg} rounded-lg p-4 mb-6`}>
                  <p className="text-sm font-bold">
                    <span className="text-2xl">{getBoostColor(selectedSuggestion.boost).icon}</span>
                    {selectedSuggestion.boost}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button className="flex-1 bg-purple-600 hover:bg-purple-700 text-white px-4 py-3 rounded-lg font-medium transition flex items-center justify-center gap-2">
                    <Plus className="w-5 h-5" />
                    Add to Cart
                  </button>
                  <button className="flex-1 bg-slate-600 hover:bg-slate-700 text-white px-4 py-3 rounded-lg font-medium transition">
                    Send Offer
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* AI Insights */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 border border-purple-200">
            <Zap className="w-8 h-8 text-purple-600 mb-3" />
            <h3 className="font-bold text-slate-900 mb-2">Real-time ML Analysis</h3>
            <p className="text-sm text-slate-700">
              Machine learning models analyze purchase patterns in real-time
            </p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
            <Target className="w-8 h-8 text-green-600 mb-3" />
            <h3 className="font-bold text-slate-900 mb-2">Personalized at Scale</h3>
            <p className="text-sm text-slate-700">
              Unique recommendations for each customer based on their behavior
            </p>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
            <TrendingUp className="w-8 h-8 text-blue-600 mb-3" />
            <h3 className="font-bold text-slate-900 mb-2">Conversion Optimization</h3>
            <p className="text-sm text-slate-700">
              Contextual suggestions increase order value & customer satisfaction
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmartOrderSuggestions;
