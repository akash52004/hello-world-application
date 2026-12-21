from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import APIMessage


@api_view(['GET'])
def hello_world(request):
    message = 'Hello World from Django Backend!'
    APIMessage.objects.create(
        endpoint='/api/hello/',
        message=message
    )
    return Response({'message': message})


@api_view(['GET'])
def greet_user(request, name):
    message = f'Hi {name.capitalize()}, welcome to tafzs'

    APIMessage.objects.create(
        endpoint=f'/api/greet/{name}/',
        message=message
    )

    return Response({'message': message})


@api_view(['GET'])
def team_message(request):
    message = 'hello Team, Akash here'

    APIMessage.objects.create(
        endpoint='/api/message/',
        message=message
    )

    return Response({'message': message})


@api_view(['GET'])
def get_messages(request):
    records = APIMessage.objects.all().order_by('-created_at')

    data = [
        {
            'id': record.id,
            'endpoint': record.endpoint,
            'message': record.message,
            'created_at': record.created_at
        }
        for record in records
    ]

    return Response(data)