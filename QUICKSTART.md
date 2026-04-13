# Quick Start Guide

## 🚀 Running the Project

Follow these steps to get the Social Listening Tool up and running on your local machine.

### Step 1: Install Python Dependencies

Make sure you have Python 3.10+ installed, then:

```bash
# Create virtual environment
python3 -m venv venv

# Activate virtual environment
# On macOS/Linux:
source venv/bin/activate
# On Windows:
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

### Step 2: Set Up Environment Variables

```bash
# Copy the example environment file
cp .env.example .env

# Edit .env and add your API keys (optional for now)
# The app will work with mock data without API keys
```

### Step 3: Initialize Database

```bash
# Create database tables
python manage.py makemigrations
python manage.py migrate

# Create an admin user
python manage.py createsuperuser
```

### Step 4: Collect Static Files

```bash
python manage.py collectstatic --noinput
```

### Step 5: Start Required Services

You need to run these in **separate terminal windows**:

#### Terminal 1: Redis Server

```bash
# macOS (with Homebrew):
redis-server

# Linux:
sudo systemctl start redis

# Windows:
# Download and run Redis from https://github.com/microsoftarchive/redis/releases
```

#### Terminal 2: Celery Worker

```bash
# Activate virtual environment first
source venv/bin/activate  # or venv\Scripts\activate on Windows

# Start Celery worker
celery -A config worker -l info
```

#### Terminal 3: Celery Beat (Optional - for scheduled tasks)

```bash
# Activate virtual environment first
source venv/bin/activate

# Start Celery beat
celery -A config beat -l info
```

#### Terminal 4: Django Development Server

```bash
# Activate virtual environment first
source venv/bin/activate

# Start Django server
python manage.py runserver
```

### Step 6: Access the Dashboard

Open your web browser and navigate to:

```
http://127.0.0.1:8000/
```

You should see the main dashboard with mock data!

## 🎯 Quick Test

To verify everything is working:

1. **Main Dashboard**: Visit `http://127.0.0.1:8000/`
   - Should display all metrics with mock data
   - Check if charts are rendering
   - Verify feeds are showing sample tweets and news

2. **Admin Panel**: Visit `http://127.0.0.1:8000/admin/`
   - Login with your superuser credentials
   - Check if models are registered

3. **API Endpoints**: Test these URLs:
   - `http://127.0.0.1:8000/api/snapshot/`
   - `http://127.0.0.1:8000/api/reasoning/`
   - `http://127.0.0.1:8000/api/insights/`

## 🔧 Troubleshooting

### Redis Connection Error

```bash
# Check if Redis is running
redis-cli ping
# Should return: PONG

# If not running, start it
redis-server
```

### Import Errors

```bash
# Make sure virtual environment is activated
# Reinstall dependencies
pip install -r requirements.txt --force-reinstall
```

### Static Files Not Loading

```bash
# Collect static files again
python manage.py collectstatic --noinput

# Make sure DEBUG=True in settings for development
```

### Port Already in Use

```bash
# Use a different port
python manage.py runserver 8080

# Or find and kill the process using port 8000
# macOS/Linux:
lsof -ti:8000 | xargs kill -9

# Windows:
netstat -ano | findstr :8000
# Then: taskkill /PID <PID> /F
```

## 📱 Features to Test

1. **Refresh Data Button**: Click to reload all dashboard metrics
2. **Search**: Try searching for topics in the search bar
3. **District Heatmap**: Click on different districts
4. **Topic Matrix**: View sentiment breakdown by topic
5. **Live Feeds**: Scroll through Twitter and news feeds
6. **Charts**: Hover over charts to see tooltips
7. **Word Cloud**: Click on words to search
8. **AI Assistant**: Try the suggestion buttons

## 🔌 Integrating Real APIs

### Twitter API Setup

1. Get API keys from [Twitter Developer Portal](https://developer.twitter.com/)
2. Add to `.env`:

```env
TWITTER_BEARER_TOKEN=your_bearer_token_here
```

3. Uncomment and update `monitoring/tasks.py`:

```python
@shared_task
def fetch_twitter_data():
    client = tweepy.Client(bearer_token=settings.TWITTER_BEARER_TOKEN)
    # ... rest of implementation
```

### News API Setup

1. Get API key from [NewsAPI.org](https://newsapi.org/)
2. Add to `.env`:

```env
NEWS_API_KEY=your_api_key_here
```

3. Update `monitoring/tasks.py` with actual API calls

## 📊 Development Workflow

1. **Code Changes**: Edit files as needed
2. **Database Changes**:
   - Modify models
   - Run `python manage.py makemigrations`
   - Run `python manage.py migrate`
3. **Static Files**: Run `collectstatic` after CSS/JS changes
4. **Restart Services**: Restart Django/Celery to pick up code changes

## 🚢 Next Steps

- [ ] Add your own API keys for real data
- [ ] Customize the dashboard for your region
- [ ] Add authentication if needed
- [ ] Set up scheduled tasks for regular updates
- [ ] Deploy to production server

## 💡 Tips

- Use `DEBUG=True` for development, `False` for production
- Check `logs/django.log` for error messages
- Use Django admin to view/edit database records
- Monitor Celery logs for task execution
- Use browser DevTools to debug frontend issues

## 🆘 Need Help?

- Check the main [README.md](README.md) for detailed documentation
- Review Django logs in `logs/` directory
- Check browser console for JavaScript errors
- Verify all services (Redis, Celery) are running

---

Happy coding! 🎉
