from django.shortcuts import get_object_or_404, render
from django.templatetags.static import static

from .models import Niveau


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
        'script': static(f'bac_facile/js/{n.slug}.js'),
    })
