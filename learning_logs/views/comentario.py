from django.http import JsonResponse
from django.shortcuts import redirect, get_object_or_404, render
from django.contrib.auth.decorators import login_required
from learning_logs.models import Anotacao
from learning_logs.models.comentario import Comentario
from django.views.decorators.http import require_POST

@login_required
@require_POST
def criar_comentario(request, anotacao_id):
    anotacao = get_object_or_404(Anotacao, id=anotacao_id)

    conteudo = request.POST.get('conteudo')
    parent_id = request.POST.get('parent_id')

    if not conteudo:
        # evita salvar comentário vazio
        return redirect('editor', capitulo_id=anotacao.capitulo.id)

    parent = None
    if parent_id:
        parent = get_object_or_404(Comentario, id=parent_id)

    Comentario.objects.create(
        anotacao=anotacao,
        capitulo=anotacao.capitulo,
        devocional=anotacao.devocional, 
        autor=request.user,
        conteudo=conteudo,
        parent=parent
    )

    return redirect(f"/editor/{anotacao.capitulo.id}/?anotacao={anotacao.id}#comentarios")



