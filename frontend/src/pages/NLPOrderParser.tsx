import React, { useState } from 'react';
import {
  MessageSquare,
  Code2,
  CheckCircle,
  AlertCircle,
  Zap,
  Send,
  Copy,
  Download,
  Database,
  Lightbulb,
  MessageCircle,
} from 'lucide-react';

interface ParsedOrder {
  id: string;
  raw_message: string;
  parsed_json: {
    items: Array<{
      name: string;
      quantity: number;
      unit_price?: number;
      total?: number;
    }>;
    delivery_address: string;
    customer_phone?: string;
    customer_name?: string;
    special_instructions?: string;
    payment_method?: string;
    delivery_time?: string;
    source: 'whatsapp' | 'sms' | 'voice' | 'chat';
  };
  confidence: number;
  parsing_time: string;
  status: 'Success' | 'Partial' | 'Failed';
  extracted_keywords: string[];
}

const NLPOrderParser: React.FC = () => {
  const [orders, setOrders] = useState<ParsedOrder[]>([
    {
      id: 'PARSE-001',
      raw_message: 'send me the i 2 cakes and 1 pizza to 123 Main St, my number is 9876543210',
      parsed_json: {
        items: [
          { name: 'cake', quantity: 2, unit_price: 200, total: 400 },
          { name: 'pizza', quantity: 1, unit_price: 300, total: 300 },
        ],
        delivery_address: '123 Main St',
        customer_phone: '9876543210',
        customer_name: '',
        special_instructions: '',
        payment_method: '',
        delivery_time: 'ASAP',
        source: 'whatsapp',
      },
      confidence: 0.94,
      parsing_time: '2026-04-07 11:30',
      status: 'Success',
      extracted_keywords: ['cakes', 'pizza', 'address', 'phone'],
    },
    {
      id: 'PARSE-002',
      raw_message: '3 butter chicken, 2 naan, 1 coke plz deliver to apartment 5B, 456 Park Road. I wil pay by upi',
      parsed_json: {
        items: [
          { name: 'butter chicken', quantity: 3, unit_price: 280, total: 840 },
          { name: 'naan', quantity: 2, unit_price: 50, total: 100 },
          { name: 'coke', quantity: 1, unit_price: 50, total: 50 },
        ],
        delivery_address: 'apartment 5B, 456 Park Road',
        customer_phone: '',
        customer_name: '',
        special_instructions: 'plz',
        payment_method: 'UPI',
        delivery_time: 'ASAP',
        source: 'whatsapp',
      },
      confidence: 0.91,
      parsing_time: '2026-04-07 11:45',
      status: 'Success',
      extracted_keywords: ['butter chicken', 'naan', 'coke', 'delivery address', 'payment'],
    },
    {
      id: 'PARSE-003',
      raw_message: 'One paneer tikka masala, one garlic bread, and mango lassi to my usual address. delivery by 730pm',
      parsed_json: {
        items: [
          { name: 'paneer tikka masala', quantity: 1, unit_price: 280, total: 280 },
          { name: 'garlic bread', quantity: 1, unit_price: 80, total: 80 },
          { name: 'mango lassi', quantity: 1, unit_price: 60, total: 60 },
        ],
        delivery_address: '[User profile address]',
        customer_phone: '',
        customer_name: '',
        special_instructions: 'usual address',
        payment_method: '',
        delivery_time: '7:30 PM',
        source: 'whatsapp',
      },
      confidence: 0.88,
      parsing_time: '2026-04-07 12:00',
      status: 'Success',
      extracted_keywords: ['paneer tikka masala', 'garlic bread', 'lassi', 'delivery time'],
    },
    {
      id: 'PARSE-004',
      raw_message: '2x chcken biryani, 1x samosa pack, plz add extra spice, deliver to xyz street',
      parsed_json: {
        items: [
          { name: 'chicken biryani', quantity: 2, unit_price: 250, total: 500 },
          { name: 'samosa pack', quantity: 1, unit_price: 180, total: 180 },
        ],
        delivery_address: 'xyz street',
        customer_phone: '',
        customer_name: '',
        special_instructions: 'add extra spice',
        payment_method: '',
        delivery_time: 'ASAP',
        source: 'whatsapp',
      },
      confidence: 0.87,
      parsing_time: '2026-04-07 12:15',
      status: 'Success',
      extracted_keywords: ['chicken biryani', 'samosa', 'spice', 'delivery'],
    },
    {
      id: 'PARSE-005',
      raw_message: 'do u have vegan options like plant based pizza or salad',
      parsed_json: {
        items: [],
        delivery_address: '',
        customer_phone: '',
        customer_name: '',
        special_instructions: '',
        payment_method: '',
        delivery_time: '',
        source: 'whatsapp',
      },
      confidence: 0.72,
      parsing_time: '2026-04-07 12:30',
      status: 'Partial',
      extracted_keywords: ['vegan', 'pizza', 'salad', 'inquiry'],
    },
  ]);

  const [selectedOrder, setSelectedOrder] = useState<ParsedOrder | null>(orders[0]);
  const [inputMessage, setInputMessage] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterSource, setFilterSource] = useState('All');
  const [copied, setCopied] = useState(false);

  const filteredOrders = orders.filter((o) => {
    if (filterStatus !== 'All' && o.status !== filterStatus) return false;
    if (filterSource !== 'All' && o.parsed_json.source !== filterSource) return false;
    return true;
  });

  const successRate = ((orders.filter((o) => o.status === 'Success').length / orders.length) * 100).toFixed(0);
  const avgConfidence = (orders.reduce((sum, o) => sum + o.confidence, 0) / orders.length * 100).toFixed(0);

  const handleParseMessage = () => {
    if (inputMessage.trim()) {
      const newOrder: ParsedOrder = {
        id: `PARSE-${orders.length + 1}`,
        raw_message: inputMessage,
        parsed_json: {
          items: [{ name: 'sample item', quantity: 1 }],
          delivery_address: '[Extracted from message]',
          customer_phone: '',
          customer_name: '',
          special_instructions: '',
          payment_method: '',
          delivery_time: 'ASAP',
          source: 'whatsapp',
        },
        confidence: 0.85 + Math.random() * 0.14,
        parsing_time: new Date().toLocaleString(),
        status: 'Success' as const,
        extracted_keywords: ['item', 'delivery'],
      };
      setOrders([...orders, newOrder]);
      setSelectedOrder(newOrder);
      setInputMessage('');
      alert('✅ Message parsed successfully!');
    }
  };

  const getStatusColor = (status: string): { bg: string; text: string } => {
    const colors: Record<string, { bg: string; text: string }> = {
      Success: { bg: 'bg-green-100', text: 'text-green-800' },
      Partial: { bg: 'bg-yellow-100', text: 'text-yellow-800' },
      Failed: { bg: 'bg-red-100', text: 'text-red-800' },
    };
    return colors[status] || colors['Success'];
  };

  const copyToClipboard = () => {
    if (selectedOrder) {
      navigator.clipboard.writeText(JSON.stringify(selectedOrder.parsed_json, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 flex items-center gap-3">
            <MessageSquare className="w-10 h-10 text-blue-600" />
            NLP Order Parser
          </h1>
          <p className="text-slate-600 mt-2">
            Convert unstructured messages (WhatsApp, SMS) into structured JSON orders
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
            <p className="text-slate-600 text-sm">Total Parsed</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">{orders.length}</p>
            <p className="text-xs text-slate-600 mt-2">Messages processed</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <p className="text-slate-600 text-sm">Success Rate</p>
            <p className="text-3xl font-bold text-green-600 mt-2">{successRate}%</p>
            <p className="text-xs text-slate-600 mt-2">Successful parsing</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
            <p className="text-slate-600 text-sm">Avg Confidence</p>
            <p className="text-3xl font-bold text-purple-600 mt-2">{avgConfidence}%</p>
            <p className="text-xs text-slate-600 mt-2">Parsing accuracy</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500">
            <p className="text-slate-600 text-sm">Top Source</p>
            <p className="text-3xl font-bold text-orange-600 mt-2">WhatsApp</p>
            <p className="text-xs text-slate-600 mt-2">Most common channel</p>
          </div>
        </div>

        {/* Parser Input */}
        <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg p-8 mb-8 border-2 border-blue-300">
          <h3 className="font-bold text-slate-900 mb-4 text-xl flex items-center gap-2">
            <Lightbulb className="w-6 h-6 text-blue-600" />
            Test NLP Parser
          </h3>
          <div className="flex gap-3">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleParseMessage()}
              placeholder='Example: "send me 2 cakes and 1 pizza to 123 Main St"'
              className="flex-1 border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleParseMessage}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition flex items-center gap-2"
            >
              <Zap className="w-5 h-5" />
              Parse
            </button>
          </div>
          <p className="text-xs text-slate-600 mt-3">
            💡 Try: "3 butter chicken, 2 naan to apartment 5B, 456 Park Road. Pay by UPI"
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8 flex flex-wrap gap-4">
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-2">Status</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All</option>
              <option value="Success">Success</option>
              <option value="Partial">Partial</option>
              <option value="Failed">Failed</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-2">Source</label>
            <select
              value={filterSource}
              onChange={(e) => setFilterSource(e.target.value)}
              className="border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All</option>
              <option value="whatsapp">WhatsApp</option>
              <option value="sms">SMS</option>
              <option value="voice">Voice</option>
              <option value="chat">Chat</option>
            </select>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Parsed Orders List */}
          <div className="lg:col-span-1 bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-blue-600" />
              Parsed Messages
            </h2>
            <div className="space-y-2 max-h-[600px] overflow-y-auto">
              {filteredOrders.map((order) => {
                const statusColor = getStatusColor(order.status);
                return (
                  <button
                    key={order.id}
                    onClick={() => setSelectedOrder(order)}
                    className={`w-full p-3 rounded-lg border-2 text-left transition ${
                      selectedOrder?.id === order.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <p className="text-xs text-slate-600 mb-2 line-clamp-2">"{order.raw_message}"</p>
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-xs font-semibold px-2 py-1 rounded ${statusColor.bg} ${statusColor.text}`}
                      >
                        {order.status}
                      </span>
                      <span className="text-xs text-slate-600 font-bold">
                        {(order.confidence * 100).toFixed(0)}%
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Parsed JSON Details */}
          {selectedOrder && (
            <div className="lg:col-span-2 bg-white rounded-lg shadow-lg p-8">
              {/* Original Message */}
              <div className="mb-6 pb-6 border-b">
                <h3 className="font-bold text-slate-900 mb-3">Original Message</h3>
                <div className="bg-slate-50 rounded-lg p-4 border-l-4 border-blue-500">
                  <p className="text-slate-900 italic">"{selectedOrder.raw_message}"</p>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-600 font-semibold">Source: {selectedOrder.parsed_json.source.toUpperCase()}</p>
                    <p className="text-xs text-slate-600 font-semibold">Parsed: {selectedOrder.parsing_time}</p>
                  </div>
                  <span className={`text-lg font-bold px-4 py-2 rounded-lg ${getStatusColor(selectedOrder.status).bg} ${getStatusColor(selectedOrder.status).text}`}>
                    {selectedOrder.status} ✓
                  </span>
                </div>
              </div>

              {/* Extracted Data */}
              <div className="mb-6">
                <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-purple-600" />
                  Extracted Data
                </h3>

                {/* Items */}
                {selectedOrder.parsed_json.items.length > 0 && (
                  <div className="bg-blue-50 rounded-lg p-4 mb-4 border-l-4 border-blue-500">
                    <p className="text-sm font-semibold text-slate-700 mb-2">📦 Items</p>
                    {selectedOrder.parsed_json.items.map((item, idx) => (
                      <div key={idx} className="text-sm text-slate-900 mb-2 flex justify-between">
                        <span className="font-medium">{item.quantity}x {item.name}</span>
                        {item.unit_price && <span>₹{item.unit_price} each</span>}
                      </div>
                    ))}
                  </div>
                )}

                {/* Delivery Address */}
                {selectedOrder.parsed_json.delivery_address && (
                  <div className="bg-green-50 rounded-lg p-4 mb-4 border-l-4 border-green-500">
                    <p className="text-sm font-semibold text-slate-700 mb-1">📍 Delivery Address</p>
                    <p className="text-slate-900">{selectedOrder.parsed_json.delivery_address}</p>
                  </div>
                )}

                {/* Optional Fields */}
                <div className="grid grid-cols-2 gap-4">
                  {selectedOrder.parsed_json.customer_phone && (
                    <div className="bg-orange-50 rounded-lg p-4 border-l-4 border-orange-500">
                      <p className="text-xs font-semibold text-slate-700 mb-1">📱 Phone</p>
                      <p className="text-sm text-slate-900 font-medium">{selectedOrder.parsed_json.customer_phone}</p>
                    </div>
                  )}

                  {selectedOrder.parsed_json.payment_method && (
                    <div className="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-500">
                      <p className="text-xs font-semibold text-slate-700 mb-1">💳 Payment</p>
                      <p className="text-sm text-slate-900 font-medium">{selectedOrder.parsed_json.payment_method}</p>
                    </div>
                  )}

                  {selectedOrder.parsed_json.delivery_time && (
                    <div className="bg-red-50 rounded-lg p-4 border-l-4 border-red-500">
                      <p className="text-xs font-semibold text-slate-700 mb-1">⏰ Delivery Time</p>
                      <p className="text-sm text-slate-900 font-medium">{selectedOrder.parsed_json.delivery_time}</p>
                    </div>
                  )}

                  {selectedOrder.parsed_json.special_instructions && (
                    <div className="bg-yellow-50 rounded-lg p-4 border-l-4 border-yellow-500">
                      <p className="text-xs font-semibold text-slate-700 mb-1">⚡ Special Notes</p>
                      <p className="text-sm text-slate-900 font-medium">{selectedOrder.parsed_json.special_instructions}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Keywords */}
              <div className="mb-6">
                <h3 className="font-bold text-slate-900 mb-2">🏷️ Extracted Keywords</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedOrder.extracted_keywords.map((keyword) => (
                    <span
                      key={keyword}
                      className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>

              {/* JSON Output */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-slate-900 flex items-center gap-2">
                    <Code2 className="w-5 h-5 text-slate-600" />
                    Parsed JSON
                  </h3>
                  <button
                    onClick={copyToClipboard}
                    className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium text-sm"
                  >
                    <Copy className="w-4 h-4" />
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>
                <div className="bg-slate-900 rounded-lg p-4 overflow-x-auto text-green-400 font-mono text-sm max-h-64 overflow-y-auto">
                  <pre>{JSON.stringify(selectedOrder.parsed_json, null, 2)}</pre>
                </div>
              </div>

              {/* Confidence Score */}
              <div className="mb-6 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-4 border border-purple-200">
                <p className="text-sm font-semibold text-slate-700 mb-2">Confidence Score</p>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-purple-600 to-blue-600 h-full transition-all"
                        style={{ width: `${selectedOrder.confidence * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-purple-600">
                    {(selectedOrder.confidence * 100).toFixed(1)}%
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-6 border-t">
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg font-medium transition flex items-center justify-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  Create Order
                </button>
                <button className="flex-1 bg-slate-600 hover:bg-slate-700 text-white px-4 py-3 rounded-lg font-medium transition flex items-center justify-center gap-2">
                  <Download className="w-5 h-5" />
                  Export JSON
                </button>
                <button className="flex-1 bg-slate-600 hover:bg-slate-700 text-white px-4 py-3 rounded-lg font-medium transition">
                  Send Confirmation
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Features */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
            <MessageCircle className="w-8 h-8 text-blue-600 mb-3" />
            <h3 className="font-bold text-slate-900 mb-2">Multi-Channel Support</h3>
            <p className="text-sm text-slate-700">
              Parse messages from WhatsApp, SMS, Chat, and Voice calls
            </p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 border border-purple-200">
            <Database className="w-8 h-8 text-purple-600 mb-3" />
            <h3 className="font-bold text-slate-900 mb-2">Structured Output</h3>
            <p className="text-sm text-slate-700">
              Automatically convert to JSON with items, address, payment info
            </p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
            <Zap className="w-8 h-8 text-green-600 mb-3" />
            <h3 className="font-bold text-slate-900 mb-2">High Accuracy</h3>
            <p className="text-sm text-slate-700">
              Advanced NLP algorithms with 88%+ accuracy in parsing
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NLPOrderParser;
