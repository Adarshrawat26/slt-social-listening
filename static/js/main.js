/**
 * Social Listening Tool - Main JavaScript
 * Handles data fetching, updates, and interactions
 */

// Global state
const state = {
    lastUpdate: null,
    autoRefresh: true,
    refreshInterval: 60000, // 1 minute
    intervalId: null
};

// Initialize dashboard on load
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Social Listening Dashboard Initialized');
    initializeDashboard();
    setupEventListeners();
    startAutoRefresh();
});

/**
 * Initialize dashboard data
 */
async function initializeDashboard() {
    try {
        await Promise.all([
            loadSnapshotData(),
            loadReasoningData(),
            loadInsightsData(),
            loadLiveFeeds()
        ]);
        
        updateTimestamp();
    } catch (error) {
        console.error('Error initializing dashboard:', error);
        showNotification('Error loading dashboard data', 'error');
    }
}

/**
 * Load snapshot metrics
 */
async function loadSnapshotData() {
    try {
        const response = await fetch('/api/snapshot/');
        const data = await response.json();
        
        // Update sentiment score
        document.getElementById('sentimentScore').textContent = data.sentiment_score.value;
        document.getElementById('sentimentChange').textContent = `+${data.sentiment_score.change}`;
        document.getElementById('positiveCount').textContent = data.sentiment_score.positive;
        document.getElementById('neutralCount').textContent = data.sentiment_score.neutral;
        document.getElementById('negativeCount').textContent = data.sentiment_score.negative;
        document.getElementById('dataSource').textContent = data.sentiment_score.data_source;
        
        // Update active conversations
        document.getElementById('activeConversations').textContent = data.active_conversations.total;
        document.getElementById('dominantTribe').textContent = data.active_conversations.dominant;
        
        // Update tribe counts
        const tribes = data.active_conversations.breakdown;
        document.querySelector('[data-tribe="urban"]').textContent = tribes.urban;
        document.querySelector('[data-tribe="tribal"]').textContent = tribes.tribal;
        document.querySelector('[data-tribe="farmer"]').textContent = tribes.farmer;
        document.querySelector('[data-tribe="women"]').textContent = tribes.women;
        document.querySelector('[data-tribe="education"]').textContent = tribes.education;
        
        // Update narrative velocity
        document.getElementById('narrativeVelocity').textContent = `${data.narrative_velocity.value}%`;
        document.getElementById('fastestTag').textContent = data.narrative_velocity.fastest;
        
    } catch (error) {
        console.error('Error loading snapshot data:', error);
    }
}

/**
 * Load reasoning data (districts & topics)
 */
async function loadReasoningData() {
    try {
        const response = await fetch('/api/reasoning/');
        const data = await response.json();
        
        // Populate district heatmap
        populateDistrictHeatmap(data.district_unrest);
        
        // Populate topic-emotion matrix
        populateTopicTable(data.topic_emotion_matrix);
        
    } catch (error) {
        console.error('Error loading reasoning data:', error);
    }
}

/**
 * Populate district heatmap
 */
function populateDistrictHeatmap(districts) {
    const container = document.getElementById('districtHeatmap');
    container.innerHTML = '';
    
    for (const [district, score] of Object.entries(districts)) {
        const div = document.createElement('div');
        div.className = `district-item ${getHeatmapClass(score)}`;
        div.innerHTML = `
            <div class="district-name">${formatDistrictName(district)}</div>
            <div class="district-score">${score}%</div>
        `;
        div.onclick = () => showDistrictDetails(district);
        container.appendChild(div);
    }
}

/**
 * Get heatmap color class based on score
 */
function getHeatmapClass(score) {
    if (score >= 40) return 'heatmap-critical';
    if (score >= 25) return 'heatmap-high';
    if (score >= 10) return 'heatmap-medium';
    return 'heatmap-low';
}

/**
 * Format district name
 */
function formatDistrictName(name) {
    return name.split('_').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
}

/**
 * Show district details (placeholder)
 */
function showDistrictDetails(district) {
    alert(`Detailed analysis for ${formatDistrictName(district)} will be shown here`);
}

/**
 * Populate topic-emotion matrix table
 */
