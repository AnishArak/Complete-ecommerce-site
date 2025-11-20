# CarZone Architecture - Django Backend

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     FRONTEND (React + TypeScript)            │
│  ┌─────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │   Shop      │  │   Services   │  │  Dashboard   │       │
│  │   Pages     │  │   Booking    │  │  Orders      │       │
│  └─────────────┘  └──────────────┘  └──────────────┘       │
│         │                │                   │              │
│         └────────────────┴───────────────────┘              │
│                          │                                  │
│                   HTTP Requests                             │
│                  (JSON REST API)                            │
└──────────────────────────┼──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│              DJANGO REST API BACKEND                         │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │              URL Router (carzone/urls.py)          │    │
│  └────────────────────────────────────────────────────┘    │
│         │           │            │            │             │
│         ▼           ▼            ▼            ▼             │
│  ┌──────────┐ ┌──────────┐ ┌─────────┐ ┌──────────┐       │
│  │   Cars   │ │ Services │ │ Orders  │ │ Bookings │       │
│  │   App    │ │   App    │ │  App    │ │   App    │       │
│  └──────────┘ └──────────┘ └─────────┘ └──────────┘       │
│       │            │             │            │             │
│       ▼            ▼             ▼            ▼             │
│  ┌──────────┐ ┌──────────┐ ┌─────────┐ ┌──────────┐       │
│  │ Models   │ │ Models   │ │ Models  │ │ Models   │       │
│  │ Views    │ │ Views    │ │ Views   │ │ Views    │       │
│  │ Serializ │ │ Serializ │ │Serializ │ │ Serializ │       │
│  └──────────┘ └──────────┘ └─────────┘ └──────────┘       │
│       │            │             │            │             │
│       └────────────┴─────────────┴────────────┘             │
│                          │                                  │
│                          ▼                                  │
│  ┌────────────────────────────────────────────────────┐    │
│  │           Django ORM (Database Layer)              │    │
│  └────────────────────────────────────────────────────┘    │
└──────────────────────────┼──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                    DATABASE                                  │
│  ┌──────────┐ ┌──────────┐ ┌─────────┐ ┌──────────┐       │
│  │   Car    │ │ Service  │ │  Order  │ │ Booking  │       │
│  │  Table   │ │  Table   │ │  Table  │ │  Table   │       │
│  └──────────┘ └──────────┘ └─────────┘ └──────────┘       │
│  ┌──────────┐ ┌──────────┐                                 │
│  │OrderItem │ │   User   │                                 │
│  │  Table   │ │  Table   │                                 │
│  └──────────┘ └──────────┘                                 │
│                                                              │
│            SQLite (Dev) / PostgreSQL (Prod)                 │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔄 Request Flow Example

### Example: User Creates an Order

```
1. Frontend (React)
   │
   ├─ User clicks "Place Order"
   ├─ Collects cart items and shipping info
   └─ Sends POST request to /api/orders/
      {
        items: [...],
        totalAmount: 45000,
        shippingAddress: {...}
      }
      
2. Django Backend
   │
   ├─ URL Router receives request → routes to OrderViewSet
   │
   ├─ OrderViewSet.create() is called
   │   ├─ Validates JWT token (authentication)
   │   ├─ Validates request data (serializer)
   │   └─ Processes order creation
   │
   ├─ Database Operations (in transaction):
   │   ├─ Create Order record
   │   ├─ Create OrderItem records
   │   └─ Update Car stock quantities
   │
   └─ Returns response:
      {
        order: {
          id: 1,
          user: {...},
          items: [...],
          totalAmount: 45000,
          status: "paid",
          shippingAddress: {...}
        }
      }
      
3. Frontend (React)
   │
   ├─ Receives successful response
   ├─ Shows success message
   ├─ Clears cart
   └─ Redirects to order confirmation page
```

---

## 📱 App Structure

### Cars App
```
cars/
├── models.py          → Car model (database schema)
├── serializers.py     → JSON conversion (Car ↔ JSON)
├── views.py           → API endpoints logic
├── urls.py            → URL routes
├── admin.py           → Admin interface config
└── management/        → Custom commands
    └── commands/
        └── load_sample_data.py
```

**Responsibilities:**
- Car CRUD operations
- Filtering and search
- Featured cars
- Brand listings
- User authentication (signup, login)

### Services App
```
services/
├── models.py          → Service model
├── serializers.py     → JSON conversion
├── views.py           → API endpoints
├── urls.py            → URL routes
└── admin.py           → Admin interface
```

**Responsibilities:**
- Service listings
- Service details
- CRUD operations

### Orders App
```
orders/
├── models.py          → Order & OrderItem models
├── serializers.py     → JSON conversion
├── views.py           → Order creation & listing
├── urls.py            → URL routes
└── admin.py           → Admin interface
```

**Responsibilities:**
- Order creation
- Stock management
- Order history
- Shipping address storage

### Bookings App
```
bookings/
├── models.py          → Booking model
├── serializers.py     → JSON conversion
├── views.py           → Booking creation & listing
├── urls.py            → URL routes
└── admin.py           → Admin interface
```

**Responsibilities:**
- Service booking
- Appointment scheduling
- Booking history
- Status management

---

## 🔐 Authentication Flow

