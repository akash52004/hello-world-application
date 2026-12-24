from django.urls import path
from . import views

urlpatterns = [
    path('hello/', views.hello_world, name='hello'),
    path('greet/<str:name>/', views.greet_user, name='greet'),
    path('message/', views.team_message, name='message'),

    path('csrf/', views.get_csrf_token, name='csrf'),
    path('register/', views.register_user, name='register'),
    path('login/', views.login_user, name='login'),
    path('records/', views.get_messages, name='records'),
]