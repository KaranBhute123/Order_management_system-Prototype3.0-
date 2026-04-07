"""
MongoDB Document Models using Pydantic
These models define the schema for MongoDB collections
"""

from datetime import datetime
from typing import Optional, List, Dict, Any
from enum import Enum
from pydantic import BaseModel, Field, ConfigDict
from bson import ObjectId


class PyObjectId(ObjectId):
    """Custom type for MongoDB ObjectId in Pydantic"""

    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v):
        if not ObjectId.is_valid(v):
            raise ValueError(f"Not a valid ObjectId, received: {v}")
        return ObjectId(v)

    @classmethod
    def __get_pydantic_core_schema__(cls, source_type, handler):
        from pydantic_core import core_schema

        return core_schema.json_or_python_schema(
            json_schema=core_schema.str_schema(),
            python_schema=core_schema.union_schema([
                core_schema.is_instance_schema(ObjectId),
                core_schema.chain_schema([
                    core_schema.str_schema(),
                    core_schema.no_info_plain_validator_function(cls.validate),
                ]),
            ]),
            serialization=core_schema.plain_serializer_function_ser_schema(
                lambda instance: str(instance),
                return_schema=core_schema.str_schema(),
                when_used='json',
            ),
        )


class OrderStatus(str, Enum):
    """Order status enum"""
    DRAFT = "draft"
    CONFIRMED = "confirmed"
    APPROVED = "approved"
    BILLING = "billing"
    DELIVERED = "delivered"
    CANCELLED = "cancelled"


class ChannelType(str, Enum):
    """Channel source type"""
    WEBSITE = "website"
    WHATSAPP = "whatsapp"
    EMAIL = "email"
    CALL = "call"
    SWIGGY = "swiggy"
    ZOMATO = "zomato"
    DOORDASH = "doordash"
    UBEREATS = "ubereats"
    GRAB = "grab"
    GRUBHUB = "grubhub"
    JUSTEAT = "justeat"
    DELIVEROO = "deliveroo"


class CustomerModel(BaseModel):
    """Customer Document Model"""

    id: Optional[PyObjectId] = Field(None, alias="_id")
    name: str = Field(..., min_length=1, max_length=255)
    email: Optional[str] = Field(None, max_length=255)
    phone: Optional[str] = Field(None, max_length=20)
    company: Optional[str] = Field(None, max_length=255)
    billing_address: Optional[str] = None
    credit_limit: Optional[float] = 0.0
    is_known_customer: bool = False
    platform_ids: Dict[str, str] = Field(default_factory=dict)  # {platform: platform_customer_id}
    metadata: Dict[str, Any] = Field(default_factory=dict)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    model_config = ConfigDict(populate_by_name=True, arbitrary_types_allowed=True)

    class Config:
        json_schema_extra = {
            "example": {
                "name": "John's Catering",
                "email": "john@catering.com",
                "phone": "+91-9999999999",
                "company": "Tech Corp",
                "is_known_customer": True,
                "credit_limit": 50000
            }
        }


class OrderItemModel(BaseModel):
    """Order Item embedded in Order"""

    item_name: str = Field(..., min_length=1, max_length=255)
    quantity: int = Field(..., gt=0)
    unit_price: float = Field(..., ge=0)
    total_price: float = Field(..., ge=0)
    special_instructions: Optional[str] = None
    category: Optional[str] = None  # appetizers, mains, desserts, etc.


