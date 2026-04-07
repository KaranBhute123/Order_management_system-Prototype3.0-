import React, { useState } from 'react';
import { User, Clock, CheckCircle, AlertCircle, Send, Filter } from 'lucide-react';

interface Chef {
  id: string;
  name: string;
  specialization: string;
  currentLoad: number;
  capacity: number;
  availability: 'available' | 'busy' | 'offline';
  nextAvailableIn: number;
  rating: number;
  completedOrders: number;
  averageTime: number;
}

interface Order {
  id: string;
  orderId: string;
  items: string;
  priority: 'low' | 'medium' | 'high';
  estimatedTime: number;
  assignedChef: string | null;
  status: 'pending' | 'assigned' | 'in-progress' | 'completed';
  createdAt: string;
}

const AutoOrderToChef: React.FC = () => {
  const [chefs, setChefs] = useState<Chef[]>([
    {
      id: '1',
      name: 'Chef Marcus',
      specialization: 'Italian Cuisine',
      currentLoad: 3,
      capacity: 5,
      availability: 'available',
      nextAvailableIn: 0,
      rating: 4.8,
      completedOrders: 156,
      averageTime: 18,
    },
    {
      id: '2',
      name: 'Chef Priya',
      specialization: 'Indian Cuisine',
      currentLoad: 5,
      capacity: 5,
      availability: 'busy',
      nextAvailableIn: 12,
      rating: 4.9,
      completedOrders: 203,
      averageTime: 20,
    },
    {
      id: '3',
      name: 'Chef James',
      specialization: 'Asian Fusion',
      currentLoad: 2,
      capacity: 4,
      availability: 'available',
      nextAvailableIn: 0,
      rating: 4.7,
      completedOrders: 128,
      averageTime: 19,
    },
    {
      id: '4',
      name: 'Chef Sofia',
      specialization: 'Mediterranean',
      currentLoad: 1,
      capacity: 4,
      availability: 'available',
      nextAvailableIn: 0,
      rating: 4.6,
      completedOrders: 94,
      averageTime: 22,
    },
  ]);

  const [orders, setOrders] = useState<Order[]>([
    {
      id: '1',
      orderId: 'ORD-001',
      items: 'Spaghetti Carbonara x2, Caesar Salad x1',
      priority: 'high',
      estimatedTime: 18,
      assignedChef: 'Chef Marcus',
      status: 'in-progress',
      createdAt: '2026-04-07 10:30',
    },
    {
      id: '2',
      orderId: 'ORD-002',
      items: 'Butter Chicken x1, Naan x2, Rice x1',
      priority: 'high',
      estimatedTime: 20,
      assignedChef: 'Chef Priya',
      status: 'in-progress',
      createdAt: '2026-04-07 10:35',
    },
    {
      id: '3',
      orderId: 'ORD-003',
      items: 'Pad Thai x2, Spring Rolls x3',
      priority: 'medium',
      estimatedTime: 15,
      assignedChef: null,
      status: 'pending',
      createdAt: '2026-04-07 10:45',
    },
    {
      id: '4',
      orderId: 'ORD-004',
      items: 'Grilled Fish x1, Greek Salad x1',
      priority: 'medium',
      estimatedTime: 22,
      assignedChef: null,
      status: 'pending',
      createdAt: '2026-04-07 10:50',
    },
    {
      id: '5',
      orderId: 'ORD-005',
      items: 'Caprese Sandwich x2, Minestrone x1',
      priority: 'low',
      estimatedTime: 12,
      assignedChef: null,
      status: 'pending',
      createdAt: '2026-04-07 10:55',
    },
  ]);

  const [filter, setFilter] = useState<'all' | 'pending' | 'assigned' | 'completed'>('all');

  const pendingOrders = orders.filter((o) => o.status === 'pending').length;
  const assignedOrders = orders.filter((o) => o.status === 'in-progress').length;
  const totalOrders = orders.length;

  const handleAutoAssignOrder = (orderId: string) => {
    // Find available chef
    const availableChefs = chefs.filter(
      (chef) => chef.currentLoad < chef.capacity && chef.availability === 'available'
    );

    if (availableChefs.length === 0) {
      alert('❌ No available chefs right now. Try again in a few minutes.');
      return;
    }

    // Find best chef based on specialization and load
    const bestChef = availableChefs.reduce((best, current) =>
      current.currentLoad < best.currentLoad ? current : best
    );

    // Update order
    setOrders((prevOrders) =>
      prevOrders.map((o) =>
        o.id === orderId ? { ...o, assignedChef: bestChef.name, status: 'assigned' } : o
      )
    );

    // Update chef load
    setChefs((prevChefs) =>
      prevChefs.map((c) =>
        c.id === bestChef.id ? { ...c, currentLoad: c.currentLoad + 1 } : c
      )
    );

    alert(`✅ Order automatically assigned to ${bestChef.name}!`);
  };

  const handleAutoAssignAll = () => {
    let assigned = 0;
    const pendingOrdersList = orders.filter((o) => o.status === 'pending');

    pendingOrdersList.forEach((order) => {
      const availableChefs = chefs.filter((c) => c.currentLoad < c.capacity && c.availability === 'available');
      if (availableChefs.length > 0) {
        const bestChef = availableChefs.reduce((best, current) =>
          current.currentLoad < best.currentLoad ? current : best
        );

        setOrders((prevOrders) =>
          prevOrders.map((o) =>
            o.id === order.id ? { ...o, assignedChef: bestChef.name, status: 'assigned' } : o
          )
        );

        setChefs((prevChefs) =>
          prevChefs.map((c) =>
            c.id === bestChef.id ? { ...c, currentLoad: c.currentLoad + 1 } : c
          )
        );

        assigned++;
      }
    });

    alert(`✅ Auto-assigned ${assigned} orders to available chefs!`);
  };

  const filteredOrders =
    filter === 'all' ? orders : orders.filter((o) => o.status.includes(filter));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 flex items-center gap-3">
            <User className="w-10 h-10 text-blue-600" />
            Auto Order to Chef System
          </h1>
          <p className="text-slate-600 mt-2">Intelligent chef availability and automatic order assignment</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
            <p className="text-slate-600 text-sm">Total Orders</p>
            <p className="text-3xl font-bold text-blue-600">{totalOrders}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500">
            <p className="text-slate-600 text-sm">Pending Assignment</p>
            <p className="text-3xl font-bold text-red-600">{pendingOrders}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
            <p className="text-slate-600 text-sm">In Progress</p>
            <p className="text-3xl font-bold text-yellow-600">{assignedOrders}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <p className="text-slate-600 text-sm">Available Chefs</p>
            <p className="text-3xl font-bold text-green-600">
              {chefs.filter((c) => c.availability === 'available').length}
            </p>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Chefs Panel */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <User className="w-6 h-6 text-blue-600" />
              Available Chefs
            </h2>
            <div className="space-y-4">
              {chefs.map((chef) => (
                <div
                  key={chef.id}
                  className={`p-4 rounded-lg border-2 transition ${
                    chef.availability === 'available'
                      ? 'border-green-300 bg-green-50'
                      : chef.availability === 'busy'
                      ? 'border-yellow-300 bg-yellow-50'
                      : 'border-gray-300 bg-gray-50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-lg text-slate-900">{chef.name}</h3>
                      <p className="text-sm text-slate-600">{chef.specialization}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        chef.availability === 'available'
                          ? 'bg-green-200 text-green-800'
                          : chef.availability === 'busy'
                          ? 'bg-yellow-200 text-yellow-800'
                          : 'bg-gray-200 text-gray-800'
                      }`}
                    >
                      {chef.availability === 'available'
                        ? '✓ Available'
                        : chef.availability === 'busy'
                        ? '⏳ Busy'
                        : '⊗ Offline'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div>
                      <p className="text-xs text-slate-600">Capacity</p>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                        <div
                          className={`h-2 rounded-full ${
                            chef.currentLoad === chef.capacity
                              ? 'bg-red-500'
                              : chef.currentLoad / chef.capacity > 0.7
                              ? 'bg-yellow-500'
                              : 'bg-green-500'
                          }`}
                          style={{ width: `${(chef.currentLoad / chef.capacity) * 100}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">
                        {chef.currentLoad}/{chef.capacity}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-600">Rating & Orders</p>
                      <p className="text-sm font-semibold text-slate-900">
                        ⭐ {chef.rating} | {chef.completedOrders} orders
                      </p>
                      <p className="text-xs text-slate-600 mt-1">Avg: {chef.averageTime}min</p>
                    </div>
                  </div>

                  {chef.availability !== 'available' && chef.nextAvailableIn > 0 && (
                    <p className="text-xs text-slate-600 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      Available in {chef.nextAvailableIn} min
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions Panel */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <AlertCircle className="w-6 h-6 text-blue-600" />
              Quick Actions
            </h2>
            <div className="space-y-4">
              <button
                onClick={handleAutoAssignAll}
                className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-6 py-4 rounded-lg font-bold transition flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                🤖 Auto-Assign All Pending Orders
              </button>

              <div className="border-2 border-dashed border-slate-300 rounded-lg p-4">
                <p className="text-sm text-slate-600 mb-3 font-semibold">Assignment Strategy</p>
                <div className="space-y-2 text-sm">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="strategy" defaultChecked />
                    <span className="text-slate-700">Lowest Current Load</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="strategy" />
                    <span className="text-slate-700">Best Rating</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="strategy" />
                    <span className="text-slate-700">Speed (Fastest Average)</span>
                  </label>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm font-semibold text-blue-900 mb-2">📊 System Status</p>
                <ul className="text-xs text-blue-800 space-y-1">
                  <li>✓ Auto-assignment enabled</li>
                  <li>✓ Real-time chef tracking active</li>
                  <li>✓ Load balancing optimized</li>
                  <li>✓ Priority queue processing</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Filter className="w-6 h-6 text-blue-600" />
              Orders Queue
            </h2>
            <div className="flex gap-2">
              {(['all', 'pending', 'assigned', 'completed'] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setFilter(status)}
                  className={`px-4 py-2 rounded-lg font-medium transition ${
                    filter === status
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Order ID</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Items</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Priority</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Est. Time</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Assigned Chef</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Status</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50 transition">
                    <td className="px-4 py-3 font-semibold text-blue-600">{order.orderId}</td>
                    <td className="px-4 py-3 text-slate-700">{order.items}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold ${
                          order.priority === 'high'
                            ? 'bg-red-100 text-red-800'
                            : order.priority === 'medium'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-green-100 text-green-800'
                        }`}
                      >
                        {order.priority.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-700">{order.estimatedTime} min</td>
                    <td className="px-4 py-3">
                      {order.assignedChef ? (
                        <span className="font-semibold text-green-600">{order.assignedChef}</span>
                      ) : (
                        <span className="text-slate-500 italic">Unassigned</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold flex items-center gap-1 w-fit ${
                          order.status === 'in-progress'
                            ? 'bg-blue-100 text-blue-800'
                            : order.status === 'assigned'
                            ? 'bg-yellow-100 text-yellow-800'
                            : order.status === 'completed'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {order.status === 'completed' && <CheckCircle className="w-3 h-3" />}
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {order.status === 'pending' && (
                        <button
                          onClick={() => handleAutoAssignOrder(order.id)}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs font-medium transition"
                        >
                          Assign
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AutoOrderToChef;
