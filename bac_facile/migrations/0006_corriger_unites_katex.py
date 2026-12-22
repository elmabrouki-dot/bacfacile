"""KaTeX 0.16.9 n'accepte pas « · » dans \\text{} : les unités composées s'affichaient en rouge (\\cdotp)."""
from django.db import migrations

CORRECTIONS = {
    'champ-electrostatique': [(r'\text{N·m}^2\text{·C}^{-2}', r'\text{N}\!\cdot\!\text{m}^2\!\cdot\!\text{C}^{-2}')],
    'energie-interne': [(r'\text{J·mol}^{-1}\text{·K}^{-1}', r'\text{J}\!\cdot\!\text{mol}^{-1}\!\cdot\!\text{K}^{-1}')],
}


def corriger(apps, schema_editor):
    Chapitre = apps.get_model('bac_facile', 'Chapitre')
    for slug, remplacements in CORRECTIONS.items():
        for c in Chapitre.objects.filter(niveau__slug='1bac', slug=slug):
            for ancien, nouveau in remplacements:
                c.contenu = c.contenu.replace(ancien, nouveau)
            c.save()


class Migration(migrations.Migration):
    dependencies = [('bac_facile', '0005_programme_sm_1bac')]
    operations = [migrations.RunPython(corriger, migrations.RunPython.noop)]
