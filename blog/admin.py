from django.contrib import admin, messages
from django.utils.html import format_html

from .models import Article, ImageArticle


class ImageArticleInline(admin.TabularInline):
    model = ImageArticle
    fields = ('repere', 'apercu', 'fichier', 'legende')
    readonly_fields = ('repere', 'apercu')
    extra = 1

    @admin.display(description='À écrire dans le texte')
    def repere(self, image):
        return f'[image {image.numero}]' if image.pk else "(après l'enregistrement)"

    @admin.display(description='Aperçu')
    def apercu(self, image):
        if not image.pk:
            return '-'
        return format_html('<img src="{}" alt="" style="max-height:80px;max-width:160px">', image.fichier.url)


@admin.register(Article)
class ArticleAdmin(admin.ModelAdmin):
    list_display = ('titre', 'date_creation')
    inlines = [ImageArticleInline]

    def save_related(self, request, form, formsets, change):
        super().save_related(request, form, formsets, change)
        article = form.instance
        existants = set(article.images.values_list('numero', flat=True))
        for numero in sorted(article.numeros_cites() - existants):
            messages.warning(
                request,
                f"Le texte contient [image {numero}], mais cet article n'a pas d'image {numero} : "
                "rien ne s'affichera à cet endroit.",
            )
