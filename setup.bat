@echo off
REM Social Listening Tool - Quick Setup Script for Windows

echo Starting Social Listening Tool Setup...
echo.

REM Check Python version
echo Checking Python version...
python --version
echo.

REM Create virtual environment
echo Creating virtual environment...
if not exist "venv" (
    python -m venv venv
    echo Virtual environment created
) else (
    echo Virtual environment already exists
)
echo.

REM Activate virtual environment
echo Activating virtual environment...
call venv\Scripts\activate.bat

REM Install dependencies
echo Installing Python dependencies...
python -m pip install --upgrade pip
pip install -r requirements.txt
echo Dependencies installed
echo.

REM Create .env file
echo Setting up environment variables...
if not exist ".env" (
    copy .env.example .env
    echo .env file created
    echo Please edit .env file with your API keys
) else (
    echo .env file already exists
)
echo.

REM Create logs directory
echo Creating logs directory...
if not exist "logs" mkdir logs
echo Logs directory created
echo.

REM Run migrations
echo Running database migrations...
python manage.py makemigrations
python manage.py migrate
echo Migrations completed
echo.

REM Create superuser
echo Creating superuser...
python manage.py createsuperuser
echo.

REM Collect static files
echo Collecting static files...
python manage.py collectstatic --noinput
echo Static files collected
echo.

REM Final instructions
echo ============================================
echo Setup completed successfully!
echo ============================================
echo.
echo Next steps:
echo   1. Edit .env file with your API keys
echo   2. Start Redis (if not running)
echo   3. Open new terminal and run: celery -A config worker -l info
echo   4. Open another terminal and run: celery -A config beat -l info
echo   5. Run: python manage.py runserver
echo   6. Open http://127.0.0.1:8000/ in your browser
echo.
echo Happy coding!
pause
