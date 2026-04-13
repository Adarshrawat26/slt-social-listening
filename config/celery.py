"""
Celery configuration for async tasks.
"""

import os
from celery import Celery
from celery.schedules import crontab

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')

app = Celery('config')
app.config_from_object('django.conf:settings', namespace='CELERY')
app.autodiscover_tasks()

# Periodic tasks
app.conf.beat_schedule = {
    'fetch-twitter-data-every-5-minutes': {
        'task': 'monitoring.tasks.fetch_twitter_data',
        'schedule': crontab(minute='*/5'),
    },
    'fetch-news-data-every-10-minutes': {
        'task': 'monitoring.tasks.fetch_news_data',
        'schedule': crontab(minute='*/10'),
    },
    'analyze-sentiment-every-minute': {
        'task': 'analytics.tasks.analyze_sentiment',
        'schedule': crontab(minute='*/1'),
    },
    'calculate-metrics-every-hour': {
        'task': 'analytics.tasks.calculate_metrics',
        'schedule': crontab(minute=0),
    },
}
