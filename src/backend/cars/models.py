from django.db import models


class Car(models.Model):
    """Car model for storing vehicle information"""
    
    CONDITION_CHOICES = [
        ('new', 'New'),
        ('used', 'Used'),
        ('certified', 'Certified Pre-Owned'),
    ]
    
    TRANSMISSION_CHOICES = [
        ('automatic', 'Automatic'),
        ('manual', 'Manual'),
    ]
    
    FUEL_CHOICES = [
        ('gas', 'Gas'),
        ('electric', 'Electric'),
        ('hybrid', 'Hybrid'),
        ('diesel', 'Diesel'),
    ]
    
    BODY_CHOICES = [
        ('sedan', 'Sedan'),
        ('suv', 'SUV'),
        ('truck', 'Truck'),
        ('coupe', 'Coupe'),
        ('convertible', 'Convertible'),
        ('sports', 'Sports'),
    ]
    
    # Basic Information
    name = models.CharField(max_length=255)
    brand = models.CharField(max_length=100)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    year = models.IntegerField()
    mileage = models.IntegerField(help_text="Mileage in miles")
    
    # Details
    description = models.TextField(blank=True)
    image = models.URLField(max_length=500, blank=True)
    stock = models.IntegerField(default=0)
    condition = models.CharField(max_length=20, choices=CONDITION_CHOICES, default='used')
    
    # Specifications
    transmission = models.CharField(max_length=20, choices=TRANSMISSION_CHOICES, default='automatic')
    fuel_type = models.CharField(max_length=20, choices=FUEL_CHOICES, default='gas')
    body_type = models.CharField(max_length=20, choices=BODY_CHOICES, default='sedan')
    engine = models.CharField(max_length=100, blank=True)
    horsepower = models.IntegerField(default=0)
    acceleration = models.DecimalField(max_digits=4, decimal_places=1, default=0, help_text="0-60 mph time")
    top_speed = models.IntegerField(default=0, help_text="Top speed in mph")
    
    # Fuel Economy
    mpg_city = models.IntegerField(default=0, help_text="MPG in city")
    mpg_highway = models.IntegerField(default=0, help_text="MPG on highway")
    
    # Other
    seating = models.IntegerField(default=5)
    featured = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Car'
        verbose_name_plural = 'Cars'
    
    def __str__(self):
        return f"{self.name} - ${self.price}"
    
    @property
    def is_in_stock(self):
        return self.stock > 0
