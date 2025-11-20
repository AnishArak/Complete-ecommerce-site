from django.urls import path
from .views_auth import RegisterView, UserProfileView

urlpatterns = [
    path('signup/', RegisterView.as_view(), name='signup'),
    path('profile/', UserProfileView.as_view(), name='profile'),
]
