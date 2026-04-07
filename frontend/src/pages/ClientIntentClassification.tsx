import React, { useState } from 'react';
import {
  Brain,
  MessageSquare,
  Zap,
  TrendingUp,
  Target,
  Send,
  BarChart3,
  CheckCircle,
  AlertCircle,
  Lightbulb,
} from 'lucide-react';

interface ClientMessage {
  id: string;
  customer: string;
  message: string;
  timestamp: string;
  intent: 'Order' | 'Complaint' | 'Inquiry' | 'Suggestion' | 'Payment' | 'Delivery' | 'Other';
  confidence: number;
  category: string;
  action: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'New' | 'Processed' | 'Resolved';
}

const ClientIntentClassification: React.FC = () => {
  const [messages, setMessages] = useState<ClientMessage[]>([
    {
      id: 'MSG-001',
      customer: 'Raj Kumar',
      message: 'I would like to order butter chicken with naan, please deliver by 7 PM',
      timestamp: '2026-04-07 11:30',
      intent: 'Order',
      confidence: 0.98,
      category: 'Food Order',
      action: 'Create new order',
      priority: 'High',
      status: 'Processed',
    },
    {
      id: 'MSG-002',
      customer: 'Priya Singh',
      message:
        'The pasta I ordered yesterday was cold and not properly cooked. I am very disappointed!',
      timestamp: '2026-04-07 11:45',
      intent: 'Complaint',
      confidence: 0.96,
      category: 'Quality Issue',
      action: 'Escalate to management',
      priority: 'High',
      status: 'Processed',
    },
    {
      id: 'MSG-003',
      customer: 'Amit Patel',
      message: 'Do you have vegan options on your menu? What are the prices?',
      timestamp: '2026-04-07 12:00',
      intent: 'Inquiry',
      confidence: 0.94,
      category: 'Menu Information',
      action: 'Send menu details',
      priority: 'Medium',
      status: 'New',
    },
    {
      id: 'MSG-004',
      customer: 'Neha Sharma',
      message: 'I think you should add more Indian fusion dishes. They would be amazing!',
      timestamp: '2026-04-07 12:15',
      intent: 'Suggestion',
      confidence: 0.89,
      category: 'Menu Suggestion',
      action: 'Send to chef for review',
      priority: 'Low',
      status: 'New',
    },
    {
      id: 'MSG-005',
      customer: 'Vikram Rao',
      message: "I haven't received my order yet. It's been 45 minutes since I placed it",
      timestamp: '2026-04-07 12:30',
      intent: 'Delivery',
      confidence: 0.92,
      category: 'Delivery Issue',
      action: 'Track order & follow up',
      priority: 'High',
      status: 'New',
    },
    {
      id: 'MSG-006',
      customer: 'Sarah Chen',
      message:
        'Your restaurant has excellent service! The team is very friendly and food quality is great.',
      timestamp: '2026-04-07 12:45',
      intent: 'Other',
      confidence: 0.91,
      category: 'Positive Feedback',
      action: 'Thank customer',
      priority: 'Low',
      status: 'Resolved',
    },
    {
      id: 'MSG-007',
      customer: 'Anuj Kumar',
      message: 'Can I pay my bill through wallet? I have a 20% coupon code',
      timestamp: '2026-04-07 13:00',
      intent: 'Payment',
      confidence: 0.95,
      category: 'Payment Query',
      action: 'Apply coupon & process payment',
      priority: 'Medium',
      status: 'New',
    },
    {
      id: 'MSG-008',
      customer: 'Lisa Wang',
      message: 'Book a table for 4 people at 7:30 PM on Friday please',
      timestamp: '2026-04-07 13:15',
      intent: 'Order',
      confidence: 0.97,
      category: 'Reservation',
      action: 'Mark table reservation',
      priority: 'High',
      status: 'New',
    },
  ]);

  const [selectedMessage, setSelectedMessage] = useState<ClientMessage | null>(messages[0]);
  const [filterIntent, setFilterIntent] = useState<string>('All');
  const [filterPriority, setFilterPriority] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [newMessage, setNewMessage] = useState('');

  const intents = ['All', ...new Set(messages.map((m) => m.intent))];
  const priorities = ['All', 'High', 'Medium', 'Low'];
  const statuses = ['All', 'New', 'Processed', 'Resolved'];

  let filteredMessages = messages;

  if (filterIntent !== 'All') {
    filteredMessages = filteredMessages.filter((m) => m.intent === filterIntent);
  }
  if (filterPriority !== 'All') {
    filteredMessages = filteredMessages.filter((m) => m.priority === filterPriority);
  }
  if (filterStatus !== 'All') {
    filteredMessages = filteredMessages.filter((m) => m.status === filterStatus);
  }

  const intentBreakdown = messages.reduce(
    (acc, msg) => {
      acc[msg.intent] = (acc[msg.intent] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  const highPriorityCount = messages.filter((m) => m.priority === 'High' && m.status === 'New')
    .length;
  const avgConfidence =
    messages.reduce((sum, m) => sum + m.confidence, 0) / messages.length;

  const getIntentColor = (
    intent: string
  ): {
    bg: string;
    text: string;
    icon: React.ReactNode;
  } => {
    const colors: Record<
      string,
      { bg: string; text: string; icon: React.ReactNode }
    > = {
      Order: { bg: 'bg-blue-100', text: 'text-blue-800', icon: '🛍️' },
      Complaint: { bg: 'bg-red-100', text: 'text-red-800', icon: '⚠️' },
      Inquiry: { bg: 'bg-yellow-100', text: 'text-yellow-800', icon: '❓' },
      Suggestion: { bg: 'bg-purple-100', text: 'text-purple-800', icon: '💡' },
      Payment: { bg: 'bg-green-100', text: 'text-green-800', icon: '💳' },
      Delivery: { bg: 'bg-orange-100', text: 'text-orange-800', icon: '🚚' },
      Other: { bg: 'bg-slate-100', text: 'text-slate-800', icon: '📋' },
    };
    return colors[intent] || colors['Other'];
  };

  const getPriorityColor = (
    priority: string
  ): { bg: string; text: string } => {
    const colors: Record<string, { bg: string; text: string }> = {
      High: { bg: 'bg-red-100', text: 'text-red-800' },
      Medium: { bg: 'bg-yellow-100', text: 'text-yellow-800' },
      Low: { bg: 'bg-green-100', text: 'text-green-800' },
    };
    return colors[priority] || colors['Low'];
  };

  const handleAnalyzeMessage = () => {
    if (newMessage.trim()) {
      // Simulated AI classification
      const newMsg: ClientMessage = {
        id: `MSG-${messages.length + 1}`,
        customer: 'New Customer',
        message: newMessage,
        timestamp: new Date().toLocaleString(),
        intent: 'Order',
        confidence: 0.85 + Math.random() * 0.14,
        category: 'Customer Message',
        action: 'Process automatically',
        priority: 'Medium',
        status: 'New',
      };
      setMessages([...messages, newMsg]);
      setNewMessage('');
      alert('✅ Message analyzed and classified!');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 flex items-center gap-3">
            <Brain className="w-10 h-10 text-purple-600" />
            Client Intent Classification
          </h1>
          <p className="text-slate-600 mt-2">
            AI-powered NLP system to understand customer needs and automate responses
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
            <p className="text-slate-600 text-sm">Total Messages</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">{messages.length}</p>
            <p className="text-xs text-slate-600 mt-2">Analyzed today</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500">
            <p className="text-slate-600 text-sm">High Priority</p>
            <p className="text-3xl font-bold text-red-600 mt-2">{highPriorityCount}</p>
            <p className="text-xs text-slate-600 mt-2">Needs immediate action</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
            <p className="text-slate-600 text-sm">AI Confidence</p>
            <p className="text-3xl font-bold text-purple-600 mt-2">
              {(avgConfidence * 100).toFixed(0)}%
            </p>
            <p className="text-xs text-slate-600 mt-2">Average accuracy</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <p className="text-slate-600 text-sm">Automation Rate</p>
            <p className="text-3xl font-bold text-green-600 mt-2">
              {(
                (messages.filter((m) => m.status === 'Processed').length /
                  messages.length) *
                100
              ).toFixed(0)}
              %
            </p>
            <p className="text-xs text-slate-600 mt-2">Auto-resolved</p>
          </div>
        </div>

        {/* Message Input */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8 border-t-4 border-purple-500">
          <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-purple-600" />
            Test Message Classification
          </h3>
          <div className="flex gap-3">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAnalyzeMessage()}
              placeholder="Enter a customer message to classify..."
              className="flex-1 border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button
              onClick={handleAnalyzeMessage}
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition flex items-center gap-2"
            >
              <Zap className="w-5 h-5" />
              Analyze
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-wrap gap-4">
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-2">Intent</label>
            <select
              value={filterIntent}
              onChange={(e) => setFilterIntent(e.target.value)}
              className="border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              {intents.map((intent) => (
                <option key={intent} value={intent}>
                  {intent}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-2">Priority</label>
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              {priorities.map((priority) => (
                <option key={priority} value={priority}>
                  {priority}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-2">Status</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Messages List */}
          <div className="lg:col-span-1 bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-blue-600" />
              Messages
            </h2>
            <div className="space-y-2 max-h-[600px] overflow-y-auto">
              {filteredMessages.map((msg) => {
                const intentColor = getIntentColor(msg.intent);
                const priorityColor = getPriorityColor(msg.priority);
                return (
                  <button
                    key={msg.id}
                    onClick={() => setSelectedMessage(msg)}
                    className={`w-full p-3 rounded-lg border-2 text-left transition ${
                      selectedMessage?.id === msg.id
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <p className="font-semibold text-slate-900 text-sm">{msg.customer}</p>
                      <div className="flex gap-1">
                        <span className={`text-xs font-semibold px-2 py-1 rounded ${priorityColor.bg} ${priorityColor.text}`}>
                          {msg.priority}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 line-clamp-2 mb-2">"{msg.message}"</p>
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-semibold px-2 py-1 rounded ${intentColor.bg} ${intentColor.text}`}>
                        {msg.intent}
                      </span>
                      <span className="text-xs text-slate-500">{msg.timestamp}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Message Detail & Analysis */}
          {selectedMessage && (
            <div className="lg:col-span-2 bg-white rounded-lg shadow-lg p-8">
              {/* Customer Info */}
              <div className="mb-6 pb-6 border-b">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">
                      {selectedMessage.customer}
                    </h2>
                    <p className="text-slate-600 text-sm mt-1">{selectedMessage.timestamp}</p>
                  </div>
                  <span
                    className={`px-4 py-2 rounded-lg text-sm font-semibold ${getPriorityColor(
                      selectedMessage.priority
                    ).bg} ${getPriorityColor(selectedMessage.priority).text}`}
                  >
                    {selectedMessage.priority} Priority
                  </span>
                </div>
              </div>

              {/* Original Message */}
              <div className="mb-6">
                <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-blue-600" />
                  Customer Message
                </h3>
                <div className="bg-slate-50 rounded-lg p-4 border-l-4 border-blue-500">
                  <p className="text-slate-900 leading-relaxed">"{selectedMessage.message}"</p>
                </div>
              </div>

              {/* AI Classification */}
              <div className="mb-6">
                <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <Brain className="w-5 h-5 text-purple-600" />
                  AI Classification Result
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 border border-purple-200">
                    <p className="text-xs text-slate-600 font-semibold mb-1">DETECTED INTENT</p>
                    <p className="text-2xl font-bold text-purple-600">
                      {getIntentColor(selectedMessage.intent).icon} {selectedMessage.intent}
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
                    <p className="text-xs text-slate-600 font-semibold mb-1">CONFIDENCE SCORE</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {(selectedMessage.confidence * 100).toFixed(1)}%
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
                    <p className="text-xs text-slate-600 font-semibold mb-1">CATEGORY</p>
                    <p className="text-lg font-bold text-green-600">{selectedMessage.category}</p>
                  </div>
                  <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4 border border-orange-200">
                    <p className="text-xs text-slate-600 font-semibold mb-1">STATUS</p>
                    <p className="text-lg font-bold text-orange-600">{selectedMessage.status}</p>
                  </div>
                </div>
              </div>

              {/* Recommended Action */}
              <div className="mb-6 bg-yellow-50 rounded-lg p-4 border-l-4 border-yellow-500">
                <h3 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <Target className="w-5 h-5 text-yellow-600" />
                  Recommended Action
                </h3>
                <p className="text-slate-900 font-semibold">{selectedMessage.action}</p>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-6 border-t">
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg font-medium transition flex items-center justify-center gap-2">
                  <Send className="w-5 h-5" />
                  Send Response
                </button>
                <button className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg font-medium transition">
                  Mark as Resolved
                </button>
                <button className="flex-1 bg-slate-600 hover:bg-slate-700 text-white px-4 py-3 rounded-lg font-medium transition">
                  Escalate
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Intent Breakdown Chart */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            Intent Distribution
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {Object.entries(intentBreakdown)
              .sort((a, b) => b[1] - a[1])
              .map(([intent, count]) => {
                const color = getIntentColor(intent);
                return (
                  <div
                    key={intent}
                    className={`${color.bg} rounded-lg p-4 text-center border-2 border-transparent hover:border-slate-300 transition`}
                  >
                    <p className="text-2xl mb-1">{color.icon}</p>
                    <p className={`font-bold text-lg ${color.text}`}>{count}</p>
                    <p className="text-xs text-slate-600 mt-1">{intent}</p>
                  </div>
                );
              })}
          </div>
        </div>

        {/* NLP Features */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
            <Brain className="w-8 h-8 text-blue-600 mb-3" />
            <h3 className="font-bold text-slate-900 mb-2">NLP Analysis</h3>
            <p className="text-sm text-slate-700">
              Multi-language support with sentiment and entity extraction
            </p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 border border-purple-200">
            <Zap className="w-8 h-8 text-purple-600 mb-3" />
            <h3 className="font-bold text-slate-900 mb-2">Auto-Response</h3>
            <p className="text-sm text-slate-700">
              Automatically generates responses based on intent and category
            </p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
            <TrendingUp className="w-8 h-8 text-green-600 mb-3" />
            <h3 className="font-bold text-slate-900 mb-2">Learning System</h3>
            <p className="text-sm text-slate-700">
              System learns from feedback to improve accuracy over time
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientIntentClassification;
