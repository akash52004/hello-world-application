from django.shortcuts import render

# Create your views here.
from rest_framework.decorators import api_view
from rest_framework.response import Response


@api_view(['GET'])
def hello_world(request):
    return Response({
        'message': 'Hello World from Django Backend!'
    })


@api_view(['GET'])
def greet_user(request, name):
    return Response({
        'message': f'Hi {name.capitalize()}, welcome to tafzs'
    })


@api_view(['GET'])
def team_message(request):
    return Response({
        'message': 'hello Team, Akash here'
    })
