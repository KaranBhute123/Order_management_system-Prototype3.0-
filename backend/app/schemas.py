"""
Pydantic Schemas for API Request/Response Validation
"""

from typing import Optional, List, Dict, Any
from pydantic import BaseModel, Field, EmailStr
from datetime import datetime
from app.models import OrderStatus, ChannelType


class OrderItemSchema(BaseModel):
    """Order Item Schema"""

    item_name: str
    quantity: int = Field(..., gt=0)
    unit_price: float = Field(..., ge=0)
    special_instructions: Optional[str] = None

    class Config:
        json_schema_extra = {
            "example": {
                "item_name": "Paneer Tikka",
                "quantity": 2,
                "unit_price": 250,
                "special_instructions": "Less spicy"
            }
        }


class CreateOrderSchema(BaseModel):
    """Create Order Request Schema"""

    customer_name: str = Field(..., min_length=1, max_length=255)
    customer_phone: Optional[str] = None
    customer_email: Optional[EmailStr] = None
    channel_source: ChannelType
    items: List[OrderItemSchema]
    delivery_date: Optional[datetime] = None
    delivery_time: Optional[str] = None
    delivery_address: Optional[str] = None
    special_requests: Optional[str] = None
    payment_method: Optional[str] = None

    class Config:
        json_schema_extra = {
            "example": {
                "customer_name": "John Doe",
                "customer_phone": "+91-9999999999",
                "customer_email": "john@example.com",
                "channel_source": "website",
                "items": [
                    {
                        "item_name": "Paneer Tikka",
                        "quantity": 2,
                        "unit_price": 250
                    }
                ],
                "delivery_date": "2024-01-15",
                "delivery_time": "12:00 PM",
                "delivery_address": "123 Main St"
            }
        }


class UpdateOrderSchema(BaseModel):
    """Update Order Request Schema"""

    order_status: Optional[OrderStatus] = None
    special_requests: Optional[str] = None
    delivery_address: Optional[str] = None
    delivery_time: Optional[str] = None
    items: Optional[List[OrderItemSchema]] = None

    class Config:
        json_schema_extra = {
            "example": {
                "order_status": "approved",
                "delivery_time": "1:00 PM"
            }
        }


class OrderResponseSchema(BaseModel):
    """Order Response Schema"""

    id: Optional[str] = Field(None, alias="_id")
    customer_name: str
    customer_phone: Optional[str] = None
    channel_source: ChannelType
    order_status: OrderStatus
    items: List[OrderItemSchema]
    total_amount: float
    delivery_date: Optional[datetime] = None
    delivery_time: Optional[str] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        populate_by_name = True
        json_schema_extra = {
            "example": {
                "_id": "507f1f77bcf86cd799439011",
                "customer_name": "John Doe",
                "channel_source": "website",
                "order_status": "confirmed",
                "total_amount": 550,
                "created_at": "2024-01-15T10:00:00"
            }
        }


class CustomerSchema(BaseModel):
    """Customer Schema"""

    name: str = Field(..., min_length=1, max_length=255)
    email: Optional[str] = None
    phone: Optional[str] = None
    company: Optional[str] = None
    billing_address: Optional[str] = None
    credit_limit: Optional[float] = 0.0
    is_known_customer: bool = False

    class Config:
        json_schema_extra = {
            "example": {
                "name": "ABC Corporation",
                "email": "contact@abc.com",
                "phone": "+91-9999999999",
                "company": "ABC Corp",
                "credit_limit": 50000
            }
        }


class CustomerResponseSchema(BaseModel):
    """Customer Response Schema"""

    id: Optional[str] = Field(None, alias="_id")
    name: str
    email: Optional[str] = None
    phone: Optional[str] = None
    company: Optional[str] = None
    is_known_customer: bool
    created_at: datetime

    class Config:
        populate_by_name = True


class AlertSchema(BaseModel):
    """Alert Schema"""

    alert_type: str
    severity: str = Field(..., regex="^(low|medium|high|critical)$")
    message: str
    order_id: Optional[str] = None
    details: Optional[Dict[str, Any]] = None

    class Config:
        json_schema_extra = {
            "example": {
                "alert_type": "order_aging",
                "severity": "high",
                "message": "Order #123 not started after 30 minutes",
                "order_id": "507f1f77bcf86cd799439011"
            }
        }


class AlertResponseSchema(BaseModel):
    """Alert Response Schema"""

    id: Optional[str] = Field(None, alias="_id")
    alert_type: str
    severity: str
    message: str
    is_resolved: bool
    created_at: datetime

    class Config:
        populate_by_name = True


class DashboardSummarySchema(BaseModel):
    """Dashboard Summary Schema"""

    total_orders_today: int
    confirmed_orders: int
    billing_orders: int
    delivered_orders: int
    pending_alerts: int
    active_channels: List[str]
    total_revenue_today: float
    top_platform: Optional[str] = None

    class Config:
        json_schema_extra = {
            "example": {
                "total_orders_today": 45,
                "confirmed_orders": 30,
                "billing_orders": 10,
                "delivered_orders": 5,
                "pending_alerts": 2,
                "active_channels": ["website", "swiggy", "zomato"],
                "total_revenue_today": 25000
            }
        }


class ChannelStatsSchema(BaseModel):
    """Channel Performance Statistics"""

    channel: ChannelType
    total_orders: int
    confirmed_orders: int
    avg_order_value: float
    total_revenue: float
    error_rate: float  # percentage

    class Config:
        json_schema_extra = {
            "example": {
                "channel": "swiggy",
                "total_orders": 150,
                "confirmed_orders": 140,
                "avg_order_value": 500,
                "total_revenue": 75000,
                "error_rate": 2.5
            }
        }


class AnalyticsSchema(BaseModel):
    """Analytics Response Schema"""

    date: str
    total_orders: int
    total_revenue: float
    confirmed_rate: float  # percentage
    average_processing_time: float  # minutes
    platform_breakdown: Dict[ChannelType, int]

    class Config:
        json_schema_extra = {
            "example": {
                "date": "2024-01-15",
                "total_orders": 150,
                "total_revenue": 100000,
                "confirmed_rate": 92.5,
                "average_processing_time": 12.5,
                "platform_breakdown": {
                    "website": 40,
                    "swiggy": 60,
                    "zomato": 50
                }
            }
        }


class ErrorSchema(BaseModel):
    """Error Response Schema"""

    status_code: int
    message: str
    error_type: str
    details: Optional[Dict[str, Any]] = None

    class Config:
        json_schema_extra = {
            "example": {
                "status_code": 400,
                "message": "Invalid order data",
                "error_type": "validation_error",
                "details": {"items": "At least one item is required"}
            }
        }
