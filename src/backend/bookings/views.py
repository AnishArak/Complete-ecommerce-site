from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from services.models import Service
from .models import Booking
from .serializers import BookingSerializer, BookingCreateSerializer


class BookingViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing bookings.
    """
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        """Return bookings for the current user only"""
        return Booking.objects.filter(user=self.request.user)
    
    def create(self, request, *args, **kwargs):
        """Create a new booking"""
        serializer = BookingCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        data = serializer.validated_data
        
        try:
            # Get service
            service = Service.objects.get(id=data['serviceId'])
            
            # Create booking
            booking = Booking.objects.create(
                user=request.user,
                service=service,
                service_name=service.name,
                service_price=service.price,
                car_model=data['carModel'],
                date=data['date'],
                notes=data.get('notes', ''),
                status='scheduled'
            )
            
            # Return created booking
            response_serializer = BookingSerializer(booking)
            return Response({
                'booking': response_serializer.data
            }, status=status.HTTP_201_CREATED)
            
        except Service.DoesNotExist:
            return Response({
                'error': 'Service not found'
            }, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            return Response({
                'error': f'Failed to create booking: {str(e)}'
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