class OrderModel(BaseModel):
    """Order Document Model"""

    id: Optional[PyObjectId] = Field(None, alias="_id")
    customer_id: Optional[PyObjectId] = None
    customer_name: str = Field(..., min_length=1)
    customer_phone: Optional[str] = None
    customer_email: Optional[str] = None

    # Channel Information
    channel_source: ChannelType
    platform_order_id: Optional[str] = None  # For delivery platforms (Swiggy ID, Zomato ID, etc.)

    # Order Details
    order_status: OrderStatus = OrderStatus.DRAFT
    order_date: datetime = Field(default_factory=datetime.utcnow)
    delivery_date: Optional[datetime] = None
    delivery_time: Optional[str] = None  # e.g., "12:00 PM"
    special_requests: Optional[str] = None

    # Items
    items: List[OrderItemModel] = Field(default_factory=list)

    # Pricing & Payment
    subtotal: float = 0.0
    tax: float = 0.0
    delivery_fee: float = 0.0
    platform_commission: float = 0.0  # For delivery platform orders
    total_amount: float = 0.0
    payment_method: Optional[str] = None  # credit_card, upi, cash, etc.
    payment_status: Optional[str] = "pending"  # pending, completed, failed

    # Delivery Information
    delivery_address: Optional[str] = None
    delivery_notes: Optional[str] = None

    # NLP Processing
    confidence_scores: Dict[str, float] = Field(default_factory=dict)
    parsed_items: Optional[Dict[str, Any]] = None

    # Timestamps
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    confirmed_at: Optional[datetime] = None
    approved_at: Optional[datetime] = None
    delivered_at: Optional[datetime] = None

    # Audit
    created_by: Optional[str] = None
    updated_by: Optional[str] = None

    model_config = ConfigDict(populate_by_name=True, arbitrary_types_allowed=True)

    class Config:
        json_schema_extra = {
            "example": {
                "customer_name": "John Doe",
                "customer_phone": "+91-9999999999",
                "channel_source": "website",
                "order_status": "confirmed",
                "items": [
                    {
                        "item_name": "Paneer Tikka",
                        "quantity": 2,
                        "unit_price": 250,
                        "total_price": 500
                    }
                ],
                "total_amount": 550,
                "delivery_date": "2024-01-15",
                "delivery_time": "12:00 PM"
            }
        }


class ChannelLogModel(BaseModel):
    """Channel Log for audit trail - raw and parsed data"""

    id: Optional[PyObjectId] = Field(None, alias="_id")
    order_id: Optional[PyObjectId] = None
    channel: ChannelType
    raw_data: Dict[str, Any]  # Original data from channel
    parsed_data: Optional[Dict[str, Any]] = None  # NLP parsed data
    confidence_scores: Optional[Dict[str, float]] = None
    processing_time_ms: Optional[float] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

    model_config = ConfigDict(populate_by_name=True, arbitrary_types_allowed=True)


class AlertModel(BaseModel):
    """Alert Model for fail-safe system"""

    id: Optional[PyObjectId] = Field(None, alias="_id")
    order_id: Optional[PyObjectId] = None
    alert_type: str  # missing_data, order_aging, system_downtime, platform_down, etc.
    severity: str = Field(..., regex="^(low|medium|high|critical)$")
    message: str
    details: Optional[Dict[str, Any]] = None
    is_resolved: bool = False
    resolved_at: Optional[datetime] = None
    resolved_by: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

    model_config = ConfigDict(populate_by_name=True, arbitrary_types_allowed=True)


class AuditLogModel(BaseModel):
    """Audit Log for compliance"""

    id: Optional[PyObjectId] = Field(None, alias="_id")
    order_id: Optional[PyObjectId] = None
    action: str
    changed_by: str
    changes: Dict[str, Any]  # {field: {old_value, new_value}}
    timestamp: datetime = Field(default_factory=datetime.utcnow)

    model_config = ConfigDict(populate_by_name=True, arbitrary_types_allowed=True)


class DeliveryPlatformConfigModel(BaseModel):
    """Delivery Platform Configuration"""

    id: Optional[PyObjectId] = Field(None, alias="_id")
    platform_name: str  # swiggy, zomato, doordash, etc.
    is_enabled: bool = True
    webhook_enabled: bool = False
    api_key: Optional[str] = None
    api_secret: Optional[str] = None
    webhook_url: Optional[str] = None
    commission_percentage: float = 0.0
    last_sync: Optional[datetime] = None
    sync_status: str = "idle"  # idle, syncing, failed
    sync_error: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    model_config = ConfigDict(populate_by_name=True, arbitrary_types_allowed=True)


class RevenueLogModel(BaseModel):
    """Revenue tracking for each order"""

    id: Optional[PyObjectId] = Field(None, alias="_id")
    order_id: Optional[PyObjectId] = None
    platform: Optional[str] = None
    gross_revenue: float = 0.0
    commission: float = 0.0
    taxes: float = 0.0
    net_revenue: float = 0.0
    settlement_status: str = "pending"  # pending, settled, failed
    settlement_date: Optional[datetime] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

    model_config = ConfigDict(populate_by_name=True, arbitrary_types_allowed=True)
