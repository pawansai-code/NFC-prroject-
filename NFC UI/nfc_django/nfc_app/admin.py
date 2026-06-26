from django.contrib import admin
from .models import NFCUser

@admin.register(NFCUser)
class NFCUserAdmin(admin.ModelAdmin):
    list_display = ('uid', 'name', 'aadhar', 'blood_group', 'phone', 'emergency_contact')
    search_fields = ('uid', 'name', 'aadhar', 'phone')
