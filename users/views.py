from django.shortcuts import render
from django.http import HttpResponseRedirect
from django.urls import reverse
from django.contrib.auth import login, logout, authenticate
from django.contrib.auth.forms import UserCreationForm


def logout_view(request):
    logout(request)
    return HttpResponseRedirect(reverse('login'))

def cadastro(request):
    if request.method == 'POST':
        form = UserCreationForm(request.POST)

        if form.is_valid():
            new_user = form.save()

            # Autentica o usuário recém-criado
            authenticated_user = authenticate(
                username=new_user.username,
                password=request.POST['password1']
            )

            # Faz login automático
            if authenticated_user:
                login(request, authenticated_user)
                return HttpResponseRedirect(reverse('devocional_list'))

    else:
        form = UserCreationForm()

    return render(request, 'users/cadastro.html', {'form': form})

