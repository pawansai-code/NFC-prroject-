from django.db import models

class NFCUser(models.Model):
    uid = models.CharField(max_length=100, unique=True)
    name = models.CharField(max_length=100)
    aadhar = models.CharField(max_length=20)
    pan = models.CharField(max_length=20)
    blood_group = models.CharField(max_length=5)
    phone = models.CharField(max_length=15)
    emergency_contact = models.CharField(max_length=15)

    def __str__(self):
        return f"{self.name} ({self.uid})"
