# CarZone: Supabase to Django Migration Guide

This guide explains how to migrate your CarZone application from Supabase backend to Django REST API backend.

## What Changed?

### Backend Migration
- ✅ **From:** Supabase Edge Functions (Deno/Hono)
- ✅ **To:** Django REST Framework (Python)

### Why Django?
- More mature and widely adopted
- Better ORM for complex queries
- Powerful admin interface out of the box
- Easier to deploy and scale
- Better debugging and development tools
- Rich ecosystem of packages

## Current Status

### ✅ Backend (Django) - COMPLETE
The Django backend is fully implemented with:
- Cars API with full filtering
- Services API
- Orders API with inventory management
- Bookings API with appointment scheduling
- JWT Authentication
- User registration/login
- Admin panel
- Sample data loader

### ⏳ Frontend - NEEDS UPDATE
The React frontend still connects to Supabase. You need to update it to use Django.

## Setup Instructions

### Step 1: Setup Django Backend

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
# Edit .env and set SECRET_KEY

# Run migrations
python manage.py makemigrations
python manage.py migrate

# Load sample data
python manage.py load_sample_data

# Create admin user (optional)
python manage.py createsuperuser

# Start Django server
python manage.py runserver
```

Django will run on `http://localhost:8000`

### Step 2: Update Frontend to Use Django

You need to replace Supabase API calls with Django API calls. Here's how:

#### A. Update Car Fetching

**Current (Supabase):**
```typescript
const response = await fetch(
  `https://${projectId}.supabase.co/functions/v1/make-server-35830eb0/cars`,
  {
    headers: { 'Authorization': `Bearer ${publicAnonKey}` }
  }
);
```

**New (Django):**
```typescript
import { API_ENDPOINTS, getAuthHeaders } from './utils/django/config';

const response = await fetch(API_ENDPOINTS.cars, {
  headers: getAuthHeaders()
});
```

#### B. Update Authentication

**Current (Supabase):**
```typescript
// Signup
const response = await fetch(
  `https://${projectId}.supabase.co/functions/v1/make-server-35830eb0/signup`,
  {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${publicAnonKey}` 
    },
    body: JSON.stringify({ email, password, name })
  }
);
```

**New (Django):**
```typescript
import { API_ENDPOINTS, getAuthHeaders, tokenStorage } from './utils/django/config';

// Signup
const response = await fetch(API_ENDPOINTS.signup, {
  method: 'POST',
  headers: getAuthHeaders(),
  body: JSON.stringify({ email, password, name })
});

const data = await response.json();
// Store tokens
tokenStorage.setTokens(data.access, data.refresh);

// Login
const loginResponse = await fetch(API_ENDPOINTS.login, {
  method: 'POST',
  headers: getAuthHeaders(),
  body: JSON.stringify({ username: email, password })
});

const loginData = await loginResponse.json();
tokenStorage.setTokens(loginData.access, loginData.refresh);
```

#### C. Update Orders

**Current (Supabase):**
```typescript
const response = await fetch(
  `https://${projectId}.supabase.co/functions/v1/make-server-35830eb0/orders`,
  {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ items, totalAmount, shippingAddress })
  }
);
```

**New (Django):**
```typescript
import { API_ENDPOINTS, getAuthHeaders, tokenStorage } from './utils/django/config';

const accessToken = tokenStorage.getAccessToken();
const response = await fetch(API_ENDPOINTS.orders, {
  method: 'POST',
  headers: getAuthHeaders(accessToken),
  body: JSON.stringify({ items, totalAmount, shippingAddress })
});
```

#### D. Update Bookings

**Current (Supabase):**
```typescript
const response = await fetch(
  `https://${projectId}.supabase.co/functions/v1/make-server-35830eb0/bookings`,
  {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ serviceId, carModel, date, notes })
  }
);
```

**New (Django):**
```typescript
import { API_ENDPOINTS, getAuthHeaders, tokenStorage } from './utils/django/config';

