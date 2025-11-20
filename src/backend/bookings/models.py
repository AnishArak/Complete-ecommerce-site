from django.db import models
from django.contrib.auth.models import User
from services.models import Service


class Booking(models.Model):
    """Booking model for service appointments"""
    
    STATUS_CHOICES = [
        ('scheduled', 'Scheduled'),
        ('in_progress', 'In Progress'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='bookings')
    service = models.ForeignKey(Service, on_delete=models.SET_NULL, null=True)
    service_name = models.CharField(max_length=255)  # Store name in case service is deleted
    service_price = models.DecimalField(max_digits=8, decimal_places=2)
    
    car_model = models.CharField(max_length=255, help_text="Customer's car model")
    date = models.DateTimeField()
    notes = models.TextField(blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='scheduled')
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-date']
        verbose_name = 'Booking'
        verbose_name_plural = 'Bookings'
    
    def __str__(self):
        return f"Booking #{self.id} - {self.user.email} - {self.service_name}"
