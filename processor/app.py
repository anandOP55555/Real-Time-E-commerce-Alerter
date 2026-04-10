import asyncio
import os
import redis.asyncio as redis
import json
import logging
import numpy as np
from aiokafka import AIOKafkaConsumer

KAFKA_BOOTSTRAP_SERVERS = os.environ.get("KAFKA_BOOTSTRAP_SERVERS", "kafka:9092")
REDIS_URL = os.environ.get("REDIS_URL", "redis://redis:6379")

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

r = redis.from_url(REDIS_URL, decode_responses=True)

async def process_event_for_product(product_id: str, ts: float):
    key = f"product:{product_id}:events"
    
    # Store timestamp based event
    await r.zadd(key, {str(ts): ts})
    
    # Remove older than 1 hour
    one_hour_ago = ts - 3600
    await r.zremrangebyscore(key, "-inf", one_hour_ago)
    
    # Get all events in the last hour
    events = await r.zrangebyscore(key, one_hour_ago, "+inf")
    
    # Bucket them into 5-minute intervals to find mean and std dev
    buckets = {}
    for e in events:
        e_ts = float(e)
        bucket_ts = e_ts - (e_ts % 300) # 5 min buckets
        buckets[bucket_ts] = buckets.get(bucket_ts, 0) + 1
        
    current_bucket_ts = ts - (ts % 300)
    current_count = buckets.get(current_bucket_ts, 0)
    
    counts = list(buckets.values())
    
    if len(counts) > 2:
        mean = np.mean(counts)
        std = np.std(counts)
        if std > 0:
            z_score = (current_count - mean) / std
        else:
            z_score = 0.0
    else:
        z_score = 0.0
        
    return current_count, z_score


async def consume():
    consumer = AIOKafkaConsumer(
        'user_events',
        bootstrap_servers=KAFKA_BOOTSTRAP_SERVERS,
        group_id="herd_processor_group",
        value_deserializer=lambda m: json.loads(m.decode('utf-8')),
        auto_offset_reset="earliest"
    )
    
    # Wait until kafka is up
    logger.info("Connecting to Kafka...")
    while True:
        try:
            await consumer.start()
            break
        except Exception as e:
            logger.error(f"Failed to connect to Kafka, retrying in 5s... {e}")
            await asyncio.sleep(5)
            
    logger.info("Connected. Waiting for events...")

    try:
        async for msg in consumer:
            event = msg.value
            
            product_id = event.get('product_id')
            if not product_id:
                continue
                
            ts = event.get('timestamp')
            
            current_count, z_score = await process_event_for_product(product_id, ts)
            
            trend_data = {
                "product_id": product_id,
                "current_count": current_count,
                "z_score": round(float(z_score), 2),
                "last_updated": ts
            }
            
            await r.hset("trending_stats", product_id, json.dumps(trend_data))
            await r.zadd("trending_leaderboard", {product_id: z_score})
            
            # Periodically rank top 10
            top_products = await r.zrevrange("trending_leaderboard", 0, 9, withscores=True)
            top_list = []
            for pid, score in top_products:
                data = await r.hget("trending_stats", pid)
                if data:
                    top_list.append(json.loads(data))
                    
            await r.set("trending_products", json.dumps(top_list))
            
            if current_count >= 1:
                logger.warning(f"ALERT! Herd Behavior detected on product {product_id}. Z-Score: {z_score}")
                
                # Write to Excel Document
                try:
                    import openpyxl
                    from openpyxl import Workbook
                    from datetime import datetime
                    
                    excel_path = "/app/data/anomalies.xlsx"
                    
                    # Create directory if it doesn't exist
                    os.makedirs(os.path.dirname(excel_path), exist_ok=True)
                    
                    # Load or create workbook
                    if os.path.exists(excel_path):
                        wb = openpyxl.load_workbook(excel_path)
                        ws = wb.active
                    else:
                        wb = Workbook()
                        ws = wb.active
                        ws.title = "Herd Behavior Anomalies"
                        ws.append(["Timestamp", "Product ID", "Active Users", "Z-Score Velocity"])
                        
                    # Append new anomaly row
                    time_str = datetime.fromtimestamp(ts).strftime('%Y-%m-%d %H:%M:%S')
                    ws.append([time_str, product_id, current_count, z_score])
                    
                    # Save the workbook
                    wb.save(excel_path)
                    logger.info(f"Successfully logged anomaly to Excel sheet for Product {product_id}")
                except Exception as e:
                    logger.error(f"Failed to log to Excel: {e}")

    finally:
        await consumer.stop()

if __name__ == '__main__':
    asyncio.run(consume())
