import os
import json
import asyncio
from aiokafka import AIOKafkaProducer

KAFKA_BOOTSTRAP_SERVERS = os.environ.get("KAFKA_BOOTSTRAP_SERVERS", "localhost:29092")
KAFKA_TOPIC = "user_events"

producer: AIOKafkaProducer = None

async def get_kafka_producer() -> AIOKafkaProducer:
    global producer
    if producer is None:
        producer = AIOKafkaProducer(
            bootstrap_servers=KAFKA_BOOTSTRAP_SERVERS,
            value_serializer=lambda v: json.dumps(v).encode('utf-8')
        )
        await producer.start()
    return producer

async def send_event(event: dict):
    # Retry mechanism could be implemented here
    try:
        prod = await get_kafka_producer()
        await prod.send_and_wait(KAFKA_TOPIC, event)
    except Exception as e:
        print(f"Error sending event to Kafka: {e}")
