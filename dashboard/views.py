"""
Dashboard views with mock data for frontend development.
Replace with real API calls when ready.
"""

from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.cache import cache_page
from datetime import datetime, timedelta
import random


def main_dashboard(request):
    """Main dashboard view"""
    context = {
        'title': 'Chhattisgarh Strategic Governance Dashboard',
        'subtitle': 'Macro-trends, Regional Health & Policy-impact Reasoning',
        'last_updated': datetime.now().strftime('%H:%M:%S')
    }
    return render(request, 'dashboard/main.html', context)


def real_time_monitor(request):
    """Real-time monitoring view"""
    context = {
        'title': 'Real-Time Monitor',
    }
    return render(request, 'dashboard/real_time.html', context)


@cache_page(60)  # Cache for 1 minute
def snapshot_data(request):
    """API endpoint for snapshot metrics"""
    data = {
        'sentiment_score': {
            'value': 48,
            'change': 2,
            'positive': 249,
            'neutral': 1576,
            'negative': 344,
            'data_source': '2160 items (DB)'
        },
        'active_conversations': {
            'total': 5,
            'dominant': 'Urban',
            'breakdown': {
                'urban': 665,
                'tribal': 264,
                'farmer': 259,
                'women': 150,
                'education': 106
            }
        },
        'narrative_velocity': {
            'value': 100,
            'status': 'Normal',
            'fastest': '#Chhattisgarh'
        }
    }
    return JsonResponse(data)


@cache_page(60)
def reasoning_data(request):
    """API endpoint for reasoning matrix"""
    data = {
        'district_unrest': {
            'raipur': 17,
            'bilaspur': 12,
            'durg': 8,
            'korba': 13,
            'bastar': 9,
            'rajnandgaon': 6,
            'raigarh': 30,
            'surguja': 38,
            'janjgir_champa': 50,
            'dantewada': 14,
            'kanker': 14,
            'kondagaon': 0
        },
        'topic_emotion_matrix': [
            {'topic': 'Agriculture', 'positive': 14, 'neutral': 186, 'negative': 59},
            {'topic': 'Infrastructure', 'positive': 15, 'neutral': 141, 'negative': 17},
            {'topic': 'Health', 'positive': 6, 'neutral': 110, 'negative': 29},
            {'topic': 'Education', 'positive': 9, 'neutral': 88, 'negative': 19},
            {'topic': 'Employment', 'positive': 17, 'neutral': 104, 'negative': 26},
        ]
    }
    return JsonResponse(data)


@cache_page(60)
def insights_data(request):
    """API endpoint for additional insights"""
    
    # Generate mock time series data for issue intensity
    now = datetime.now()
    time_series = []
    for i in range(7):
        date = (now - timedelta(days=6-i)).strftime('%b %d')
        value = random.randint(0, 90) if i != 3 else 85  # Peak on day 3
        time_series.append({'date': date, 'value': value})
    
    data = {
        'word_cloud': [
            {'word': 'state', 'size': 80},
            {'word': 'Chhattisgarh', 'size': 75},
            {'word': 'minister', 'size': 70},
            {'word': 'government', 'size': 65},
            {'word': 'raipur', 'size': 60},
            {'word': 'under', 'size': 55},
            {'word': 'farmers', 'size': 50},
            {'word': 'forest', 'size': 48},
            {'word': 'police', 'size': 45},
            {'word': 'paddy', 'size': 43},
            {'word': 'court', 'size': 40},
            {'word': 'india', 'size': 38},
            {'word': 'district', 'size': 35},
            {'word': 'which', 'size': 33},
            {'word': 'after', 'size': 30},
            {'word': 'chief', 'size': 28},
            {'word': 'development', 'size': 25},
            {'word': 'other', 'size': 23},
            {'word': 'people', 'size': 20},
        ],
        'issue_intensity': {
            'current_score': 19,
            'total_volume': 19,
            'status': 'Anomaly Detected',
            'time_series': time_series
        },
        'governance_risk': {
            'score': 8,
            'level': 'LOW',
            'breakdown': {
                'negative_sentiment': 15,
                'grievances': 8,
                'corruption': 3
            }
        },
        'narrative_amplification': {
            'score': 8,
            'status': 'NEEDS IMPROVEMENT',
            'effectiveness': 'Communication Effectiveness'
        },
        'sentiment_divergence': {
            'news': 40,
            'social': 45,
            'divergence': 2,
            'status': 'STABLE'
        },
        'institutional_gap': {
            'energy': 12,
            'health': 55,
            'education': 45,
            'agriculture': 25,
            'police': 18,
            'revenue': 22,
            'forest': 30,
            'public_works': 80
        }
    }
    return JsonResponse(data)
