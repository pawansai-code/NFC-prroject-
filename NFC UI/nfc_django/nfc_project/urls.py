from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('nfc_app.urls')), # Includes routes from our NFC app
]
