import os
import redis.asyncio as redis
import json

REDIS_URL = os.environ.get("REDIS_URL", "redis://localhost:6379")

redis_client = redis.from_url(REDIS_URL, decode_responses=True)

async def get_trending_products():
    """
    Fetch trending products from Redis. The stream-processor will update these.
    Expected structure in Redis: 'trending_products': JSON array or multiple keys
    For simplicity, let's assume 'trending_products' holds a JSON string of a list of dicts.
    """
    try:
        data = await redis_client.get("trending_products")
        if data:
            return json.loads(data)
        return []
    except Exception as e:
        print(f"Error fetching from Redis: {e}")
        return []
