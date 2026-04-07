import React, { useState } from 'react';
import { Calendar, Clock, MapPin, TrendingUp, Plus, Trash2, Check, X } from 'lucide-react';

interface DeliverySlot {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  capacity: number;
  booked: number;
  area: string;
  deliveryFee: number;
  status: 'available' | 'full' | 'closed';
  orders: { orderId: string; customerName: string; address: string }[];
}

interface SlotStatistics {
  totalSlots: number;
  availableSlots: number;
  fullSlots: number;
  todayBookings: number;
  revenue: number;
}

const DeliverySlotManager: React.FC = () => {
  const [slots, setSlots] = useState<DeliverySlot[]>([
    {
      id: '1',
      date: '2026-04-07',
      startTime: '10:00',
      endTime: '11:00',
      capacity: 15,
      booked: 14,
      area: 'Downtown',
      deliveryFee: 30,
      status: 'full',
      orders: [
        { orderId: 'ORD-001', customerName: 'Raj Kumar', address: '123 Main Street' },
        { orderId: 'ORD-002', customerName: 'Priya Singh', address: '456 Park Ave' },
      ],
    },
    {
      id: '2',
      date: '2026-04-07',
      startTime: '11:00',
      endTime: '12:00',
      capacity: 15,
      booked: 8,
      area: 'Downtown',
      deliveryFee: 30,
      status: 'available',
      orders: [
        { orderId: 'ORD-003', customerName: 'Amit Patel', address: '789 Oak Road' },
      ],
    },
    {
      id: '3',
      date: '2026-04-07',
      startTime: '12:00',
      endTime: '13:00',
      capacity: 15,
      booked: 5,
      area: 'Downtown',
      deliveryFee: 30,
      status: 'available',
      orders: [],
    },
    {
      id: '4',
      date: '2026-04-07',
      startTime: '18:00',
      endTime: '19:00',
      capacity: 20,
      booked: 18,
      area: 'Suburbs',
      deliveryFee: 50,
      status: 'full',
      orders: [],
    },
    {
      id: '5',
      date: '2026-04-07',
      startTime: '19:00',
      endTime: '20:00',
      capacity: 20,
      booked: 12,
      area: 'Suburbs',
      deliveryFee: 50,
      status: 'available',
      orders: [],
    },
    {
      id: '6',
      date: '2026-04-08',
      startTime: '10:00',
      endTime: '11:00',
      capacity: 15,
      booked: 0,
      area: 'Downtown',
      deliveryFee: 30,
      status: 'available',
      orders: [],
    },
  ]);

  const [showAddSlot, setShowAddSlot] = useState(false);
  const [newSlot, setNewSlot] = useState({
    date: '',
    startTime: '',
    endTime: '',
    capacity: 15,
    area: 'Downtown',
    deliveryFee: 30,
  });

  const stats: SlotStatistics = {
    totalSlots: slots.length,
    availableSlots: slots.filter((s) => s.status === 'available').length,
    fullSlots: slots.filter((s) => s.status === 'full').length,
    todayBookings: slots.filter((s) => s.date === '2026-04-07').reduce((sum, s) => sum + s.booked, 0),
    revenue: slots.reduce((sum, s) => sum + s.booked * s.deliveryFee, 0),
  };

  const handleAddSlot = () => {
    if (!newSlot.date || !newSlot.startTime || !newSlot.endTime) {
      alert('❌ Please fill all fields');
      return;
    }

    const slot: DeliverySlot = {
      id: Math.random().toString(),
      date: newSlot.date,
      startTime: newSlot.startTime,
      endTime: newSlot.endTime,
      capacity: newSlot.capacity,
      booked: 0,
      area: newSlot.area,
      deliveryFee: newSlot.deliveryFee,
      status: 'available',
      orders: [],
    };

    setSlots([...slots, slot]);
    setNewSlot({ date: '', startTime: '', endTime: '', capacity: 15, area: 'Downtown', deliveryFee: 30 });
    setShowAddSlot(false);
    alert('✅ Delivery slot created successfully!');
  };

  const handleDeleteSlot = (id: string) => {
    if (confirm('Are you sure you want to delete this slot?')) {
      setSlots(slots.filter((s) => s.id !== id));
      alert('✅ Slot deleted successfully!');
    }
  };

  const handleOpenSlot = (id: string) => {
    setSlots(
      slots.map((s) =>
        s.id === id ? { ...s, status: 'available' as const } : s
      )
    );
    alert('✅ Slot reopened!');
  };

  const handleCloseSlot = (id: string) => {
    setSlots(
      slots.map((s) =>
        s.id === id ? { ...s, status: 'closed' as const } : s
      )
    );
    alert('✅ Slot closed!');
  };

  const todaySlots = slots.filter((s) => s.date === '2026-04-07').sort((a, b) => a.startTime.localeCompare(b.startTime));
  const tomorrowSlots = slots.filter((s) => s.date === '2026-04-08');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 flex items-center gap-3">
            <Calendar className="w-10 h-10 text-blue-600" />
            Delivery Slot Management
          </h1>
          <p className="text-slate-600 mt-2">Manage delivery time slots and optimize delivery zones</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
            <p className="text-slate-600 text-sm">Total Slots</p>
            <p className="text-3xl font-bold text-blue-600">{stats.totalSlots}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <p className="text-slate-600 text-sm">Available</p>
            <p className="text-3xl font-bold text-green-600">{stats.availableSlots}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500">
            <p className="text-slate-600 text-sm">Full Slots</p>
            <p className="text-3xl font-bold text-red-600">{stats.fullSlots}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
            <p className="text-slate-600 text-sm">Today's Bookings</p>
            <p className="text-3xl font-bold text-yellow-600">{stats.todayBookings}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
            <p className="text-slate-600 text-sm">Daily Revenue</p>
            <p className="text-2xl font-bold text-purple-600">₹{stats.revenue.toLocaleString('en-IN')}</p>
          </div>
        </div>

        {/* Add Slot Button */}
        <div className="mb-8">
          {!showAddSlot && (
            <button
              onClick={() => setShowAddSlot(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-bold transition flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add New Slot
            </button>
          )}

          {showAddSlot && (
            <div className="bg-white rounded-lg shadow-lg p-6 border-2 border-blue-300">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Create New Delivery Slot</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="date"
                  value={newSlot.date}
                  onChange={(e) => setNewSlot({ ...newSlot, date: e.target.value })}
                  className="border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
                />
                <input
                  type="time"
                  value={newSlot.startTime}
                  onChange={(e) => setNewSlot({ ...newSlot, startTime: e.target.value })}
                  className="border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
                  placeholder="Start Time"
                />
                <input
                  type="time"
                  value={newSlot.endTime}
                  onChange={(e) => setNewSlot({ ...newSlot, endTime: e.target.value })}
                  className="border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
                  placeholder="End Time"
                />
                <input
                  type="number"
                  value={newSlot.capacity}
                  onChange={(e) => setNewSlot({ ...newSlot, capacity: parseInt(e.target.value) })}
                  className="border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
                  placeholder="Capacity"
                />
                <select
                  value={newSlot.area}
                  onChange={(e) => setNewSlot({ ...newSlot, area: e.target.value })}
                  className="border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
                >
                  <option>Downtown</option>
                  <option>Suburbs</option>
                  <option>Airport</option>
                  <option>Business Park</option>
                </select>
                <input
                  type="number"
                  value={newSlot.deliveryFee}
                  onChange={(e) => setNewSlot({ ...newSlot, deliveryFee: parseInt(e.target.value) })}
                  className="border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
                  placeholder="Delivery Fee"
                />
              </div>
              <div className="flex gap-3 mt-4">
                <button
                  onClick={handleAddSlot}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition"
                >
                  Create Slot
                </button>
                <button
                  onClick={() => setShowAddSlot(false)}
                  className="bg-slate-400 hover:bg-slate-500 text-white px-4 py-2 rounded-lg font-medium transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Today's Slots */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Clock className="w-6 h-6 text-blue-600" />
            Today's Slots (April 7, 2026)
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {todaySlots.map((slot) => (
              <div key={slot.id} className="border-2 border-slate-200 rounded-lg p-6 hover:shadow-md transition">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {slot.startTime} - {slot.endTime}
                    </h3>
                    <p className="text-sm text-slate-600 flex items-center gap-1 mt-1">
                      <MapPin className="w-4 h-4" />
                      {slot.area}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      slot.status === 'available'
                        ? 'bg-green-100 text-green-800'
                        : slot.status === 'full'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {slot.status === 'available' ? '✓ Available' : slot.status === 'full' ? '⊗ Full' : 'X Closed'}
                  </span>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-slate-600">Capacity</span>
                    <span className="text-sm font-semibold text-slate-900">
                      {slot.booked}/{slot.capacity}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full ${
                        slot.booked === slot.capacity
                          ? 'bg-red-500'
                          : slot.booked / slot.capacity > 0.7
                          ? 'bg-yellow-500'
                          : 'bg-green-500'
                      }`}
                      style={{ width: `${(slot.booked / slot.capacity) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-4">
                  <div>
                    <p className="text-xs text-slate-600">Delivery Fee</p>
                    <p className="text-lg font-bold text-slate-900">₹{slot.deliveryFee}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600">Orders</p>
                    <p className="text-lg font-bold text-slate-900">{slot.orders.length}</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  {slot.status === 'available' && (
                    <button
                      onClick={() => handleCloseSlot(slot.id)}
                      className="flex-1 bg-slate-400 hover:bg-slate-500 text-white px-3 py-2 rounded text-sm font-medium transition flex items-center justify-center gap-1"
                    >
                      <X className="w-4 h-4" />
                      Close
                    </button>
                  )}
                  {slot.status === 'closed' && (
                    <button
                      onClick={() => handleOpenSlot(slot.id)}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded text-sm font-medium transition flex items-center justify-center gap-1"
                    >
                      <Check className="w-4 h-4" />
                      Open
                    </button>
                  )}
                  <button
                    onClick={() => handleDeleteSlot(slot.id)}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded text-sm font-medium transition flex items-center justify-center gap-1"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tomorrow's Slots */}
        {tomorrowSlots.length > 0 && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Calendar className="w-6 h-6 text-blue-600" />
              Tomorrow's Slots (April 8, 2026)
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {tomorrowSlots.map((slot) => (
                <div key={slot.id} className="border-2 border-slate-200 rounded-lg p-6 hover:shadow-md transition">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        {slot.startTime} - {slot.endTime}
                      </h3>
                      <p className="text-sm text-slate-600 flex items-center gap-1 mt-1">
                        <MapPin className="w-4 h-4" />
                        {slot.area}
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                      ✓ Available
                    </span>
                  </div>

                  <div className="mb-4">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-slate-600">Capacity</span>
                      <span className="text-sm font-semibold text-slate-900">
                        {slot.booked}/{slot.capacity}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-green-500 h-3 rounded-full"
                        style={{ width: `${(slot.booked / slot.capacity) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <p className="text-xs text-slate-600">Delivery Fee</p>
                      <p className="text-lg font-bold text-slate-900">₹{slot.deliveryFee}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-600">Orders</p>
                      <p className="text-lg font-bold text-slate-900">{slot.orders.length}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DeliverySlotManager;
