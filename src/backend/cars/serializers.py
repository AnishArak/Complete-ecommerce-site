from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Car


class CarSerializer(serializers.ModelSerializer):
    """Serializer for Car model"""
    
    class Meta:
        model = Car
        fields = [
            'id', 'name', 'brand', 'price', 'year', 'mileage',
            'description', 'image', 'stock', 'condition',
            'transmission', 'fuel_type', 'body_type', 'engine',
            'horsepower', 'acceleration', 'top_speed',
            'mpg_city', 'mpg_highway', 'seating', 'featured',
            'created_at', 'updated_at', 'is_in_stock'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at', 'is_in_stock']


class UserSerializer(serializers.ModelSerializer):
    """Serializer for User model"""
    
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name']
        read_only_fields = ['id']


class UserRegistrationSerializer(serializers.ModelSerializer):
    """Serializer for user registration"""
    password = serializers.CharField(write_only=True, min_length=8)
    name = serializers.CharField(write_only=True, required=False)
    
    class Meta:
        model = User
        fields = ['email', 'password', 'name']
    
    def create(self, validated_data):
        name = validated_data.pop('name', '')
        email = validated_data.get('email')
        password = validated_data.get('password')
        
        # Create user with email as username
        user = User.objects.create_user(
            username=email,
            email=email,
            password=password
        )
        
        # Set first name from name field
        if name:
            user.first_name = name
            user.save()
        
        return user
