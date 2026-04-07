import React, { useState } from 'react';
import {
  Mic,
  Volume2,
  CheckCircle,
  AlertCircle,
  Clock,
  Phone,
  ZoomIn,
  Zap,
  Download,
  Send,
  Play,
  Square,
} from 'lucide-react';

interface CallAnalysis {
  id: string;
  callId: string;
  customerName: string;
  phoneNumber: string;
  duration: string;
  recordingUrl?: string;
  transcription: string;
  integratedOrder?: {
    items: Array<{ name: string; quantity: number; price: number }>;
    totalAmount: number;
    deliveryAddress: string;
    paymentMethod: string;
  };
  sentiment: 'Positive' | 'Negative' | 'Neutral';
  classification: 'Order' | 'Complaint' | 'Inquiry' | 'Feedback' | 'Other';
  confidence: number;
  timestamp: string;
  status: 'Recorded' | 'Transcribed' | 'Processed' | 'OrderCreated';
}

const SpeechToTextClassification: React.FC = () => {
  const [calls, setCalls] = useState<CallAnalysis[]>([
    {
      id: 'CALL-001',
      callId: 'CALL-2026-04-07-001',
      customerName: 'Raj Kumar',
      phoneNumber: '+91-98765-43210',
      duration: '2m 45s',
      transcription:
        'Hi, I\'d like to order 2 butter chicken meals with naan, 1 paneer tikka masala, and 3 waters. Can you deliver to 456 Oak Street, Apartment 5B? I\'ll pay via UPI.',
      integratedOrder: {
        items: [
          { name: 'Butter Chicken Meal', quantity: 2, price: 280 },
          { name: 'Naan', quantity: 1, price: 50 },
          { name: 'Paneer Tikka Masala', quantity: 1, price: 280 },
          { name: 'Water', quantity: 3, price: 20 },
        ],
        totalAmount: 910,
        deliveryAddress: '456 Oak Street, Apartment 5B',
        paymentMethod: 'UPI',
      },
      sentiment: 'Positive',
      classification: 'Order',
      confidence: 0.96,
      timestamp: '2026-04-07 11:30',
      status: 'OrderCreated',
    },
    {
      id: 'CALL-002',
      callId: 'CALL-2026-04-07-002',
      customerName: 'Priya Singh',
      phoneNumber: '+91-98765-54321',
      duration: '3m 12s',
      transcription:
        'I\'m very disappointed with the pasta order I received yesterday. It was cold and not fresh. I want a refund or replacement immediately!',
      sentiment: 'Negative',
      classification: 'Complaint',
      confidence: 0.98,
      timestamp: '2026-04-07 11:45',
      status: 'Processed',
    },
    {
      id: 'CALL-003',
      callId: 'CALL-2026-04-07-003',
      customerName: 'Amit Patel',
      phoneNumber: '+91-98765-65432',
      duration: '1m 30s',
      transcription:
        'Do you have any vegan options available? What are your delivery charges to downtown area?',
      sentiment: 'Neutral',
      classification: 'Inquiry',
      confidence: 0.92,
      timestamp: '2026-04-07 12:00',
      status: 'Transcribed',
    },
    {
      id: 'CALL-004',
      callId: 'CALL-2026-04-07-004',
      customerName: 'Neha Sharma',
      phoneNumber: '+91-98765-76543',
      duration: '2m 05s',
      transcription:
        'Your food is absolutely delicious! I really enjoyed the biryani and the service was excellent. Keep up the amazing work!',
      sentiment: 'Positive',
      classification: 'Feedback',
      confidence: 0.95,
      timestamp: '2026-04-07 12:15',
      status: 'Processed',
    },
    {
      id: 'CALL-005',
      callId: 'CALL-2026-04-07-005',
      customerName: 'Vikram Rao',
      phoneNumber: '+91-98765-87654',
      duration: '4m 33s',
      transcription:
        'I want to place an order for my office meeting today. I need 10 chicken tandoori, 5 vegetable samosas, 3 garlic naan, and 2 large colas. Please deliver by 1 PM to the tech park building, room 302. We can pay by card.',
      integratedOrder: {
        items: [
          { name: 'Chicken Tandoori', quantity: 10, price: 150 },
          { name: 'Vegetable Samosa', quantity: 5, price: 40 },
          { name: 'Garlic Naan', quantity: 3, price: 50 },
          { name: 'Cola Large', quantity: 2, price: 80 },
        ],
        totalAmount: 2400,
        deliveryAddress: 'Tech Park Building, Room 302',
        paymentMethod: 'Card',
      },
      sentiment: 'Positive',
      classification: 'Order',
      confidence: 0.97,
      timestamp: '2026-04-07 12:30',
      status: 'OrderCreated',
    },
  ]);

  const [selectedCall, setSelectedCall] = useState<CallAnalysis | null>(calls[0]);
  const [filterClassification, setFilterClassification] = useState('All');
  const [filterSentiment, setFilterSentiment] = useState('All');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);

  const classifications = ['All', 'Order', 'Complaint', 'Inquiry', 'Feedback', 'Other'];
  const sentiments = ['All', 'Positive', 'Negative', 'Neutral'];

  let filteredCalls = calls;

  if (filterClassification !== 'All') {
    filteredCalls = filteredCalls.filter((c) => c.classification === filterClassification);
  }
  if (filterSentiment !== 'All') {
    filteredCalls = filteredCalls.filter((c) => c.sentiment === filterSentiment);
  }

  const ordersCreated = calls.filter((c) => c.status === 'OrderCreated').length;
  const complaintsCalls = calls.filter((c) => c.classification === 'Complaint').length;
  const avgConfidence =
    calls.reduce((sum, c) => sum + c.confidence, 0) / calls.length;

  const handleRecordCall = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setRecordingTime(0);
      alert(
        '🎤 Recording started... (Simulated)\n\nAfter you speak, click Stop to process the voice.'
      );
    } else {
      alert(
        '✅ Recording completed and sent to AI for transcription and classification!'
      );
    }
  };

  const getSentimentColor = (sentiment: string): { bg: string; text: string } => {
    const colors: Record<string, { bg: string; text: string }> = {
      Positive: { bg: 'bg-green-100', text: 'text-green-800' },
      Negative: { bg: 'bg-red-100', text: 'text-red-800' },
      Neutral: { bg: 'bg-slate-100', text: 'text-slate-800' },
    };
    return colors[sentiment] || colors['Neutral'];
  };

  const getClassificationColor = (classification: string): { bg: string; text: string } => {
    const colors: Record<string, { bg: string; text: string }> = {
      Order: { bg: 'bg-blue-100', text: 'text-blue-800' },
      Complaint: { bg: 'bg-red-100', text: 'text-red-800' },
      Inquiry: { bg: 'bg-yellow-100', text: 'text-yellow-800' },
      Feedback: { bg: 'bg-green-100', text: 'text-green-800' },
      Other: { bg: 'bg-slate-100', text: 'text-slate-800' },
    };
    return colors[classification] || colors['Other'];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 flex items-center gap-3">
            <Mic className="w-10 h-10 text-blue-600" />
            Speech-to-Text & Call Classification
          </h1>
          <p className="text-slate-600 mt-2">
            AI-powered voice call processing, transcription & order extraction
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
            <p className="text-slate-600 text-sm">Total Calls</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">{calls.length}</p>
            <p className="text-xs text-slate-600 mt-2">Processed today</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <p className="text-slate-600 text-sm">Orders Created</p>
            <p className="text-3xl font-bold text-green-600 mt-2">{ordersCreated}</p>
            <p className="text-xs text-slate-600 mt-2">Auto-converted from calls</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500">
            <p className="text-slate-600 text-sm">Complaints</p>
            <p className="text-3xl font-bold text-red-600 mt-2">{complaintsCalls}</p>
            <p className="text-xs text-slate-600 mt-2">Need attention</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
            <p className="text-slate-600 text-sm">Accuracy</p>
            <p className="text-3xl font-bold text-purple-600 mt-2">
              {(avgConfidence * 100).toFixed(0)}%
            </p>
            <p className="text-xs text-slate-600 mt-2">AI confidence</p>
          </div>
        </div>

        {/* Record Call Section */}
        <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg p-8 mb-8 border-2 border-blue-300">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 mb-2 text-xl flex items-center gap-2">
                <Phone className="w-6 h-6 text-blue-600" />
                Record Call
              </h3>
              <p className="text-slate-700">
                {isRecording
                  ? `Recording for ${recordingTime} seconds...`
                  : 'Click to start recording a new call'}
              </p>
            </div>
            <button
              onClick={handleRecordCall}
              className={`px-8 py-4 rounded-lg font-bold text-white text-lg transition flex items-center gap-2 ${
                isRecording
                  ? 'bg-red-600 hover:bg-red-700 animate-pulse'
                  : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {isRecording ? (
                <>
                  <Square className="w-5 h-5" />
                  Stop Recording
                </>
              ) : (
                <>
                  <Mic className="w-5 h-5" />
                  Start Recording
                </>
              )}
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8 flex flex-wrap gap-4">
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-2">
              Classification
            </label>
            <select
              value={filterClassification}
              onChange={(e) => setFilterClassification(e.target.value)}
              className="border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {classifications.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-2">Sentiment</label>
            <select
              value={filterSentiment}
              onChange={(e) => setFilterSentiment(e.target.value)}
              className="border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {sentiments.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calls List */}
          <div className="lg:col-span-1 bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Phone className="w-5 h-5 text-blue-600" />
              Recorded Calls
            </h2>
            <div className="space-y-2 max-h-[600px] overflow-y-auto">
              {filteredCalls.map((call) => {
                const classColor = getClassificationColor(call.classification);
                const sentColor = getSentimentColor(call.sentiment);
                return (
                  <button
                    key={call.id}
                    onClick={() => setSelectedCall(call)}
                    className={`w-full p-3 rounded-lg border-2 text-left transition ${
                      selectedCall?.id === call.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <p className="font-semibold text-slate-900 text-sm">{call.customerName}</p>
                        <p className="text-xs text-slate-600">{call.phoneNumber}</p>
                      </div>
                      <span className="text-xs font-semibold text-slate-600">{call.duration}</span>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      <span
                        className={`text-xs font-semibold px-2 py-1 rounded ${classColor.bg} ${classColor.text}`}
                      >
                        {call.classification}
                      </span>
                      <span
                        className={`text-xs font-semibold px-2 py-1 rounded ${sentColor.bg} ${sentColor.text}`}
                      >
                        {call.sentiment}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Call Details */}
          {selectedCall && (
            <div className="lg:col-span-2 bg-white rounded-lg shadow-lg p-8">
              {/* Call Header */}
              <div className="mb-6 pb-6 border-b">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">{selectedCall.customerName}</h2>
                    <p className="text-slate-600">{selectedCall.phoneNumber}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-600">Duration</p>
                    <p className="text-2xl font-bold text-blue-600">{selectedCall.duration}</p>
                  </div>
                </div>
              </div>

              {/* Classification & Sentiment */}
              <div className="mb-6 grid grid-cols-3 gap-4">
                <div className={`${getClassificationColor(selectedCall.classification).bg} rounded-lg p-4`}>
                  <p className="text-xs text-slate-600 font-semibold mb-1">CLASSIFICATION</p>
                  <p className={`text-xl font-bold ${getClassificationColor(selectedCall.classification).text}`}>
                    {selectedCall.classification}
                  </p>
                </div>
                <div className={`${getSentimentColor(selectedCall.sentiment).bg} rounded-lg p-4`}>
                  <p className="text-xs text-slate-600 font-semibold mb-1">SENTIMENT</p>
                  <p className={`text-xl font-bold ${getSentimentColor(selectedCall.sentiment).text}`}>
                    {selectedCall.sentiment}
                  </p>
                </div>
                <div className="bg-purple-100 rounded-lg p-4">
                  <p className="text-xs text-slate-600 font-semibold mb-1">CONFIDENCE</p>
                  <p className="text-xl font-bold text-purple-600">
                    {(selectedCall.confidence * 100).toFixed(0)}%
                  </p>
                </div>
              </div>

              {/* Transcription */}
              <div className="mb-6">
                <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <Volume2 className="w-5 h-5 text-blue-600" />
                  Transcription
                </h3>
                <div className="bg-slate-50 rounded-lg p-4 border-l-4 border-blue-500">
                  <p className="text-slate-900 leading-relaxed">"{selectedCall.transcription}"</p>
                </div>
                <div className="mt-3 flex gap-2">
                  <button className="flex items-center gap-2 bg-blue-100 hover:bg-blue-200 text-blue-800 px-4 py-2 rounded-lg font-medium transition">
                    <Play className="w-4 h-4" />
                    Play Recording
                  </button>
                  <button className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 px-4 py-2 rounded-lg font-medium transition">
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                </div>
              </div>

              {/* Extracted Order */}
              {selectedCall.integratedOrder && (
                <div className="mb-6 bg-green-50 rounded-lg p-6 border-l-4 border-green-500">
                  <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    Auto-Extracted Order
                  </h3>
                  <div className="space-y-4">
                    {/* Items */}
                    <div>
                      <p className="text-sm font-semibold text-slate-700 mb-2">Items Ordered:</p>
                      <div className="space-y-1">
                        {selectedCall.integratedOrder.items.map((item, idx) => (
                          <p key={idx} className="text-sm text-slate-700">
                            • {item.quantity}x {item.name} @ ₹{item.price} each
                          </p>
                        ))}
                      </div>
                    </div>

                    {/* Details */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-slate-600 font-semibold">Delivery Address</p>
                        <p className="text-sm text-slate-900 font-medium">
                          {selectedCall.integratedOrder.deliveryAddress}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-600 font-semibold">Payment Method</p>
                        <p className="text-sm text-slate-900 font-medium">
                          {selectedCall.integratedOrder.paymentMethod}
                        </p>
                      </div>
                    </div>

                    {/* Total */}
                    <div className="border-t pt-4 flex justify-between items-center">
                      <p className="font-semibold text-slate-900">Total Amount:</p>
                      <p className="text-2xl font-bold text-green-600">
                        ₹{selectedCall.integratedOrder.totalAmount}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* status */}
              <div className="mb-6 p-4 rounded-lg bg-blue-50 border border-blue-200">
                <p className="text-sm text-slate-700">
                  <span className="font-semibold">Status:</span> {selectedCall.status}
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-6 border-t">
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg font-medium transition flex items-center justify-center gap-2">
                  <Send className="w-5 h-5" />
                  Send Follow-up
                </button>
                {selectedCall.integratedOrder && (
                  <button className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg font-medium transition">
                    Create Order
                  </button>
                )}
                <button className="flex-1 bg-slate-600 hover:bg-slate-700 text-white px-4 py-3 rounded-lg font-medium transition">
                  Save Notes
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Features */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
            <Mic className="w-8 h-8 text-blue-600 mb-3" />
            <h3 className="font-bold text-slate-900 mb-2">Speech Recognition</h3>
            <p className="text-sm text-slate-700">
              Real-time speech-to-text with multi-language support
            </p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 border border-purple-200">
            <Zap className="w-8 h-8 text-purple-600 mb-3" />
            <h3 className="font-bold text-slate-900 mb-2">Intent Classification</h3>
            <p className="text-sm text-slate-700">
              Automatically classify orders, complaints, inquiries from voice
            </p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
            <CheckCircle className="w-8 h-8 text-green-600 mb-3" />
            <h3 className="font-bold text-slate-900 mb-2">Order Extraction</h3>
            <p className="text-sm text-slate-700">
              Extract items, addresses, and payment info directly from calls
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpeechToTextClassification;
