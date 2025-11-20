import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'npm:@supabase/supabase-js@2.39.3';
import * as kv from './kv_store.tsx';

const app = new Hono();

app.use('*', cors());
app.use('*', logger(console.log));

const supabaseAdmin = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);

// Initialize sample data
async function initializeSampleData() {
  const carsExist = await kv.get('cars_initialized');
  
  if (!carsExist) {
    // Sample Cars - Expanded Collection
    const sampleCars = [
      {
        id: 'car_1',
        name: 'Tesla Model 3',
        brand: 'Tesla',
        price: 45000,
        year: 2023,
        mileage: 5000,
        description: 'Premium electric sedan with autopilot, long range battery, and cutting-edge technology.',
        image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800',
        stock: 5,
        condition: 'Used',
        transmission: 'Automatic',
        fuelType: 'Electric',
        bodyType: 'Sedan',
        engine: 'Dual Motor',
        horsepower: 480,
        acceleration: 3.1,
        topSpeed: 162,
        mpgCity: 0,
        mpgHighway: 0,
        seating: 5,
        featured: true
      },
      {
        id: 'car_2',
        name: 'BMW M4',
        brand: 'BMW',
        price: 72000,
        year: 2023,
        mileage: 8000,
        description: 'High-performance luxury coupe with twin-turbo engine and premium interior.',
        image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800',
        stock: 3,
        condition: 'Used',
        transmission: 'Automatic',
        fuelType: 'Gas',
        bodyType: 'Coupe',
        engine: '3.0L Twin-Turbo I6',
        horsepower: 503,
        acceleration: 3.8,
        topSpeed: 180,
        mpgCity: 16,
        mpgHighway: 23,
        seating: 4,
        featured: true
      },
      {
        id: 'car_3',
        name: 'Mercedes-Benz C-Class',
        brand: 'Mercedes-Benz',
        price: 55000,
        year: 2024,
        mileage: 2000,
        description: 'Elegant luxury sedan combining comfort, style, and advanced safety features.',
        image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800',
        stock: 7,
        condition: 'Used',
        transmission: 'Automatic',
        fuelType: 'Gas',
        bodyType: 'Sedan',
        engine: '2.0L Turbo I4',
        horsepower: 255,
        acceleration: 5.9,
        topSpeed: 130,
        mpgCity: 23,
        mpgHighway: 33,
        seating: 5,
        featured: false
      },
      {
        id: 'car_4',
        name: 'Audi A6',
        brand: 'Audi',
        price: 58000,
        year: 2023,
        mileage: 10000,
        description: 'Sophisticated executive sedan with Quattro AWD and virtual cockpit.',
        image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800',
        stock: 4,
        condition: 'Used',
        transmission: 'Automatic',
        fuelType: 'Gas',
        bodyType: 'Sedan',
        engine: '3.0L Turbo V6',
        horsepower: 335,
        acceleration: 5.1,
        topSpeed: 155,
        mpgCity: 22,
        mpgHighway: 29,
        seating: 5,
        featured: false
      },
      {
        id: 'car_5',
        name: 'Porsche 911',
        brand: 'Porsche',
        price: 115000,
        year: 2024,
        mileage: 1000,
        description: 'Iconic sports car with rear-engine layout and legendary performance.',
        image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800',
        stock: 2,
        condition: 'Used',
        transmission: 'Manual',
        fuelType: 'Gas',
        bodyType: 'Sports',
        engine: '3.0L Twin-Turbo Flat-6',
        horsepower: 379,
        acceleration: 4.0,
        topSpeed: 182,
        mpgCity: 18,
        mpgHighway: 24,
        seating: 4,
        featured: true
      },
      {
        id: 'car_6',
        name: 'Ford Mustang',
        brand: 'Ford',
        price: 35000,
        year: 2023,
        mileage: 15000,
        description: 'Classic American muscle car with powerful V8 engine and aggressive styling.',
        image: 'https://images.unsplash.com/photo-1584345604476-8ec5f8f3a688?w=800',
        stock: 6,
        condition: 'Used',
        transmission: 'Manual',
        fuelType: 'Gas',
        bodyType: 'Coupe',
        engine: '5.0L V8',
        horsepower: 450,
        acceleration: 4.3,
        topSpeed: 155,
        mpgCity: 15,
        mpgHighway: 24,
        seating: 4,
        featured: false
      },
      {
        id: 'car_7',
        name: 'Chevrolet Corvette',
        brand: 'Chevrolet',
        price: 68000,
        year: 2024,
        mileage: 3000,
        description: 'Mid-engine supercar with stunning performance and aerodynamic design.',
        image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800',
        stock: 3,
        condition: 'Used',
        transmission: 'Automatic',
        fuelType: 'Gas',
        bodyType: 'Sports',
        engine: '6.2L V8',
        horsepower: 490,
        acceleration: 2.9,
        topSpeed: 194,
        mpgCity: 15,
        mpgHighway: 27,
        seating: 2,
        featured: true
      },
      {
        id: 'car_8',
        name: 'Honda Civic',
        brand: 'Honda',
        price: 28000,
        year: 2024,
        mileage: 5000,
        description: 'Reliable compact sedan with excellent fuel economy and modern features.',
        image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800',
        stock: 10,
        condition: 'Used',
        transmission: 'Automatic',
        fuelType: 'Gas',
        bodyType: 'Sedan',
        engine: '2.0L I4',
        horsepower: 158,
        acceleration: 8.1,
        topSpeed: 125,
        mpgCity: 31,
        mpgHighway: 40,
        seating: 5,
        featured: false
      },
      {
        id: 'car_9',
        name: 'Lamborghini Huracán',
        brand: 'Lamborghini',
        price: 275000,
        year: 2023,
        mileage: 2000,
        description: 'Exotic Italian supercar with V10 engine and breathtaking performance.',
        image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800',
        stock: 1,
        condition: 'Used',
        transmission: 'Automatic',
        fuelType: 'Gas',
        bodyType: 'Sports',
        engine: '5.2L V10',
        horsepower: 631,
        acceleration: 2.9,
        topSpeed: 202,
        mpgCity: 13,
        mpgHighway: 18,
        seating: 2,
        featured: true
      },
      {
        id: 'car_10',
        name: 'Toyota Camry',
        brand: 'Toyota',
        price: 32000,
        year: 2024,
        mileage: 12000,
        description: 'Best-selling midsize sedan with legendary reliability and comfort.',
        image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800',
        stock: 8,
        condition: 'Used',
        transmission: 'Automatic',
        fuelType: 'Gas',
        bodyType: 'Sedan',
        engine: '2.5L 4-Cylinder',
        horsepower: 203,
        acceleration: 7.6,
        topSpeed: 135,
        mpgCity: 28,
        mpgHighway: 39,
        seating: 5,
        featured: false
      },
      {
        id: 'car_11',
        name: 'Range Rover Sport',
        brand: 'Land Rover',
        price: 88000,
        year: 2023,
        mileage: 7000,
        description: 'Luxury SUV combining off-road capability with premium comfort.',
        image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800',
        stock: 4,
        condition: 'Used',
        transmission: 'Automatic',
        fuelType: 'Gas',
        bodyType: 'SUV',
        engine: '3.0L Supercharged V6',
        horsepower: 355,
        acceleration: 6.5,
        topSpeed: 140,
        mpgCity: 18,
        mpgHighway: 23,
        seating: 7,
        featured: false
      },
      {
        id: 'car_12',
        name: 'Ferrari F8 Tributo',
        brand: 'Ferrari',
        price: 325000,
        year: 2023,
        mileage: 1500,
        description: 'Twin-turbo V8 masterpiece with iconic Italian design and racing heritage.',
        image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=800',
        stock: 1,
        condition: 'Used',
        transmission: 'Automatic',
        fuelType: 'Gas',
        bodyType: 'Sports',
        engine: '3.9L Twin-Turbo V8',
        horsepower: 710,
        acceleration: 2.9,
        topSpeed: 211,
        mpgCity: 12,
        mpgHighway: 17,
        seating: 2,
        featured: true
      },
      {
        id: 'car_13',
        name: 'Nissan GT-R',
        brand: 'Nissan',
        price: 115000,
        year: 2024,
        mileage: 4000,
        description: 'Japanese supercar with AWD and computer-controlled performance.',
        image: 'https://images.unsplash.com/photo-1600712242805-5f78671b24da?w=800',
        stock: 2,
        condition: 'Used',
        transmission: 'Automatic',
        fuelType: 'Gas',
        bodyType: 'Sports',
        engine: '3.8L Twin-Turbo V6',
        horsepower: 565,
        acceleration: 2.9,
        topSpeed: 196,
        mpgCity: 16,
        mpgHighway: 22,
        seating: 4,
        featured: false
      },
      {
        id: 'car_14',
        name: 'Mazda MX-5 Miata',
        brand: 'Mazda',
        price: 28000,
        year: 2024,
        mileage: 6000,
        description: 'Lightweight roadster delivering pure driving pleasure.',
        image: 'https://images.unsplash.com/photo-1619362280286-9070a0cd0e8c?w=800',
        stock: 5,
        condition: 'Used',
        transmission: 'Manual',
        fuelType: 'Gas',
        bodyType: 'Convertible',
        engine: '2.0L I4',
        horsepower: 181,
        acceleration: 5.7,
        topSpeed: 135,
        mpgCity: 26,
        mpgHighway: 35,
        seating: 2,
        featured: false
      },
      {
        id: 'car_15',
        name: 'Volkswagen Golf GTI',
        brand: 'Volkswagen',
        price: 35000,
        year: 2023,
        mileage: 9000,
        description: 'Hot hatch icon with turbocharged performance and premium interior.',
        image: 'https://images.unsplash.com/photo-1622353219448-46a87888c1d7?w=800',
        stock: 6,
        condition: 'Used',
        transmission: 'Manual',
        fuelType: 'Gas',
        bodyType: 'Sedan',
        engine: '2.0L Turbo I4',
        horsepower: 241,
        acceleration: 5.9,
        topSpeed: 155,
        mpgCity: 24,
        mpgHighway: 32,
        seating: 5,
        featured: false
      },
      {
        id: 'car_16',
        name: 'Lexus ES 350',
        brand: 'Lexus',
        price: 48000,
        year: 2024,
        mileage: 3000,
        description: 'Luxurious sedan with exceptional build quality and smooth ride.',
        image: 'https://images.unsplash.com/photo-1627454820516-eb7c2b52587f?w=800',
        stock: 5,
        condition: 'Used',
        transmission: 'Automatic',
        fuelType: 'Hybrid',
        bodyType: 'Sedan',
        engine: '2.5L I4 Hybrid',
        horsepower: 215,
        acceleration: 8.1,
        topSpeed: 131,
        mpgCity: 43,
        mpgHighway: 44,
        seating: 5,
        featured: false
      },
      {
        id: 'car_17',
        name: 'Jeep Wrangler',
        brand: 'Jeep',
        price: 42000,
        year: 2023,
        mileage: 11000,
        description: 'Legendary off-roader with removable top and go-anywhere capability.',
        image: 'https://images.unsplash.com/photo-1606220838315-056192d5e927?w=800',
        stock: 7,
        condition: 'Used',
        transmission: 'Automatic',
        fuelType: 'Gas',
        bodyType: 'SUV',
        engine: '3.6L V6',
        horsepower: 285,
        acceleration: 6.9,
        topSpeed: 112,
        mpgCity: 17,
        mpgHighway: 23,
        seating: 5,
        featured: false
      },
      {
        id: 'car_18',
        name: 'Dodge Challenger',
        brand: 'Dodge',
        price: 38000,
        year: 2023,
        mileage: 13000,
        description: 'Modern muscle car with retro styling and powerful engine options.',
        image: 'https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=800',
        stock: 4,
        condition: 'Used',
        transmission: 'Automatic',
        fuelType: 'Gas',
        bodyType: 'Coupe',
        engine: '3.6L V6',
        horsepower: 303,
        acceleration: 6.4,
        topSpeed: 155,
        mpgCity: 19,
        mpgHighway: 30,
        seating: 5,
        featured: false
      },
      {
        id: 'car_19',
        name: 'Subaru WRX STI',
        brand: 'Subaru',
        price: 42000,
        year: 2024,
        mileage: 4000,
        description: 'Rally-bred performance sedan with AWD and turbocharged boxer engine.',
        image: 'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=800',
        stock: 3,
        condition: 'Used',
        transmission: 'Manual',
        fuelType: 'Gas',
        bodyType: 'Sedan',
        engine: '2.4L Turbo Flat-4',
        horsepower: 271,
        acceleration: 5.9,
        topSpeed: 145,
        mpgCity: 19,
        mpgHighway: 26,
        seating: 5,
        featured: false
      },
      {
        id: 'car_20',
        name: 'Hyundai Sonata',
        brand: 'Hyundai',
        price: 29000,
        year: 2024,
        mileage: 8000,
        description: 'Modern sedan with bold styling and excellent warranty coverage.',
        image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800',
        stock: 9,
        condition: 'Used',
        transmission: 'Automatic',
        fuelType: 'Gas',
        bodyType: 'Sedan',
        engine: '2.5L I4',
        horsepower: 191,
        acceleration: 7.8,
        topSpeed: 130,
        mpgCity: 27,
        mpgHighway: 37,
        seating: 5,
        featured: false
      }
    ];

    // Sample Services
    const sampleServices = [
      {
        id: 'service_1',
        name: 'Oil Change & Filter',
        description: 'Complete oil change service with premium synthetic oil and new filter.',
        price: 89,
        estimatedTime: '45 minutes'
      },
      {
        id: 'service_2',
        name: 'Brake Inspection & Service',
        description: 'Comprehensive brake system check, pad replacement if needed.',
        price: 199,
        estimatedTime: '2 hours'
      },
      {
        id: 'service_3',
        name: 'Tire Rotation & Balance',
        description: 'Professional tire rotation and balancing for optimal performance.',
        price: 79,
        estimatedTime: '1 hour'
      },
      {
        id: 'service_4',
        name: 'Full Vehicle Inspection',
        description: 'Complete 50-point inspection covering all major systems.',
        price: 149,
        estimatedTime: '1.5 hours'
      },
      {
        id: 'service_5',
        name: 'Engine Diagnostic',
        description: 'Advanced computer diagnostic to identify any engine issues.',
        price: 120,
        estimatedTime: '1 hour'
      },
      {
        id: 'service_6',
        name: 'AC Service & Recharge',
        description: 'Air conditioning system service and refrigerant recharge.',
        price: 159,
        estimatedTime: '1.5 hours'
      }
    ];

    // Store cars
    for (const car of sampleCars) {
      await kv.set(`car:${car.id}`, car);
    }
    await kv.set('car_ids', sampleCars.map(c => c.id));

    // Store services
    for (const service of sampleServices) {
      await kv.set(`service:${service.id}`, service);
    }
    await kv.set('service_ids', sampleServices.map(s => s.id));

    await kv.set('cars_initialized', true);
    console.log('✅ Sample data initialized');
  }
}

