from django.urls import path
from . import views

urlpatterns = [
    path('api/users', views.show_users, name='api_users'),
    path('api/register', views.register_user, name='api_register'),
    path('api/scan/<str:uid>', views.scan, name='api_scan'),
]
