from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('register/', views.register, name='register'),
    path('register_user', views.register_user, name='register_user'),
    path('read/', views.read, name='read'),
    path('scan/<str:uid>', views.scan_api, name='scan_api'),
    path('users/', views.user_list, name='user_list'),
]
