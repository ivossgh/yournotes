from django.urls import path
from .import views

from learning_logs.views import (
    devocionais,
    anotacoes,
    capitulo,
    comentario
)



urlpatterns = [

    # =========================
    # HOME
    # =========================
    path(
        '',
        devocionais.devocional_list,
        name='devocional_list'
    ),

    # =========================
    # DEVOCIONAIS
    # =========================
    path(
        'devocionais/',
        devocionais.devocional_list,
        name='devocional_list'
    ),

    # 👉 TEM QUE VIR ANTES DO <token>
    path(
        'devocionais/novo/',
        devocionais.criar_devocional,
        name='devocional_create'
    ),

    # DEVOCIONAL DETALHE
    path(
        'devocionais/<int:devocional_id>/',
        devocionais.devocional_detail,
        name='devocional_detail'
    ),

    # =========================
    # CAPÍTULOS
    # =========================
    path(
        'devocionais/<int:devocional_id>/capitulos/novo/',
        capitulo.criar_capitulo,
        name='capitulo_create'
    ),

    # =========================
    # ANOTAÇÕES
    # =========================
    path(
        'capitulo/<int:capitulo_id>/nova-anotacao/',
        anotacoes.criar_anotacao,
        name='criar_anotacao'
    ),
    path(
        "anotacoes/salvar/",
        anotacoes.salvar_anotacao,
        name="anotacao_salvar"
    ),

    path(
        'anotacoes/<int:anotacao_id>/editar/',
        anotacoes.editar_anotacao,
        name='anotacao_edit'
    ),
    path(
        'anotacoes/<int:anotacao_id>/',
        anotacoes.anotacao_detail,
        name='anotacao_detail'
    ),

    # =========================
    # COMENTÁRIOS
    # =========================
    path(
        'anotacoes/<int:anotacao_id>/comentario/novo/',
        comentario.criar_comentario,
        name='comentario_create'
    ),
]

