"""
Dashboard URL Configuration
"""

from django.urls import path
from . import views

app_name = 'dashboard'

urlpatterns = [
    path('', views.main_dashboard, name='main'),
    path('real-time/', views.real_time_monitor, name='real_time'),
    path('api/snapshot/', views.snapshot_data, name='snapshot_data'),
    path('api/reasoning/', views.reasoning_data, name='reasoning_data'),
    path('api/insights/', views.insights_data, name='insights_data'),
]
