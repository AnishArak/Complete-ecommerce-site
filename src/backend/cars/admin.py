from django.contrib import admin
from .models import Car


@admin.register(Car)
class CarAdmin(admin.ModelAdmin):
    list_display = ['name', 'brand', 'price', 'year', 'stock', 'condition', 'featured', 'created_at']
    list_filter = ['brand', 'body_type', 'fuel_type', 'transmission', 'condition', 'featured']
    search_fields = ['name', 'brand', 'description']
    list_editable = ['featured', 'stock']
    ordering = ['-created_at']
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('name', 'brand', 'price', 'year', 'mileage', 'description', 'image')
        }),
        ('Stock & Status', {
            'fields': ('stock', 'condition', 'featured')
        }),
        ('Specifications', {
            'fields': ('transmission', 'fuel_type', 'body_type', 'engine', 'horsepower', 'acceleration', 'top_speed')
        }),
        ('Fuel Economy', {
            'fields': ('mpg_city', 'mpg_highway')
        }),
        ('Other Details', {
            'fields': ('seating',)
        }),
    )
