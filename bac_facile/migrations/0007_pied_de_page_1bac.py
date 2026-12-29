"""Le pied de page de la 1re bac annonçait encore 27 chapitres : la migration 0005 en a ajouté deux de physique."""
from django.db import migrations

ANCIEN = '27 chapitres complets de 1re bac (15 de physique, 12 de chimie)'
NOUVEAU = '29 chapitres complets de 1re bac (17 de physique, 12 de chimie)'


def corriger(apps, schema_editor):
    Niveau = apps.get_model('bac_facile', 'Niveau')
    for n in Niveau.objects.filter(slug='1bac'):
        n.pied_texte = n.pied_texte.replace(ANCIEN, NOUVEAU)
        n.save()


class Migration(migrations.Migration):
    dependencies = [('bac_facile', '0006_corriger_unites_katex')]
    operations = [migrations.RunPython(corriger, migrations.RunPython.noop)]
