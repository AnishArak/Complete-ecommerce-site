#!/bin/bash

# CarZone Django Backend - Quick Setup Script

echo "🚀 CarZone Django Backend Setup"
echo "================================"
echo ""

# Create virtual environment
echo "📦 Creating virtual environment..."
python -m venv venv

# Activate virtual environment
echo "🔧 Activating virtual environment..."
if [[ "$OSTYPE" == "msys" || "$OSTYPE" == "win32" ]]; then
    source venv/Scripts/activate
else
    source venv/bin/activate
fi

# Install dependencies
echo "📥 Installing dependencies..."
pip install -r requirements.txt

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp .env.example .env
    echo "⚠️  Please edit .env and set your SECRET_KEY"
fi

# Run migrations
echo "🗃️  Running database migrations..."
python manage.py makemigrations
python manage.py migrate

# Load sample data
echo "📊 Loading sample data..."
python manage.py load_sample_data

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. (Optional) Create admin user: python manage.py createsuperuser"
echo "2. Start the server: python manage.py runserver"
echo "3. Access API at: http://localhost:8000/api/"
echo "4. Access admin at: http://localhost:8000/admin/"
echo ""
echo "Happy coding! 🎉"
