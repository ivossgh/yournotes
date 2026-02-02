from django.shortcuts import render, get_object_or_404
from django.contrib.auth.decorators import login_required
from learning_logs.models import Devocional
from django.shortcuts import render, redirect



@login_required
def criar_devocional(request):
    if request.method == 'POST':
        livro = request.POST.get('livro')

        if livro:
            devocional = Devocional.objects.create(
                livro=livro,
                dono=request.user
            )

            return redirect(
                'devocional_detail',
                devocional_id=devocional.id
            )

    return render(request, 'devocional_create.html')




@login_required
def devocional_list(request):
    devocionais = Devocional.objects.filter(dono=request.user)

    return render(request, 'devocional_list.html', {
        'devocionais': devocionais
    })



@login_required
def devocional_detail(request, devocional_id):
    devocional = get_object_or_404(
        Devocional,
        id=devocional_id,
        dono=request.user
    )

    capitulos = devocional.capitulos.all()

    return render(
        request,
        "detail.html",
        {
            "devocional": devocional,
            "capitulos": capitulos
        }
    )

