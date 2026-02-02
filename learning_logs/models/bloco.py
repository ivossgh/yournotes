from django.db import models
from .devocional import Devocional

class BlocoDevocional(models.Model):
    devocional = models.ForeignKey(
        Devocional,
        on_delete=models.CASCADE,
        related_name="blocos"
    )
    tipo = models.CharField(max_length=30)
    conteudo = models.JSONField()
    ordem = models.PositiveIntegerField()
    atualizado_em = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["ordem"]