from rest_framework import serializers
from .models import Order, OrderItem


class OrderItemSerializer(serializers.ModelSerializer):
    """Serializer for OrderItem model"""
    total_price = serializers.ReadOnlyField()
    
    class Meta:
        model = OrderItem
        fields = ['id', 'car', 'car_name', 'car_price', 'quantity', 'total_price', 'created_at']
        read_only_fields = ['id', 'created_at']


class OrderSerializer(serializers.ModelSerializer):
    """Serializer for Order model"""
    items = OrderItemSerializer(many=True, read_only=True)
    user_email = serializers.EmailField(source='user.email', read_only=True)
    
    class Meta:
        model = Order
        fields = [
            'id', 'user', 'user_email', 'total_amount', 'status',
            'shipping_name', 'shipping_address', 'shipping_city',
            'shipping_state', 'shipping_zip', 'shipping_phone',
            'items', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'user', 'created_at', 'updated_at']


class OrderCreateSerializer(serializers.Serializer):
    """Serializer for creating orders"""
    items = serializers.ListField(
        child=serializers.DictField()
    )
    total_amount = serializers.DecimalField(max_digits=12, decimal_places=2)
    shipping_address = serializers.DictField()
    
    def validate(self, data):
        # Validate shipping address has required fields
        required_fields = ['name', 'address', 'city', 'state', 'zip', 'phone']
        shipping = data.get('shipping_address', {})
        
        for field in required_fields:
            if field not in shipping:
                raise serializers.ValidationError(f"Shipping address missing required field: {field}")
        
        return data
