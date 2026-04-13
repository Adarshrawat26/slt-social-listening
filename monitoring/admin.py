from django.contrib import admin
from .models import SocialPost, Metric, Alert


@admin.register(SocialPost)
class SocialPostAdmin(admin.ModelAdmin):
    list_display = ['post_id', 'platform', 'author', 'sentiment', 'created_at']
    list_filter = ['platform', 'sentiment', 'created_at']
    search_fields = ['content', 'author', 'post_id']
    date_hierarchy = 'created_at'
    readonly_fields = ['fetched_at']

    fieldsets = (
        ('Basic Info', {
            'fields': ('platform', 'post_id', 'author', 'content', 'url')
        }),
        ('Engagement', {
            'fields': ('likes', 'shares', 'comments')
        }),
        ('Analysis', {
            'fields': ('sentiment', 'sentiment_score', 'topics', 'entities', 'keywords')
        }),
        ('Categorization', {
            'fields': ('category', 'district')
        }),
        ('Metadata', {
            'fields': ('created_at', 'fetched_at'),
            'classes': ('collapse',)
        }),
    )


@admin.register(Metric)
class MetricAdmin(admin.ModelAdmin):
    list_display = ['name', 'value', 'calculated_at']
    list_filter = ['name', 'calculated_at']
    search_fields = ['name']
    readonly_fields = ['calculated_at']


@admin.register(Alert)
class AlertAdmin(admin.ModelAdmin):
    list_display = ['title', 'severity', 'resolved', 'created_at']
    list_filter = ['severity', 'resolved', 'created_at']
    search_fields = ['title', 'description']
    date_hierarchy = 'created_at'
    readonly_fields = ['created_at']

    fieldsets = (
        ('Alert Info', {
            'fields': ('title', 'description', 'severity')
        }),
        ('Resolution', {
            'fields': ('resolved', 'resolved_at')
        }),
        ('Data', {
            'fields': ('data',),
            'classes': ('collapse',)
        }),
        ('Metadata', {
            'fields': ('created_at',),
            'classes': ('collapse',)
        }),
    )
