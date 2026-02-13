from django.contrib import admin
from learning_logs.models.anotacao import Anotacao, NotaSimples
from learning_logs.models.devocional import Devocional
from learning_logs.models.colaboradores import DevocionalColaborador
from learning_logs.models.versiculo import VersiculoDiario
from learning_logs.models.comentario import Comentario


admin.site.register(Devocional)
admin.site.register(Anotacao)
admin.site.register(NotaSimples)
admin.site.register(DevocionalColaborador)
admin.site.register(VersiculoDiario)
admin.site.register(Comentario)


class DevocionalAdmin(admin.ModelAdmin):
    list_display = ("livro","dono","date_add", "token")
    list_filter = ("date_add", "dono")
    search_fields = ("livro", "dono__username", "token")
