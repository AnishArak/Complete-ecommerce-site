from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.db import transaction
from cars.models import Car
from .models import Order, OrderItem
from .serializers import OrderSerializer, OrderCreateSerializer


class OrderViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing orders.
    """
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        """Return orders for the current user only"""
        return Order.objects.filter(user=self.request.user)
    
    def create(self, request, *args, **kwargs):
        """Create a new order"""
        serializer = OrderCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        data = serializer.validated_data
        shipping = data['shipping_address']
        
        try:
            with transaction.atomic():
                # Create order
                order = Order.objects.create(
                    user=request.user,
                    total_amount=data['total_amount'],
                    status='paid',
                    shipping_name=shipping['name'],
                    shipping_address=shipping['address'],
                    shipping_city=shipping['city'],
                    shipping_state=shipping['state'],
                    shipping_zip=shipping['zip'],
                    shipping_phone=shipping['phone'],
                )
                
                # Create order items and update stock
                for item_data in data['items']:
                    car = Car.objects.get(id=item_data['carId'])
                    
                    # Create order item
                    OrderItem.objects.create(
                        order=order,
                        car=car,
                        car_name=item_data['name'],
                        car_price=item_data['price'],
                        quantity=item_data['quantity'],
                    )
                    
                    # Update car stock
                    car.stock = max(0, car.stock - item_data['quantity'])
                    car.save()
                
                # Return created order
                response_serializer = OrderSerializer(order)
                return Response({
                    'order': response_serializer.data
                }, status=status.HTTP_201_CREATED)
                
        except Car.DoesNotExist:
            return Response({
                'error': 'One or more cars not found'
            }, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            return Response({
                'error': f'Failed to create order: {str(e)}'
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
