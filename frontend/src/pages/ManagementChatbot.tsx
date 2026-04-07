import React, { useState } from 'react';
import { MessageCircle, Send, Plus, Trash2, Settings, Users, Clock, AlertCircle } from 'lucide-react';

interface Message {
  id: string;
  sender: 'user' | 'bot' | 'team';
  avatar?: string;
  name: string;
  message: string;
  timestamp: string;
  type: 'text' | 'command' | 'alert' | 'report';
}

interface ChatCommand {
  id: string;
  command: string;
  description: string;
  example: string;
}

const ManagementChatbot: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'bot',
      name: 'OrderHub AI',
      message: '👋 Hello! I\'m OrderHub AI Assistant. I\'m here to help you manage orders, inventory, and team communications. Try commands like:\n• "/status" - Get current orders status\n• "/inventory" - Check inventory levels\n• "/auto-order" - Place automatic orders\n• "/alerts" - View critical alerts',
      timestamp: '10:30 AM',
      type: 'text',
    },
    {
      id: '2',
      sender: 'user',
      avatar: '👨‍💼',
      name: 'You',
      message: '/status',
      timestamp: '10:31 AM',
      type: 'command',
    },
    {
      id: '3',
      sender: 'bot',
      name: 'OrderHub AI',
      message: '📊 **Current Orders Status**\n\n✅ Confirmed: 12 orders\n⏳ In Preparation: 8 orders\n🚚 Out for Delivery: 5 orders\n✓ Completed Today: 45 orders\n\nTotal Revenue: ₹28,500\nAvg Order Value: ₹425',
      timestamp: '10:31 AM',
      type: 'report',
    },
    {
      id: '4',
      sender: 'team',
      avatar: '👨‍🍳',
      name: 'Chef Marcus',
      message: 'How many orders in kitchen?',
      timestamp: '10:32 AM',
      type: 'text',
    },
    {
      id: '5',
      sender: 'bot',
      name: 'OrderHub AI',
      message: '🍳 **Kitchen Status**\n\nChef Marcus: 3 orders (Capacity: 5/5 used)\nChef Priya: 5 orders (Capacity: 5/5 - FULL)\nChef James: 2 orders (Capacity: 4/5 available)\n\n⚠️ Chef Priya is at full capacity! Consider delegating new orders to Chef James or collaborators.',
      timestamp: '10:32 AM',
      type: 'report',
    },
    {
      id: '6',
      sender: 'user',
      avatar: '👨‍💼',
      name: 'You',
      message: '/inventory low',
      timestamp: '10:33 AM',
      type: 'command',
    },
    {
      id: '7',
      sender: 'bot',
      name: 'OrderHub AI',
      message: '⚠️ **Low Stock Items**\n\n🔴 CRITICAL:\n• Chicken Breast: 25kg (Min: 30kg) - Order NOW\n• Tomato: 45kg (Min: 50kg) - Order soon\n\n🟡 WARNING:\n• Mozzarella: 35kg (Min: 40kg)\n\n✅ ACTION: Auto-orders placed for critical items! Suppliers notified.',
      timestamp: '10:33 AM',
      type: 'alert',
    },
  ]);

  const [inputValue, setInputValue] = useState('');
  const [showCommands, setShowCommands] = useState(false);

  const commands: ChatCommand[] = [
    {
      id: '1',
      command: '/status',
      description: 'Get current orders and kitchen status',
      example: '/status',
    },
    {
      id: '2',
      command: '/inventory',
      description: 'Check inventory levels',
      example: '/inventory low OR /inventory full',
    },
    {
      id: '3',
      command: '/alerts',
      description: 'View all critical alerts',
      example: '/alerts',
    },
    {
      id: '4',
      command: '/auto-order',
      description: 'Trigger auto-ordering system',
      example: '/auto-order OR /auto-order tomato 100',
    },
    {
      id: '5',
      command: '/forecast',
      description: 'Get AI predictions for next 7 days',
      example: '/forecast',
    },
    {
      id: '6',
      command: '/chef-status',
      description: 'Get chef availability and load',
      example: '/chef-status',
    },
    {
      id: '7',
      command: '/delivery-status',
      description: 'Check live delivery status',
      example: '/delivery-status',
    },
    {
      id: '8',
      command: '/revenue',
      description: 'Get daily revenue report',
      example: '/revenue',
    },
  ];

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Math.random().toString(),
      sender: 'user',
      avatar: '👨‍💼',
      name: 'You',
      message: inputValue,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: inputValue.startsWith('/') ? 'command' : 'text',
    };

    setMessages([...messages, userMessage]);
    setInputValue('');

    // Simulate bot response
    setTimeout(() => {
      let botResponse = '';
      const cmd = inputValue.toLowerCase().split(' ')[0];

      switch (cmd) {
        case '/status':
          botResponse = '📊 **Current Orders Status**\n\n✅ Confirmed: 13 orders\n⏳ In Preparation: 7 orders\n🚚 Out for Delivery: 6 orders\n✓ Completed Today: 46 orders\n\nTotal Revenue: ₹29,125\nAvg Order Value: ₹430';
          break;
        case '/forecast':
          botResponse = '🎯 **7-Day Forecast**\n\nNext 7 Days Prediction:\n→ Chicken: +25% demand\n→ Tomato: +18% demand\n→ Flour: +12% demand\n→ Mozzarella: Stable\n\n💡 Recommendation: Increase chicken orders by 40 units this week!';
          break;
        case '/alerts':
          botResponse = '🚨 **Critical Alerts**\n\n⚠️ Chicken Breast: Low stock (25kg, min 30kg)\n⚠️ Chef Priya: At capacity\n⚠️ Delivery agent: 2 orders pending assignment\n\n✅ All alerts being monitored!';
          break;
        case '/chef-status':
          botResponse = '👨‍🍳 **Chef Status**\n\nChef Marcus: Available (3/5 orders)\nChef Priya: BUSY (5/5 orders)\nChef James: Available (2/4 orders)\nChef Sofia: Available (1/4 orders)\n\n✅ 3 chefs available for new orders!';
          break;
        case '/revenue':
          botResponse = '💰 **Daily Revenue Report**\n\nToday\'s Revenue: ₹29,125\nAverage Order Value: ₹430\nTotal Orders: 67\nPlatform Commission: ₹2,331\n\n📈 +12% compared to yesterday!';
          break;
        default:
          botResponse = '🤖 I didn\'t understand that command. Try:\n• /status\n• /inventory\n• /alerts\n• /chef-status\n• /revenue\n• /forecast';
      }

      const botMessage: Message = {
        id: Math.random().toString(),
        sender: 'bot',
        name: 'OrderHub AI',
        message: botResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: cmd.startsWith('/') ? 'report' : 'text',
      };

      setMessages((prev) => [...prev, botMessage]);
    }, 800);
  };

  const handleQuickCommand = (command: string) => {
    setInputValue(command);
    setShowCommands(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 flex items-center gap-3">
            <MessageCircle className="w-10 h-10 text-blue-600" />
            Management Chatbot
          </h1>
          <p className="text-slate-600 mt-2">AI assistant for orders, inventory, and team communication</p>
        </div>

        {/* Main Chat Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chat Messages */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-lg flex flex-col h-96 overflow-hidden">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-xs ${msg.sender === 'user' ? 'order-2' : 'order-1'}`}>
                    {/* Avatar and Name */}
                    {msg.sender === 'user' && (
                      <div className="text-right mb-1">
                        <p className="text-xs font-semibold text-slate-700">{msg.name}</p>
                      </div>
                    )}
                    {msg.sender === 'bot' && (
                      <div className="mb-1">
                        <p className="text-xs font-semibold text-blue-600">{msg.name} 🤖</p>
                      </div>
                    )}
                    {msg.sender === 'team' && (
                      <div className="mb-1">
                        <p className="text-xs font-semibold text-orange-600">{msg.avatar} {msg.name}</p>
                      </div>
                    )}

                    {/* Message Bubble */}
                    <div
                      className={`px-4 py-3 rounded-lg text-sm whitespace-pre-wrap ${
                        msg.sender === 'user'
                          ? 'bg-blue-600 text-white'
                          : msg.type === 'alert'
                          ? 'bg-red-50 text-slate-900 border border-red-200'
                          : msg.type === 'report'
                          ? 'bg-blue-50 text-slate-900 border border-blue-200'
                          : 'bg-slate-100 text-slate-900'
                      }`}
                    >
                      {msg.message}
                    </div>
                    {msg.sender !== 'user' && (
                      <p className="text-xs text-slate-500 mt-1">{msg.timestamp}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Area */}
            <div className="border-t border-slate-200 p-4 bg-slate-50">
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Type command or message... (try /status, /alerts, /forecast)"
                    className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 text-sm"
                  />
                  <button
                    onClick={() => setShowCommands(!showCommands)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-500 hover:text-blue-600"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
                <button
                  onClick={handleSendMessage}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar - Quick Commands */}
          <div className="bg-white rounded-lg shadow-lg p-6 h-96 overflow-y-auto">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Quick Commands
            </h3>
            <div className="space-y-2">
              {commands.map((cmd) => (
                <button
                  key={cmd.id}
                  onClick={() => handleQuickCommand(cmd.command)}
                  className="w-full text-left p-3 rounded-lg border border-slate-200 hover:border-blue-500 hover:bg-blue-50 transition"
                >
                  <p className="font-semibold text-slate-900 text-sm">{cmd.command}</p>
                  <p className="text-xs text-slate-600 mt-1">{cmd.description}</p>
                </button>
              ))}
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-xs font-semibold text-blue-900 mb-2">💡 Pro Tips:</p>
              <ul className="text-xs text-blue-800 space-y-1">
                <li>• Start typing "/" to see all commands</li>
                <li>• Use natural language like "What's in stock?"</li>
                <li>• Get instant reports and alerts</li>
                <li>• Combine commands for quick analysis</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Analytics Dashboard */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <p className="text-slate-600 text-sm">Today's Orders</p>
            <p className="text-3xl font-bold text-green-600 mt-2">67</p>
            <p className="text-xs text-slate-600 mt-2">↑ 12% vs yesterday</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
            <p className="text-slate-600 text-sm">Revenue</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">₹29.1K</p>
            <p className="text-xs text-slate-600 mt-2">Avg: ₹430/order</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
            <p className="text-slate-600 text-sm">In Progress</p>
            <p className="text-3xl font-bold text-yellow-600 mt-2">13</p>
            <p className="text-xs text-slate-600 mt-2">Preparation & Delivery</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500">
            <p className="text-slate-600 text-sm">Alerts</p>
            <p className="text-3xl font-bold text-red-600 mt-2">3</p>
            <p className="text-xs text-slate-600 mt-2">Requires attention</p>
          </div>
        </div>

        {/* Chatbot Features */}
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 border border-blue-200">
          <h3 className="font-bold text-slate-900 mb-4">🤖 AI Assistant Capabilities</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-slate-700">
            <div>
              <p className="font-semibold text-slate-900">📊 Real-time Analytics</p>
              <p className="text-xs mt-1">Get instant insights about orders, revenue, and KPIs</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">🔮 Predictive Insights</p>
              <p className="text-xs mt-1">AI forecasts demand and alerts you for action</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">🚀 Automation</p>
              <p className="text-xs mt-1">Auto-suggest actions and execute commands</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">💬 Natural Language</p>
              <p className="text-xs mt-1">Understand context-aware conversational queries</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagementChatbot;
