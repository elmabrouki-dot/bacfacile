from django.contrib import admin

from .models import Chapitre, Niveau


class ChapitreInline(admin.TabularInline):
    model = Chapitre
    fields = ('ordre', 'titre', 'matiere', 'partie', 'publie')
    readonly_fields = fields
    extra = 0
    can_delete = False
    show_change_link = True

    def has_add_permission(self, request, obj=None):
        return False


@admin.register(Niveau)
class NiveauAdmin(admin.ModelAdmin):
    list_display = ('titre', 'slug', 'nb_chapitres', 'ordre', 'publie')
    list_editable = ('ordre', 'publie')
    inlines = [ChapitreInline]


@admin.register(Chapitre)
class ChapitreAdmin(admin.ModelAdmin):
    list_display = ('titre', 'niveau', 'matiere', 'partie', 'ordre', 'publie')
    list_editable = ('ordre', 'publie')
    list_filter = ('niveau', 'matiere', 'partie', 'publie')
    search_fields = ('titre', 'slug', 'contenu')

    # Le JavaScript du niveau cherche des éléments de chaque chapitre : en supprimer un
    # casserait la page. On masque donc (publie) au lieu de supprimer.
    def has_delete_permission(self, request, obj=None):
        return False
