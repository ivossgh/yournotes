from django.db import models

class VersiculoDiario(models.Model):
    livro = models.CharField(max_length=20, null=True, blank=True)
    capitulo = models.IntegerField(null=True, blank=True)
    versiculo = models.IntegerField(null=True, blank=True)
    texto = models.TextField()

    class Meta:
        verbose_name = "Versículo Diário"
        verbose_name_plural = "Versículos Diários"

    def __str__(self):
        return f"{self.livro} {self.capitulo}:{self.versiculo} - {self.texto[:50]}..."