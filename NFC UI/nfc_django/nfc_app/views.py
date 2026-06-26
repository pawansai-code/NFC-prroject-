import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .models import NFCUser

@csrf_exempt
def register_user(request):
    if request.method == "POST":
        try:
            # Parse JSON body instead of form data
            data = json.loads(request.body)
            uid = data.get("uid")
            name = data.get("name")
            aadhar = data.get("aadhar")
            pan = data.get("pan")
            blood = data.get("blood")
            phone = data.get("phone")
            emergency = data.get("emergency")

            if not uid or not name:
                return JsonResponse({"error": "UID and Name are required"}, status=400)

            # Create or update user
            user, created = NFCUser.objects.update_or_create(
                uid=uid,
                defaults={
                    'name': name,
                    'aadhar': aadhar,
                    'pan': pan,
                    'blood_group': blood,
                    'phone': phone,
                    'emergency_contact': emergency
                }
            )
            return JsonResponse({"message": "User registered successfully", "uid": user.uid}, status=201)
        except json.JSONDecodeError:
            return JsonResponse({"error": "Invalid JSON data"}, status=400)
    return JsonResponse({"error": "Method not allowed"}, status=405)

def scan(request, uid):
    try:
        user = NFCUser.objects.get(uid=uid)
        return JsonResponse({
            "uid": user.uid,
            "name": user.name,
            "aadhar": user.aadhar,
            "pan": user.pan,
            "blood": user.blood_group,
            "phone": user.phone,
            "emergency": user.emergency_contact
        })
    except NFCUser.DoesNotExist:
        return JsonResponse({"error": "User not found"}, status=404)

def show_users(request):
    users = NFCUser.objects.all().values(
        'uid', 'name', 'aadhar', 'pan', 'blood_group', 'phone', 'emergency_contact'
    )
    return JsonResponse(list(users), safe=False)
