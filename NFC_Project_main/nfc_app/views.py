from django.shortcuts import render, redirect, get_object_or_404
from django.http import JsonResponse
from .models import NFCUser

def home(request):
    return render(request, 'nfc_app/home.html')

def register(request):
    return render(request, 'nfc_app/register.html')

def register_user(request):
    if request.method == 'POST':
        uid = request.POST.get('uid')
        name = request.POST.get('name')
        aadhar = request.POST.get('aadhar')
        pan = request.POST.get('pan')
        blood_group = request.POST.get('blood')
        phone = request.POST.get('phone', '')
        emergency_contact = request.POST.get('emergency', '')

        # Use update_or_create to mimic INSERT OR REPLACE behavior
        NFCUser.objects.update_or_create(
            uid=uid,
            defaults={
                'name': name,
                'aadhar': aadhar,
                'pan': pan,
                'blood_group': blood_group,
                'phone': phone,
                'emergency_contact': emergency_contact
            }
        )
        return redirect('home')
    return redirect('register')

def read(request):
    return render(request, 'nfc_app/read.html')

def scan_api(request, uid):
    try:
        user = NFCUser.objects.get(uid=uid)
        return JsonResponse({
            'name': user.name,
            'aadhar': user.aadhar,
            'pan': user.pan,
            'blood': user.blood_group,
            'phone': user.phone,
            'emergency': user.emergency_contact
        })
    except NFCUser.DoesNotExist:
        return JsonResponse({'error': 'User not found'}, status=404)

def user_list(request):
    users = NFCUser.objects.all()
    return render(request, 'nfc_app/users.html', {'users': users})
