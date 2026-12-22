from django.db import migrations

NIVEAUX = [
    ('tronc-commun', 'Tronc commun scientifique', 'Lycée qualifiant · 1re année',
     'Mécanique, électricité, chimie autour de nous, constitution et transformations de la matière.', 23, 1),
    ('1bac', '1re année bac', 'Sciences expérimentales et sciences maths',
     'Énergie, électricité, électromagnétisme, optique, mesure en chimie et chimie organique.', 27, 2),
    ('2bac', '2e année bac', 'Sciences physiques et sciences maths',
     'Ondes, nucléaire, électricité, mécanique, transformations chimiques et leur contrôle.', 29, 3),
]


def creer(apps, schema_editor):
    Niveau = apps.get_model('bac_facile', 'Niveau')
    for slug, titre, filieres, desc, nb, ordre in NIVEAUX:
        Niveau.objects.update_or_create(slug=slug, defaults=dict(
            titre=titre, filieres=filieres, description=desc, nb_chapitres=nb, ordre=ordre))


class Migration(migrations.Migration):
    dependencies = [('bac_facile', '0001_initial')]
    operations = [migrations.RunPython(creer, migrations.RunPython.noop)]
