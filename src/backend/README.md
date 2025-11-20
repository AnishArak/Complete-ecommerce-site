# CarZone Django Backend

Complete Django REST API backend for the CarZone eCommerce platform.

## Features

- **Cars API**: Browse, search, and filter vehicles
- **Services API**: Garage services management
- **Orders API**: Car purchase orders with inventory management
- **Bookings API**: Service appointment booking system
- **Authentication**: JWT-based auth with user registration and login
- **Admin Panel**: Full Django admin interface for data management

## Tech Stack

- Django 4.2.7
- Django REST Framework 3.14.0
- djangorestframework-simplejwt 5.3.1
- django-cors-headers 4.3.1
- SQLite (default) / PostgreSQL (production)

## Quick Start

### 1. Setup Virtual Environment

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate
```

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

### 3. Environment Variables

Create a `.env` file in the `/backend` directory:

```env
SECRET_KEY=your-secret-key-here
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
```

### 4. Run Migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

### 5. Load Sample Data

```bash
python manage.py load_sample_data
```

This will populate the database with:
- 20 sample cars
- 6 sample services

### 6. Create Superuser (Optional)

```bash
python manage.py createsuperuser
```

### 7. Run Development Server

```bash
python manage.py runserver
```

The API will be available at `http://localhost:8000`

## API Endpoints

### Authentication

- `POST /api/auth/signup/` - Register new user
- `POST /api/auth/token/` - Login (get JWT tokens)
- `POST /api/auth/token/refresh/` - Refresh access token
- `GET /api/auth/profile/` - Get current user profile (auth required)

### Cars

- `GET /api/cars/` - List all cars (with filters)
- `GET /api/cars/{id}/` - Get car details
- `GET /api/cars/featured/` - Get featured cars
- `GET /api/cars/brands/` - Get list of brands

### Services

- `GET /api/services/` - List all services
- `GET /api/services/{id}/` - Get service details

### Orders

- `GET /api/orders/` - List user orders (auth required)
- `POST /api/orders/` - Create new order (auth required)
- `GET /api/orders/{id}/` - Get order details (auth required)

### Bookings

- `GET /api/bookings/` - List user bookings (auth required)
- `POST /api/bookings/` - Create new booking (auth required)
- `GET /api/bookings/{id}/` - Get booking details (auth required)

## Admin Panel

Access the Django admin at `http://localhost:8000/admin/`

Login with your superuser credentials to manage:
- Cars
- Services
- Orders
- Bookings
- Users

## API Query Parameters

### Cars Filtering

```
GET /api/cars/?brand=Tesla
GET /api/cars/?minPrice=30000&maxPrice=60000
GET /api/cars/?minYear=2023&maxYear=2024
GET /api/cars/?bodyType=sedan
GET /api/cars/?fuelType=electric
GET /api/cars/?transmission=automatic
GET /api/cars/?search=bmw
```

## Sample API Requests

### Register User

```bash
curl -X POST http://localhost:8000/api/auth/signup/ \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securepass123",
    "name": "John Doe"
  }'
```

### Login

```bash
curl -X POST http://localhost:8000/api/auth/token/ \
  -H "Content-Type: application/json" \
  -d '{
    "username": "user@example.com",
    "password": "securepass123"
  }'
```

### Create Order

```bash
curl -X POST http://localhost:8000/api/orders/ \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{
    "items": [
      {
        "carId": 1,
        "name": "Tesla Model 3",
        "price": 45000,
        "quantity": 1
      }
    ],
    "totalAmount": 45000,
    "shippingAddress": {
      "name": "John Doe",
      "address": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zip": "10001",
      "phone": "555-1234"
    }
  }'
```

### Create Booking

```bash
curl -X POST http://localhost:8000/api/bookings/ \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{
    "serviceId": 1,
    "carModel": "Tesla Model 3",
    "date": "2025-11-25T10:00:00Z",
    "notes": "Check brake pads"
  }'
```

## Database Schema

### Car Model
- Basic info: name, brand, price, year, mileage
- Specifications: transmission, fuel_type, body_type, engine, horsepower
- Performance: acceleration, top_speed, mpg_city, mpg_highway
- Stock management: stock, condition, featured

### Service Model
- name, description, price, estimated_time

### Order Model
- User relationship
- Order items (many-to-many with Cars)
- Shipping address
- Status tracking

### Booking Model
- User and Service relationship
- Car model, date, notes
- Status tracking

## Production Deployment

### PostgreSQL Setup

1. Install PostgreSQL
2. Create database
3. Update `.env`:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/carzone
```

4. Update `settings.py`:

```python
import dj_database_url

DATABASES = {
    'default': dj_database_url.config(
        default='postgresql://user:password@localhost:5432/carzone'
    )
}
```

### Static Files

```bash
python manage.py collectstatic
```

### Security Checklist

- [ ] Set `DEBUG=False`
- [ ] Use strong `SECRET_KEY`
- [ ] Configure `ALLOWED_HOSTS`
- [ ] Setup HTTPS
- [ ] Use environment variables for secrets
- [ ] Enable CSRF protection
- [ ] Configure CORS properly

## Troubleshooting

### Migration Issues

```bash
python manage.py makemigrations
python manage.py migrate
```

### Clear Database

```bash
python manage.py flush
python manage.py load_sample_data
```

### CORS Issues

Make sure your frontend URL is in `CORS_ALLOWED_ORIGINS` in `settings.py`

## License

MIT License

## Support

For issues and questions, please open an issue on GitHub.
