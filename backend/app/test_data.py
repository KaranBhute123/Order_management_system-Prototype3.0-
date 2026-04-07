"""
Test/Mock Data for API Development
Use this to test endpoints without real MongoDB or APIs
"""

# Sample test orders
SAMPLE_ORDERS = [
    {
        "customer_name": "John Corp",
        "customer_phone": "+91-9999999999",
        "customer_email": "john@corp.com",
        "channel_source": "website",
        "items": [
            {
                "item_name": "Paneer Tikka",
                "quantity": 2,
                "unit_price": 250,
                "special_instructions": "Less spicy"
            },
            {
                "item_name": "Butter Chicken",
                "quantity": 1,
                "unit_price": 320,
                "special_instructions": None
            }
        ],
        "delivery_date": "2026-04-08",
        "delivery_time": "12:00 PM",
        "delivery_address": "123 Business Park, Delhi"
    },
    {
        "customer_name": "Acme Inc",
        "customer_phone": "+91-8888888888",
        "customer_email": "orders@acme.com",
        "channel_source": "whatsapp",
        "items": [
            {
                "item_name": "Vegetarian Biryani",
                "quantity": 5,
                "unit_price": 180,
                "special_instructions": "Extra mint"
            }
        ],
        "delivery_date": "2026-04-08",
        "delivery_time": "01:00 PM",
        "delivery_address": "456 Tech Valley, Bangalore"
    },
    {
        "customer_name": "Tech Labs",
        "customer_phone": "+91-7777777777",
        "customer_email": "catering@techlabs.com",
        "channel_source": "email",
        "items": [
            {
                "item_name": "Samosa",
                "quantity": 50,
                "unit_price": 15,
                "special_instructions": None
            },
            {
                "item_name": "Gulab Jamun",
                "quantity": 30,
                "unit_price": 20,
                "special_instructions": "Keep warm"
            }
        ],
        "delivery_date": "2026-04-08",
        "delivery_time": "03:00 PM",
        "delivery_address": "789 Innovation Hub, Hyderabad"
    }
]

# Sample Swiggy webhook response (mock)
MOCK_SWIGGY_ORDER = {
    "event_id": "swiggy_event_12345",
    "event_type": "ORDER_PLACED",
    "order_id": "SWG-2026-00001",
    "customer_name": "Swiggy Customer",
    "customer_phone": "+91-9876543210",
    "delivery_address": "123 Main St, Delhi",
    "items": [
        {
            "name": "Paneer Tikka",
            "quantity": 2,
            "price": 250
        },
        {
            "name": "Butter Naan",
            "quantity": 4,
            "price": 60
        }
    ],
    "order_value": 560,
    "delivery_fee": 50,
    "commission": 150,
    "net_amount": 410,
    "delivery_time": "30-40 mins",
    "payment_method": "ONLINE",
    "timestamp": "2026-04-07T14:30:00Z"
}

# Sample Zomato webhook response (mock)
MOCK_ZOMATO_ORDER = {
    "event_id": "zomato_event_54321",
    "event_type": "ORDER_NEW",
    "order_id": "ZOM-2026-00002",
    "customer_details": {
        "name": "Zomato Customer",
        "phone": "+91-9111111111",
        "address": "456 Park Ave, Bangalore"
    },
    "order_items": [
        {
            "item_name": "Chikhalwali",
            "quantity": 1,
            "price": 299
        }
    ],
    "order_total": 349,
    "delivery_time": "45 mins",
    "payment_status": "COMPLETED",
    "timestamp": "2026-04-07T15:45:00Z"
}

# Sample NLP parsing results (for email/WhatsApp text)
MOCK_NLP_PARSED_ORDER = {
    "confidence_score": 0.92,
    "extracted_fields": {
        "customer_name": "Prime Catering",
        "customer_phone": "+91-9000000000",
        "items": [
            {
                "item_name": "Vegetable Manchurian",
                "quantity": 10,
                "unit_price": 120,
                "confidence": 0.95
            },
            {
                "item_name": "Fried Rice",
                "quantity": 10,
                "unit_price": 100,
                "confidence": 0.88
            }
        ],
        "delivery_date": "2026-04-09",
        "delivery_time": "06:00 PM",
        "delivery_address": "101 Corporate Plaza, Mumbai",
        "special_requests": "Vegetarian only, no onions"
    },
    "raw_text": "Hi, we need 10 portions of vegetable manchurian and 10 fried rice for tmrw 6pm at 101 Corporate Plaza Mumbai. Vegetarian only, no onions please. -Prime Catering +91-9000000000"
}

# Test response structure
TEST_API_RESPONSE = {
    "status": "success",
    "message": "Test response - Using mock data",
    "mode": "development",
    "data": SAMPLE_ORDERS[0]
}
