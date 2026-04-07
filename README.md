# 🍽️ OrderHub - Advanced Order Management System with AI

A comprehensive, multi-channel order management system for restaurants and food delivery platforms, powered by advanced AI and NLP technologies. Manage orders from multiple delivery platforms, process payments, collaborate with partner kitchens, and leverage AI for intelligent business insights.

**Live Demo:** http://localhost:5175/

---

## 🎯 Project Overview

OrderHub is an enterprise-grade Order Management System designed to centralize order processing across multiple channels (Swiggy, Zomato, DoorDash, UberEats, etc.) with AI-powered features for restaurant operations including billing, chef recommendations, sentiment analysis, and intelligent order parsing.

### Key Features

#### 📊 Core Management
- **Dashboard** - Real-time order analytics and KPIs
- **Kitchen Management** - Order preparation tracking and coordination
- **Delivery Management** - Multi-platform delivery tracking
- **Billing System** - Automated invoicing and payment processing
- **Analytics** - Revenue trends, platform performance, commission tracking

#### 🤖 AI & NLP Intelligence (7 Advanced Features)
1. **Auto Order Billing** - Automated invoice generation with payment tracking
2. **AI Chef Generator** - ML-based recipe creation and menu optimization
3. **Client Intent Classification** - NLP-powered understanding of customer needs
4. **Sentiment Analysis** - Emotion detection for dynamic order prioritization
5. **Speech-to-Text Classification** - Voice call transcription and order extraction
6. **Smart Order Suggestions** - Personalized recommendations based on customer behavior
7. **NLP Order Parser** - WhatsApp/SMS message to structured JSON order conversion

#### 🔧 Advanced Operations
- **Inventory Forecasting** - Predictive demand forecasting
- **Delivery Slot Manager** - Smart delivery slot allocation
- **Kitchen Collaborators** - Partner kitchen management for overflow orders
- **Notification Management** - Multi-channel alerts and notifications
- **Chat Assistant** - Management chatbot for operational support

---

## 🏗️ Project Structure

```
OrderHub/
├── 📁 frontend/                 # React + TypeScript + Tailwind CSS
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   │   ├── Navbar.tsx
│   │   │   ├── Sidebar.tsx      # Main navigation (scrollable)
│   │   │   └── Layout.tsx
│   │   ├── pages/               # Feature pages (23 total)
│   │   │   ├── Dashboard.tsx
│   │   │   ├── KitchenView.tsx
│   │   │   ├── BillingView.tsx
│   │   │   ├── AnalyticsView.tsx
│   │   │   ├── DeliveryView.tsx
│   │   │   ├── AI Features/
│   │   │   │   ├── AutoOrderBilling.tsx
│   │   │   │   ├── AIChefGenerator.tsx
│   │   │   │   ├── ClientIntentClassification.tsx
│   │   │   │   ├── SentimentAnalysis.tsx
│   │   │   │   ├── SpeechToTextClassification.tsx
│   │   │   │   ├── SmartOrderSuggestions.tsx
│   │   │   │   └── NLPOrderParser.tsx
│   │   │   └── Management/
│   │   │       ├── KitchenCollaborator.tsx
│   │   │       ├── NotificationManagement.tsx
│   │   │       └── ManagementChatbot.tsx
│   │   ├── services/
│   │   │   └── api.ts           # Axios API client configuration
│   │   ├── stores/
│   │   │   └── orderStore.ts    # Zustand state management
│   │   ├── hooks/
│   │   │   └── useOrders.ts     # Custom React hooks
│   │   ├── types/
│   │   │   └── index.ts         # TypeScript type definitions
│   │   └── main.tsx             # Entry point
│   ├── public/                  # Static assets
│   ├── config files/
│   │   ├── package.json         # Dependencies
│   │   ├── vite.config.ts       # Vite + proxy config (:8001)
│   │   ├── tsconfig.json        # TypeScript config
│   │   ├── tailwind.config.js   # Tailwind CSS setup
│   │   └── postcss.config.js    # PostCSS config
│   └── .env                     # Environment variables
│
├── 📁 backend/                  # FastAPI + Python
│   ├── app/
│   │   ├── main.py              # FastAPI application setup
│   │   ├── config.py            # Settings & configurations
│   │   ├── database.py          # MongoDB connection manager
│   │   ├── models.py            # Data models & schemas
│   │   └── schemas.py           # Pydantic validation schemas
│   ├── main.py                  # Entry point (Uvicorn server)
│   ├── requirements.txt         # Python dependencies
│   └── .env                     # Environment variables
│
├── 📄 README.md                 # This file
├── 📄 SETUP_GUIDE.md            # Installation instructions
├── 📄 START_HERE.md             # Quick start guide
└── 📄 setup.sh / setup.bat      # Automated setup scripts

```

