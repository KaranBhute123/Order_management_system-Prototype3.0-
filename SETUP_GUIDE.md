# Project Setup Guide - Order Management System

## Prerequisites

- Python 3.10+
- Git
- Docker & Docker Compose
- VS Code or any IDE

---

## Step 1: Online Database Services Setup

### MongoDB Atlas (Cloud Database)

1. **Create MongoDB Atlas Account**
   - Go to: https://www.mongodb.com/cloud/atlas
   - Sign up (free tier available - M0)
   - Create organization and project

2. **Create a Cluster**
   - Click "Build a Cluster"
   - Choose "FREE M0 Cluster"
   - Select cloud provider (AWS recommended)
   - Choose region close to you
   - Click "Create Cluster"

3. **Create Database User**
   - Go to "Security" → "Database Access"
   - Click "Add New Database User"
   - Username: `order_admin`
   - Password: Generate secure password (save it!)
   - Add user

4. **Allow Network Access**
   - Go to "Security" → "Network Access"
   - Click "Add IP Address"
   - Choose "Allow access from anywhere" (0.0.0.0/0) for development
   - Click "Confirm"

5. **Get Connection String**
   - Go to "Databases" → "Cluster"
   - Click "Connect" → "Drivers"
   - Choose "Python" → "3.6 or later"
   - Copy connection string (will look like):
   ```
   mongodb+srv://order_admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
   - Save this in your `.env` file

### Redis Cloud (Optional, for caching)

1. **Create Redis Cloud Account**
   - Go to: https://redis.com/cloud
   - Sign up (free tier available)
   - Create database

2. **Get Connection Details**
   - Save host, port, password

---

## Step 2: Local Project Setup

### 1. Clone/Create Project Structure

```bash
cd d:
mkdir Prortype3.0  # (already exists)
cd Prortype3.0

# Create backend directory
mkdir backend
cd backend
```

### 2. Create Python Virtual Environment

```bash
# Create venv
python -m venv venv

# Activate venv
# On Windows:
venv\Scripts\activate

# On macOS/Linux:
source venv/bin/activate
```

### 3. Create Requirements File

Create `backend/requirements.txt` with all dependencies (we'll do this in next step)

### 4. Install Dependencies

```bash
pip install -r requirements.txt
```

### 5. Setup Environment Variables

Create `backend/.env` file:

```env
# MongoDB Connection
MONGODB_URL=mongodb+srv://order_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
MONGODB_DB_NAME=order_management_system

# Redis Connection (optional)
REDIS_URL=redis://localhost:6379

# API Keys
TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_token

# Environment
ENV=development
DEBUG=True
SECRET_KEY=your-secret-key-change-this

# Services
ZOHO_API_KEY=your_zoho_key
SWIGGY_API_KEY=your_swiggy_key
ZOMATO_API_KEY=your_zomato_key
```

---

## Step 3: Project Directory Structure

```
Prortype3.0/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py
│   │   ├── config.py
│   │   ├── models/
│   │   │   ├── __init__.py
│   │   │   ├── order.py
│   │   │   ├── customer.py
│   │   │   └── ...
│   │   ├── schemas/
│   │   │   ├── __init__.py
│   │   │   ├── order.py
│   │   │   └── ...
│   │   ├── api/
│   │   │   ├── v1/
│   │   │   │   ├── __init__.py
│   │   │   │   ├── orders.py
│   │   │   │   └── ...
│   │   ├── services/
│   │   │   ├── __init__.py
│   │   │   └── ...
│   │   └── utils/
│   │       ├── __init__.py
│   │       └── constants.py
│   │
│   ├── .env
│   ├── .env.example
│   ├── requirements.txt
│   ├── Dockerfile
│   └── main.py
│
├── docker-compose.yml
├── SETUP_GUIDE.md
└── IMPLEMENTATION_PLAN.md
```

---

## Step 4: Verify Setup

### Test MongoDB Connection

```bash
# Create a simple test script: test_db.py
python test_db.py
```

### Run Backend Server

```bash
cd backend
python main.py
```

Visit: http://localhost:8000/docs (FastAPI Swagger UI)

---

## Useful Commands

```bash
# Activate virtual environment
venv\Scripts\activate

# Install new package
pip install package_name

# Update requirements
pip freeze > requirements.txt

# Run backend
python main.py

# Run with hot reload
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

# View MongoDB (if installed locally)
mongosh "mongodb+srv://order_admin:password@cluster0.xxxxx.mongodb.net"
```

---

## Troubleshooting

### MongoDB Connection Failed
- Check connection string in .env
- Verify IP whitelist in MongoDB Atlas
- Ensure credentials are correct

### Port Already in Use
```bash
# Change port in main.py or use:
python main.py --port 8001
```

### Module Not Found
```bash
# Reinstall requirements
pip install -r requirements.txt --force-reinstall
```

---

## Next Steps

1. Complete setup from above
2. Run `python main.py`
3. Visit http://localhost:8000/docs
4. Start Phase 1 implementation

