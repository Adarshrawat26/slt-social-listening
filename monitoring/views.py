"""
Monitoring API views
"""

from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.pagination import PageNumberPagination
from django.utils import timezone
from datetime import timedelta
import random


@api_view(['GET'])
def posts_list(request):
    """Get list of social posts with filters"""
    
    # Mock data - replace with actual database queries
    mock_posts = []
    
    for i in range(20):
        mock_posts.append({
            'id': i + 1,
            'platform': random.choice(['twitter', 'news']),
            'author': f'User{i+1}',
            'content': f'Sample post content about Chhattisgarh issues #{i+1}',
            'sentiment': random.choice(['positive', 'neutral', 'negative']),
            'created_at': (timezone.now() - timedelta(minutes=i*5)).isoformat(),
            'likes': random.randint(0, 100),
            'shares': random.randint(0, 50),
            'category': random.choice(['Agriculture', 'Health', 'Education', 'Infrastructure']),
        })
    
    return Response({
        'count': len(mock_posts),
        'results': mock_posts
    })


@api_view(['GET'])
def post_detail(request, post_id):
    """Get detailed information about a specific post"""
    
    mock_post = {
        'id': post_id,
        'platform': 'twitter',
        'author': 'SampleUser',
        'content': 'Detailed post content with analysis',
        'sentiment': 'neutral',
        'sentiment_score': 0.5,
        'created_at': timezone.now().isoformat(),
        'topics': ['Agriculture', 'Government Policy'],
        'entities': ['Chhattisgarh', 'Raipur', 'Chief Minister'],
        'keywords': ['farmers', 'policy', 'subsidy'],
    }
    
    return Response(mock_post)


@api_view(['GET'])
def metrics_list(request):
    """Get calculated metrics"""
    
    metrics = {
        'sentiment_distribution': {
            'positive': 249,
            'neutral': 1576,
            'negative': 344
        },
        'top_topics': [
            {'name': 'Agriculture', 'count': 450},
            {'name': 'Infrastructure', 'count': 380},
            {'name': 'Health', 'count': 320},
            {'name': 'Education', 'count': 290},
            {'name': 'Employment', 'count': 260}
        ],
        'engagement_rate': 8.5,
        'reach': 125000,
        'volume_change': 12.5
    }
    
    return Response(metrics)


@api_view(['GET'])
def alerts_list(request):
    """Get active alerts"""
    
    alerts = [
        {
            'id': 1,
            'title': 'Anomaly Detected in Sentiment',
            'severity': 'high',
            'category': 'sentiment',
            'created_at': timezone.now().isoformat(),
            'resolved': False
        },
        {
            'id': 2,
            'title': 'Spike in Negative Mentions',
            'severity': 'medium',
            'category': 'volume',
            'created_at': (timezone.now() - timedelta(hours=2)).isoformat(),
            'resolved': False
        }
    ]
    
    return Response(alerts)


@api_view(['GET'])
def live_feed(request):
    """Get live content feed"""
    
    feed = {
        'twitter': [
            {
                'id': i,
                'author': f'@user{i}',
                'content': f'RT @ExampleHandle: कृषि संबंधित अद्यतन जानकारी #{i}. #Chhattisgarh #FarmerFirst',
                'sentiment': 'neutral',
                'created_at': (timezone.now() - timedelta(minutes=i*2)).isoformat(),
                'engagement': random.randint(50, 500)
            }
            for i in range(1, 11)
        ],
        'news': [
            {
                'id': i,
                'source': f'News Source {i}',
                'title': f'Breaking: Important development in Chhattisgarh {i}',
                'sentiment': random.choice(['positive', 'neutral', 'negative']),
                'created_at': (timezone.now() - timedelta(hours=i)).isoformat(),
                'url': f'https://example.com/news/{i}'
            }
            for i in range(1, 6)
        ]
    }
    
    return Response(feed)
