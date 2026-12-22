from django import template
from django.templatetags.static import static
from django.utils.safestring import mark_safe

register = template.Library()


@register.filter
def avec_logo(html):
    """Remplace le marqueur %%LOGO%% par l'URL statique du logo, puis marque le HTML comme sûr."""
    return mark_safe(html.replace('%%LOGO%%', static('bac_facile/img/logo.png')))
