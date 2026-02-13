from django.db import models
from django.contrib.auth.models import User
from .devocional import Devocional, Capitulo


class Anotacao(models.Model):
    

    capitulo = models.ForeignKey(Capitulo, on_delete=models.CASCADE, related_name='anotacoes')
    usuario = models.ForeignKey(User, on_delete=models.CASCADE)
    devocional = models.ForeignKey(Devocional, on_delete=models.CASCADE)


    title = models.CharField(max_length=200, blank=True, null=True)  # título opcional
    notas = models.JSONField(default=list, blank=True)  # JSON default como lista vazia

    updated = models.DateTimeField(auto_now=True)
    created = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Anotação"
        verbose_name_plural = "Anotações"
        ordering = ["-updated"]

    def save(self, *args, **kwargs):
        # validação opcional do capítulo apenas se devocional estiver presente
        if self.capitulo and self.devocional and self.capitulo.devocional_id != self.devocional_id:
            raise ValueError("Capítulo não pertence a este devocional")
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title or f"Anotação de {self.usuario.username}"

class NotaSimples(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='notas')
    title = models.CharField(max_length=400)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title
