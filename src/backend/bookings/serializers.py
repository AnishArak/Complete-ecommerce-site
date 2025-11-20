from rest_framework import serializers
from .models import Booking
from services.serializers import ServiceSerializer


class BookingSerializer(serializers.ModelSerializer):
    """Serializer for Booking model"""
    service_details = ServiceSerializer(source='service', read_only=True)
    user_email = serializers.EmailField(source='user.email', read_only=True)
    
    class Meta:
        model = Booking
        fields = [
            'id', 'user', 'user_email', 'service', 'service_details',
            'service_name', 'service_price', 'car_model', 'date',
            'notes', 'status', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'user', 'created_at', 'updated_at']


class BookingCreateSerializer(serializers.Serializer):
    """Serializer for creating bookings"""
    service_id = serializers.IntegerField(source='serviceId')
    car_model = serializers.CharField(source='carModel')
    date = serializers.DateTimeField()
    notes = serializers.CharField(required=False, allow_blank=True)
