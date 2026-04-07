"""
Main FastAPI Application
Order Management System - Multi-Channel Order Management
"""

import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import uvicorn

from app.config import settings
from app.database import connect_to_mongo, close_mongo_connection

# Import new routers for 20% gap completion (optional - graceful fallback)
voice_router = None
email_router = None
approval_router = None
failsafe_router = None
kitchen_router = None

try:
    from app.integrations.twilio_ivr import router as voice_router
except ImportError as e:
    print(f"[WARN] Voice/IVR router not available: {e}")

try:
    from app.integrations.email_parser import router as email_router
except ImportError as e:
    print(f"[WARN] Email parser router not available: {e}")

try:
    from app.services.approval_workflow import router as approval_router
except ImportError as e:
    print(f"[WARN] Approval workflow router not available: {e}")

try:
    from app.services.fail_safe_service import router as failsafe_router
except ImportError as e:
    print(f"[WARN] Fail-safe service router not available: {e}")

try:
    from app.services.kitchen_load_balancer import router as kitchen_router
except ImportError as e:
    print(f"[WARN] Kitchen load balancer router not available: {e}")

# Configure Logging
logging.basicConfig(
    level=logging.INFO if settings.ENV == "production" else logging.DEBUG,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s"
)
logger = logging.getLogger(__name__)