// Initialize on startup
initializeSampleData();

// ==================== AUTH ROUTES ====================

app.post('/make-server-35830eb0/signup', async (c) => {
  try {
    const { email, password, name } = await c.req.json();

    // Create user with Supabase Auth
    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      user_metadata: { name },
      email_confirm: true // Auto-confirm since email server isn't configured
    });

    if (error) {
      console.log(`Signup error: ${error.message}`);
      return c.json({ error: error.message }, 400);
    }

    // Store user profile in KV
    await kv.set(`user:${data.user.id}`, {
      id: data.user.id,
      email: data.user.email,
      name
    });

    return c.json({ 
      message: 'Account created successfully',
      user: { id: data.user.id, email: data.user.email, name }
    });
  } catch (error) {
    console.log(`Signup error: ${error}`);
    return c.json({ error: 'Failed to create account' }, 500);
  }
});

// ==================== CAR ROUTES ====================

app.get('/make-server-35830eb0/cars', async (c) => {
  try {
    const brand = c.req.query('brand');
    const minPrice = c.req.query('minPrice');
    const maxPrice = c.req.query('maxPrice');

    const carIds = await kv.get('car_ids') || [];
    const cars = await kv.mget(carIds.map(id => `car:${id}`));

    let filteredCars = cars.filter(car => car !== null);

    // Apply filters
    if (brand && brand !== 'all') {
      filteredCars = filteredCars.filter(car => car.brand === brand);
    }
    if (minPrice) {
      filteredCars = filteredCars.filter(car => car.price >= parseInt(minPrice));
    }
    if (maxPrice) {
      filteredCars = filteredCars.filter(car => car.price <= parseInt(maxPrice));
    }

    return c.json({ cars: filteredCars });
  } catch (error) {
    console.log(`Error fetching cars: ${error}`);
    return c.json({ error: 'Failed to fetch cars' }, 500);
  }
});

