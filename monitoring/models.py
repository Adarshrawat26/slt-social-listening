"""
Monitoring Models - Data structures for social listening
"""

from django.db import models
from django.utils import timezone


class SocialPost(models.Model):
    """Model for storing social media posts"""
    
    PLATFORM_CHOICES = [
        ('twitter', 'Twitter'),
        ('facebook', 'Facebook'),
        ('instagram', 'Instagram'),
        ('news', 'News'),
    ]
    
    SENTIMENT_CHOICES = [
        ('positive', 'Positive'),
        ('neutral', 'Neutral'),
        ('negative', 'Negative'),
    ]
    
    platform = models.CharField(max_length=20, choices=PLATFORM_CHOICES, db_index=True)
    post_id = models.CharField(max_length=255, unique=True)
    author = models.CharField(max_length=255)
    content = models.TextField()
    url = models.URLField(max_length=500, blank=True)
    
    # Metadata
    created_at = models.DateTimeField(db_index=True)
    fetched_at = models.DateTimeField(auto_now_add=True)
    
    # Engagement metrics
    likes = models.IntegerField(default=0)
    shares = models.IntegerField(default=0)
    comments = models.IntegerField(default=0)
    
    # Analysis
    sentiment = models.CharField(max_length=20, choices=SENTIMENT_CHOICES, null=True, blank=True, db_index=True)
    sentiment_score = models.FloatField(null=True, blank=True)
    topics = models.JSONField(default=list, blank=True)
    entities = models.JSONField(default=list, blank=True)
    keywords = models.JSONField(default=list, blank=True)
    
    # Categorization
    category = models.CharField(max_length=50, blank=True, db_index=True)
    district = models.CharField(max_length=100, blank=True, db_index=True)
    
    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['-created_at', 'platform']),
            models.Index(fields=['sentiment', 'category']),
        ]
    
    def __str__(self):
        return f"{self.platform} - {self.author} - {self.created_at}"


class Metric(models.Model):
    """Model for storing calculated metrics"""
    
    name = models.CharField(max_length=100, db_index=True)
    value = models.FloatField()
    metadata = models.JSONField(default=dict, blank=True)
    calculated_at = models.DateTimeField(auto_now_add=True, db_index=True)
    
    class Meta:
        ordering = ['-calculated_at']
        indexes = [
            models.Index(fields=['name', '-calculated_at']),
        ]
    
    def __str__(self):
        return f"{self.name}: {self.value} at {self.calculated_at}"


class Alert(models.Model):
    """Model for storing alerts and anomalies"""
    
    SEVERITY_CHOICES = [
        ('low', 'Low'),
        ('medium', 'Medium'),
        ('high', 'High'),
        ('critical', 'Critical'),
    ]
    
    title = models.CharField(max_length=255)
    description = models.TextField()
    severity = models.CharField(max_length=20, choices=SEVERITY_CHOICES, db_index=True)
    category = models.CharField(max_length=50, db_index=True)
    
    data = models.JSONField(default=dict, blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True, db_index=True)
    resolved = models.BooleanField(default=False, db_index=True)
    resolved_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return f"[{self.severity}] {self.title}"
