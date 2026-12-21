from django.urls import path
from . import views

urlpatterns = [
    path('hello/', views.hello_world),
    path('greet/<str:name>/', views.greet_user),
    path('message/', views.team_message),

    path('records/', views.get_messages),
]