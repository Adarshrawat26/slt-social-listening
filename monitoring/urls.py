"""
Monitoring URL Configuration
"""

from django.urls import path
from . import views

app_name = 'monitoring'

urlpatterns = [
    path('posts/', views.posts_list, name='posts_list'),
    path('posts/<int:post_id>/', views.post_detail, name='post_detail'),
    path('metrics/', views.metrics_list, name='metrics_list'),
    path('alerts/', views.alerts_list, name='alerts_list'),
    path('live-feed/', views.live_feed, name='live_feed'),
]
