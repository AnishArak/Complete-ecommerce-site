@echo off
echo 🚀 CarZone Django Backend Setup
echo ================================
echo.

REM Create virtual environment
echo 📦 Creating virtual environment...
python -m venv venv

REM Activate virtual environment
echo 🔧 Activating virtual environment...
call venv\Scripts\activate

REM Install dependencies
echo 📥 Installing dependencies...
pip install -r requirements.txt

REM Create .env file if it doesn't exist
if not exist .env (
    echo 📝 Creating .env file...
    copy .env.example .env
    echo ⚠️  Please edit .env and set your SECRET_KEY
)

REM Run migrations
echo 🗃️  Running database migrations...
python manage.py makemigrations
python manage.py migrate

REM Load sample data
echo 📊 Loading sample data...
python manage.py load_sample_data

echo.
echo ✅ Setup complete!
echo.
echo Next steps:
echo 1. (Optional) Create admin user: python manage.py createsuperuser
echo 2. Start the server: python manage.py runserver
echo 3. Access API at: http://localhost:8000/api/
echo 4. Access admin at: http://localhost:8000/admin/
echo.
echo Happy coding! 🎉
pause
