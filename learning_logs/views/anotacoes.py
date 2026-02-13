# views.py
import json
from django.http import HttpResponseBadRequest, JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth.decorators import login_required
from learning_logs.models import Anotacao, NotaSimples
from learning_logs.models.comentario import Comentario
from learning_logs.models import Devocional, Capitulo
from django.shortcuts import render, get_object_or_404
from django.views.decorators.http import require_POST

@login_required
def anotacoes_view(request):

    # GET → listar anotações

    if request.method == "GET":
        capitulo_id = request.GET.get("capitulo")

        anotacoes = Anotacao.objects.filter(
            capitulo_id=capitulo_id,
            usuario=request.user
        ).order_by("-updated")

        data = [
            {
                "id": a.id,
                "title": a.title or "",
                "body": a.notas or "",
                "updated": a.updated.isoformat(),
            }
            for a in anotacoes
        ]

        return JsonResponse(data, safe=False)


    # POST → criar / editar

    if request.method == "POST":
        try:
            payload = json.loads(request.body)
        except json.JSONDecodeError:
            return HttpResponseBadRequest("JSON inválido")

        anotacao_id = payload.get("id")

        if anotacao_id:
            anotacao = Anotacao.objects.get(
                id=anotacao_id,
                usuario=request.user
            )
        else:
            anotacao = Anotacao(
                usuario=request.user,
                capitulo=Capitulo.objects.get(id=payload["capitulo_id"]),
                devocional=Devocional.objects.get(id=payload["devocional_id"]),
            )

        anotacao.title = payload.get("title", "")
        anotacao.notas = payload.get("body", "")


        anotacao.save()

        return JsonResponse({"status": "ok", "id": anotacao.id})

    return HttpResponseBadRequest("Método não permitido")



@login_required
def editor_view(request, capitulo_id):
    capitulo = get_object_or_404(Capitulo, id=capitulo_id)

    anotacao_id = request.GET.get("anotacao")

    if anotacao_id:
        anotacao = get_object_or_404(
            Anotacao,
            id=anotacao_id,
            capitulo=capitulo,
            usuario=request.user
        )
    else:
        anotacao = None

    comentarios = Comentario.objects.filter(
        anotacao=anotacao,
        parent__isnull=True
    ).select_related("autor").order_by("criado_em")

    return render(request, "notes.html", {
        "capitulo": capitulo,
        "devocional": capitulo.devocional,
        "anotacao": anotacao,
        "comentarios": comentarios,
    })




@login_required
def anotacao_delete(request, pk):
    if request.method == "DELETE":
        Anotacao.objects.filter(
            id=pk,
            usuario=request.user
        ).delete()

        return JsonResponse({"status": "deleted"})

    return HttpResponseBadRequest("Método não permitido")



@login_required
@require_POST
def create_nota(request):
    title = request.POST.get('title', '').strip()
    content = request.POST.get('content', '').strip()

    if not title or not content:
        return JsonResponse(
            {'error': 'Campos obrigatórios'},
            status=400
        )

    nota = NotaSimples.objects.create(
        user=request.user,
        title=title,
        content=content
    )

    return JsonResponse({
        'id': nota.id,
        'title': nota.title,
        'content': nota.content,
        'created_at': nota.created_at.strftime('%d/%m/%Y %H:%M')
    })

@login_required
def listar_notas(request):
    notas = NotaSimples.objects.filter(user=request.user).order_by('-created_at')

    data = [
        {
            "id": nota.id,
            "title": nota.title,
            "content": nota.content,
            "created_at": nota.created_at.strftime("%d/%m/%Y "), # %H:%M - Voce pode colocar o horario tbm
        }
        for nota in notas
    ]

    return JsonResponse(data, safe=False)