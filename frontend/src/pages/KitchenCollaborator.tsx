import { useEffect, useState } from 'react';
import { Users, Share2, TrendingUp, MapPin, Phone, Star, AlertCircle } from 'lucide-react';
import { useOrders } from '@/hooks/useOrders';
import { useOrderStore } from '@/stores/orderStore';

interface Collaborator {
  id: string;
  kitchen_name: string;
  contact_name: string;
  phone: string;
  address: string;
  specialties: string[];
  capacity: number;
  current_load: number;
  rating: number;
  completed_orders: number;
  payment_per_order: number;
  is_active: boolean;
}

interface CollaborationOrder {
  order_id: string;
  collaborator_id: string;
  order_total: number;
  kitchen_payment: number;
  collaborator_payment: number;
  status: 'assigned' | 'preparing' | 'ready' | 'completed';
  assigned_date: string;
}

export default function KitchenCollaborator() {
  const { filteredOrders } = useOrders();
  const { updateOrderStatus } = useOrderStore();
  const [collaborators, setCollaborators] = useState<Collaborator[]>([
    {
      id: 'col_001',
      kitchen_name: 'Pizza Paradise',
      contact_name: 'Raj Kumar',
      phone: '+91-9999-000001',
      address: '123 Main St, City',
      specialties: ['Pizza', 'Italian', 'Pasta'],
      capacity: 50,
      current_load: 24,
      rating: 4.8,
      completed_orders: 1250,
      payment_per_order: 150,
      is_active: true,
    },
    {
      id: 'col_002',
      kitchen_name: 'Spice House',
      contact_name: 'Priya Singh',
      phone: '+91-9999-000002',
      address: '456 Oak Ave, City',
      specialties: ['Indian', 'Biryani', 'Curries'],
      capacity: 60,
      current_load: 32,
      rating: 4.7,
      completed_orders: 980,
      payment_per_order: 120,
      is_active: true,
    },
    {
      id: 'col_003',
      kitchen_name: 'Quick Bites',
      contact_name: 'Anil Patel',
      phone: '+91-9999-000003',
      address: '789 Elm Rd, City',
      specialties: ['Burgers', 'Sandwiches', 'Snacks'],
      capacity: 40,
      current_load: 15,
      rating: 4.6,
      completed_orders: 2100,
      payment_per_order: 100,
      is_active: true,
    },
  ]);

  const [collaborationOrders, setCollaborationOrders] = useState<CollaborationOrder[]>([
    {
      order_id: 'ORD-001',
      collaborator_id: 'col_001',
      order_total: 850,
      kitchen_payment: 500,
      collaborator_payment: 350,
      status: 'preparing',
      assigned_date: '2026-04-07',
    },
    {
      order_id: 'ORD-002',
      collaborator_id: 'col_002',
      order_total: 1200,
      kitchen_payment: 700,
      collaborator_payment: 500,
      status: 'ready',
      assigned_date: '2026-04-07',
    },
  ]);

  const [showAddCollaborator, setShowAddCollaborator] = useState(false);
  const [newCollaborator, setNewCollaborator] = useState({
    kitchen_name: '',
    contact_name: '',
    phone: '',
    address: '',
    specialties: '',
  });

  // Calculate total kitchen load
  const totalCapacity = collaborators.reduce((sum, c) => sum + c.capacity, 0);
  const totalLoad = collaborators.reduce((sum, c) => sum + c.current_load, 0);
  const capacityUsage = totalCapacity > 0 ? Math.round((totalLoad / totalCapacity) * 100) : 0;

  // Find orders exceeding capacity
  const ourOrders = filteredOrders.filter((o) => o.order_status !== 'delivered');
  const isKitchenOverloaded = capacityUsage > 80;
  const recommendedCollaborators = collaborators.filter(
    (c) => c.is_active && c.current_load < c.capacity * 0.7
  );

  const handleAssignOrder = (orderId: string, collaboratorId: string, collaborator: Collaborator) => {
    const order = filteredOrders.find((o) => o.order_id === orderId);
    if (!order) return;

    // Calculate payment split (80% to collaborator, 20% commission to us)
    const collaboratorPayment = Math.round(order.order_total * 0.8);
    const kitchenPayment = order.order_total - collaboratorPayment;

    const newCollabOrder: CollaborationOrder = {
      order_id: orderId,
      collaborator_id: collaboratorId,
      order_total: order.order_total,
      kitchen_payment: kitchenPayment,
      collaborator_payment: collaboratorPayment,
      status: 'assigned',
      assigned_date: new Date().toISOString().split('T')[0],
    };

    setCollaborationOrders([...collaborationOrders, newCollabOrder]);

    // Update collaborator load
    setCollaborators(
      collaborators.map((c) =>
        c.id === collaboratorId ? { ...c, current_load: c.current_load + 1 } : c
      )
    );

    alert(`✅ Order ${orderId} assigned to ${collaborator.kitchen_name}\n\nPayment Split:\n- ${collaborator.kitchen_name}: ₹${collaboratorPayment}\n- Your Kitchen: ₹${kitchenPayment}`);
  };

  const handleCompleteCollabOrder = (orderId: string) => {
    setCollaborationOrders(
      collaborationOrders.map((co) =>
        co.order_id === orderId ? { ...co, status: 'completed' } : co
      )
    );

    // Update collaborator stats
    const colOrder = collaborationOrders.find((co) => co.order_id === orderId);
    if (colOrder) {
      setCollaborators(
        collaborators.map((c) =>
          c.id === colOrder.collaborator_id
            ? {
                ...c,
                current_load: Math.max(0, c.current_load - 1),
                completed_orders: c.completed_orders + 1,
              }
            : c
        )
      );
    }
  };

  const handleAddCollaborator = () => {
    if (!newCollaborator.kitchen_name || !newCollaborator.contact_name) {
      alert('Please fill in all required fields');
      return;
    }

    const collaborator: Collaborator = {
      id: `col_${Date.now()}`,
      kitchen_name: newCollaborator.kitchen_name,
      contact_name: newCollaborator.contact_name,
      phone: newCollaborator.phone,
      address: newCollaborator.address,
      specialties: newCollaborator.specialties
        .split(',')
        .map((s) => s.trim())
        .filter((s) => s),
      capacity: 50,
      current_load: 0,
      rating: 4.5,
      completed_orders: 0,
      payment_per_order: 150,
      is_active: true,
    };

    setCollaborators([...collaborators, collaborator]);
    setNewCollaborator({ kitchen_name: '', contact_name: '', phone: '', address: '', specialties: '' });
    setShowAddCollaborator(false);
    alert('✅ Collaborator kitchen added successfully!');
  };

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <Users size={32} className="text-primary-600" />
          Kitchen Collaborators
        </h1>
        <p className="text-gray-500 mt-2">
          Manage kitchen partnerships to handle overflow orders and distribute payment
        </p>
      </div>

      {/* Capacity Status */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-sm font-medium text-gray-600">Total Capacity</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{totalCapacity}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-sm font-medium text-gray-600">Current Load</p>
          <p className="text-3xl font-bold text-primary-600 mt-2">{totalLoad}</p>
        </div>
        <div
          className={`rounded-lg p-4 ${
            isKitchenOverloaded
              ? 'bg-red-50 border border-red-200'
              : 'bg-green-50 border border-green-200'
          }`}
        >
          <p className="text-sm font-medium text-gray-600">Capacity Usage</p>
          <p className={`text-3xl font-bold mt-2 ${isKitchenOverloaded ? 'text-red-600' : 'text-green-600'}`}>
            {capacityUsage}%
          </p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-sm font-medium text-gray-600">Active Collaborators</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{collaborators.filter((c) => c.is_active).length}</p>
        </div>
      </div>

      {/* Overload Alert */}
      {isKitchenOverloaded && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
          <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
          <div>
            <h3 className="font-semibold text-red-900">Kitchen Overloaded!</h3>
            <p className="text-sm text-red-700 mt-1">
              Your kitchen is operating at {capacityUsage}% capacity. Consider delegating orders to collaborators.
            </p>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="flex gap-3">
        <button
          onClick={() => setShowAddCollaborator(true)}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-medium"
        >
          + Add Collaborator
        </button>
      </div>

      {/* Add Collaborator Form */}
      {showAddCollaborator && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Add New Collaborator Kitchen</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Kitchen Name"
              value={newCollaborator.kitchen_name}
              onChange={(e) =>
                setNewCollaborator({ ...newCollaborator, kitchen_name: e.target.value })
              }
              className="px-3 py-2 border border-gray-300 rounded-lg"
            />
            <input
              type="text"
              placeholder="Contact Name"
              value={newCollaborator.contact_name}
              onChange={(e) =>
                setNewCollaborator({ ...newCollaborator, contact_name: e.target.value })
              }
              className="px-3 py-2 border border-gray-300 rounded-lg"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              value={newCollaborator.phone}
              onChange={(e) => setNewCollaborator({ ...newCollaborator, phone: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg"
            />
            <input
              type="text"
              placeholder="Address"
              value={newCollaborator.address}
              onChange={(e) =>
                setNewCollaborator({ ...newCollaborator, address: e.target.value })
              }
              className="px-3 py-2 border border-gray-300 rounded-lg"
            />
            <input
              type="text"
              placeholder="Specialties (comma-separated)"
              value={newCollaborator.specialties}
              onChange={(e) =>
                setNewCollaborator({ ...newCollaborator, specialties: e.target.value })
              }
              className="px-3 py-2 border border-gray-300 rounded-lg md:col-span-2"
            />
          </div>
          <div className="flex gap-2 mt-4">
            <button
              onClick={handleAddCollaborator}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium"
            >
              Save Collaborator
            </button>
            <button
              onClick={() => setShowAddCollaborator(false)}
              className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition font-medium"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Collaborators List */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 px-6 py-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Users size={20} />
            Active Collaborators
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Kitchen</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Contact</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Capacity</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Rating</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Orders Done</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Specialties</th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {collaborators.map((collab) => (
                <tr key={collab.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-semibold text-gray-900">{collab.kitchen_name}</p>
                      <p className="text-xs text-gray-600 flex items-center gap-1 mt-1">
                        <MapPin size={12} />
                        {collab.address}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-gray-900">{collab.contact_name}</p>
                      <p className="text-sm text-gray-600 flex items-center gap-1">
                        <Phone size={14} />
                        {collab.phone}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-semibold text-gray-900">
                        {collab.current_load}/{collab.capacity}
                      </p>
                      <div className="w-24 h-2 bg-gray-200 rounded-full mt-1 overflow-hidden">
                        <div
                          className={`h-full ${
                            collab.current_load / collab.capacity > 0.8
                              ? 'bg-red-500'
                              : collab.current_load / collab.capacity > 0.5
                              ? 'bg-yellow-500'
                              : 'bg-green-500'
                          }`}
                          style={{
                            width: `${(collab.current_load / collab.capacity) * 100}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <Star size={16} className="text-yellow-500 fill-yellow-500" />
                      <span className="font-semibold text-gray-900">{collab.rating}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-gray-900">{collab.completed_orders}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {collab.specialties.map((spec, idx) => (
                        <span
                          key={idx}
                          className="inline-block px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
                      Manage
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Suggested Orders to Delegate */}
      {recommendedCollaborators.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
            <h2 className="text-lg font-bold text-white">Delegate Orders to Collaborators</h2>
            <p className="text-blue-100 text-sm mt-1">
              Orders that can be delegated to available collaborators
            </p>
          </div>

          <div className="p-6 space-y-4">
            {ourOrders.slice(0, 5).map((order) => (
              <div key={order.order_id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold text-gray-900">Order #{order.order_id.slice(0, 8)}</p>
                    <p className="text-sm text-gray-600">{order.customer_details.customer_name}</p>
                  </div>
                  <p className="text-lg font-bold text-gray-900">₹{order.order_total}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {recommendedCollaborators.map((collab) => (
                    <button
                      key={collab.id}
                      onClick={() => handleAssignOrder(order.order_id, collab.id, collab)}
                      className="px-3 py-2 bg-primary-50 text-primary-700 border border-primary-200 rounded hover:bg-primary-100 transition text-sm font-medium"
                    >
                      Assign to {collab.kitchen_name}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Collaboration Orders */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 px-6 py-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <TrendingUp size={20} />
            Active Collaborations
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Order ID</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Collaborator</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Total</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Your Share</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Their Share</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {collaborationOrders.map((colOrder) => {
                const collaborator = collaborators.find((c) => c.id === colOrder.collaborator_id);
                return (
                  <tr key={colOrder.order_id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 font-semibold text-gray-900">#{colOrder.order_id.slice(0, 8)}</td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-900">{collaborator?.kitchen_name}</p>
                    </td>
                    <td className="px-6 py-4 font-semibold text-gray-900">₹{colOrder.order_total}</td>
                    <td className="px-6 py-4">
                      <p className="font-semibold text-green-600">₹{colOrder.kitchen_payment}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-semibold text-blue-600">₹{colOrder.collaborator_payment}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                          colOrder.status === 'completed'
                            ? 'bg-green-100 text-green-700'
                            : colOrder.status === 'ready'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-blue-100 text-blue-700'
                        }`}
                      >
                        {colOrder.status.charAt(0).toUpperCase() + colOrder.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      {colOrder.status !== 'completed' && (
                        <button
                          onClick={() => handleCompleteCollabOrder(colOrder.order_id)}
                          className="text-primary-600 hover:text-primary-700 font-medium text-sm"
                        >
                          Mark Ready
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {collaborationOrders.length === 0 && (
            <div className="p-8 text-center">
              <p className="text-gray-500 font-medium">No active collaborations yet</p>
            </div>
          )}
        </div>
      </div>

      {/* Payment Summary for Collaborators */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="text-sm font-semibold text-green-900">Your Total Earnings</p>
          <p className="text-3xl font-bold text-green-600 mt-2">
            ₹{collaborationOrders.reduce((sum, co) => sum + co.kitchen_payment, 0)}
          </p>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm font-semibold text-blue-900">Collaborators Paid</p>
          <p className="text-3xl font-bold text-blue-600 mt-2">
            ₹{collaborationOrders.reduce((sum, co) => sum + co.collaborator_payment, 0)}
          </p>
        </div>
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <p className="text-sm font-semibold text-purple-900">Total Orders Delegated</p>
          <p className="text-3xl font-bold text-purple-600 mt-2">{collaborationOrders.length}</p>
        </div>
      </div>
    </div>
  );
}
