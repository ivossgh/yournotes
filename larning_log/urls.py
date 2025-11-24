from django.contrib import admin
from django.urls import path, include

app_name = 'users'

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('learning_logs.urls')),
    path('', include('users.urls')), 
]
