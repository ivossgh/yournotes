from django.http import JsonResponse
from django.shortcuts import render, get_object_or_404
from django.contrib.auth.decorators import login_required
from learning_logs.models import Devocional, Capitulo, VersiculoDiario
from django.shortcuts import render, redirect
import random


def devocional_public(request):
    devocional = Devocional.objects.filter(
        visivel='publico',
        status='publicado',
    )
    return render(request, 'devocional_feed.html', {
        'devocionais': devocional
    })

@login_required
def api_devocional_list(request):
    devocionais = Devocional.objects.filter(dono=request.user).order_by("-date_add")

    data = [
        {
            "id": d.id,
            "livro": d.livro,
            "date_add": d.date_add.strftime("%d/%m/%Y"),
        }
        for d in devocionais
    ]

    return JsonResponse(data, safe=False)



@login_required
def api_devocional_create(request):
    if request.method == "POST":
        livro = request.POST.get("livro")

        if not livro:
            return JsonResponse({"error": "Livro é obrigatório"}, status=400)

        devocional = Devocional.objects.create(
            livro=livro,
            dono=request.user
        )

        return JsonResponse({
            "id": devocional.id,
            "livro": devocional.livro,
            "date_add": devocional.date_add.strftime("%d/%m/%Y"),
        })

    return JsonResponse({"error": "Método inválido"}, status=405)

def devocional_list(request):
    devocionais = Devocional.objects.filter(dono=request.user)
    return render(request, "devocional_list.html", {
        "devocionais": devocionais
    })


@login_required
def devocional_detail(request, devocional_id):
    devocional = get_object_or_404(
        Devocional,
        id=devocional_id,
        dono=request.user
    )

    capitulos = devocional.capitulos.all()

    return render(request, "devocional_detail.html", {
        "devocional": devocional,
        "capitulos": capitulos
    })


