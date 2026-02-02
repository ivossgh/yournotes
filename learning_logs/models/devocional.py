from django.db import models
from django.contrib.auth.models import User

class Devocional(models.Model):

    livro = models.CharField(max_length=50)
    dono = models.ForeignKey(User, on_delete=models.CASCADE, related_name='devocionais_criados') #adcionei para passar todos os dados a esse id
    date_add = models.DateTimeField(auto_now_add=True)



    def __str__(self):
        return f"{self.livro} - Feito por {self.dono.username}"
    
class Capitulo(models.Model):
    devocional = models.ForeignKey(
        Devocional,
        on_delete=models.CASCADE,
        related_name='capitulos'
    )

    titulo = models.CharField(max_length=50)  # cap1, cap2...
    ordem = models.PositiveIntegerField()

    criado_em = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['ordem']
        unique_together = ('devocional', 'ordem')
        verbose_name = "Capítulo"
        verbose_name_plural = "Capítulos"

    def __str__(self):
        return f"{self.titulo} ({self.devocional.livro})"