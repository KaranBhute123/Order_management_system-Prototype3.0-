import React, { useState, useEffect } from 'react';
import { Navigation, MapPin, Clock, Package, AlertCircle, Phone, MessageCircle, Zap } from 'lucide-react';

interface DeliveryAgent {
  id: string;
  name: string;
  phone: string;
  location: { lat: number; lng: number };
  currentOrder: string | null;
  deliveriesCompleted: number;
  distance: number;
  eta: number;
  status: 'available' | 'busy' | 'offline';
  temperature: number;
  rating: number;
}

interface LiveDelivery {
  id: string;
  orderId: string;
  customerName: string;
  address: string;
  phone: string;
  agent: string;
  status: 'pending' | 'picked' | 'in-transit' | 'near-delivery' | 'delivered';
  distance: number; // km from customer
  eta: number; // minutes
  items: string;
  totalAmount: number;
  locations: { lat: number; lng: number; time: string }[];
}

const LiveDeliveryMonitoring: React.FC = () => {
  const [deliveries, setDeliveries] = useState<LiveDelivery[]>([
    {
      id: '1',
      orderId: 'ORD-001',
      customerName: 'Raj Kumar',
      address: '123 Main Street, Downtown',
      phone: '9876543210',
      agent: 'John - DLVRY001',
      status: 'in-transit',
      distance: 2.3,
      eta: 8,
      items: 'Chicken Biryani x2, Naan x2',
      totalAmount: 580,
      locations: [
        { lat: 28.7041, lng: 77.1025, time: '10:30' },
        { lat: 28.7045, lng: 77.1035, time: '10:35' },
      ],
    },
    {
      id: '2',
      orderId: 'ORD-002',
      customerName: 'Priya Singh',
      address: '456 Park Avenue, Midtown',
      phone: '9876543211',
      agent: 'Sarah - DLVRY002',
      status: 'near-delivery',
      distance: 0.8,
      eta: 3,
      items: 'Pasta Carbonara x1, Caesar Salad x1',
      totalAmount: 380,
      locations: [
        { lat: 28.6139, lng: 77.2090, time: '10:25' },
        { lat: 28.6145, lng: 77.2095, time: '10:40' },
      ],
    },
    {
      id: '3',
      orderId: 'ORD-003',
      customerName: 'Amit Patel',
      address: '789 Oak Road, Suburbs',
      phone: '9876543212',
      agent: 'Mike - DLVRY003',
      status: 'picked',
      distance: 5.1,
      eta: 15,
      items: 'Butter Chicken, Rice, Garlic Bread',
      totalAmount: 420,
      locations: [
        { lat: 28.5241, lng: 77.0844, time: '10:20' },
      ],
    },
    {
      id: '4',
      orderId: 'ORD-004',
      customerName: 'Lisa Wong',
      address: '321 Beach Road',
      phone: '9876543213',
      agent: 'David - DLVRY004',
      status: 'delivered',
      distance: 0,
      eta: 0,
      items: 'Margherita Pizza x2',
      totalAmount: 490,
      locations: [],
    },
  ]);

  const [agents, setAgents] = useState<DeliveryAgent[]>([
    {
      id: '1',
      name: 'John',
      phone: '9123456789',
      location: { lat: 28.7045, lng: 77.1035 },
      currentOrder: 'ORD-001',
      deliveriesCompleted: 24,
      distance: 2.3,
      eta: 8,
      status: 'busy',
      temperature: 38,
      rating: 4.8,
    },
    {
      id: '2',
      name: 'Sarah',
      phone: '9123456790',
      location: { lat: 28.6145, lng: 77.2095 },
      currentOrder: 'ORD-002',
      deliveriesCompleted: 31,
      distance: 0.8,
      eta: 3,
      status: 'busy',
      temperature: 42,
      rating: 4.9,
    },
    {
      id: '3',
      name: 'Mike',
      phone: '9123456791',
      location: { lat: 28.5241, lng: 77.0844 },
      currentOrder: 'ORD-003',
      deliveriesCompleted: 18,
      distance: 5.1,
      eta: 15,
      status: 'busy',
      temperature: 40,
      rating: 4.7,
    },
    {
      id: '4',
      name: 'Emma',
      phone: '9123456792',
      location: { lat: 28.7200, lng: 77.1300 },
      currentOrder: null,
      deliveriesCompleted: 35,
      distance: 0,
      eta: 0,
      status: 'available',
      temperature: 35,
      rating: 4.9,
    },
  ]);

  const [selectedDelivery, setSelectedDelivery] = useState<LiveDelivery | null>(deliveries[0]);
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactType, setContactType] = useState<'call' | 'message'>('call');

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setDeliveries((prev) =>
        prev.map((delivery) => {
          if (delivery.status === 'in-transit' && delivery.distance > 0.5) {
            return { ...delivery, distance: delivery.distance - 0.1, eta: Math.max(delivery.eta - 1, 0) };
          } else if (delivery.status === 'in-transit' && delivery.distance <= 0.5) {
            return { ...delivery, status: 'near-delivery' as const, distance: Math.max(delivery.distance - 0.05, 0) };
          }
          return delivery;
        })
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const inTransitCount = deliveries.filter((d) => d.status === 'in-transit' || d.status === 'near-delivery').length;
  const deliveredCount = deliveries.filter((d) => d.status === 'delivered').length;
  const availableAgents = agents.filter((a) => a.status === 'available').length;

  const handleContact = (type: 'call' | 'message') => {
    alert(`📞 Initiating ${type} with ${selectedDelivery?.agent}...`);
    setShowContactModal(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-gray-100 text-gray-800';
      case 'picked':
        return 'bg-yellow-100 text-yellow-800';
      case 'in-transit':
        return 'bg-blue-100 text-blue-800';
      case 'near-delivery':
        return 'bg-purple-100 text-purple-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 flex items-center gap-3">
            <Navigation className="w-10 h-10 text-blue-600" />
            Live Delivery Monitoring
          </h1>
          <p className="text-slate-600 mt-2">Real-time tracking and agent management</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
            <p className="text-slate-600 text-sm">In Transit</p>
            <p className="text-3xl font-bold text-blue-600">{inTransitCount}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <p className="text-slate-600 text-sm">Delivered Today</p>
            <p className="text-3xl font-bold text-green-600">{deliveredCount}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
            <p className="text-slate-600 text-sm">Active Agents</p>
            <p className="text-3xl font-bold text-yellow-600">{agents.filter((a) => a.status === 'busy').length}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
            <p className="text-slate-600 text-sm">Available Agents</p>
            <p className="text-3xl font-bold text-purple-600">{availableAgents}</p>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Deliveries List */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Package className="w-6 h-6 text-blue-600" />
              Active Deliveries
            </h2>
            <div className="space-y-3">
              {deliveries.map((delivery) => (
                <div
                  key={delivery.id}
                  onClick={() => setSelectedDelivery(delivery)}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition ${
                    selectedDelivery?.id === delivery.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-slate-900">{delivery.orderId}</h3>
                      <p className="text-sm text-slate-600">{delivery.customerName}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(delivery.status)}`}>
                      {delivery.status === 'in-transit' && '🚚'}
                      {delivery.status === 'near-delivery' && '📍'}
                      {delivery.status === 'picked' && '📦'}
                      {delivery.status === 'delivered' && '✓'}
                      {' ' + delivery.status.charAt(0).toUpperCase() + delivery.status.slice(1)}
                    </span>
                  </div>

                  {delivery.distance > 0 && (
                    <div className="flex items-center justify-between text-sm text-slate-600">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {delivery.distance.toFixed(1)} km away
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        ETA: {delivery.eta} min
                      </span>
                    </div>
                  )}

                  {delivery.status === 'delivered' && (
                    <p className="text-sm text-green-600 font-semibold">✓ Delivered</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Agents Panel */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Navigation className="w-6 h-6 text-blue-600" />
              Delivery Agents
            </h2>
            <div className="space-y-3">
              {agents.map((agent) => (
                <div
                  key={agent.id}
                  className={`p-3 rounded-lg border-2 ${
                    agent.status === 'available'
                      ? 'border-green-300 bg-green-50'
                      : 'border-yellow-300 bg-yellow-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-bold text-slate-900">{agent.name}</p>
                      <p className="text-xs text-slate-600">{agent.currentOrder || 'No current order'}</p>
                    </div>
                    <span
                      className={`w-3 h-3 rounded-full ${
                        agent.status === 'available' ? 'bg-green-500' : 'bg-yellow-500'
                      }`}
                    ></span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs mb-2">
                    <div>
                      <p className="text-slate-600">Rating</p>
                      <p className="font-semibold">⭐ {agent.rating}</p>
                    </div>
                    <div>
                      <p className="text-slate-600">Completed</p>
                      <p className="font-semibold">{agent.deliveriesCompleted}</p>
                    </div>
                  </div>

                  <div className="text-xs text-slate-600 flex items-center gap-1">
                    <Zap className="w-3 h-3" />
                    {agent.temperature}°C
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Selected Delivery Details */}
        {selectedDelivery && (
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Side - Delivery Info */}
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Order Details</h2>

                <div className="space-y-6">
                  {/* Customer Info */}
                  <div className="border-b border-slate-200 pb-4">
                    <h3 className="font-semibold text-slate-900 mb-3">Customer Information</h3>
                    <div className="space-y-2 text-sm">
                      <p>
                        <span className="text-slate-600">Name:</span>
                        <span className="float-right font-semibold">{selectedDelivery.customerName}</span>
                      </p>
                      <p>
                        <span className="text-slate-600">Phone:</span>
                        <span className="float-right font-semibold">{selectedDelivery.phone}</span>
                      </p>
                      <p>
                        <span className="text-slate-600">Address:</span>
                      </p>
                      <p className="text-slate-700 font-semibold">{selectedDelivery.address}</p>
                    </div>
                  </div>

                  {/* Delivery Agent */}
                  <div className="border-b border-slate-200 pb-4">
                    <h3 className="font-semibold text-slate-900 mb-3">Delivery Agent</h3>
                    <div className="space-y-2 text-sm">
                      <p>
                        <span className="text-slate-600">Agent:</span>
                        <span className="float-right font-semibold">{selectedDelivery.agent}</span>
                      </p>
                      {selectedDelivery.distance > 0 && (
                        <>
                          <p>
                            <span className="text-slate-600">Distance:</span>
                            <span className="float-right font-semibold">{selectedDelivery.distance.toFixed(1)} km</span>
                          </p>
                          <p>
                            <span className="text-slate-600">ETA:</span>
                            <span className="float-right font-semibold">{selectedDelivery.eta} minutes</span>
                          </p>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="border-b border-slate-200 pb-4">
                    <h3 className="font-semibold text-slate-900 mb-3">Items</h3>
                    <p className="text-sm text-slate-700">{selectedDelivery.items}</p>
                  </div>

                  {/* Amount */}
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-3">Amount</h3>
                    <p className="text-2xl font-bold text-green-600">₹{selectedDelivery.totalAmount}</p>
                  </div>
                </div>

                {/* Contact Buttons */}
                <div className="flex gap-3 mt-8">
                  <button
                    onClick={() => {
                      setContactType('call');
                      setShowContactModal(true);
                    }}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg font-bold transition flex items-center justify-center gap-2"
                  >
                    <Phone className="w-5 h-5" />
                    Call
                  </button>
                  <button
                    onClick={() => {
                      setContactType('message');
                      setShowContactModal(true);
                    }}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg font-bold transition flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Message
                  </button>
                </div>
              </div>

              {/* Right Side - Map Placeholder */}
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Delivery Route</h2>
                <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg p-8 h-96 flex items-center justify-center relative overflow-hidden">
                  <div className="text-center">
                    <Navigation className="w-16 h-16 text-blue-600 mx-auto mb-4 animate-bounce" />
                    <p className="text-slate-700 font-semibold mb-4">Real-time Map View</p>
                    <div className="space-y-2 text-sm text-slate-600">
                      {selectedDelivery.status === 'delivered' ? (
                        <p className="text-green-600 font-semibold">✓ Delivery Complete</p>
                      ) : (
                        <>
                          <p>Status: {selectedDelivery.status}</p>
                          <p>
                            Distance: {selectedDelivery.distance > 0 ? `${selectedDelivery.distance.toFixed(1)} km` : 'Arrived'}
                          </p>
                          {selectedDelivery.distance > 0 && <p>ETA: {selectedDelivery.eta} minutes</p>}
                        </>
                      )}
                    </div>
                  </div>

                  {/* Animated marker */}
                  <div className="absolute bottom-4 right-4 w-4 h-4 bg-red-600 rounded-full animate-pulse"></div>
                </div>

                {/* Status Timeline */}
                <div className="mt-6">
                  <h3 className="font-semibold text-slate-900 mb-4">Delivery Status Timeline</h3>
                  <div className="space-y-3">
                    {[
                      { name: 'Order Received', icon: '📋', active: true },
                      { name: 'Preparing', icon: '👨‍🍳', active: true },
                      { name: 'Picked Up', icon: '📦', active: selectedDelivery.status !== 'pending' },
                      { name: 'In Transit', icon: '🚚', active: ['in-transit', 'near-delivery', 'delivered'].includes(selectedDelivery.status) },
                      { name: 'Delivered', icon: '✓', active: selectedDelivery.status === 'delivered' },
                    ].map((step, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                            step.active ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-600'
                          }`}
                        >
                          {step.icon}
                        </div>
                        <span className={step.active ? 'text-green-600 font-semibold' : 'text-slate-600'}>{step.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Contact Modal */}
        {showContactModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4">
              <h3 className="text-xl font-bold text-slate-900 mb-4">
                {contactType === 'call' ? '📞 Initiate Call' : '💬 Send Message'}
              </h3>
              <p className="text-slate-600 mb-4">
                {contactType === 'call'
                  ? `Call ${selectedDelivery?.agent}?`
                  : `Send message to ${selectedDelivery?.agent}?`}
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => handleContact(contactType)}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition"
                >
                  Confirm
                </button>
                <button
                  onClick={() => setShowContactModal(false)}
                  className="flex-1 bg-slate-400 hover:bg-slate-500 text-white px-4 py-2 rounded-lg font-medium transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LiveDeliveryMonitoring;
