import React, { useState, useEffect } from 'react';
import { AlertCircle, TrendingUp, Package, ShoppingCart, BarChart3, ArrowDown } from 'lucide-react';

interface InventoryItem {
  id: string;
  name: string;
  currentStock: number;
  minimumLevel: number;
  maximumLevel: number;
  averageDailyUsage: number;
  daysUntilStockout: number;
  recommendedOrder: number;
  unit: string;
  lastRestockDate: string;
  supplier: string;
  cost: number;
}

interface ForecastData {
  date: string;
  predictedUsage: number;
  stockLevel: number;
  trend: 'up' | 'down' | 'stable';
}

const InventoryForecasting: React.FC = () => {
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([
    {
      id: '1',
      name: 'Tomato',
      currentStock: 45,
      minimumLevel: 20,
      maximumLevel: 100,
      averageDailyUsage: 15,
      daysUntilStockout: 2,
      recommendedOrder: 60,
      unit: 'kg',
      lastRestockDate: '2026-04-05',
      supplier: 'Fresh Farm Co.',
      cost: 45,
    },
    {
      id: '2',
      name: 'Chicken Breast',
      currentStock: 25,
      minimumLevel: 30,
      maximumLevel: 80,
      averageDailyUsage: 20,
      daysUntilStockout: 1,
      recommendedOrder: 50,
      unit: 'kg',
      lastRestockDate: '2026-04-04',
      supplier: 'Meat Masters',
      cost: 280,
    },
    {
      id: '3',
      name: 'Olive Oil',
      currentStock: 120,
      minimumLevel: 50,
      maximumLevel: 150,
      averageDailyUsage: 5,
      daysUntilStockout: 24,
      recommendedOrder: 30,
      unit: 'liter',
      lastRestockDate: '2026-04-06',
      supplier: 'Mediterranean Supplies',
      cost: 15,
    },
    {
      id: '4',
      name: 'Mozzarella Cheese',
      currentStock: 35,
      minimumLevel: 25,
      maximumLevel: 60,
      averageDailyUsage: 12,
      daysUntilStockout: 3,
      recommendedOrder: 35,
      unit: 'kg',
      lastRestockDate: '2026-04-03',
      supplier: 'Dairy Direct',
      cost: 120,
    },
    {
      id: '5',
      name: 'Flour',
      currentStock: 200,
      minimumLevel: 100,
      maximumLevel: 300,
      averageDailyUsage: 25,
      daysUntilStockout: 8,
      recommendedOrder: 100,
      unit: 'kg',
      lastRestockDate: '2026-04-02',
      supplier: 'Grain Mills Ltd',
      cost: 35,
    },
  ]);

  const [forecastData, setForecastData] = useState<ForecastData[]>([
    { date: '2026-04-07', predictedUsage: 15, stockLevel: 45, trend: 'down' },
    { date: '2026-04-08', predictedUsage: 18, stockLevel: 27, trend: 'down' },
    { date: '2026-04-09', predictedUsage: 20, stockLevel: 7, trend: 'down' },
    { date: '2026-04-10', predictedUsage: 12, stockLevel: 55, trend: 'up' },
    { date: '2026-04-11', predictedUsage: 14, stockLevel: 41, trend: 'stable' },
  ]);

  const criticalItems = inventoryItems.filter((item) => item.daysUntilStockout <= 2);
  const lowStockItems = inventoryItems.filter(
    (item) => item.currentStock < item.minimumLevel && item.daysUntilStockout > 2
  );
  const totalOrderValue = inventoryItems.reduce((sum, item) => sum + item.recommendedOrder * item.cost, 0);

  const handleAutoOrder = (itemId: string) => {
    const item = inventoryItems.find((i) => i.id === itemId);
    if (item) {
      alert(`📦 Auto-ordering ${item.recommendedOrder} ${item.unit} of ${item.name} from ${item.supplier}`);
    }
  };

  const handleOrderAll = () => {
    alert(`✅ Auto-order placed for all items! Total value: ₹${totalOrderValue.toLocaleString('en-IN')}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 flex items-center gap-3">
            <BarChart3 className="w-10 h-10 text-blue-600" />
            Inventory Forecasting
          </h1>
          <p className="text-slate-600 mt-2">AI-powered inventory predictions and automated ordering</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Critical Items</p>
                <p className="text-3xl font-bold text-red-600">{criticalItems.length}</p>
              </div>
              <AlertCircle className="w-12 h-12 text-red-500 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Low Stock</p>
                <p className="text-3xl font-bold text-yellow-600">{lowStockItems.length}</p>
              </div>
              <Package className="w-12 h-12 text-yellow-500 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Total Items</p>
                <p className="text-3xl font-bold text-green-600">{inventoryItems.length}</p>
              </div>
              <ShoppingCart className="w-12 h-12 text-green-500 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Total Order Value</p>
                <p className="text-2xl font-bold text-blue-600">₹{(totalOrderValue / 1000).toFixed(1)}K</p>
              </div>
              <TrendingUp className="w-12 h-12 text-blue-500 opacity-20" />
            </div>
          </div>
        </div>

        {/* Critical Alerts */}
        {criticalItems.length > 0 && (
          <div className="mb-8 bg-red-50 border border-red-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-red-900 flex items-center gap-2 mb-4">
              <AlertCircle className="w-5 h-5" />
              ⚠️ CRITICAL: Items Stockout Risk (≤2 days)
            </h3>
            <div className="grid gap-3">
              {criticalItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between bg-white p-4 rounded-lg">
                  <div className="flex-1">
                    <p className="font-semibold text-red-900">{item.name}</p>
                    <p className="text-sm text-red-700">
                      Stock: {item.currentStock}{item.unit} • Will run out in ~{item.daysUntilStockout} day
                      {item.daysUntilStockout !== 1 ? 's' : ''}
                    </p>
                  </div>
                  <button
                    onClick={() => handleAutoOrder(item.id)}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition"
                  >
                    Order Now
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Complete Inventory Table */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Package className="w-6 h-6 text-blue-600" />
              Inventory Items
            </h2>
            <button
              onClick={handleOrderAll}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition flex items-center gap-2"
            >
              <ShoppingCart className="w-4 h-4" />
              Order All Recommended
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Item</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Current Stock</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Min Level</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Daily Usage</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Stockout Risk</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Recommended Order</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Cost</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {inventoryItems.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 transition">
                    <td className="px-4 py-3">
                      <div>
                        <p className="font-semibold text-slate-900">{item.name}</p>
                        <p className="text-xs text-slate-500">{item.supplier}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-full bg-gray-200 rounded-full h-2 max-w-xs">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{
                              width: `${Math.min((item.currentStock / item.maximumLevel) * 100, 100)}%`,
                            }}
                          ></div>
                        </div>
                        <span className="font-semibold text-slate-900">
                          {item.currentStock}{item.unit}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{item.minimumLevel}{item.unit}</td>
                    <td className="px-4 py-3 text-slate-600">{item.averageDailyUsage}{item.unit}/day</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          item.daysUntilStockout <= 2
                            ? 'bg-red-100 text-red-800'
                            : item.daysUntilStockout <= 5
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-green-100 text-green-800'
                        }`}
                      >
                        {item.daysUntilStockout} days
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-slate-900">{item.recommendedOrder}{item.unit}</p>
                      <p className="text-xs text-slate-500">₹{(item.recommendedOrder * item.cost).toLocaleString('en-IN')}</p>
                    </td>
                    <td className="px-4 py-3 text-slate-600">₹{item.cost}/unit</td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handleAutoOrder(item.id)}
                        className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm font-medium transition"
                      >
                        Order
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Forecast Chart */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-blue-600" />
            5-Day Stock Forecast
          </h2>
          <div className="space-y-4">
            {forecastData.map((forecast, idx) => (
              <div key={idx} className="flex items-center gap-4 pb-4 border-b last:border-b-0">
                <div className="w-24 font-semibold text-slate-900">{forecast.date}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-slate-600">Predicted Usage: {forecast.predictedUsage}kg</span>
                    <span className="text-sm text-slate-600">Stock Level: {forecast.stockLevel}kg</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full ${
                        forecast.stockLevel < 30
                          ? 'bg-red-500'
                          : forecast.stockLevel < 60
                          ? 'bg-yellow-500'
                          : 'bg-green-500'
                      }`}
                      style={{ width: `${Math.min(forecast.stockLevel, 100)}%` }}
                    ></div>
                  </div>
                </div>
                <div className="w-20 text-right">
                  {forecast.trend === 'up' && <span className="text-green-600 font-semibold">↑ Up</span>}
                  {forecast.trend === 'down' && <span className="text-red-600 font-semibold">↓ Down</span>}
                  {forecast.trend === 'stable' && <span className="text-blue-600 font-semibold">→ Stable</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InventoryForecasting;
