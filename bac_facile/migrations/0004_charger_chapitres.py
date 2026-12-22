import json
from pathlib import Path

from django.db import migrations

NOMS_COURTS = {'tronc-commun': 'Tronc commun', '1bac': '1re bac', '2bac': '2e bac'}


def charger(apps, schema_editor):
    Niveau = apps.get_model('bac_facile', 'Niveau')
    Chapitre = apps.get_model('bac_facile', 'Chapitre')
    fichier = Path(__file__).resolve().parent.parent / 'data' / 'chapitres.json'
    donnees = json.loads(fichier.read_text(encoding='utf-8'))
    for slug, d in donnees.items():
        niveau = Niveau.objects.get(slug=slug)
        niveau.nom_court = NOMS_COURTS[slug]
        niveau.pied_texte = d['pied_texte']
        niveau.accueil_html = d['accueil_html']
        niveau.save()
        for c in d['chapitres']:
            Chapitre.objects.update_or_create(niveau=niveau, slug=c['slug'], defaults={
                'titre': c['titre'], 'matiere': c['matiere'], 'partie': c['partie'],
                'contenu': c['contenu'], 'ordre': c['ordre']})


class Migration(migrations.Migration):
    dependencies = [('bac_facile', '0003_chapitres')]
    operations = [migrations.RunPython(charger, migrations.RunPython.noop)]
