"""
MongoDB Connection Manager using Motor (Async Driver)
"""

import logging
from motor import motor_asyncio
from contextlib import asynccontextmanager
from app.config import settings, MONGODB_INDEXES, MONGODB_COLLECTIONS

logger = logging.getLogger(__name__)

# Global MongoDB client and database
_client = None
_database = None


async def connect_to_mongo():
    """
    Connect to MongoDB using Motor (async driver)
    Create indexes on collections
    """
    global _client, _database

    try:
        logger.info(f"Connecting to MongoDB: {settings.MONGODB_URL}")

        _client = motor_asyncio.AsyncIOMotorClient(settings.MONGODB_URL)
        _database = _client[settings.MONGODB_DB_NAME]

        # Test connection
        await _client.admin.command("ping")
        logger.info("✅ Successfully connected to MongoDB")

        # Create indexes
        await create_indexes()
        logger.info("✅ Created MongoDB indexes")

    except Exception as e:
        logger.error(f"❌ Failed to connect to MongoDB: {str(e)}")
        raise


async def close_mongo_connection():
    """Close MongoDB connection"""
    global _client

    if _client:
        _client.close()
        logger.info("✅ Closed MongoDB connection")


async def create_indexes():
    """Create MongoDB indexes for better query performance"""
    global _database

    try:
        for collection_name, indexes in MONGODB_INDEXES.items():
            collection = _database[collection_name]

            for index_fields in indexes:
                try:
                    await collection.create_index(index_fields)
                    logger.debug(f"Created index on {collection_name}: {index_fields}")
                except Exception as e:
                    logger.warning(f"Index creation failed for {collection_name}: {str(e)}")

    except Exception as e:
        logger.error(f"Error creating indexes: {str(e)}")


def get_database():
    """Get MongoDB database instance"""
    if _database is None:
        raise RuntimeError("Database not connected. Call connect_to_mongo() first.")
    return _database


def get_collection(collection_name: str):
    """Get specific collection from database"""
    if _database is None:
        raise RuntimeError("Database not connected. Call connect_to_mongo() first.")

    if collection_name not in MONGODB_COLLECTIONS:
        raise ValueError(f"Unknown collection: {collection_name}")

    return _database[collection_name]


# Collection getters
def get_customers_collection():
    """Get customers collection"""
    return get_collection(MONGODB_COLLECTIONS["customers"])


def get_orders_collection():
    """Get orders collection"""
    return get_collection(MONGODB_COLLECTIONS["orders"])


def get_order_items_collection():
    """Get order items collection"""
    return get_collection(MONGODB_COLLECTIONS["order_items"])


def get_channel_logs_collection():
    """Get channel logs collection"""
    return get_collection(MONGODB_COLLECTIONS["channel_logs"])


def get_alerts_collection():
    """Get alerts collection"""
    return get_collection(MONGODB_COLLECTIONS["alerts"])


def get_audit_logs_collection():
    """Get audit logs collection"""
    return get_collection(MONGODB_COLLECTIONS["audit_logs"])


def get_delivery_platforms_collection():
    """Get delivery platforms collection"""
    return get_collection(MONGODB_COLLECTIONS["delivery_platforms"])


def get_revenue_logs_collection():
    """Get revenue logs collection"""
    return get_collection(MONGODB_COLLECTIONS["revenue_logs"])


def get_users_collection():
    """Get users collection"""
    return get_collection(MONGODB_COLLECTIONS["users"])


@asynccontextmanager
async def get_session():
    """Context manager for MongoDB sessions (for transactions)"""
    if _client is None:
        raise RuntimeError("Database not connected")

    session = _client.start_session()
    try:
        yield session
    finally:
        await session.end_session()
