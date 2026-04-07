"""
MongoDB Configuration and Connection Setup
Uses Motor for async MongoDB operations
"""

from pydantic import BaseModel
from typing import Optional, List
import os
from dotenv import load_dotenv

load_dotenv()


class Settings(BaseModel):
    """Application Settings - MongoDB Configuration"""

    # Application
    APP_NAME: str = "Order Management System"
    APP_VERSION: str = "1.0.0"
    ENV: str = os.getenv("ENV", "development")
    DEBUG: bool = os.getenv("DEBUG", "True").lower() == "true"

    # MongoDB Configuration
    MONGODB_URL: str = os.getenv(
        "MONGODB_URL",
        "mongodb://localhost:27017"
    )
    MONGODB_DB_NAME: str = os.getenv("MONGODB_DB_NAME", "order_management_system")

    # Redis Configuration (optional)
    REDIS_URL: str = os.getenv("REDIS_URL", "redis://localhost:6379")

    # API Server
    API_HOST: str = "0.0.0.0"
    API_PORT: int = 8001  # Changed to 8001 to avoid port conflicts
    RELOAD: bool = ENV == "development"

    # Security
    SECRET_KEY: str = os.getenv(
        "SECRET_KEY",
        "dev-secret-key-change-in-production"
    )
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30

    # External APIs (all optional for dev)
    TWILIO_ACCOUNT_SID: Optional[str] = os.getenv("TWILIO_ACCOUNT_SID")
    TWILIO_AUTH_TOKEN: Optional[str] = os.getenv("TWILIO_AUTH_TOKEN")
    ZOHO_API_KEY: Optional[str] = os.getenv("ZOHO_API_KEY")
    SWIGGY_API_KEY: Optional[str] = os.getenv("SWIGGY_API_KEY")
    ZOMATO_API_KEY: Optional[str] = os.getenv("ZOMATO_API_KEY")
    DOORDASH_API_KEY: Optional[str] = os.getenv("DOORDASH_API_KEY")
    UBEREATS_API_KEY: Optional[str] = os.getenv("UBEREATS_API_KEY")

    # Delivery Platforms Configuration
    DELIVERY_PLATFORMS: dict = {
        "swiggy": {"enabled": True, "webhook_enabled": True},
        "zomato": {"enabled": True, "webhook_enabled": True},
        "doordash": {"enabled": False, "webhook_enabled": False},
        "ubereats": {"enabled": False, "webhook_enabled": False},
        "grab": {"enabled": False, "webhook_enabled": False},
        "grubhub": {"enabled": False, "webhook_enabled": False},
        "justeat": {"enabled": False, "webhook_enabled": False},
        "deliveroo": {"enabled": False, "webhook_enabled": False},
    }

    # Order Processing
    ORDER_CONFIRMATION_TIMEOUT: int = 15  # minutes
    ORDER_AGING_ALERT_THRESHOLD: int = 30  # minutes
    NLP_CONFIDENCE_THRESHOLD: float = 0.7  # 70%

    # Pagination
    DEFAULT_PAGE_SIZE: int = 20
    MAX_PAGE_SIZE: int = 100

    # CORS - Allow all for development
    CORS_ORIGINS: List[str] = ["*"]


# Create settings instance
settings = Settings()


# MongoDB Collections Configuration
MONGODB_COLLECTIONS = {
    "customers": "customers",
    "orders": "orders",
    "order_items": "order_items",
    "channel_logs": "channel_logs",
    "audit_logs": "audit_logs",
    "alerts": "alerts",
    "delivery_platforms": "delivery_platforms",
    "revenue_logs": "revenue_logs",
    "users": "users",
}


# MongoDB Indexes to be created
MONGODB_INDEXES = {
    "orders": [
        [("customer_id", 1)],
        [("channel_source", 1)],
        [("order_status", 1)],
        [("created_at", -1)],
        [("delivery_date", 1)],
        [("platform_order_id", 1)],  # For delivery platforms
    ],
    "customers": [
        [("email", 1)],
        [("phone", 1)],
        [("company", 1)],
    ],
    "channel_logs": [
        [("order_id", 1)],
        [("channel", 1)],
        [("created_at", -1)],
    ],
    "alerts": [
        [("order_id", 1)],
        [("is_resolved", 1)],
        [("created_at", -1)],
    ],
}


if __name__ == "__main__":
    print("Settings Configuration:")
    print(f"App Name: {settings.APP_NAME}")
    print(f"Environment: {settings.ENV}")
    print(f"MongoDB URL: {settings.MONGODB_URL}")
    print(f"Database Name: {settings.MONGODB_DB_NAME}")
    print(f"Debug Mode: {settings.DEBUG}")