const accessToken = tokenStorage.getAccessToken();
const response = await fetch(API_ENDPOINTS.bookings, {
  method: 'POST',
  headers: getAuthHeaders(accessToken),
  body: JSON.stringify({ serviceId, carModel, date, notes })
});
```

## API Endpoint Mapping

| Feature | Supabase Endpoint | Django Endpoint |
|---------|------------------|-----------------|
| **Cars** |
| List cars | `/make-server-35830eb0/cars` | `/api/cars/` |
| Get car | `/make-server-35830eb0/cars/{id}` | `/api/cars/{id}/` |
| Featured cars | N/A | `/api/cars/featured/` |
| Brands | `/make-server-35830eb0/brands` | `/api/cars/brands/` |
| **Auth** |
| Signup | `/make-server-35830eb0/signup` | `/api/auth/signup/` |
| Login | Supabase Auth | `/api/auth/token/` |
| Profile | N/A | `/api/auth/profile/` |
| **Services** |
| List services | `/make-server-35830eb0/services` | `/api/services/` |
| **Orders** |
| List orders | `/make-server-35830eb0/orders` | `/api/orders/` |
| Create order | `/make-server-35830eb0/orders` | `/api/orders/` |
| **Bookings** |
| List bookings | `/make-server-35830eb0/bookings` | `/api/bookings/` |
| Create booking | `/make-server-35830eb0/bookings` | `/api/bookings/` |

## Key Differences

### 1. Car IDs
- **Supabase:** String IDs (`car_1`, `car_2`, etc.)
- **Django:** Integer IDs (1, 2, 3, etc.)

### 2. Authentication
- **Supabase:** Supabase Auth with custom tokens
- **Django:** JWT tokens (access + refresh)

### 3. Response Format
Most responses are similar, but Django uses DRF's standard format:

**List responses:**
```json
{
  "count": 20,
  "next": null,
  "previous": null,
  "results": [...]
}
```

For non-paginated responses, it returns the array directly.

### 4. Error Format
- **Supabase:** `{ error: "message" }`
- **Django:** `{ detail: "message" }` or field-specific errors

## Testing the Django Backend

### 1. Test Cars API
```bash
curl http://localhost:8000/api/cars/
curl http://localhost:8000/api/cars/1/
curl http://localhost:8000/api/cars/featured/
curl http://localhost:8000/api/cars/brands/
```

### 2. Test Signup
```bash
curl -X POST http://localhost:8000/api/auth/signup/ \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com", "password": "testpass123", "name": "Test User"}'
```

### 3. Test Login
```bash
curl -X POST http://localhost:8000/api/auth/token/ \
  -H "Content-Type: application/json" \
  -d '{"username": "test@example.com", "password": "testpass123"}'
```

### 4. Test Orders (with auth)
```bash
curl -X GET http://localhost:8000/api/orders/ \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## Admin Panel

Access Django admin at `http://localhost:8000/admin/`

You can:
- View and edit all cars
- Manage services
- View orders and order items
- View bookings
- Manage users

## Next Steps

1. ✅ Setup Django backend (see Step 1)
2. ⏳ Update frontend API calls (see Step 2)
3. ⏳ Test all features
4. ⏳ Deploy Django backend (optional)

## Deployment Options

### Option 1: Heroku
```bash
# Install Heroku CLI
heroku create carzone-api
heroku addons:create heroku-postgresql
git push heroku main
heroku run python manage.py migrate
heroku run python manage.py load_sample_data
heroku run python manage.py createsuperuser
```

### Option 2: Railway
1. Connect GitHub repo
2. Add PostgreSQL database
3. Set environment variables
4. Deploy automatically

### Option 3: DigitalOcean App Platform
1. Create new app
2. Connect GitHub repo
3. Add PostgreSQL database
4. Configure environment variables
5. Deploy

### Option 4: AWS EC2 + RDS
Traditional deployment with EC2 for app and RDS for database

## Benefits of Django Backend

✅ **Better Performance:** Django ORM is highly optimized
✅ **Admin Interface:** Built-in admin panel for managing data
✅ **Rich Ecosystem:** Thousands of packages available
✅ **Better Testing:** Django's test framework is excellent
✅ **Easier Debugging:** Better error messages and debugging tools
✅ **Scalability:** Django scales well for large applications
✅ **Documentation:** Extensive documentation and community support

## Rollback Plan

If you need to rollback to Supabase:
1. The Supabase backend files are still in `/supabase/functions/server/`
2. Simply change the frontend back to use Supabase endpoints
3. No data is lost as backends are separate

## Need Help?

- Django Docs: https://docs.djangoproject.com/
- DRF Docs: https://www.django-rest-framework.org/
- JWT Docs: https://django-rest-framework-simplejwt.readthedocs.io/

## Summary

✅ Django backend is **fully functional** and ready to use
⏳ Frontend needs to be **updated** to connect to Django API
📚 Use the helper functions in `/utils/django/config.tsx`
🎯 Follow Step 2 above to update your frontend

The Django backend provides the exact same functionality as Supabase with better tooling and easier maintenance!
