from django.db import models

class Devocional(models.Model):
    livro = models.CharField(max_length=30)
    date_add = models.DateTimeField(auto_now=True) 

    def __str__(self):
        return self.livro
    
class Anotacao(models.Model):
    diario = models.ForeignKey(Devocional, on_delete=models.CASCADE)
    notas = models.TextField()
    updated = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name_plural = "anotacoes"

    def __str__(self):
        return self.notas[:50] + "..."
