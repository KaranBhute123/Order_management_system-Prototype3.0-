# 🧪 Testing Guide - NO REAL APIS NEEDED

## Overview
This guide helps you test the entire system using **mock data and test endpoints** without any real API keys or services.

---

## 🚀 STEP 1: Start the Backend Server

### Open Terminal and Run:

```bash
cd d:\Prortype3.0

# Activate virtual environment
.\venv\Scripts\activate

# Start the FastAPI server
.\venv\Scripts\python.exe backend\main.py
```

### Expected Output:
```
🚀 Starting Order Management System...
✅ Database connection established
INFO:     Uvicorn running on http://0.0.0.0:8000
Press CTRL+C to quit
```

### Server is now running at:
- **API**: http://localhost:8000
- **Interactive Docs**: http://localhost:8000/docs (Swagger UI)
- **Alternative Docs**: http://localhost:8000/redoc (ReDoc)

---

## 🧪 STEP 2: Test Mock Endpoints (NO API KEYS NEEDED)

### A. Get Sample Orders
**GET** `http://localhost:8000/test/data`

Returns 3 sample orders for testing

```bash
curl http://localhost:8000/test/data
```

### B. Simulate Swiggy Webhook
**GET** `http://localhost:8000/test/swiggy-webhook`

Simulates what a real Swiggy order looks like (no real API called)

```bash
curl http://localhost:8000/test/swiggy-webhook
```

### C. Simulate Zomato Webhook
**GET** `http://localhost:8000/test/zomato-webhook`

Simulates what a real Zomato order looks like (no real API called)

```bash
curl http://localhost:8000/test/zomato-webhook
```

### D. Simulate NLP Parsing
**POST** `http://localhost:8000/test/parse-email`

Simulates parsing unstructured text from emails/WhatsApp:

```bash
curl -X POST "http://localhost:8000/test/parse-email?text=We%20need%2010%20paneer%20tikka%20for%20tomorrow%206pm"
```

### E. Test Order Creation
**POST** `http://localhost:8000/test/create-order-mock`

Shows what order creation would look like:

```bash
curl -X POST http://localhost:8000/test/create-order-mock
```

---

## 🌐 STEP 3: Use Interactive Swagger UI

Go to **http://localhost:8000/docs**

You'll see all endpoints with "Try it out" buttons:

1. Click on any test endpoint
2. Click "Try it out"
3. Click "Execute"
4. See the response

---

## 📋 .env Configuration for Testing

Your `.env` file is already configured with test values:

```
MONGODB_URL=mongodb://localhost:27017    # Local (no internet needed)
ENV=development                           # Development mode
DEBUG=True                                # Debug logging enabled

# All API keys are dummy values - safe for testing!
SWIGGY_API_KEY=test_swiggy_api_key_development
ZOMATO_API_KEY=test_zomato_api_key_development
```

**No need to change anything - it's ready to test!**

---

## 🔍 Testing Workflow

### Test 1: Health Check ✅
**Step:**
1. Open: http://localhost:8000/health
2. See: `{"status": "healthy", ...}`

### Test 2: View Sample Orders ✅
**Step:**
1. Open: http://localhost:8000/test/data
2. See: 3 sample orders with items, prices, delivery info

### Test 3: Delivery Platform Integration Structure ✅
**Step:**
1. Open: http://localhost:8000/test/swiggy-webhook
2. View: How Swiggy orders would look
3. This shows order structure we'll use when real API is integrated

### Test 4: NLP Parsing Structure ✅
**Step:**
1. Open: http://localhost:8000/test/parse-email?text=custom%20message
2. View: How unstructured text will be parsed to structured data
3. This is the structure for email/WhatsApp orders

### Test 5: Order Creation Structure ✅
**Step:**
1. Open: http://localhost:8000/test/create-order-mock
2. View: What the saved order would look like
3. Shows database structure we'll use

---

## 🔗 Next Steps After Testing

Once you confirm all test endpoints work:

1. **Create Real Order Routes** - Using MongoDB
2. **Add Database Integration** - Connect test data to real DB
3. **Implement Auth** - Add JWT authentication
4. **Build Delivery Platform Connectors** - Replace mocks with real APIs
5. **Add NLP Processing** - Real AI parsing
6. **Create Frontend Dashboard** - React UI

---

## 🐛 Troubleshooting

### Problem: Server won't start
**Solution:**
```bash
cd backend
.\venv\Scripts\python.exe main.py
```
(Make sure you're in correct directory)

### Problem: "ModuleNotFoundError"
**Solution:**
```bash
# Reinstall dependencies
.\venv\Scripts\python.exe -m pip install -r requirements-core.txt
```

### Problem: Port 8000 already in use
**Solution:**
Set different port in `backend/app/config.py`:
```python
API_PORT: int = 8001  # Change to 8001 or another port
```

### Problem: .env not loading
**Solution:**
1. Make sure `.env` is in `backend/` directory
2. Restart the server
3. Check file is named `.env` (not `.env.txt` or `.env.example`)

---

## 📊 Expected Architecture (What You're Testing)

```
┌─────────────────────────────────────────────────────────────┐
│                    FastAPI Server (Running)                │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ✅ Health Endpoints       → Check server status           │
│  ✅ Test Data Endpoints    → Sample orders                 │
│  ✅ Mock Webhooks          → Delivery platform structure   │
│  ✅ NLP Mock Parsing       → Unstructured text extraction  │
│  ✅ Order Creation Mock    → Database structure            │
│                                                             │
│  🔄 (Soon) MongoDB         → Real order storage            │
│  🔄 (Soon) Real APIs       → Swiggy, Zomato, etc          │
│  🔄 (Soon) React Frontend  → Dashboard UI                  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## ✅ Checklist

- [ ] Backend installed (`d:\Prortype3.0\venv` exists)
- [ ] `.env` configured (in `backend/.env`)
- [ ] Test data created (`test_data.py`)
- [ ] Test endpoints added to main app
- [ ] Server starts without errors
- [ ] Health check returns 200
- [ ] Sample orders load without errors
- [ ] Mock webhooks return data
- [ ] NLP mock parsing works
- [ ] Order creation mock works

Once all boxes checked ✅, you can move to real API integration!
