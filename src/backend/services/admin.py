from django.contrib import admin
from .models import Service


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ['name', 'price', 'estimated_time', 'created_at']
    search_fields = ['name', 'description']
    ordering = ['name']
