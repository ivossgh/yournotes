from django.http import JsonResponse
from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.decorators import login_required
from learning_logs import models
from learning_logs.models import Devocional, Capitulo
from django.db.models import Max
from django.views.decorators.http import require_POST


@login_required
@require_POST
def capitulo_create(request, devocional_id):
    titulo = request.POST.get("titulo")

    devocional = get_object_or_404(
        Devocional,
        id=devocional_id,
        dono=request.user
    )

    ordem = devocional.capitulos.count() + 1

    capitulo = Capitulo.objects.create(
        devocional=devocional,
        titulo=titulo,
        ordem=ordem
    )

    return JsonResponse({
        "id": capitulo.id,
        "titulo": capitulo.titulo
    })


