import React, { useState } from 'react';
import {
  Smile,
  Frown,
  Meh,
  Heart,
  ThumbsUp,
  AlertTriangle,
  TrendingUp,
  BarChart3,
  Zap,
  MessageCircle,
  PieChart,
  Filter,
  Award,
} from 'lucide-react';

interface SentimentAnalysis {
  id: string;
  orderId: string;
  customer: string;
  message: string;
  sentiment: 'Positive' | 'Negative' | 'Neutral' | 'Mixed';
  score: number; // -1 to 1
  keywords: string[];
  emotion: 'Happy' | 'Angry' | 'Satisfied' | 'Disappointed' | 'Neutral';
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  actionRequired: boolean;
  timestamp: string;
  response: string;
}

const SentimentAnalysis: React.FC = () => {
  const [analyses, setAnalyses] = useState<SentimentAnalysis[]>([
    {
      id: 'SA-001',
      orderId: 'ORD-001',
      customer: 'Raj Kumar',
      message: "I absolutely love your butter chicken! It's amazing and delicious. Please deliver again soon!",
      sentiment: 'Positive',
      score: 0.95,
      keywords: ['love', 'amazing', 'delicious', 'please'],
      emotion: 'Happy',
      priority: 'Medium',
      actionRequired: false,
      timestamp: '2026-04-07 11:30',
      response: 'Thank you for your love! We appreciate your support.',
    },
    {
      id: 'SA-002',
      orderId: 'ORD-002',
      customer: 'Priya Singh',
      message:
        "I'm very disappointed with the pasta quality. It was cold, mushy, and absolutely not worth the price. I want a refund!",
      sentiment: 'Negative',
      score: -0.92,
      keywords: ['disappointed', 'cold', 'mushy', 'refund', 'not worth'],
      emotion: 'Angry',
      priority: 'Critical',
      actionRequired: true,
      timestamp: '2026-04-07 11:45',
      response: 'We sincerely apologize. Please allow us to make it right.',
    },
    {
      id: 'SA-003',
      orderId: 'ORD-003',
      customer: 'Amit Patel',
      message: 'The order arrived on time. Food was okay, nothing special.',
      sentiment: 'Neutral',
      score: 0.1,
      keywords: ['on time', 'okay', 'nothing special'],
      emotion: 'Neutral',
      priority: 'Low',
      actionRequired: false,
      timestamp: '2026-04-07 12:00',
      response: 'Thank you for your order. Hope to serve you better next time.',
    },
    {
      id: 'SA-004',
      orderId: 'ORD-004',
      customer: 'Neha Sharma',
      message:
        'The biryani was excellent and truly delightful! However, the delivery took longer than expected. Overall very good!',
      sentiment: 'Mixed',
      score: 0.65,
      keywords: ['excellent', 'delightful', 'longer', 'very good'],
      emotion: 'Satisfied',
      priority: 'High',
      actionRequired: true,
      timestamp: '2026-04-07 12:15',
      response: 'Thank you! We will work on faster deliveries.',
    },
    {
      id: 'SA-005',
      orderId: 'ORD-005',
      customer: 'Vikram Rao',
      message:
        "Please please please help! My order still hasn't arrived and I'm really frustrated. This is unacceptable!",
      sentiment: 'Negative',
      score: -0.88,
      keywords: ['please', 'frustrated', 'unacceptable', 'help'],
      emotion: 'Angry',
      priority: 'Critical',
      actionRequired: true,
      timestamp: '2026-04-07 12:30',
      response: 'Our deepest apologies. We will locate your order immediately.',
    },
    {
      id: 'SA-006',
      orderId: 'ORD-006',
      customer: 'Sarah Chen',
      message: "Your team is fantastic! Friendly staff, great atmosphere, and delicious food. Keep up the amazing work!",
      sentiment: 'Positive',
      score: 0.98,
      keywords: ['fantastic', 'friendly', 'great', 'delicious', 'amazing'],
      emotion: 'Happy',
      priority: 'Low',
      actionRequired: false,
      timestamp: '2026-04-07 12:45',
      response: 'Thank you so much for your wonderful feedback!',
    },
    {
      id: 'SA-007',
      orderId: 'ORD-007',
      customer: 'Anuj Kumar',
      message: 'Good food, fair price. Satisfied with my order today.',
      sentiment: 'Positive',
      score: 0.75,
      keywords: ['good', 'fair', 'satisfied'],
      emotion: 'Satisfied',
      priority: 'Low',
      actionRequired: false,
      timestamp: '2026-04-07 13:00',
      response: 'Thank you for choosing us! We hope to see you again.',
    },
    {
      id: 'SA-008',
      orderId: 'ORD-008',
      customer: 'Lisa Wang',
      message:
        'The presentation was awful and the taste was terrible. I expected much better from your restaurant. Very disappointed.',
      sentiment: 'Negative',
      score: -0.85,
      keywords: ['awful', 'terrible', 'expected better', 'disappointed'],
      emotion: 'Disappointed',
      priority: 'Critical',
      actionRequired: true,
      timestamp: '2026-04-07 13:15',
      response: 'We are truly sorry. We would love to serve you better next time.',
    },
  ]);

  const [selectedAnalysis, setSelectedAnalysis] = useState<SentimentAnalysis | null>(
    analyses[0]
  );
  const [filterSentiment, setFilterSentiment] = useState<string>('All');
  const [filterPriority, setFilterPriority] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'score' | 'priority' | 'time'>('priority');

  const sentiments = ['All', 'Positive', 'Negative', 'Neutral', 'Mixed'];
  const priorities = ['All', 'Critical', 'High', 'Medium', 'Low'];

  let filteredAnalyses = analyses;

  if (filterSentiment !== 'All') {
    filteredAnalyses = filteredAnalyses.filter((a) => a.sentiment === filterSentiment);
  }
  if (filterPriority !== 'All') {
    filteredAnalyses = filteredAnalyses.filter((a) => a.priority === filterPriority);
  }

  if (sortBy === 'score') {
    filteredAnalyses = [...filteredAnalyses].sort((a, b) => b.score - a.score);
  } else if (sortBy === 'priority') {
    const priorityOrder = { Critical: 0, High: 1, Medium: 2, Low: 3 };
    filteredAnalyses = [...filteredAnalyses].sort(
      (a, b) => priorityOrder[a.priority as keyof typeof priorityOrder] - priorityOrder[b.priority as keyof typeof priorityOrder]
    );
  }

  const positiveCount = analyses.filter((a) => a.sentiment === 'Positive').length;
  const negativeCount = analyses.filter((a) => a.sentiment === 'Negative').length;
  const neutralCount = analyses.filter((a) => a.sentiment === 'Neutral').length;
  const mixedCount = analyses.filter((a) => a.sentiment === 'Mixed').length;

  const avgSentimentScore =
    analyses.reduce((sum, a) => sum + a.score, 0) / analyses.length;

  const criticalCount = analyses.filter((a) => a.priority === 'Critical').length;

  const getSentimentIcon = (sentiment: string) => {
    const icons: Record<string, React.ReactNode> = {
      Positive: <Smile className="w-6 h-6 text-green-500" />,
      Negative: <Frown className="w-6 h-6 text-red-500" />,
      Neutral: <Meh className="w-6 h-6 text-slate-500" />,
      Mixed: <Heart className="w-6 h-6 text-purple-500" />,
    };
    return icons[sentiment];
  };

  const getSentimentColor = (sentiment: string): { bg: string; text: string } => {
    const colors: Record<string, { bg: string; text: string }> = {
      Positive: { bg: 'bg-green-100', text: 'text-green-800' },
      Negative: { bg: 'bg-red-100', text: 'text-red-800' },
      Neutral: { bg: 'bg-slate-100', text: 'text-slate-800' },
      Mixed: { bg: 'bg-purple-100', text: 'text-purple-800' },
    };
    return colors[sentiment] || colors['Neutral'];
  };

  const getPriorityColor = (priority: string): { bg: string; text: string; border: string } => {
    const colors: Record<string, { bg: string; text: string; border: string }> = {
      Critical: { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-300' },
      High: { bg: 'bg-orange-100', text: 'text-orange-800', border: 'border-orange-300' },
      Medium: { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-300' },
      Low: { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-300' },
    };
    return colors[priority] || colors['Low'];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-pink-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 flex items-center gap-3">
            <Heart className="w-10 h-10 text-pink-600" />
            Sentiment Analysis & Dynamic Priority
          </h1>
          <p className="text-slate-600 mt-2">
            AI-powered sentiment analysis to detect customer emotions and automatically adjust order priority
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <p className="text-slate-600 text-sm">Positive</p>
            <p className="text-3xl font-bold text-green-600 mt-2">{positiveCount}</p>
            <p className="text-xs text-slate-600 mt-2">Happy customers</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500">
            <p className="text-slate-600 text-sm">Negative</p>
            <p className="text-3xl font-bold text-red-600 mt-2">{negativeCount}</p>
            <p className="text-xs text-slate-600 mt-2">Needs attention</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-slate-500">
            <p className="text-slate-600 text-sm">Neutral</p>
            <p className="text-3xl font-bold text-slate-600 mt-2">{neutralCount}</p>
            <p className="text-xs text-slate-600 mt-2">Standard feedback</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
            <p className="text-slate-600 text-sm">Mixed</p>
            <p className="text-3xl font-bold text-purple-600 mt-2">{mixedCount}</p>
            <p className="text-xs text-slate-600 mt-2">Feedback variation</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-pink-500">
            <p className="text-slate-600 text-sm">Critical Issues</p>
            <p className="text-3xl font-bold text-pink-600 mt-2">{criticalCount}</p>
            <p className="text-xs text-slate-600 mt-2">Urgent action needed</p>
          </div>
        </div>

        {/* Overall Sentiment Score */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-8 mb-8 border border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 mb-2 text-xl">Overall Sentiment Score</h3>
              <p className="text-slate-600">Average sentiment across all customer interactions</p>
            </div>
            <div className="text-right">
              <p className="text-5xl font-bold text-blue-600">{(avgSentimentScore * 100).toFixed(1)}%</p>
              <p className="text-sm text-slate-600 mt-2">
                {avgSentimentScore > 0.5
                  ? '😊 Positive Overall'
                  : avgSentimentScore > 0
                  ? '😐 Neutral Trend'
                  : '😞 Needs Improvement'}
              </p>
            </div>
          </div>
        </div>

        {/* Filters & Controls */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8 flex flex-wrap gap-4">
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-2">Sentiment</label>
            <select
              value={filterSentiment}
              onChange={(e) => setFilterSentiment(e.target.value)}
              className="border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
            >
              {sentiments.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-2">Priority</label>
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
            >
              {priorities.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-2">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
            >
              <option value="priority">Priority Level</option>
              <option value="score">Sentiment Score</option>
              <option value="time">Recent First</option>
            </select>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Analysis List */}
          <div className="lg:col-span-1 bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-pink-600" />
              Customer Feedback
            </h2>
            <div className="space-y-2 max-h-[600px] overflow-y-auto">
              {filteredAnalyses.map((analysis) => {
                const sentimentColor = getSentimentColor(analysis.sentiment);
                const priorityColor = getPriorityColor(analysis.priority);
                return (
                  <button
                    key={analysis.id}
                    onClick={() => setSelectedAnalysis(analysis)}
                    className={`w-full p-3 rounded-lg border-2 text-left transition ${
                      selectedAnalysis?.id === analysis.id
                        ? 'border-pink-500 bg-pink-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <p className="font-semibold text-slate-900 text-sm">{analysis.customer}</p>
                        <p className="text-xs text-slate-600">{analysis.timestamp}</p>
                      </div>
                      <div className="flex">
                        {getSentimentIcon(analysis.sentiment)}
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 line-clamp-2 mb-2">"{analysis.message}"</p>
                    <div className="flex gap-2">
                      <span
                        className={`text-xs font-semibold px-2 py-1 rounded ${sentimentColor.bg} ${sentimentColor.text}`}
                      >
                        {analysis.sentiment}
                      </span>
                      <span
                        className={`text-xs font-semibold px-2 py-1 rounded ${priorityColor.bg} ${priorityColor.text}`}
                      >
                        {analysis.priority}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detailed Analysis */}
          {selectedAnalysis && (
            <div className="lg:col-span-2 bg-white rounded-lg shadow-lg p-8">
              {/* Customer & Order Info */}
              <div className="mb-6 pb-6 border-b">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">{selectedAnalysis.customer}</h2>
                    <p className="text-slate-600">Order: {selectedAnalysis.orderId}</p>
                  </div>
                  <div className="text-4xl">
                    {getSentimentIcon(selectedAnalysis.sentiment)}
                  </div>
                </div>
              </div>

              {/* Sentiment Analysis */}
              <div className="mb-6">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-pink-600" />
                  Sentiment Analysis Result
                </h3>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className={`${getSentimentColor(selectedAnalysis.sentiment).bg} rounded-lg p-4 border-2 ${getSentimentColor(selectedAnalysis.sentiment).bg}`}>
                    <p className="text-xs text-slate-600 font-semibold mb-1">SENTIMENT</p>
                    <p className={`text-2xl font-bold ${getSentimentColor(selectedAnalysis.sentiment).text}`}>
                      {selectedAnalysis.sentiment}
                    </p>
                  </div>
                  <div className="bg-blue-100 rounded-lg p-4 border-2 border-blue-200">
                    <p className="text-xs text-slate-600 font-semibold mb-1">SENTIMENT SCORE</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {(selectedAnalysis.score * 100).toFixed(1)}%
                    </p>
                  </div>
                  <div className="bg-purple-100 rounded-lg p-4 border-2 border-purple-200">
                    <p className="text-xs text-slate-600 font-semibold mb-1">EMOTION</p>
                    <p className="text-lg font-bold text-purple-600">{selectedAnalysis.emotion}</p>
                  </div>
                  <div className={`${getPriorityColor(selectedAnalysis.priority).bg} rounded-lg p-4 border-2 ${getPriorityColor(selectedAnalysis.priority).border}`}>
                    <p className="text-xs text-slate-600 font-semibold mb-1">AUTO PRIORITY</p>
                    <p className={`text-lg font-bold ${getPriorityColor(selectedAnalysis.priority).text}`}>
                      {selectedAnalysis.priority}
                    </p>
                  </div>
                </div>
              </div>

              {/* Original Message */}
              <div className="mb-6">
                <h3 className="font-bold text-slate-900 mb-3">Customer Message</h3>
                <div className="bg-slate-50 rounded-lg p-4 border-l-4 border-slate-300">
                  <p className="text-slate-900 leading-relaxed">"{selectedAnalysis.message}"</p>
                </div>
              </div>

              {/* Keywords Detected */}
              <div className="mb-6">
                <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-600" />
                  Key Sentiment Words
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedAnalysis.keywords.map((keyword) => (
                    <span
                      key={keyword}
                      className="bg-yellow-100 text-yellow-800 text-sm font-semibold px-3 py-1 rounded-full"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>

              {/* Suggested Response */}
              <div className="mb-6 bg-green-50 rounded-lg p-4 border-l-4 border-green-500">
                <h3 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <ThumbsUp className="w-5 h-5 text-green-600" />
                  Suggested Response
                </h3>
                <p className="text-slate-900">{selectedAnalysis.response}</p>
              </div>

              {/* Action Button */}
              {selectedAnalysis.actionRequired && (
                <div className="mb-6 bg-red-50 rounded-lg p-4 border-l-4 border-red-500 flex items-center gap-3">
                  <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0" />
                  <div>
                    <p className="font-bold text-red-900">Action Required</p>
                    <p className="text-sm text-red-800">
                      This feedback requires immediate attention to maintain customer satisfaction.
                    </p>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3 pt-6 border-t">
                <button className="flex-1 bg-pink-600 hover:bg-pink-700 text-white px-4 py-3 rounded-lg font-medium transition">
                  Send Response
                </button>
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg font-medium transition">
                  Generate Response
                </button>
                <button className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg font-medium transition">
                  Mark Resolved
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Priority Auto-Adjustment System */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg p-6 border border-red-200">
            <AlertTriangle className="w-8 h-8 text-red-600 mb-3" />
            <h3 className="font-bold text-slate-900 mb-2">Critical</h3>
            <p className="text-sm text-slate-700">
              Extreme negative sentiment words detected + complaint keywords
            </p>
          </div>
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-6 border border-orange-200">
            <AlertTriangle className="w-8 h-8 text-orange-600 mb-3" />
            <h3 className="font-bold text-slate-900 mb-2">High</h3>
            <p className="text-sm text-slate-700">
              Mixed sentiment with specific service complaints mentioned
            </p>
          </div>
          <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg p-6 border border-yellow-200">
            <Smile className="w-8 h-8 text-yellow-600 mb-3" />
            <h3 className="font-bold text-slate-900 mb-2">Medium</h3>
            <p className="text-sm text-slate-700">
              Neutral sentiment with polite feedback or neutral requests
            </p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
            <ThumbsUp className="w-8 h-8 text-green-600 mb-3" />
            <h3 className="font-bold text-slate-900 mb-2">Low</h3>
            <p className="text-sm text-slate-700">
              Positive sentiment, satisfied customers, standard ordering
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SentimentAnalysis;
