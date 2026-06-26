from django.db import models

class NFCUser(models.Model):
    uid = models.CharField(max_length=100, primary_key=True)
    name = models.CharField(max_length=255)
    aadhar = models.CharField(max_length=20)
    pan = models.CharField(max_length=20)
    blood_group = models.CharField(max_length=10)
    phone = models.CharField(max_length=20, blank=True, null=True)
    emergency_contact = models.CharField(max_length=20, blank=True, null=True)

    def __str__(self):
        return f"{self.name} ({self.uid})"
