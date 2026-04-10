/**
 * Hard Behavior Tracker
 * Connects to the FastAPI backend to track page views and interactions.
 * Usage: Include this snippet on your frontend application and initialize it.
 */

class HerdBehaviorTracker {
    constructor(config) {
        this.endpoint = config.endpoint || 'http://localhost:8000/track';
        this.userId = config.userId || this.generateVisitorId();
    }

    generateVisitorId() {
        // Simple distinct ID for anonymous tracking
        let vid = localStorage.getItem('herd_vid');
        if (!vid) {
            vid = 'user_' + Math.random().toString(36).substring(2, 15);
            localStorage.setItem('herd_vid', vid);
        }
        return vid;
    }

    async track(action, productId) {
        const payload = {
            user_id: this.userId,
            product_id: String(productId),
            action: action,
            timestamp: Date.now() / 1000.0
        };

        try {
            // Using sendBeacon for better performance if possible, else fetch
            if (navigator.sendBeacon) {
                const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
                navigator.sendBeacon(this.endpoint, blob);
            } else {
                fetch(this.endpoint, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(payload)
                });
            }
        } catch (e) {
            console.error('Failed to send herd tracking event', e);
        }
    }

    // Sugar methods
    viewProduct(productId) {
        this.track('product_view', productId);
    }

    addToCart(productId) {
        this.track('add_to_cart', productId);
    }
}

// Expose globally
window.HerdTracker = HerdBehaviorTracker;
