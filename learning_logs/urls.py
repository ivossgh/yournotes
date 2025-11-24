from django.urls import path
from . import views

urlpatterns = [
    path('', views.devocional_list, name='devocional_list'),
    path('devocional/<int:id>/', views.devocional_detail, name='devocional_detail'),
    path('devocional/novo/', views.criar_devocional, name='criar_devocional'),
    path('devocional/<int:id>/anotacao/', views.adicionar_anotacao, name='adicionar_anotacao'),
    path('editar/anotacao/<int:id>/', views.editar_anotacao, name='editar_anotacao'),
]