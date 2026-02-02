from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.decorators import login_required
from learning_logs import models
from learning_logs.models import Devocional, Capitulo
from django.db.models import Max

@login_required
def criar_capitulo(request, devocional_id):
    devocional = get_object_or_404(
        Devocional,
        id=devocional_id,
        dono=request.user
    )

    if request.method == "POST":
        titulo = request.POST.get("titulo")

        ultima_ordem = (
            devocional.capitulos.aggregate(
                max_ordem=Max("ordem")
            )["max_ordem"] or 0
        )

        Capitulo.objects.create(
            devocional=devocional,
            titulo=titulo,
            ordem=ultima_ordem + 1
        )

        return redirect(
            "devocional_detail",
            devocional_id=devocional.id
        )

    return render(
        request,
        "capitulo_create.html",
        {"devocional": devocional}
    )