```
1. User Registration
   Frontend → POST /api/auth/signup/
   │          { email, password, name }
   │
   Backend → Create User
   │         Generate JWT tokens
   │         Return { access, refresh, user }
   │
   Frontend ← Store tokens in localStorage

2. User Login
   Frontend → POST /api/auth/token/
   │          { username: email, password }
   │
   Backend → Validate credentials
   │         Generate JWT tokens
   │         Return { access, refresh }
   │
   Frontend ← Store tokens in localStorage

3. Authenticated Request
   Frontend → GET /api/orders/
   │          Header: Authorization: Bearer <access_token>
   │
   Backend → Validate JWT token
   │         Identify user from token
   │         Return user's orders
   │
   Frontend ← Display orders

4. Token Refresh
   Frontend → POST /api/auth/token/refresh/
   │          { refresh: <refresh_token> }
   │
   Backend → Validate refresh token
   │         Generate new access token
   │         Return { access }
   │
   Frontend ← Update access token
```

---

## 🗄️ Database Relationships

```
┌──────────────┐
│     User     │
└──────────────┘
       │
       │ 1:N
       ├─────────────────┐
       │                 │
       ▼                 ▼
┌──────────────┐   ┌──────────────┐
│    Order     │   │   Booking    │
└──────────────┘   └──────────────┘
       │                 │
       │ 1:N             │ N:1
       │                 │
       ▼                 ▼
┌──────────────┐   ┌──────────────┐
│  OrderItem   │   │   Service    │
└──────────────┘   └──────────────┘
       │
       │ N:1
       │
       ▼
┌──────────────┐
│     Car      │
└──────────────┘
```

**Relationships:**
- User → Orders (One-to-Many)
- User → Bookings (One-to-Many)
- Order → OrderItems (One-to-Many)
- OrderItem → Car (Many-to-One)
- Booking → Service (Many-to-One)
- Booking → User (Many-to-One)

---

## 🛠 Technology Stack Detail

### Backend Framework
- **Django 4.2.7** - Web framework
- **Django REST Framework 3.14.0** - API framework
- **djangorestframework-simplejwt 5.3.1** - JWT authentication
- **django-cors-headers 4.3.1** - CORS handling

### Database
- **SQLite** - Development (file-based)
- **PostgreSQL** - Production (recommended)
- **Django ORM** - Object-relational mapping

### Utilities
- **python-decouple** - Environment variables
- **Pillow** - Image processing (if needed)
- **psycopg2-binary** - PostgreSQL adapter

---

## 🔄 Development Workflow

```
1. Model Changes
   Edit models.py
   ↓
   python manage.py makemigrations
   ↓
   python manage.py migrate
   ↓
   Database updated

2. API Changes
   Edit serializers.py or views.py
   ↓
   No migration needed
   ↓
   Restart server (auto-reloads)
   ↓
   Test with API client

3. Admin Changes
   Edit admin.py
   ↓
   No migration needed
   ↓
   Restart server
   ↓
   Check /admin/

4. Data Changes
   Access /admin/ or Django shell
   ↓
   python manage.py shell
   ↓
   Use ORM to modify data
```

---

## 📊 Performance Considerations

### Database Queries
```python
# Bad (N+1 queries)
orders = Order.objects.all()
for order in orders:
    print(order.user.email)  # Query for each order

# Good (2 queries)
orders = Order.objects.select_related('user').all()
for order in orders:
    print(order.user.email)  # No extra query
```

### Pagination
```python
# Automatic pagination in DRF
REST_FRAMEWORK = {
    'DEFAULT_PAGINATION_CLASS': 'rest_framework.pagination.PageNumberPagination',
    'PAGE_SIZE': 50
}
```

### Caching (Future)
```python
from django.core.cache import cache

# Cache featured cars for 1 hour
featured_cars = cache.get('featured_cars')
if not featured_cars:
    featured_cars = Car.objects.filter(featured=True)
    cache.set('featured_cars', featured_cars, 3600)
```

---

## 🚀 Deployment Architecture

### Production Setup

```
┌─────────────────┐
│  Load Balancer  │
└─────────────────┘
        │
        ├──────────────┬──────────────┐
        ▼              ▼              ▼
┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│  Django     │  │  Django     │  │  Django     │
│  Instance 1 │  │  Instance 2 │  │  Instance 3 │
└─────────────┘  └─────────────┘  └─────────────┘
        │              │              │
        └──────────────┴──────────────┘
                       │
                       ▼
              ┌─────────────────┐
              │   PostgreSQL    │
              │    Database     │
              └─────────────────┘
```

---

## 📝 API Design Patterns

### RESTful Endpoints
```
Resource: Cars

GET    /api/cars/          → List all cars
POST   /api/cars/          → Create car (admin)
GET    /api/cars/{id}/     → Get car details
PUT    /api/cars/{id}/     → Update car (admin)
PATCH  /api/cars/{id}/     → Partial update (admin)
DELETE /api/cars/{id}/     → Delete car (admin)

Custom Actions:
GET    /api/cars/featured/ → Get featured cars
GET    /api/cars/brands/   → Get brands list
```

### Response Format
```json
{
  "id": 1,
  "name": "Tesla Model 3",
  "brand": "Tesla",
  "price": "45000.00",
  "year": 2023,
  "stock": 5,
  "featured": true,
  "created_at": "2025-11-20T10:00:00Z",
  "updated_at": "2025-11-20T10:00:00Z"
}
```

---

This architecture provides a solid foundation for your CarZone eCommerce platform with room for growth and optimization!
