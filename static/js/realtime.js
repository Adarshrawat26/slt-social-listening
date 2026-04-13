/**
 * Real-time Dashboard JavaScript
 * Handles WebSocket connections and live updates
 */

let ws = null;
let reconnectAttempts = 0;
const maxReconnectAttempts = 5;

/**
 * Initialize WebSocket connection
 */
function initWebSocket() {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const host = window.location.host;
    const wsUrl = `${protocol}//${host}/ws/monitoring/feeds/`;
    
    try {
        ws = new WebSocket(wsUrl);
        
        ws.onopen = () => {
            console.log('✅ WebSocket connected');
            reconnectAttempts = 0;
            updateConnectionStatus(true);
        };
        
        ws.onmessage = (event) => {
            const data = JSON.parse(event.data);
            handleRealtimeUpdate(data);
        };
        
        ws.onerror = (error) => {
            console.error('❌ WebSocket error:', error);
            updateConnectionStatus(false);
        };
        
        ws.onclose = () => {
            console.log('🔌 WebSocket disconnected');
            updateConnectionStatus(false);
            attemptReconnect();
        };
        
    } catch (error) {
        console.error('Failed to initialize WebSocket:', error);
        updateConnectionStatus(false);
    }
}

/**
 * Attempt to reconnect WebSocket
 */
function attemptReconnect() {
    if (reconnectAttempts < maxReconnectAttempts) {
        reconnectAttempts++;
        const delay = Math.min(1000 * Math.pow(2, reconnectAttempts), 30000);
        
        console.log(`🔄 Reconnecting in ${delay/1000} seconds... (Attempt ${reconnectAttempts}/${maxReconnectAttempts})`);
        
        setTimeout(() => {
            initWebSocket();
        }, delay);
    } else {
        console.error('❌ Max reconnect attempts reached');
        showNotification('Real-time connection failed. Please refresh the page.', 'error');
    }
}

/**
 * Update connection status indicator
 */
function updateConnectionStatus(connected) {
    const indicator = document.getElementById('connectionStatus');
    if (!indicator) return;
    
    if (connected) {
        indicator.className = 'status-connected';
        indicator.textContent = '● Connected';
    } else {
        indicator.className = 'status-disconnected';
        indicator.textContent = '○ Disconnected';
    }
}

/**
 * Handle real-time data updates
 */
function handleRealtimeUpdate(data) {
    console.log('📊 Real-time update received:', data);
    
    switch (data.type) {
        case 'new_post':
            addNewPost(data.post);
            break;
        case 'metric_update':
            updateMetric(data.metric, data.value);
            break;
        case 'alert':
            showAlert(data.alert);
            break;
        default:
            console.log('Unknown update type:', data.type);
    }
}

/**
 * Add new post to feed
 */
function addNewPost(post) {
    const feedId = post.platform === 'twitter' ? 'twitterFeed' : 'newsFeed';
    const feed = document.getElementById(feedId);
    
    if (!feed) return;
    
    const postElement = createPostElement(post);
    
    // Add with animation
    postElement.style.opacity = '0';
    postElement.style.transform = 'translateY(-20px)';
    
    feed.insertBefore(postElement, feed.firstChild);
    
    setTimeout(() => {
        postElement.style.transition = 'all 0.5s ease';
        postElement.style.opacity = '1';
        postElement.style.transform = 'translateY(0)';
    }, 10);
    
    // Remove oldest if more than 20 posts
    const posts = feed.querySelectorAll('.feed-item');
    if (posts.length > 20) {
        posts[posts.length - 1].remove();
    }
    
    // Update count
    updateFeedCount(feedId);
}

/**
 * Create post element
 */
function createPostElement(post) {
    const div = document.createElement('div');
    div.className = 'feed-item';
    
    div.innerHTML = `
        <div class="feed-meta">
            <span class="feed-author">${escapeHtml(post.author)}</span>
            <span class="feed-time">Just now</span>
        </div>
        <div class="feed-content">${escapeHtml(post.content)}</div>
        <div class="feed-footer">
            <span class="feed-sentiment sentiment-${post.sentiment.toLowerCase()}">
                ${post.sentiment}
            </span>
        </div>
    `;
    
    return div;
}

/**
 * Update metric value
 */
function updateMetric(metricName, value) {
    const element = document.getElementById(metricName);
    if (!element) return;
    
    // Animate value change
    const currentValue = parseFloat(element.textContent) || 0;
    animateValue(element, currentValue, value, 1000);
}

/**
 * Animate value change
 */
function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        
        element.textContent = Math.round(current);
    }, 16);
}

/**
 * Show alert notification
 */
function showAlert(alert) {
    showNotification(`ALERT: ${alert.title}`, 'error');
    
    // Could also add to alerts section
    const alertsContainer = document.getElementById('alertsList');
    if (alertsContainer) {
        const alertElement = document.createElement('div');
        alertElement.className = `alert-item alert-${alert.severity}`;
        alertElement.innerHTML = `
            <strong>${alert.title}</strong>
            <p>${alert.description}</p>
            <small>${new Date().toLocaleTimeString()}</small>
        `;
        alertsContainer.insertBefore(alertElement, alertsContainer.firstChild);
    }
}

/**
 * Update feed count
 */
function updateFeedCount(feedId) {
    const feed = document.getElementById(feedId);
    if (!feed) return;
    
    const count = feed.querySelectorAll('.feed-item').length;
    const countElement = document.getElementById(
        feedId === 'twitterFeed' ? 'twitterCount' : 'newsCount'
    );
    
    if (countElement) {
        countElement.textContent = count;
    }
}

/**
 * Send message through WebSocket
 */
function sendWebSocketMessage(message) {
    if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify(message));
    } else {
        console.error('WebSocket is not connected');
    }
}

/**
 * Close WebSocket connection
 */
function closeWebSocket() {
    if (ws) {
        ws.close();
        ws = null;
    }
}

// Initialize on page load if on real-time page
document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.includes('/real-time')) {
        initWebSocket();
    }
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    closeWebSocket();
});

// Export functions
window.initWebSocket = initWebSocket;
window.closeWebSocket = closeWebSocket;
window.sendWebSocketMessage = sendWebSocketMessage;
