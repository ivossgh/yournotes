from django.shortcuts import render, get_object_or_404, redirect
from .models import Devocional, Anotacao
from django.urls import reverse

def devocional_list(request):
    devocionais = Devocional.objects.all().order_by('-date_add')
    return render(request, 'devocional_list.html', {'devocionais': devocionais})


def devocional_detail(request, id):
    dev = get_object_or_404(Devocional, id=id)
    anotacoes = Anotacao.objects.filter(diario=dev).order_by('-updated')

    return render(request, 'devocional_detail.html', {
        'dev': dev,
        'anotacoes': anotacoes
    })


def criar_devocional(request):
    if request.method == "POST":
        livro = request.POST.get('livro')

        if livro:
            Devocional.objects.create(livro=livro)
            return redirect('devocional_list')

    return render(request, 'criar_devocional.html')


def adicionar_anotacao(request, id):
    dev = get_object_or_404(Devocional, id=id)

    if request.method == "POST":
        notas = request.POST.get('notas')

        if notas:
            Anotacao.objects.create(diario=dev, notas=notas)
            return redirect(reverse('devocional_detail', args=[id]))

    return render(request, 'adicionar_anotacao.html', {'dev': dev})

def editar_anotacao(request, id):
    anot = get_object_or_404(Anotacao,id=id)
    
    if request.method == "POST":
        notas = request.POST.get('notas')

        if notas:
            anot.notas = notas
            anot.save()
            return redirect(reverse('devocional_detail', args=[anot.diario.id]))
        return render(request, 'editar_anotacao.html', {'anot': anot, 'diario': anot.diario, 'erro': 'As anotações não podem estar vazias.'})
    return render(request, 'editar_anotacao.html', {'anot': anot, 'diario': anot.diario})