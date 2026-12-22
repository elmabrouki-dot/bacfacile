import os

from django.contrib.staticfiles import finders
from django.shortcuts import get_object_or_404, render
from django.templatetags.static import static

from .models import Niveau


def url_script(slug):
    """URL du JavaScript du niveau, versionnée par la date du fichier : un navigateur ne garde pas un ancien script."""
    chemin = f'bac_facile/js/{slug}.js'
    url = static(chemin)
    fichier = finders.find(chemin)
    return f'{url}?v={int(os.path.getmtime(fichier))}' if fichier else url


def index(request):
    niveaux = Niveau.objects.filter(publie=True)
    return render(request, 'bac_facile/index.html', {'niveaux': niveaux, 'niveaux_pied': niveaux})


def niveau(request, slug):
    n = get_object_or_404(Niveau, slug=slug, publie=True)
    chapitres = list(n.chapitres.all())
    # Groupes du menu « Chapitres », dans l'ordre d'apparition
    groupes = {}
    for c in chapitres:
        if c.publie:
            groupes.setdefault(c.partie, []).append(c)
    return render(request, 'bac_facile/niveau.html', {
        'niveau': n,
        'niveaux_pied': Niveau.objects.filter(publie=True),
        'chapitres': chapitres,
        'groupes': groupes,
        'script': url_script(n.slug),
    })
