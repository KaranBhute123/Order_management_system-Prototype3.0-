#!/bin/bash

# Setup Script for Order Management System (macOS/Linux)
# This script sets up the virtual environment and installs dependencies

echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║                                                                ║"
echo "║   Order Management System - Setup Script (Linux/macOS)        ║"
echo "║                                                                ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python3 is not installed"
    echo "Please install Python 3.10+ using:"
    echo "  macOS: brew install python3"
    echo "  Ubuntu/Debian: sudo apt-get install python3 python3-venv python3-pip"
    exit 1
fi

echo "✅ Python found:"
python3 --version

# Navigate to backend directory
cd backend || { echo "❌ Failed to navigate to backend directory"; exit 1; }

echo ""
echo "📁 Working directory: $(pwd)"
echo ""

# Check if venv already exists
if [ -d "venv" ]; then
    echo "⚠️  Virtual environment already exists"
    echo "Skipping venv creation..."
else
    echo "🔨 Creating virtual environment..."
    python3 -m venv venv
    if [ $? -ne 0 ]; then
        echo "❌ Failed to create virtual environment"
        exit 1
    fi
    echo "✅ Virtual environment created"
fi

echo ""
echo "🔌 Activating virtual environment..."
source venv/bin/activate
if [ $? -ne 0 ]; then
    echo "❌ Failed to activate virtual environment"
    exit 1
fi
echo "✅ Virtual environment activated"

echo ""
echo "📦 Upgrading pip, setuptools, and wheel..."
python -m pip install --upgrade pip setuptools wheel
if [ $? -ne 0 ]; then
    echo "⚠️  Warning: pip upgrade had issues, continuing anyway..."
fi

echo ""
echo "📥 Installing dependencies from requirements.txt..."
echo "This may take a few minutes..."
echo ""

pip install -r requirements.txt
if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo ""
echo "✅ All dependencies installed successfully!"
echo ""

echo "📋 Installed packages:"
pip list

echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║                  Setup Complete!                              ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""
echo "📝 Next steps:"
echo ""
echo "1. Create .env file (copy from .env.example):"
echo "   cp .env.example .env"
echo ""
echo "2. Update .env with your MongoDB Atlas connection:"
echo "   MONGODB_URL=mongodb+srv://order_admin:PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority"
echo ""
echo "3. Start the server:"
echo "   python main.py"
echo ""
echo "4. Visit the API docs:"
echo "   http://localhost:8000/docs"
echo ""
