
import json

from django.http import HttpResponse, JsonResponse
from django.views.decorators.http import require_POST
from django.views.decorators.csrf import csrf_protect, ensure_csrf_cookie
from django.contrib.auth.models import User
from django.contrib.auth import authenticate, login
from django.db import IntegrityError, transaction

from .models import APIMessage, UsersInfo


# ---------------- CSRF TOKEN ----------------

@ensure_csrf_cookie
def get_csrf_token(request):
    return JsonResponse({'message': 'CSRF cookie set'})


# ---------------- API ENDPOINTS ----------------

def save_api_message(endpoint, message):
    APIMessage.objects.update_or_create(
        endpoint=endpoint,
        defaults={'message': message}
    )


def hello_world(request):
    message = "Hello World Application"

    save_api_message('/api/hello/', message)

    return HttpResponse(message, content_type='text/plain')


def greet_user(request, name):
    message = f"Hi {name.capitalize()}, welcome to tafzs🙂"

    save_api_message(f'/api/greet/{name}/', message)

    return HttpResponse(message, content_type='text/plain')


def team_message(request):
    message = "Hello Team, Akash here😊"

    save_api_message('/api/message/', message)

    return HttpResponse(message, content_type='text/plain')


# ---------------- DATABASE RECORDS ----------------

def get_messages(request):
    records = APIMessage.objects.all().order_by('-updated_at')

    data = [
        {
            'id': record.id,
            'endpoint': record.endpoint,
            'message': record.message,
            'created_at': record.created_at,
            'updated_at': record.updated_at
        }
        for record in records
    ]

    return JsonResponse(data, safe=False)


# ---------------- USER REGISTRATION ----------------

@require_POST
@csrf_protect
def register_user(request):
    try:
        data = json.loads(request.body)

        username = data.get('username', '').strip()
        password = data.get('password', '')

        if not username or not password:
            return JsonResponse(
                {'error': 'Username and password are required'},
                status=400
            )

        if User.objects.filter(username=username).exists():
            return JsonResponse(
                {'error': 'Username already exists. Please log in.'},
                status=409
            )

        with transaction.atomic():
            user = User.objects.create_user(
                username=username,
                password=password
            )

            UsersInfo.objects.create(user=user)

        return JsonResponse(
            {'message': 'Account created successfully'},
            status=201
        )

    except json.JSONDecodeError:
        return JsonResponse(
            {'error': 'Invalid JSON'},
            status=400
        )

    except IntegrityError:
        return JsonResponse(
            {'error': 'Unable to create account'},
            status=400
        )


# ---------------- USER LOGIN ----------------

@require_POST
@csrf_protect
def login_user(request):
    try:
        data = json.loads(request.body)

        username = data.get('username', '').strip()
        password = data.get('password', '')

        if not username or not password:
            return JsonResponse(
                {'error': 'Username and password are required'},
                status=400
            )

        user = authenticate(
            request,
            username=username,
            password=password
        )

        if user is None:
            return JsonResponse(
                {'error': 'Invalid username or password'},
                status=401
            )

        login(request, user)

        return JsonResponse({
            'message': 'Login successful',
            'username': user.username
        })

    except json.JSONDecodeError:
        return JsonResponse(
            {'error': 'Invalid JSON'},
            status=400
        )