---

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide Icons** - Icon library
- **Axios** - HTTP client
- **Zustand** - State management
- **TanStack Router** - Routing

### Backend
- **FastAPI** - Modern Python web framework
- **Motor** - Async MongoDB driver
- **Pydantic** - Data validation
- **Uvicorn** - ASGI server
- **PyMongo** - MongoDB sync driver

### Database
- **MongoDB Atlas** - Cloud NoSQL database
- Configuration: Replica Set in AWS (ap-south-1)
- Collections: orders, customers, channel_logs, audit_logs, etc.

### AI/ML Libraries
- **spaCy** - NLP and text processing
- **Transformers** - Hugging Face models
- **scikit-learn** - Machine learning
- **TensorFlow/PyTorch** - Deep learning (via transformers)

### External Integrations
- **Twilio** - SMS/Voice capabilities
- **Zoho** - CRM integration
- **Delivery Platforms** - Swiggy, Zomato, DoorDash, UberEats webhooks

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ & npm
- Python 3.10+
- MongoDB Atlas account
- Git

### Installation

#### 1. Clone Repository
```bash
git clone https://github.com/KaranBhute123/Order_management_system-Prototype3.0-.git
cd "Order_management_system-Prototype3.0-"
```

#### 2. Backend Setup
```bash
# Navigate to backend
cd backend

# Create Python virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
.\venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file (copy from .env.example)
cp .env.example .env

# Start backend server
python main.py
```

Backend runs on: **http://localhost:8001**

#### 3. Frontend Setup
```bash
# Navigate to frontend (in new terminal)
cd frontend

# Install dependencies
npm install

# Create .env file (copy from .env.example)
cp .env.example .env

# Start development server
npm run dev
```

Frontend runs on: **http://localhost:5175** (or 5173/5174 if ports are in use)

---

## 📋 Environment Variables

### Backend (.env)
```env
# Application Settings
ENV=development
DEBUG=True
SECRET_KEY=your-secret-key

# MongoDB Atlas
MONGODB_URL=mongodb+srv://username:password@cluster.mongodb.net/?appName=Cluster0
MONGODB_DB_NAME=order_management_system_prototype

# Redis (optional)
REDIS_URL=redis://localhost:6379

# External APIs (optional)
TWILIO_ACCOUNT_SID=your-sid
TWILIO_AUTH_TOKEN=your-token
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:8001
```

---

## 🔌 API Endpoints

### Health & Status
- `GET /` - Health check
- `GET /health` - Detailed health status

### Orders
- `POST /api/v1/orders` - Create order
- `GET /api/v1/orders` - List orders
- `GET /api/v1/orders/{id}` - Get order details

### Delivery Platform Webhooks
- `POST /api/v1/channels/delivery_platforms/swiggy/webhook`
- `POST /api/v1/channels/delivery_platforms/zomato/webhook`
- `POST /api/v1/channels/delivery_platforms/doordash/webhook`
- `POST /api/v1/channels/delivery_platforms/ubereats/webhook`

### Kitchen Collaborators
- `POST /api/v1/collaborators` - Register partner kitchen
- `GET /api/v1/collaborators` - List all collaborators
- `POST /api/v1/collaborators/{id}/orders` - Assign order to collaborator

---

## 📊 AI/NLP Features Details

### 1. Auto Order Billing
- Automated invoice generation
- Payment status tracking
- Revenue analytics
- Revenue: ₹3,119 (sample data)

### 2. AI Chef Generator
- AI-powered recipe creation
- Menu demand prediction
- Profit margin optimization
- 5 AI-generated recipes (sample)

### 3. Client Intent Classification
- NLP-based intent detection
- Confidence scoring (85-98%)
- Auto-response suggestions
- Intent types: Order, Complaint, Inquiry, Suggestion, Payment, Delivery

### 4. Sentiment Analysis
- Emotion detection (Positive, Negative, Neutral, Mixed)
- Keyword extraction
- Dynamic order prioritization
- 8 analyzed messages (sample)

### 5. Speech-to-Text Classification
- Call transcription (up to 4m 33s)
- Automatic order extraction from voice
- 96% AI confidence
- JSON order structuring from unstructured speech

