#!/bin/bash

# Social Listening Tool - Quick Setup Script
# This script automates the initial setup process

echo "🚀 Starting Social Listening Tool Setup..."
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check Python version
echo "📋 Checking Python version..."
python_version=$(python3 --version 2>&1 | awk '{print $2}')
echo "Python version: $python_version"

# Check if Redis is installed
echo ""
echo "📋 Checking Redis..."
if command -v redis-cli &> /dev/null; then
    echo -e "${GREEN}✓ Redis is installed${NC}"
else
    echo -e "${YELLOW}⚠ Redis is not installed. Please install Redis first.${NC}"
    echo "  macOS: brew install redis"
    echo "  Ubuntu: sudo apt-get install redis-server"
fi

# Create virtual environment
echo ""
echo "🔧 Creating virtual environment..."
if [ ! -d "venv" ]; then
    python3 -m venv venv
    echo -e "${GREEN}✓ Virtual environment created${NC}"
else
    echo -e "${YELLOW}⚠ Virtual environment already exists${NC}"
fi

# Activate virtual environment
echo ""
echo "🔧 Activating virtual environment..."
source venv/bin/activate

# Install dependencies
echo ""
echo "📦 Installing Python dependencies..."
pip install --upgrade pip
pip install -r requirements.txt
echo -e "${GREEN}✓ Dependencies installed${NC}"

# Create .env file if it doesn't exist
echo ""
echo "🔧 Setting up environment variables..."
if [ ! -f ".env" ]; then
    cp .env.example .env
    echo -e "${GREEN}✓ .env file created${NC}"
    echo -e "${YELLOW}⚠ Please edit .env file with your API keys${NC}"
else
    echo -e "${YELLOW}⚠ .env file already exists${NC}"
fi

# Create logs directory
echo ""
echo "🔧 Creating logs directory..."
mkdir -p logs
echo -e "${GREEN}✓ Logs directory created${NC}"

# Run migrations
echo ""
echo "🔧 Running database migrations..."
python manage.py makemigrations
python manage.py migrate
echo -e "${GREEN}✓ Migrations completed${NC}"

# Create superuser
echo ""
echo "🔧 Creating superuser..."
echo -e "${YELLOW}Please create an admin user:${NC}"
python manage.py createsuperuser

# Collect static files
echo ""
echo "🔧 Collecting static files..."
python manage.py collectstatic --noinput
echo -e "${GREEN}✓ Static files collected${NC}"

# Final instructions
echo ""
echo -e "${GREEN}✅ Setup completed successfully!${NC}"
echo ""
echo "📝 Next steps:"
echo "  1. Edit .env file with your API keys"
echo "  2. Start Redis: redis-server"
echo "  3. Start Celery worker: celery -A config worker -l info"
echo "  4. Start Celery beat: celery -A config beat -l info"
echo "  5. Start Django server: python manage.py runserver"
echo "  6. Open http://127.0.0.1:8000/ in your browser"
echo ""
echo "🎉 Happy coding!"
