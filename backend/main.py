"""
Entry Point for Order Management System
Run this file to start the FastAPI server
"""

import sys
import os
from pathlib import Path

# Add the backend directory to Python path
sys.path.insert(0, str(Path(__file__).parent))

from app.main import app as fastapi_app
from app.config import settings
import uvicorn
import logging

logger = logging.getLogger(__name__)


def main():
    """Main entry point for the application"""
    logger.info(f"""
    ╔══════════════════════════════════════════════════════════╗
    ║                                                          ║
    ║       Order Management System - Starting Server         ║
    ║                                                          ║
    ║  Environment: {settings.ENV:<42}║
    ║  Debug Mode: {str(settings.DEBUG):<44}║
    ║  Database: {settings.MONGODB_DB_NAME:<44}║
    ║                                                          ║
    ║  🚀 Server will be available at:                        ║
    ║  📍 http://localhost:{settings.API_PORT}                            ║
    ║  📚 API Docs: http://localhost:{settings.API_PORT}/docs              ║
    ║  📖 ReDoc: http://localhost:{settings.API_PORT}/redoc                ║
    ║                                                          ║
    ╚══════════════════════════════════════════════════════════╝
    """)

    # Run Uvicorn server
    uvicorn.run(
        "app.main:app",  # Pass as string for reload to work
        host=settings.API_HOST,
        port=settings.API_PORT,
        reload=False,  # Disable reload for development  
        log_level="debug" if settings.DEBUG else "info"
    )


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        logger.info("🛑 Server interrupted by user")
        sys.exit(0)
    except Exception as e:
        logger.error(f"❌ Server failed to start: {str(e)}")
        sys.exit(1)