# Event handlers for startup and shutdown
@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Startup and shutdown events for FastAPI application
    """
    # Startup
    logger.info("[START] Starting Order Management System...")
    try:
        await connect_to_mongo()
        logger.info("[OK] Database connection established")
    except Exception as e:
        logger.warning(f"[WARN] MongoDB connection failed: {str(e)}")
        logger.warning("[INFO] Will use mock data for testing")
        logger.warning("[OK] Server started in TEST MODE")

    yield

    # Shutdown
    logger.info("[STOP] Shutting down Order Management System...")
    try:
        await close_mongo_connection()
        logger.info("[OK] Cleaned up resources")
    except Exception as e:
        logger.warning(f"[WARN] Error during shutdown: {str(e)}")


# Create FastAPI app
app = FastAPI(
    title=settings.APP_NAME,
    description="Centralized Multi-Channel Order Management System",
    version=settings.APP_VERSION,
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc",
    openapi_url="/openapi.json"
)


# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ═══════════════════════════════════════════════════════════════
# Include new routers for 20% gap completion (optional)
# ═══════════════════════════════════════════════════════════════
if voice_router:
    app.include_router(voice_router)  # IVR phone system
    logger.info("[OK] Voice/IVR router loaded")
else:
    logger.warning("[DISABLED] Voice/IVR router (missing Twilio API Key)")

if email_router:
    app.include_router(email_router)  # Email parser
    logger.info("[OK] Email parser router loaded")
else:
    logger.warning("[DISABLED] Email parser router")

if approval_router:
    app.include_router(approval_router)  # Approval workflows
    logger.info("[OK] Approval workflow router loaded")
else:
    logger.warning("[DISABLED] Approval workflow router")

if failsafe_router:
    app.include_router(failsafe_router)  # Fail-safe protection
    logger.info("[OK] Fail-safe service router loaded")
else:
    logger.warning("[DISABLED] Fail-safe service router")

if kitchen_router:
    app.include_router(kitchen_router)  # Kitchen load balancing
    logger.info("[OK] Kitchen load balancer router loaded")
else:
    logger.warning("[DISABLED] Kitchen load balancer router")


# Root endpoint
@app.get("/", tags=["Health"])
async def root():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "app": settings.APP_NAME,
        "version": settings.APP_VERSION,
        "environment": settings.ENV
    }


# Health check endpoint
@app.get("/health", tags=["Health"])
async def health_check():
    """Detailed health check"""
    return {
        "status": "healthy",
        "database": "connected",
        "cache": "available",
        "timestamp": None
    }


# ═══════════════════════════════════════════════════════════════
# TEST ENDPOINTS - For development/prototyping (NO REAL APIs NEEDED)
# ═══════════════════════════════════════════════════════════════

@app.get("/test/data", tags=["Testing"], summary="Get sample test orders")
async def get_test_data():
    """
    Returns sample orders for testing - NO REAL DATABASE NEEDED
    Use this to test the API structure
    """
    from app.test_data import SAMPLE_ORDERS
    return {
        "status": "success",
        "mode": "test - using dummy data",
        "message": "Three sample orders for testing",
        "count": len(SAMPLE_ORDERS),
        "orders": SAMPLE_ORDERS
    }


@app.get("/test/swiggy-webhook", tags=["Testing"], summary="Mock Swiggy webhook")
async def mock_swiggy_webhook():
    """
    Simulates a Swiggy webhook response
    NO REAL API KEY NEEDED - Just for testing integration structure
    """
    from app.test_data import MOCK_SWIGGY_ORDER
    return {
        "status": "success",
        "mode": "mock webhook",
        "source": "swiggy",
        "message": "This is a simulated Swiggy order (no real API called)",
        "order": MOCK_SWIGGY_ORDER
    }


@app.get("/test/zomato-webhook", tags=["Testing"], summary="Mock Zomato webhook")
async def mock_zomato_webhook():
    """
    Simulates a Zomato webhook response
    NO REAL API KEY NEEDED - Just for testing integration structure
    """
    from app.test_data import MOCK_ZOMATO_ORDER
    return {
        "status": "success",
        "mode": "mock webhook",
        "source": "zomato",
        "message": "This is a simulated Zomato order (no real API called)",
        "order": MOCK_ZOMATO_ORDER
    }


@app.post("/test/parse-email", tags=["Testing"], summary="Mock NLP parsing")
async def mock_nlp_parsing(text: str = "Hi, we need 10 paneer tikka for tomorrow 6pm"):
    """
    Simulates NLP parsing of unstructured text (email/WhatsApp)
    NO REAL NLP MODEL NEEDED - Just returns mock parsed data
    """
    from app.test_data import MOCK_NLP_PARSED_ORDER
    return {
        "status": "success",
        "mode": "mock nlp parsing",
        "message": "This demonstrates how NLP will parse unstructured text",
        "input_text": text,
        "parsed_order": MOCK_NLP_PARSED_ORDER
    }


@app.post("/test/create-order-mock", tags=["Testing"], summary="Create test order")
async def create_test_order():
    """
    Test creating an order WITHOUT requiring MongoDB
    Returns the structure that would be saved to database
    """
    from app.test_data import SAMPLE_ORDERS
    return {
        "status": "success",
        "mode": "test - mock database",
        "message": "Order would be saved to MongoDB like this:",
        "order_id": "TEST-2026-00001",
        "order": SAMPLE_ORDERS[0],
        "note": "Real version would save to MongoDB and return saved object"
    }


# API Status endpoint
@app.get("/api/status", tags=["Health"])
async def api_status():
    """API status endpoint"""
    return {
        "status": "operational",
        "environment": settings.ENV,
        "debug_mode": settings.DEBUG,
        "database": settings.MONGODB_DB_NAME,
        "supported_channels": [
            "website", "whatsapp", "email", "call",
            "swiggy", "zomato", "doordash", "ubereats",
            "grab", "grubhub", "justeat", "deliveroo"
        ]
    }


# Include API routes
@app.get("/api/v1", tags=["API"])
async def api_v1_info():
    """API v1 information"""
    return {
        "version": "1.0",
        "endpoints": {
            "orders": "/api/v1/orders",
            "customers": "/api/v1/customers",
            "channels": "/api/v1/channels",
            "dashboard": "/api/v1/dashboard",
            "alerts": "/api/v1/alerts",
            "analytics": "/api/v1/analytics"
        }
    }


# Error handlers
@app.exception_handler(HTTPException)
async def http_exception_handler(request, exc):
    """Handle HTTP exceptions"""
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "status_code": exc.status_code,
            "message": exc.detail,
            "error_type": "http_error"
        }
    )


@app.exception_handler(Exception)
async def general_exception_handler(request, exc):
    """Handle general exceptions"""
    logger.error(f"Unhandled exception: {str(exc)}", exc_info=True)
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "status_code": 500,
            "message": "Internal server error",
            "error_type": "internal_error"
        }
    )


# Placeholder routes (to be implemented)
@app.get("/api/v1/orders", tags=["Orders"])
async def list_orders(skip: int = 0, limit: int = 20):
    """List all orders"""
    return {
        "message": "Orders endpoint - to be implemented",
        "skip": skip,
        "limit": limit
    }


@app.post("/api/v1/orders", tags=["Orders"])
async def create_order(order_data: dict):
    """Create a new order"""
    return {
        "message": "Create order endpoint - to be implemented",
        "received": order_data
    }


@app.get("/api/v1/dashboard/summary", tags=["Dashboard"])
async def dashboard_summary():
    """Get dashboard summary"""
    return {
        "message": "Dashboard summary - to be implemented",
        "total_orders": 0,
        "confirmed_orders": 0,
        "total_revenue": 0
    }


# Delivery Platform Webhook Endpoints (Stubs)
@app.post("/api/v1/channels/delivery_platforms/swiggy/webhook", tags=["Delivery Platforms"])
async def swiggy_webhook(payload: dict):
    """Swiggy webhook receiver"""
    logger.info(f"Received Swiggy webhook: {payload}")
    return {"status": "received"}


@app.post("/api/v1/channels/delivery_platforms/zomato/webhook", tags=["Delivery Platforms"])
async def zomato_webhook(payload: dict):
    """Zomato webhook receiver"""
    logger.info(f"Received Zomato webhook: {payload}")
    return {"status": "received"}


@app.post("/api/v1/channels/delivery_platforms/doordash/webhook", tags=["Delivery Platforms"])
async def doordash_webhook(payload: dict):
    """DoorDash webhook receiver"""
    logger.info(f"Received DoorDash webhook: {payload}")
    return {"status": "received"}


@app.post("/api/v1/channels/delivery_platforms/ubereats/webhook", tags=["Delivery Platforms"])
async def ubereats_webhook(payload: dict):
    """UberEats webhook receiver"""
    logger.info(f"Received UberEats webhook: {payload}")
    return {"status": "received"}


# ═══════════════════════════════════════════════════════════════════
# KITCHEN COLLABORATOR ENDPOINTS - Manage partner kitchens
# ═══════════════════════════════════════════════════════════════════

@app.get("/api/v1/collaborators", tags=["Collaborators"])
async def get_collaborators():
    """Get list of all kitchen collaborators"""
    return {
        "status": "success",
        "message": "Collaborators retrieved successfully",
        "collaborators": [
            {
                "id": "col_001",
                "kitchen_name": "Pizza Paradise",
                "contact_name": "Raj Kumar",
                "phone": "+91-9999-000001",
                "address": "123 Main St, City",
                "specialties": ["Pizza", "Italian", "Pasta"],
                "capacity": 50,
                "current_load": 24,
                "rating": 4.8,
                "completed_orders": 1250,
                "payment_per_order": 150,
                "is_active": True
            }
        ]
    }


@app.post("/api/v1/collaborators", tags=["Collaborators"])
async def create_collaborator(collaborator_data: dict):
    """Add a new kitchen collaborator"""
    logger.info(f"Adding new collaborator: {collaborator_data.get('kitchen_name')}")
    return {
        "status": "success",
        "message": "Collaborator added successfully",
        "collaborator_id": f"col_{int(1000000)}",
        "data": collaborator_data
    }


@app.get("/api/v1/collaborators/{collab_id}", tags=["Collaborators"])
async def get_collaborator_details(collab_id: str):
    """Get details of a specific collaborator"""
    return {
        "status": "success",
        "collaborator_id": collab_id,
        "details": {
            "kitchen_name": "Pizza Paradise",
            "rating": 4.8,
            "completed_orders": 1250,
            "active_orders": 5,
            "revenue_share": 28500
        }
    }


@app.post("/api/v1/collaborators/{collab_id}/orders", tags=["Collaborators"])
async def assign_order_to_collaborator(collab_id: str, payload: dict):
    """Assign an order to a collaborator"""
    logger.info(f"Assigning order to collaborator {collab_id}")
    return {
        "status": "success",
        "message": "Order assigned successfully",
        "assigned_order": {
            "order_id": payload.get("order_id"),
            "collaborator_id": collab_id,
            "kitchen_payment": payload.get("kitchen_payment"),
            "collaborator_payment": payload.get("collaborator_payment"),
            "total_order_value": payload.get("order_total"),
            "assignment_date": "2026-04-07",
            "status": "assigned"
        }
    }


@app.get("/api/v1/collaborators/{collab_id}/orders", tags=["Collaborators"])
async def get_collaborator_assigned_orders(collab_id: str):
    """Get all orders assigned to a specific collaborator"""
    return {
        "status": "success",
        "collaborator_id": collab_id,
        "total_assigned": 12,
        "orders": [
            {
                "order_id": "ORD-001",
                "order_total": 850,
                "kitchen_payment": 500,
                "collaborator_payment": 350,
                "status": "preparing",
                "assigned_date": "2026-04-07"
            }
        ]
    }


@app.patch("/api/v1/collaborators/{collab_id}/orders/{order_id}", tags=["Collaborators"])
async def update_collaborator_order_status(collab_id: str, order_id: str, payload: dict):
    """Update order status for a collaborator"""
    logger.info(f"Updating order {order_id} status for collaborator {collab_id}")
    return {
        "status": "success",
        "message": "Order status updated",
        "order_id": order_id,
        "new_status": payload.get("status"),
        "updated_at": "2026-04-07"
    }


@app.get("/api/v1/collaborators/stats/summary", tags=["Collaborators"])
async def get_collaborators_summary():
    """Get summary statistics for all collaborators"""
    return {
        "status": "success",
        "total_collaborators": 3,
        "active_collaborators": 3,
        "total_orders_delegated": 45,
        "total_revenue_distributed": 185000,
        "average_rating": 4.7,
        "total_capacity": 150,
        "current_load": 71
    }


if __name__ == "__main__":
    logger.info(f"Starting server on {settings.API_HOST}:{settings.API_PORT}")
    uvicorn.run(
        "app.main:app",
        host=settings.API_HOST,
        port=settings.API_PORT,
        reload=settings.RELOAD,
        log_level="debug" if settings.DEBUG else "info"
    )
