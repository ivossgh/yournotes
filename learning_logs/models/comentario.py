from django.db import models
from django.contrib.auth.models import User
from django.forms import ValidationError
from .anotacao import Anotacao
from .devocional import Devocional
from .devocional import Capitulo

class Comentario(models.Model):
    anotacao = models.ForeignKey(Anotacao,on_delete=models.CASCADE,related_name='comentarios')
    autor = models.ForeignKey(User, on_delete=models.CASCADE)
    conteudo = models.TextField()
    capitulo = models.ForeignKey(Capitulo, on_delete=models.CASCADE)
    devocional = models.ForeignKey(Devocional, on_delete=models.CASCADE)
    parent = models.ForeignKey('self',null=True,blank=True,on_delete=models.CASCADE,related_name='respostas')
    criado_em = models.DateTimeField(auto_now_add=True)
    atualizado_em = models.DateTimeField(auto_now=True)
    ativo = models.BooleanField(default=True)
    
    def clean(self):
        # Garante consistência
        if self.anotacao.capitulo != self.capitulo:
            raise ValidationError("O capítulo precisa ser o mesmo da anotação")
        if self.capitulo.devocional != self.devocional:
            raise ValidationError("O devocional precisa ser o mesmo do capítulo")