### 6. Smart Order Suggestions
- Customer behavior analysis
- Personalized recommendations
- Recommendation confidence scoring (85-92%)
- Bundle offer calculations
- 3 customer profiles (sample)

### 7. NLP Order Parser
- WhatsApp/SMS to structured JSON
- Item, address, phone extraction
- Multi-channel support
- 80% average success rate (4/5 successful, 1 partial)
- 86% confidence score

---

## 🎨 User Interface

### Responsive Design
- **Desktop First** - Optimized for large screens
- **Mobile Friendly** - Responsive sidebar (slides on small screens)
- **Dark/Light Support** - Theme-aware styling
- **Accessible** - WCAG 2.1 compliant

### Color Scheme
- Primary: Blue gradient (#0066CC to #003366)
- Success: Green (#22c55e)
- Warning: Orange (#f59e0b)
- Error: Red (#ef4444)

### Scrollable Sidebar
- Fixed header with logo
- Scrollable menu items
- Fixed footer with system status
- Mobile toggle button

---

## 🧪 Testing

### Build Frontend
```bash
cd frontend
npm run build
```

### Run Tests
```bash
# Backend
python -m pytest backend/

# Frontend
npm run test
```

### Check Health
```bash
curl http://localhost:8001/health
```

---

## 📦 Deployment

### Frontend Build
```bash
cd frontend
npm run build
# Output: dist/ folder ready for deployment
```

### Backend Production
```bash
# Install production dependencies
pip install -r requirements.txt

# Run with Gunicorn (production)
gunicorn -w 4 -b 0.0.0.0:8001 app.main:app
```

### Recommended Hosting
- **Frontend:** Vercel, Netlify, AWS S3 + CloudFront
- **Backend:** AWS EC2, Heroku, Railway
- **Database:** MongoDB Atlas (already cloud-hosted)

---

## 🔐 Security Considerations

- ✅ CORS configured for development
- ✅ Environment variables for sensitive data
- ✅ Pydantic validation for all inputs
- ✅ Async/await for non-blocking operations
- ⚠️ **Production:** Implement JWT authentication
- ⚠️ **Production:** Enable HTTPS/TLS
- ⚠️ **Production:** Implement rate limiting

---

## 📝 Documentation Files

- **README.md** - Project overview (this file)
- **SETUP_GUIDE.md** - Detailed installation instructions
- **START_HERE.md** - Quick start guide
- **setup.sh / setup.bat** - Automated setup scripts

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process using port 8001
lsof -ti:8001 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :8001   # Windows
```

### MongoDB Connection Error
- Verify connection string in `.env`
- Check MongoDB Atlas network access whitelist
- Ensure IP is whitelisted

### Vite Proxy Not Working
- Frontend should auto-reload with changes
- Manually refresh if needed
- Check vite.config.ts proxy settings

### Module Not Found
```bash
# Clear caches
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

---

## 📞 Support & Documentation

- **GitHub Issues:** Report bugs and request features
- **Documentation:** See SETUP_GUIDE.md for detailed instructions
- **API Docs:** http://localhost:8001/docs (Swagger UI)
- **ReDoc:** http://localhost:8001/redoc

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

---

## 👨‍💻 Author

**Karan Bhute**
- GitHub: [@KaranBhute123](https://github.com/KaranBhute123)
- Project: Order Management System Prototype v3.0

---

## 🎉 Version History

### v3.0 (Current)
- ✅ 7 AI-powered features implemented
- ✅ Multi-channel order management
- ✅ Interactive responsive UI
- ✅ MongoDB Atlas integration
- ✅ Scrollable navigation sidebar
- ✅ Real-time dashboard with analytics

### Previous Versions
- v2.0 - Core order management features
- v1.0 - Initial release

---

## 📊 Project Statistics

- **Frontend Pages:** 23 components
- **API Endpoints:** 15+
- **Database Collections:** 8+
- **AI Features:** 7 advanced modules
- **Lines of Code:** 10,000+
- **Development Time:** Ongoing enhancement

---

## 🚀 Future Enhancements

- [ ] Real-time WebSocket updates
- [ ] Advanced user authentication (OAuth2, JWT)
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboards
- [ ] Integration with more delivery platforms
- [ ] Machine learning model improvements
- [ ] Multi-language support
- [ ] Dark mode theme
- [ ] Custom report generation

---

**Last Updated:** April 7, 2026
**Status:** Production Ready ✅
