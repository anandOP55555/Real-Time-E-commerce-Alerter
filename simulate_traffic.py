import requests
import random
import time
import threading

API_URL = "http://localhost:8000/track"
PRODUCTS = [f"{i}" for i in range(1, 21)] + ["42"]  # 20 products + viral product
ACTIONS = ["product_view", "add_to_cart", "wishlist_action"]

def generate_historical_baseline():
    """Generate 1 hour of simulated baseline traffic."""
    print("Generating 1 hour of baseline background traffic...")
    now = time.time()
    
    # Generate 1 hour = 60 minutes = 12 * 5-minute intervals
    # We want to populate buckets.
    for mins_ago in reversed(range(1, 61)):
        # Generate some random events for this minute
        ts = now - (mins_ago * 60)
        
        # 5 random background events per minute
        for _ in range(5):
            product = random.choice(PRODUCTS)
            payload = {
                "user_id": f"historical_user_{random.randint(1,100)}",
                "product_id": product,
                "action": "product_view",
                "timestamp": ts
            }
            try:
                requests.post(API_URL, json=payload)
            except Exception:
                pass
    
    time.sleep(2)

def simulate_user(user_id):
    """Simulate a single user navigating the site in the current moment."""
    target_product = "42"  # The viral product
    
    for _ in range(random.randint(5, 20)):
        if random.random() < 0.8:
            product = target_product
        else:
            product = random.choice(PRODUCTS)
            
        payload = {
            "user_id": f"current_user_{user_id}",
            "product_id": product,
            "action": random.choice(ACTIONS),
            "timestamp": time.time()
        }
        
        try:
            requests.post(API_URL, json=payload)
        except Exception:
            pass
            
        time.sleep(random.uniform(0.1, 0.5))

def run_simulation(num_users=100):
    generate_historical_baseline()
    
    print(f"Generating herd behavior spike for {num_users} users...")
    threads = []
    
    for i in range(num_users):
        t = threading.Thread(target=simulate_user, args=(i,))
        t.start()
        threads.append(t)
        time.sleep(0.02) # Ramp up quickly
        
    for t in threads:
        t.join()
        
    print("Simulation complete.")

if __name__ == "__main__":
    run_simulation(200)
