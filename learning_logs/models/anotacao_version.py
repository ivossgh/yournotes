from django.db import models
from django.contrib.auth.models import User

class AnotacaoVersion(models.Model):
    anotacao = models.ForeignKey(
        "Anotacao",
        on_delete=models.CASCADE,
        related_name="versions"
    )
    autor = models.ForeignKey(User, on_delete=models.SET_NULL, null=True)
    snapshot = models.JSONField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
