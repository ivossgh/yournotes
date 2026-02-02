from django.db import models
from django.contrib.auth.models import User
from .devocional import Devocional

class DevocionalColaborador(models.Model):
    devocional = models.ForeignKey(Devocional, on_delete=models.CASCADE, related_name='colaboradores')
    usuario = models.ForeignKey(User, on_delete=models.CASCADE, related_name='devocionais_colaborando')
    convidado_em = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('devocional', 'usuario')
        verbose_name = "Colaborador"
        verbose_name_plural = "Colaboradores"

    def __str__(self):
        return f"{self.usuario.username} - {self.devocional.livro}"