app.get('/make-server-35830eb0/cars/:id', async (c) => {
  try {
    const id = c.req.param('id');
    const car = await kv.get(`car:${id}`);

    if (!car) {
      return c.json({ error: 'Car not found' }, 404);
    }

    return c.json({ car });
  } catch (error) {
    console.log(`Error fetching car: ${error}`);
    return c.json({ error: 'Failed to fetch car' }, 500);
  }
});

// ==================== SERVICE ROUTES ====================

app.get('/make-server-35830eb0/services', async (c) => {
  try {
    const serviceIds = await kv.get('service_ids') || [];
    const services = await kv.mget(serviceIds.map(id => `service:${id}`));

    return c.json({ services: services.filter(s => s !== null) });
  } catch (error) {
    console.log(`Error fetching services: ${error}`);
    return c.json({ error: 'Failed to fetch services' }, 500);
  }
});

// ==================== ORDER ROUTES ====================

app.post('/make-server-35830eb0/orders', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(accessToken);

    if (!user?.id || authError) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { items, totalAmount, shippingAddress } = await c.req.json();

    const orderId = `order_${Date.now()}_${user.id}`;
    const order = {
      id: orderId,
      userId: user.id,
      items,
      totalAmount,
      shippingAddress,
      status: 'paid',
      createdAt: new Date().toISOString()
    };

    await kv.set(`order:${orderId}`, order);

    // Add to user's orders
    const userOrders = await kv.get(`user_orders:${user.id}`) || [];
    userOrders.push(orderId);
    await kv.set(`user_orders:${user.id}`, userOrders);

    // Update stock for each car
    for (const item of items) {
      const car = await kv.get(`car:${item.carId}`);
      if (car) {
        car.stock = Math.max(0, car.stock - item.quantity);
        await kv.set(`car:${item.carId}`, car);
      }
    }

    return c.json({ order });
  } catch (error) {
    console.log(`Error creating order: ${error}`);
    return c.json({ error: 'Failed to create order' }, 500);
  }
});

