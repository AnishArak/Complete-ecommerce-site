from rest_framework import viewsets, status, generics
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from django.db.models import Q
from .models import Car
from .serializers import CarSerializer


class CarViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet for viewing cars.
    Provides list and retrieve actions.
    """
    queryset = Car.objects.all()
    serializer_class = CarSerializer
    permission_classes = [AllowAny]
    
    def get_queryset(self):
        """
        Filter cars based on query parameters
        """
        queryset = Car.objects.all()
        
        # Brand filter
        brand = self.request.query_params.get('brand', None)
        if brand and brand != 'all':
            queryset = queryset.filter(brand=brand)
        
        # Price range filter
        min_price = self.request.query_params.get('minPrice', None)
        max_price = self.request.query_params.get('maxPrice', None)
        if min_price:
            queryset = queryset.filter(price__gte=min_price)
        if max_price:
            queryset = queryset.filter(price__lte=max_price)
        
        # Year filter
        min_year = self.request.query_params.get('minYear', None)
        max_year = self.request.query_params.get('maxYear', None)
        if min_year:
            queryset = queryset.filter(year__gte=min_year)
        if max_year:
            queryset = queryset.filter(year__lte=max_year)
        
        # Body type filter
        body_type = self.request.query_params.get('bodyType', None)
        if body_type:
            queryset = queryset.filter(body_type=body_type)
        
        # Fuel type filter
        fuel_type = self.request.query_params.get('fuelType', None)
        if fuel_type:
            queryset = queryset.filter(fuel_type=fuel_type)
        
        # Transmission filter
        transmission = self.request.query_params.get('transmission', None)
        if transmission:
            queryset = queryset.filter(transmission=transmission)
        
        # Search query
        search = self.request.query_params.get('search', None)
        if search:
            queryset = queryset.filter(
                Q(name__icontains=search) |
                Q(brand__icontains=search) |
                Q(description__icontains=search)
            )
        
        return queryset
    
    @action(detail=False, methods=['get'])
    def featured(self, request):
        """Get featured cars"""
        featured_cars = self.queryset.filter(featured=True)
        serializer = self.get_serializer(featured_cars, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def brands(self, request):
        """Get list of all brands"""
        brands = Car.objects.values_list('brand', flat=True).distinct().order_by('brand')
        return Response({'brands': list(brands)})
