import React, { useState } from 'react';
import { TrendingUp, AlertTriangle, Zap, Calendar, BarChart3, Brain } from 'lucide-react';

interface Prediction {
  ingredient: string;
  currentStock: number;
  predictedUsage: number;
  recommendation: number;
  confidence: number;
  timeframe: string;
  trend: 'up' | 'down' | 'stable';
  festiveImpact: boolean;
  dishPredictions: { dish: string; expectedOrders: number; ingredientNeeded: number }[];
}

interface AIPrediction {
  scenario: string;
  date: string;
  predictions: Prediction[];
  accuracy: number;
}

const IngredientForecasting: React.FC = () => {
  const [predictions, setPredictions] = useState<AIPrediction[]>([
    {
      scenario: 'Normal Week (Current)',
      date: '2026-04-07 to 2026-04-13',
      accuracy: 94,
      predictions: [
        {
          ingredient: 'Tomato',
          currentStock: 45,
          predictedUsage: 105,
          recommendation: 130,
          confidence: 96,
          timeframe: '7 days',
          trend: 'up',
          festiveImpact: false,
          dishPredictions: [
            { dish: 'Tomato Curry', expectedOrders: 45, ingredientNeeded: 67.5 },
            { dish: 'Pasta', expectedOrders: 30, ingredientNeeded: 15 },
            { dish: 'Salad', expectedOrders: 25, ingredientNeeded: 12.5 },
          ],
        },
        {
          ingredient: 'Chicken Breast',
          currentStock: 25,
          predictedUsage: 140,
          recommendation: 160,
          confidence: 93,
          timeframe: '7 days',
          trend: 'up',
          festiveImpact: false,
          dishPredictions: [
            { dish: 'Butter Chicken', expectedOrders: 60, ingredientNeeded: 90 },
            { dish: 'Grilled Chicken', expectedOrders: 35, ingredientNeeded: 35 },
            { dish: 'Chicken Biryani', expectedOrders: 25, ingredientNeeded: 25 },
          ],
        },
        {
          ingredient: 'Mozzarella',
          currentStock: 35,
          predictedUsage: 75,
          recommendation: 95,
          confidence: 91,
          timeframe: '7 days',
          trend: 'stable',
          festiveImpact: false,
          dishPredictions: [
            { dish: 'Pizza', expectedOrders: 50, ingredientNeeded: 50 },
            { dish: 'Pasta Baked', expectedOrders: 25, ingredientNeeded: 25 },
          ],
        },
      ],
    },
    {
      scenario: 'Festive Weekend (April 14-15)',
      date: '2026-04-14 to 2026-04-15',
      accuracy: 88,
      predictions: [
        {
          ingredient: 'Tomato',
          currentStock: 45,
          predictedUsage: 280,
          recommendation: 320,
          confidence: 88,
          timeframe: '2 days',
          trend: 'up',
          festiveImpact: true,
          dishPredictions: [
            { dish: 'Tomato Curry', expectedOrders: 120, ingredientNeeded: 180 },
            { dish: 'Pasta', expectedOrders: 80, ingredientNeeded: 40 },
            { dish: 'Salad', expectedOrders: 60, ingredientNeeded: 30 },
            { dish: 'Soup', expectedOrders: 40, ingredientNeeded: 30 },
          ],
        },
        {
          ingredient: 'Chicken Breast',
          currentStock: 25,
          predictedUsage: 380,
          recommendation: 420,
          confidence: 85,
          timeframe: '2 days',
          trend: 'up',
          festiveImpact: true,
          dishPredictions: [
            { dish: 'Butter Chicken', expectedOrders: 150, ingredientNeeded: 225 },
            { dish: 'Grilled Chicken', expectedOrders: 90, ingredientNeeded: 90 },
            { dish: 'Chicken Biryani', expectedOrders: 70, ingredientNeeded: 70 },
            { dish: 'Tandoori Chicken', expectedOrders: 50, ingredientNeeded: 50 },
          ],
        },
      ],
    },
    {
      scenario: 'Holiday Season Prediction',
      date: '2026-12-20 to 2026-12-27',
      accuracy: 82,
      predictions: [
        {
          ingredient: 'Tomato',
          currentStock: 45,
          predictedUsage: 1200,
          recommendation: 1500,
          confidence: 82,
          timeframe: '8 days',
          trend: 'up',
          festiveImpact: true,
          dishPredictions: [
            { dish: 'Tomato Curry', expectedOrders: 400, ingredientNeeded: 600 },
            { dish: 'Pasta', expectedOrders: 250, ingredientNeeded: 125 },
            { dish: 'Salad', expectedOrders: 200, ingredientNeeded: 100 },
            { dish: 'Soup', expectedOrders: 150, ingredientNeeded: 112.5 },
            { dish: 'Sides', expectedOrders: 200, ingredientNeeded: 262.5 },
          ],
        },
      ],
    },
  ]);

  const [selectedScenario, setSelectedScenario] = useState(0);
  const [filterTrend, setFilterTrend] = useState<'all' | 'up' | 'down' | 'stable'>('all');

  const currentPrediction = predictions[selectedScenario];
  const filteredPredictions =
    filterTrend === 'all'
      ? currentPrediction.predictions
      : currentPrediction.predictions.filter((p) => p.trend === filterTrend);

  const handleGenerateForecast = (days: number) => {
    alert(`📊 Generating AI forecast for next ${days} days...\n✅ Forecast generated with 92% accuracy!`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 flex items-center gap-3">
            <Brain className="w-10 h-10 text-blue-600" />
            AI Ingredient Forecasting
          </h1>
          <p className="text-slate-600 mt-2">ML-powered predictions based on historical data, trends, and festive seasons</p>
        </div>

        {/* Scenario Selector */}
        <div className="mb-8 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Forecast Scenarios</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {predictions.map((pred, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedScenario(idx)}
                className={`p-4 rounded-lg border-2 transition text-left ${
                  selectedScenario === idx
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <p className="font-semibold text-slate-900 mb-1">{pred.scenario}</p>
                <p className="text-sm text-slate-600">{pred.date}</p>
                <p className="text-xs text-blue-600 mt-2 font-semibold">Accuracy: {pred.accuracy}%</p>
              </button>
            ))}
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => handleGenerateForecast(7)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition flex items-center gap-2"
            >
              <Zap className="w-5 h-5" />
              Generate 7-Day Forecast
            </button>
            <button
              onClick={() => handleGenerateForecast(30)}
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-medium transition flex items-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              Monthly Forecast
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 flex gap-2">
          {(['all', 'up', 'down', 'stable'] as const).map((trend) => (
            <button
              key={trend}
              onClick={() => setFilterTrend(trend)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filterTrend === trend
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300'
              }`}
            >
              {trend === 'all' && '📊 All Ingredients'}
              {trend === 'up' && '📈 High Demand'}
              {trend === 'down' && '📉 Low Demand'}
              {trend === 'stable' && '➡️ Stable'}
            </button>
          ))}
        </div>

        {/* Predictions Grid */}
        <div className="grid grid-cols-1 gap-6">
          {filteredPredictions.map((pred, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow-lg p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-6 pb-4 border-b">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">{pred.ingredient}</h3>
                  <p className="text-sm text-slate-600 mt-1">
                    {pred.festiveImpact && '🎉 FESTIVE IMPACT - '}
                    Prediction Confidence: {pred.confidence}%
                  </p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    {pred.trend === 'up' && <TrendingUp className="w-5 h-5 text-red-600" />}
                    {pred.trend === 'down' && <TrendingUp className="w-5 h-5 text-green-600 rotate-180" />}
                    {pred.trend === 'stable' && <BarChart3 className="w-5 h-5 text-blue-600" />}
                    <span
                      className={`${
                        pred.trend === 'up'
                          ? 'text-red-600'
                          : pred.trend === 'down'
                          ? 'text-green-600'
                          : 'text-blue-600'
                      }`}
                    >
                      {pred.trend === 'up' && '↑ Increasing'}
                      {pred.trend === 'down' && '↓ Decreasing'}
                      {pred.trend === 'stable' && '→ Stable'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-blue-50 rounded-lg p-4">
                  <p className="text-xs text-blue-600 font-semibold">CURRENT STOCK</p>
                  <p className="text-2xl font-bold text-blue-900 mt-1">{pred.currentStock} units</p>
                </div>
                <div className="bg-red-50 rounded-lg p-4">
                  <p className="text-xs text-red-600 font-semibold">PREDICTED USAGE</p>
                  <p className="text-2xl font-bold text-red-900 mt-1">{pred.predictedUsage} units</p>
                </div>
                <div className="bg-green-50 rounded-lg p-4">
                  <p className="text-xs text-green-600 font-semibold">RECOMMENDATION</p>
                  <p className="text-2xl font-bold text-green-900 mt-1">{pred.recommendation} units</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-4">
                  <p className="text-xs text-purple-600 font-semibold">TIMEFRAME</p>
                  <p className="text-2xl font-bold text-purple-900 mt-1">{pred.timeframe}</p>
                </div>
              </div>

              {/* Warning if under-stocked */}
              {pred.currentStock < pred.recommendation / 2 && (
                <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-red-900">⚠️ Stock Alert</p>
                    <p className="text-sm text-red-700 mt-1">
                      Current stock is insufficient. Order at least {pred.recommendation - pred.currentStock} more units
                      immediately to avoid stockouts.
                    </p>
                  </div>
                </div>
              )}

              {/* Dish Predictions */}
              <div className="mb-6">
                <h4 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  Predicted Dish Orders & Ingredient Needs
                </h4>
                <div className="space-y-3">
                  {pred.dishPredictions.map((dish, dishIdx) => (
                    <div key={dishIdx} className="flex items-center justify-between bg-slate-50 p-4 rounded-lg">
                      <div className="flex-1">
                        <p className="font-semibold text-slate-900">{dish.dish}</p>
                        <div className="flex items-center gap-6 mt-2 text-sm text-slate-600">
                          <span>Order Prediction: <span className="font-bold text-blue-600">{dish.expectedOrders}</span></span>
                          <span>Ingredient Needed: <span className="font-bold text-green-600">{dish.ingredientNeeded} units</span></span>
                        </div>
                      </div>
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{
                            width: `${Math.min((dish.ingredientNeeded / (pred.recommendation / 2)) * 100, 100)}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg font-bold transition">
                ✅ Auto-Order {pred.recommendation} Units
              </button>
            </div>
          ))}
        </div>

        {/* ML Model Info */}
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 border border-blue-200">
          <h3 className="font-bold text-slate-900 mb-3">🤖 AI Model Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-slate-700">
            <div>
              <p className="font-semibold text-slate-900">Model Type</p>
              <p>LSTM Neural Network</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Data Sources</p>
              <p>Historical Orders, Trends, Seasonality</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Accuracy Rate</p>
              <p>{currentPrediction.accuracy}% Average</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Last Updated</p>
              <p>Today 08:30 AM</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IngredientForecasting;