app.get('/make-server-35830eb0/orders', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(accessToken);

    if (!user?.id || authError) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const orderIds = await kv.get(`user_orders:${user.id}`) || [];
    const orders = await kv.mget(orderIds.map(id => `order:${id}`));

    // Sort by createdAt descending
    const sortedOrders = orders
      .filter(o => o !== null)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return c.json({ orders: sortedOrders });
  } catch (error) {
    console.log(`Error fetching orders: ${error}`);
    return c.json({ error: 'Failed to fetch orders' }, 500);
  }
});

// ==================== BOOKING ROUTES ====================

app.post('/make-server-35830eb0/bookings', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(accessToken);

    if (!user?.id || authError) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { serviceId, carModel, date, notes } = await c.req.json();

    const bookingId = `booking_${Date.now()}_${user.id}`;
    const booking = {
      id: bookingId,
      userId: user.id,
      serviceId,
      carModel,
      date,
      notes,
      status: 'scheduled',
      createdAt: new Date().toISOString()
    };

    await kv.set(`booking:${bookingId}`, booking);

    // Add to user's bookings
    const userBookings = await kv.get(`user_bookings:${user.id}`) || [];
    userBookings.push(bookingId);
    await kv.set(`user_bookings:${user.id}`, userBookings);

    return c.json({ booking });
  } catch (error) {
    console.log(`Error creating booking: ${error}`);
    return c.json({ error: 'Failed to create booking' }, 500);
  }
});

