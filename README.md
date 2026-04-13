<div align="center">

# 📡 SLT — Social Listening Tool

![Category](https://img.shields.io/badge/Category-Scalable_Product-purple?style=for-the-badge)
![Stack](https://img.shields.io/badge/Stack-Django_4.2-green?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Active-success?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)

> Real-time social media intelligence platform with AI-powered sentiment analysis and district-wise insights.

</div>

---

## 📋 Overview

SLT is a production-grade social listening and intelligence platform built with Django 4.2. It monitors Twitter/X, news feeds, and public discourse in real time — analyzing sentiment, extracting trending topics, and generating geographic intelligence reports. Powered by async Celery tasks, WebSocket live feeds, and a rich dashboard, SLT turns raw social data into actionable insights.

## 🚀 Category & Code Quality

| Attribute | Rating |
|-----------|--------|
| 🏢 **Category** | 🚀 Scalable Product |
| ⭐ **Code Quality** | ⭐⭐⭐⭐⭐ |
| 🔥 **Completion** | ~80% |
| 💼 **Industry Fit** | GovTech / Media Intelligence / Brand Monitoring |

## ✨ Features

- ✅ Real-time Twitter/X and news feed monitoring
- ✅ AI-powered sentiment analysis (TextBlob + custom NLP)
- ✅ Topic extraction and trend detection
- ✅ District-wise geographic heatmaps and insights
- ✅ WebSocket live dashboard with Chart.js + D3.js visualizations
- ✅ Celery async tasks with Redis message broker
- ✅ REST API (Django REST Framework) for all data endpoints
- ✅ Anomaly detection and automated alert system
- ✅ Modular dashboard: Snapshot, Reasoning, Mitigation, Live Feeds

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Backend Framework** | Django 4.2 |
| **API Layer** | Django REST Framework |
| **Async Tasks** | Celery |
| **Message Broker / Cache** | Redis |
| **WebSockets** | Django Channels |
| **NLP / Sentiment** | TextBlob, BeautifulSoup4 |
| **Social APIs** | Tweepy (Twitter/X API v2) |
| **Database** | PostgreSQL (SQLite for dev) |
| **Frontend** | HTML5, CSS3, JavaScript (ES6+) |
| **Visualizations** | Chart.js, D3.js |

## 🚀 Getting Started

```bash
git clone https://github.com/Adarshrawat26/slt-social-listening
cd slt-social-listening

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set up environment variables
cp .env.example .env  # Fill in your API keys and DB config

# Run migrations
python manage.py migrate

# Start Redis (separate terminal)
redis-server

# Start Celery worker (separate terminal)
celery -A config worker -l info

# Start Celery beat scheduler (separate terminal)
celery -A config beat -l info

# Launch dev server
python manage.py runserver
```

Visit `http://127.0.0.1:8000/` to access the dashboard.

## 📁 Project Structure

```
SLT/
├── config/          # Django project config (settings, URLs, Celery, ASGI)
├── dashboard/       # Main dashboard views and templates
├── monitoring/      # Data collection — models, Celery tasks, WebSocket consumers
├── analytics/       # Sentiment analysis, trend detection, district metrics
├── templates/       # HTML templates (base + dashboard)
├── static/          # CSS, JS (charts, wordcloud, realtime)
├── requirements.txt
└── manage.py
```

## 🔌 Key API Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /api/snapshot/` | Key metrics and sentiment scores |
| `GET /api/reasoning/` | District and topic analysis |
| `GET /api/monitoring/feeds/` | Combined Twitter + news feeds |
| `GET /api/analytics/sentiment/` | Sentiment breakdown |
| `GET /api/analytics/districts/` | Geographic analysis |
| `WS /ws/monitoring/feeds/` | Real-time WebSocket feed |

## 📈 Roadmap — What Can Be Built Next

- [ ] Instagram and LinkedIn API integration
- [ ] Executive PDF intelligence report generation
- [ ] Real-time alerting via email/SMS/Slack webhooks
- [ ] Competitor tracking and brand comparison
- [ ] ML-powered trend forecasting
- [ ] SaaS multi-tenant dashboard with billing
- [ ] API monetization tier (rate-limited public API)
- [ ] Docker + Kubernetes deployment config

---

<div align="center">
Made with ❤️ by <a href="https://github.com/Adarshrawat26">Adarshrawat26</a>
</div>
