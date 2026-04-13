"""
Analytics URL Configuration
"""

from django.urls import path
from . import views

app_name = 'analytics'

urlpatterns = [
    path('sentiment/', views.sentiment_analysis, name='sentiment'),
    path('trends/', views.trend_analysis, name='trends'),
    path('topics/', views.topic_analysis, name='topics'),
    path('districts/', views.district_analysis, name='districts'),
]
