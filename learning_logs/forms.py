from django import forms
from .models import Devocional, Anotacao

class DevocionalForm(forms.ModelForm):
    class Meta:
        model = Devocional
        fields = ['livro']
        labels = {'livro': 'Livro do Devocional'}
        widgets = {'livro': forms.TextInput(attrs={'size': 40})}

class AnotacaoForm(forms.ModelForm):
    class Meta:
        model = Anotacao
        fields = ['title', 'notas']
        labels = {'notas': 'Anotações'}
        widgets = {'notas': forms.Textarea(attrs={'cols': 80})}


