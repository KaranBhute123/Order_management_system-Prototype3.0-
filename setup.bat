@echo off
REM Windows Setup Script for Order Management System
REM This script sets up the virtual environment and installs dependencies

echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║                                                                ║
echo ║   Order Management System - Setup Script (Windows)            ║
echo ║                                                                ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python is not installed or not in PATH
    echo Please install Python 3.10+ from https://www.python.org/
    pause
    exit /b 1
)

echo ✅ Python found:
python --version

REM Navigate to backend directory
cd backend
if errorlevel 1 (
    echo ❌ Failed to navigate to backend directory
    pause
    exit /b 1
)

echo.
echo 📁 Working directory: %cd%
echo.

REM Check if venv already exists
if exist venv (
    echo ⚠️  Virtual environment already exists
    echo Skipping venv creation...
) else (
    echo 🔨 Creating virtual environment...
    python -m venv venv
    if errorlevel 1 (
        echo ❌ Failed to create virtual environment
        pause
        exit /b 1
    )
    echo ✅ Virtual environment created
)

echo.
echo 🔌 Activating virtual environment...
call venv\Scripts\activate.bat
if errorlevel 1 (
    echo ❌ Failed to activate virtual environment
    pause
    exit /b 1
)
echo ✅ Virtual environment activated

echo.
echo 📦 Upgrading pip, setuptools, and wheel...
python -m pip install --upgrade pip setuptools wheel
if errorlevel 1 (
    echo ⚠️  Warning: pip upgrade had issues, continuing anyway...
)

echo.
echo 📥 Installing dependencies from requirements.txt...
echo This may take a few minutes...
echo.

pip install -r requirements.txt
if errorlevel 1 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo ✅ All dependencies installed successfully!
echo.

echo 📋 Installed packages:
pip list

echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║                  Setup Complete!                              ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.
echo 📝 Next steps:
echo.
echo 1. Create .env file (copy from .env.example):
echo    copy .env.example .env
echo.
echo 2. Update .env with your MongoDB Atlas connection:
echo    MONGODB_URL=mongodb+srv://order_admin:PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true^&w=majority
echo.
echo 3. Start the server:
echo    python main.py
echo.
echo 4. Visit the API docs:
echo    http://localhost:8000/docs
echo.
pause
