from django.contrib import admin

# Register your models here.
from .models import APIMessage

@admin.register(APIMessage)
class APIMessageAdmin(admin.ModelAdmin):
    list_display = ('id', 'endpoint', 'message', 'created_at')
    ordering = ('-created_at',)