function populateTopicTable(topics) {
    const tbody = document.querySelector('#topicEmotionTable tbody');
    tbody.innerHTML = '';
    
    topics.forEach(topic => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${topic.topic}</strong></td>
            <td class="cell-positive">${topic.positive}</td>
            <td class="cell-neutral">${topic.neutral}</td>
            <td class="cell-negative">${topic.negative}</td>
        `;
        tbody.appendChild(row);
    });
}

/**
 * Load insights data
 */
async function loadInsightsData() {
    try {
        const response = await fetch('/api/insights/');
        const data = await response.json();
        
        // Update metrics
        document.getElementById('intensityScore').textContent = data.issue_intensity.current_score;
        document.getElementById('intensityVolume').textContent = data.issue_intensity.total_volume;
        document.getElementById('intensityStatus').innerHTML = 
            `<span class="status-badge">🔴 ${data.issue_intensity.status}</span>`;
        
        document.getElementById('riskScore').textContent = data.governance_risk.score;
        document.getElementById('riskLevel').textContent = data.governance_risk.level;
        
        document.getElementById('amplificationScore').textContent = `${data.narrative_amplification.score}%`;
        document.getElementById('amplificationStatus').textContent = data.narrative_amplification.status;
        
        document.getElementById('divergenceScore').textContent = `${data.sentiment_divergence.divergence}%`;
        document.getElementById('divergenceStatus').textContent = data.sentiment_divergence.status;
        
        // Initialize word cloud
        createWordCloud(data.word_cloud);
        
        // Initialize charts
        createIntensityChart(data.issue_intensity.time_series);
        createRadarChart(data.institutional_gap);
        createDivergenceChart(data.sentiment_divergence);
        
    } catch (error) {
        console.error('Error loading insights data:', error);
    }
}

/**
 * Load live feeds
 */
async function loadLiveFeeds() {
    try {
        const response = await fetch('/api/monitoring/feeds/');
        const data = await response.json();
        
        // Update Twitter feed
        populateFeed('twitterFeed', data.tweets, 'twitter');
        document.getElementById('twitterCount').textContent = data.tweets.length;
        
        // Update News feed
        populateFeed('newsFeed', data.news, 'news');
        document.getElementById('newsCount').textContent = data.news.length;
        
    } catch (error) {
        console.error('Error loading feeds:', error);
    }
}

/**
 * Populate feed items
 */
function populateFeed(containerId, items, type) {
    const container = document.getElementById(containerId);
    
    if (!items || items.length === 0) {
        container.innerHTML = '<div class="feed-loading">No items available</div>';
        return;
    }
    
    container.innerHTML = items.map(item => {
        if (type === 'twitter') {
            return `
                <div class="feed-item">
                    <div class="feed-meta">
                        <span class="feed-author">${escapeHtml(item.author)}</span>
                        <span class="feed-time">${item.recency}</span>
                    </div>
                    <div class="feed-content">${escapeHtml(item.text)}</div>
                    <div class="feed-footer">
                        <span class="feed-sentiment sentiment-${item.sentiment.toLowerCase()}">
                            ${item.sentiment}
                        </span>
                        <span style="margin-left: auto; font-size: 0.875rem; color: var(--gray-500);">
                            ❤️ ${formatNumber(item.likes)}
                        </span>
                    </div>
                </div>
            `;
        } else {
            return `
                <div class="feed-item">
                    <div class="feed-meta">
                        <span class="feed-author">${escapeHtml(item.source)}</span>
                        <span class="feed-time">${item.recency}</span>
                    </div>
                    <div class="feed-content">
                        <strong>${escapeHtml(item.title)}</strong>
                    </div>
                    <div class="feed-footer">
                        <span class="feed-sentiment sentiment-${item.sentiment.toLowerCase()}">
                            ${item.sentiment}
                        </span>
                        <a href="${item.url}" target="_blank" 
                           style="margin-left: auto; font-size: 0.875rem; color: var(--primary);">
                            Read Full Article →
                        </a>
                    </div>
                </div>
            `;
        }
    }).join('');
}

/**
 * Setup event listeners
 */
function setupEventListeners() {
    // Refresh button
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', refreshData);
    }
    
    // Real-time monitor button
    const realTimeBtn = document.getElementById('realTimeBtn');
    if (realTimeBtn) {
        realTimeBtn.addEventListener('click', () => {
            window.location.href = '/real-time/';
        });
    }
    
    // Search functionality
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') performSearch();
        });
    }
    
    // AI Assistant
    const aiInput = document.getElementById('aiInput');
    if (aiInput) {
        aiInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendAIQuery();
        });
    }
}

/**
 * Refresh all dashboard data
 */
async function refreshData() {
    const btn = document.getElementById('refreshBtn');
    const originalContent = btn.innerHTML;
    
    btn.innerHTML = '<div class="loading"></div> Refreshing...';
    btn.disabled = true;
    
    try {
        await initializeDashboard();
        showNotification('Dashboard refreshed successfully', 'success');
    } catch (error) {
        showNotification('Error refreshing dashboard', 'error');
    } finally {
        btn.innerHTML = originalContent;
        btn.disabled = false;
    }
}

/**
 * Start auto-refresh
 */
function startAutoRefresh() {
    if (state.autoRefresh) {
        state.intervalId = setInterval(() => {
            console.log('🔄 Auto-refreshing dashboard...');
            initializeDashboard();
        }, state.refreshInterval);
    }
}

/**
 * Stop auto-refresh
 */
function stopAutoRefresh() {
    if (state.intervalId) {
        clearInterval(state.intervalId);
        state.intervalId = null;
    }
}

/**
 * Update timestamp
 */
function updateTimestamp() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit' 
    });
    
    const elements = document.querySelectorAll('#updateTime, #lastUpdated');
    elements.forEach(el => {
        if (el) el.textContent = timeString;
    });
    
    state.lastUpdate = now;
}

/**
 * Perform search
 */
function performSearch() {
    const query = document.getElementById('searchInput').value.trim();
    
    if (!query) {
        showNotification('Please enter a search query', 'warning');
        return;
    }
    
    console.log('🔍 Searching for:', query);
    showNotification(`Searching for: ${query}`, 'info');
    
    // TODO: Implement actual search functionality
}

/**
 * Send AI query
 */
function sendAIQuery() {
    const input = document.getElementById('aiInput');
    const query = input.value.trim();
    
    if (!query) return;
    
    console.log('🤖 AI Query:', query);
    showNotification('AI is processing your query...', 'info');
    
    // TODO: Implement actual AI query functionality
    input.value = '';
}

/**
 * Ask AI (from suggestion buttons)
 */
function askAI(question) {
    document.getElementById('aiInput').value = question;
    sendAIQuery();
}

/**
 * Show notification
 */
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: white;
        border-radius: 0.5rem;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    
    const colors = {
        success: '#10B981',
        error: '#EF4444',
        warning: '#F59E0B',
        info: '#3B82F6'
    };
    
    notification.style.borderLeft = `4px solid ${colors[type]}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

/**
 * Utility functions
 */

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatNumber(num) {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
}

// CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Export functions for global access
window.refreshData = refreshData;
window.askAI = askAI;
window.sendAIQuery = sendAIQuery;