app.get('/make-server-35830eb0/bookings', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(accessToken);

    if (!user?.id || authError) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const bookingIds = await kv.get(`user_bookings:${user.id}`) || [];
    const bookings = await kv.mget(bookingIds.map(id => `booking:${id}`));

    // Get service details for each booking
    const bookingsWithDetails = await Promise.all(
      bookings
        .filter(b => b !== null)
        .map(async (booking) => {
          const service = await kv.get(`service:${booking.serviceId}`);
          return { ...booking, service };
        })
    );

    // Sort by date descending
    const sortedBookings = bookingsWithDetails.sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    return c.json({ bookings: sortedBookings });
  } catch (error) {
    console.log(`Error fetching bookings: ${error}`);
    return c.json({ error: 'Failed to fetch bookings' }, 500);
  }
});

// ==================== BRANDS ROUTE ====================

app.get('/make-server-35830eb0/brands', async (c) => {
  try {
    const carIds = await kv.get('car_ids') || [];
    const cars = await kv.mget(carIds.map(id => `car:${id}`));
    
    const brands = [...new Set(cars.filter(c => c !== null).map(c => c.brand))];
    
    return c.json({ brands });
  } catch (error) {
    console.log(`Error fetching brands: ${error}`);
    return c.json({ error: 'Failed to fetch brands' }, 500);
  }
});

Deno.serve(app.fetch);