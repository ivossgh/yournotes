from django.contrib.auth.decorators import login_required
from django.http import JsonResponse
from django.shortcuts import render, get_object_or_404
from learning_logs.models.devocional import Devocional, Capitulo
from learning_logs.models.anotacao import Anotacao
import json



import json
from django.http import JsonResponse
from django.contrib.auth.decorators import login_required
from django.shortcuts import get_object_or_404
from learning_logs.models import Anotacao, Devocional, Capitulo


@login_required
def salvar_anotacao(request):
    if request.method != "POST":
        return JsonResponse({"error": "Método não permitido"}, status=405)

    try:
        data = json.loads(request.body)

        anotacao_id = data.get("id")
        devocional_id = data["devocional_id"]
        capitulo_id = data["capitulo_id"]
        title = data.get("title", "")
        notas = data.get("notas", [])

        # 🔐 Garantias de segurança
        devocional = get_object_or_404(
            Devocional,
            id=devocional_id,
            dono=request.user
        )

        capitulo = get_object_or_404(
            Capitulo,
            id=capitulo_id,
            devocional=devocional
        )

        if anotacao_id:
            # ✏️ UPDATE
            anotacao = get_object_or_404(
                Anotacao,
                id=anotacao_id,
                usuario=request.user,
                capitulo=capitulo,
                devocional=devocional
            )
        else:
            # ➕ CREATE
            anotacao = Anotacao(
                usuario=request.user,
                devocional=devocional,
                capitulo=capitulo
            )

        anotacao.title = title
        anotacao.notas = notas
        anotacao.save()

        return JsonResponse({
            "success": True,
            "id": anotacao.id
        })

    except Exception as e:
        return JsonResponse({"error": str(e)}, status=400)




@login_required
def criar_anotacao(request, capitulo_id):
    capitulo = get_object_or_404(
        Capitulo,
        id=capitulo_id,
        devocional__dono=request.user
    )
    
    # 🔍 Busca o ID na URL para saber se é edição
    anotacao_id = request.GET.get('id')
    anotacao = None
    if anotacao_id:
        anotacao = Anotacao.objects.filter(id=anotacao_id, usuario=request.user).first()

    return render(request, "adicionar_anotacao.html", {
        "capitulo": capitulo,
        "devocional": capitulo.devocional,
        "anotacao": anotacao # <--- Agora ele passa a nota se ela existir
    })

@login_required
def editar_anotacao(request, anotacao_id):
    anotacao = get_object_or_404(
        Anotacao,
        id=anotacao_id,
        usuario=request.user
    )

    return render(request, "adicionar_anotacao.html", {
        "capitulo": anotacao.capitulo,
        "devocional": anotacao.capitulo.devocional,
        "anotacao": anotacao
    })



@login_required
def lista_anotacoes(request):
    anotacoes = Anotacao.objects.filter(usuario=request.user)
    return render(request, 'devocional_list.html', {
        'anotacoes': anotacoes
    })



@login_required
def anotacao_detail(request, anotacao_id):
    anotacao = get_object_or_404(
        Anotacao,
        id=anotacao_id,
        usuario=request.user
    )

    return render(request, 'detail_anotacao.html', {
        'anotacao': anotacao,
        'capitulo': anotacao.capitulo,
        'devocional': anotacao.capitulo.devocional
    })









