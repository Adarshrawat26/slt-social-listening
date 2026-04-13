"""
Analytics views for data analysis and insights
"""

from django.http import JsonResponse
from django.views.decorators.cache import cache_page
import random


@cache_page(60)
def sentiment_analysis(request):
    """Get sentiment analysis data"""
    
    data = {
        'overall_score': 48,
        'distribution': {
            'positive': 249,
            'neutral': 1576,
            'negative': 344
        },
        'by_topic': [
            {'topic': 'Agriculture', 'positive': 14, 'neutral': 186, 'negative': 59},
            {'topic': 'Infrastructure', 'positive': 15, 'neutral': 141, 'negative': 17},
            {'topic': 'Health', 'positive': 6, 'neutral': 110, 'negative': 29},
            {'topic': 'Education', 'positive': 9, 'neutral': 88, 'negative': 19},
            {'topic': 'Employment', 'positive': 17, 'neutral': 104, 'negative': 26},
        ],
        'trend': 'increasing',
        'change': 2
    }
    
    return JsonResponse(data)


@cache_page(60)
def trend_analysis(request):
    """Get trending topics and keywords"""
    
    data = {
        'top_keywords': [
            {'word': 'state', 'count': 850, 'sentiment': 'neutral'},
            {'word': 'Chhattisgarh', 'count': 820, 'sentiment': 'neutral'},
            {'word': 'minister', 'count': 750, 'sentiment': 'neutral'},
            {'word': 'government', 'count': 680, 'sentiment': 'negative'},
            {'word': 'farmers', 'count': 620, 'sentiment': 'negative'},
        ],
        'trending_topics': [
            {'topic': 'Agriculture', 'volume': 665, 'growth': 25},
            {'topic': 'Infrastructure', 'volume': 380, 'growth': 15},
            {'topic': 'Health', 'volume': 280, 'growth': -5},
        ]
    }
    
    return JsonResponse(data)


@cache_page(60)
def topic_analysis(request):
    """Get detailed topic analysis"""
    
    topics = {
        'agriculture': {
            'volume': 665,
            'sentiment_score': 35,
            'subtopics': ['farming', 'subsidy', 'crops', 'irrigation'],
            'key_entities': ['farmers', 'paddy', 'rice']
        },
        'health': {
            'volume': 280,
            'sentiment_score': 42,
            'subtopics': ['hospitals', 'medicine', 'doctors'],
            'key_entities': ['hospital', 'patient', 'treatment']
        },
        'education': {
            'volume': 250,
            'sentiment_score': 45,
            'subtopics': ['schools', 'students', 'teachers'],
            'key_entities': ['school', 'principal', 'student']
        }
    }
    
    return JsonResponse(topics)


@cache_page(60)
def district_analysis(request):
    """Get district-wise analysis"""
    
    districts = {
        'raipur': {'unrest_score': 17, 'volume': 450, 'sentiment': 48},
        'bilaspur': {'unrest_score': 12, 'volume': 320, 'sentiment': 52},
        'durg': {'unrest_score': 8, 'volume': 280, 'sentiment': 55},
        'korba': {'unrest_score': 13, 'volume': 250, 'sentiment': 45},
        'bastar': {'unrest_score': 9, 'volume': 220, 'sentiment': 50},
        'rajnandgaon': {'unrest_score': 6, 'volume': 180, 'sentiment': 58},
        'raigarh': {'unrest_score': 30, 'volume': 380, 'sentiment': 35},
        'surguja': {'unrest_score': 38, 'volume': 420, 'sentiment': 32},
        'janjgir_champa': {'unrest_score': 50, 'volume': 480, 'sentiment': 28},
        'dantewada': {'unrest_score': 14, 'volume': 190, 'sentiment': 46},
        'kanker': {'unrest_score': 14, 'volume': 185, 'sentiment': 47},
        'kondagaon': {'unrest_score': 0, 'volume': 50, 'sentiment': 60}
    }
    
    return JsonResponse(districts)
