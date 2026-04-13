"""
Analytics models for storing aggregated metrics and insights
"""

from django.db import models


class MetricSnapshot(models.Model):
    """Time-series metric snapshots"""
    
    metric_name = models.CharField(max_length=100, db_index=True)
    value = models.FloatField()
    metadata = models.JSONField(default=dict)
    
    timestamp = models.DateTimeField(auto_now_add=True, db_index=True)
    
    class Meta:
        ordering = ['-timestamp']
        indexes = [
            models.Index(fields=['metric_name', '-timestamp']),
        ]
    
    def __str__(self):
        return f"{self.metric_name}: {self.value}"
