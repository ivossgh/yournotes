from django.shortcuts import redirect, get_object_or_404
from django.contrib.auth.decorators import login_required
from learning_logs.models import Anotacao
from learning_logs.models.comentario import Comentario

@login_required
def criar_comentario(request, anotacao_id):
    anotacao = get_object_or_404(
        Anotacao,
        id=anotacao_id
    )

    if request.method == 'POST':
        conteudo = request.POST.get('conteudo')
        parent_id = request.POST.get('parent_id')

        parent = None
        if parent_id:
            parent = Comentario.objects.get(id=parent_id)

        Comentario.objects.create(
            anotacao=anotacao,
            autor=request.user,
            conteudo=conteudo,
            parent=parent
        )

    return redirect('anotacao_detail', anotacao_id=anotacao.id)
