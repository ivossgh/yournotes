# urls.py
from django.urls import path


from . import views

urlpatterns = [
    path("", views.devocional_list, name="home"),
    path('api/notas/create/', views.create_nota, name='nota_create'),
    path("api/notas/", views.listar_notas, name="api_listar_notas"),

    path("api/devocionais/<int:devocional_id>/capitulos/create/",views.capitulo_create,name="capitulo_create"),

    path('leituras/', views.devocional_public, name='devocional_public_list'),

    path("anotacoes/", views.anotacoes_view, name="anotacoes"),
    path("anotacoes/<int:pk>/", views.anotacao_delete, name="anotacao_delete"),
    ##path("anotacoes/<int:anotacao_id>/salvar/",views.anotacao_salvar,name="anotacao_salvar"),


    path("editor/<int:capitulo_id>/", views.editor_view, name="editor"),
    
    path("caderno/", views.devocional_list, name="devocional_list"),

    path("api/devocionais/", views.api_devocional_list, name="api_devocional_list"),
    path("api/devocionais/create/", views.api_devocional_create, name="api_devocional_create"),

    path("devocionais/<int:devocional_id>/", views.devocional_detail, name="devocional_detail"),

    path("devocionais/<int:devocional_id>/capitulo/novo/", views.capitulo_create,name="capitulo_create"),

    path('anotacoes/<int:anotacao_id>/comentarios/criar/',views.criar_comentario,name='criar_comentario'
    ),
]
