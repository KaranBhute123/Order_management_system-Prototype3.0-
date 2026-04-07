import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import Dashboard from '@/pages/Dashboard';
import KitchenView from '@/pages/KitchenView';
import KitchenCollaborator from '@/pages/KitchenCollaborator';
import BillingView from '@/pages/BillingView';
import AnalyticsView from '@/pages/AnalyticsView';
import DeliveryView from '@/pages/DeliveryView';
import ChannelsView from '@/pages/ChannelsView';
import Login from '@/pages/Login';
import InventoryForecasting from '@/pages/InventoryForecasting';
import AutoOrderToChef from '@/pages/AutoOrderToChef';
import DeliverySlotManager from '@/pages/DeliverySlotManager';
import LiveDeliveryMonitoring from '@/pages/LiveDeliveryMonitoring';
import IngredientForecasting from '@/pages/IngredientForecasting';
import NotificationManagement from '@/pages/NotificationManagement';
import ManagementChatbot from '@/pages/ManagementChatbot';
import AutoOrderBilling from '@/pages/AutoOrderBilling';
import AIChefGenerator from '@/pages/AIChefGenerator';
import ClientIntentClassification from '@/pages/ClientIntentClassification';
import SentimentAnalysis from '@/pages/SentimentAnalysis';
import SpeechToTextClassification from '@/pages/SpeechToTextClassification';
import SmartOrderSuggestions from '@/pages/SmartOrderSuggestions';
import NLPOrderParser from '@/pages/NLPOrderParser';
import { orderAPI } from '@/services/api';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initApp = async () => {
      try {
        const token = localStorage.getItem('auth_token');
        if (token) {
          // Simple token check - in production this would verify with backend
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error('Auth error:', error);
        localStorage.removeItem('auth_token');
      } finally {
        setIsLoading(false);
      }
    };

    initApp();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-primary-50 to-blue-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          <p className="mt-4 text-lg font-semibold text-gray-700">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <Router>
      <div className="flex h-screen bg-gray-50">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden md:ml-64">
          {/* Navbar */}
          <Navbar onLogout={() => setIsAuthenticated(false)} />

          {/* Page Content */}
          <main className="flex-1 overflow-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/channels" element={<ChannelsView />} />
              <Route path="/kitchen" element={<KitchenView />} />
              <Route path="/collaborators" element={<KitchenCollaborator />} />
              <Route path="/inventory" element={<InventoryForecasting />} />
              <Route path="/auto-order-chef" element={<AutoOrderToChef />} />
              <Route path="/delivery-slots" element={<DeliverySlotManager />} />
              <Route path="/delivery-monitoring" element={<LiveDeliveryMonitoring />} />
              <Route path="/ingredient-forecast" element={<IngredientForecasting />} />
              <Route path="/notifications" element={<NotificationManagement />} />
              <Route path="/chatbot" element={<ManagementChatbot />} />
              <Route path="/billing" element={<BillingView />} />
              <Route path="/analytics" element={<AnalyticsView />} />
              <Route path="/delivery" element={<DeliveryView />} />
              <Route path="/auto-billing" element={<AutoOrderBilling />} />
              <Route path="/ai-chef" element={<AIChefGenerator />} />
              <Route path="/client-intent" element={<ClientIntentClassification />} />
              <Route path="/sentiment-analysis" element={<SentimentAnalysis />} />
              <Route path="/speech-to-text" element={<SpeechToTextClassification />} />
              <Route path="/smart-suggestions" element={<SmartOrderSuggestions />} />
              <Route path="/nlp-parser" element={<NLPOrderParser />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}
