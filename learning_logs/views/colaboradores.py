from pyexpat.errors import messages
from django.shortcuts import render, get_object_or_404, redirect
from learning_logs.models import Devocional, DevocionalColaborador
from django.contrib.auth.decorators import login_required
from django.http import HttpResponseForbidden
from django.contrib.auth.models import User
from django.contrib import messages


@login_required
def devocional_colab(request, id):
    # Apenas o dono pode convidar colaboradores
    dev = get_object_or_404(Devocional, id=id)

    if request.user != dev.dono:
        return HttpResponseForbidden("Você não tem permissão para adicionar colaboradores a este devocional.")

    if request.method == "POST":
        username = request.POST.get("username")

        if not username:
            messages.error(request, "Digite um nome de usuário.")
            return redirect('devocional_colab', id=id)

        # DONO NÃO PODE SE CONVIDAR
        if username == request.user.username:
            messages.error(request, "Você não pode se adicionar como colaborador.")
            return redirect('devocional_colab', id=id)

        try:
            usuario = User.objects.get(username=username)
        except User.DoesNotExist:
            messages.error(request, "Usuário não encontrado.")
            return redirect('devocional_colab', id=id)

        # USUÁRIO JÁ É COLABORADOR?
        if DevocionalColaborador.objects.filter(devocional=dev, usuario=usuario).exists():
            messages.warning(request, "Esse usuário já é colaborador deste devocional.")
            return redirect('devocional_colab', id=id)

        # USUÁRIO É O DONO?
        if usuario == dev.dono:
            messages.warning(request, "O criador do devocional já tem acesso total.")
            return redirect('devocional_colab', id=id)

        # Tudo certo → adicionar colaborador
        DevocionalColaborador.objects.create(
            devocional=dev,
            usuario=usuario
        )

        messages.success(request, f"{usuario.username} agora é colaborador!")
        return redirect('devocional_detail', id=dev.id)

    # GET → exibir formulário
    context = {
        'dev': dev,
        'colaboradores': DevocionalColaborador.objects.filter(devocional=dev),
    }
    return render(request, 'devocional_colab.html', context)

