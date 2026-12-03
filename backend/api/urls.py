from django.urls import path
from rest_framework.authtoken.views import obtain_auth_token
from .views import health, register

urlpatterns = [
    path("health/", health, name="health"),
    path("login/", obtain_auth_token, name="login"),
     path("register/", register, name="register"),
]