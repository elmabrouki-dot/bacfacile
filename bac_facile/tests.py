from django.test import TestCase
from django.urls import reverse

from .models import Chapitre, Niveau


class BacFacileViewTests(TestCase):
    """Les migrations 0002 à 0005 créent les 3 niveaux et leurs 81 chapitres."""

    def test_chapitres_importes(self):
        self.assertEqual(Chapitre.objects.count(), 81)
        self.assertEqual(Niveau.objects.get(slug='2bac').nb_chapitres, 29)

    def test_1bac_suit_le_programme_officiel_sm(self):
        """Programme SM : l'électrostatique est présente, juste avant le transfert d'énergie."""
        slugs = list(Chapitre.objects.filter(niveau__slug='1bac').values_list('slug', flat=True))
        self.assertEqual(len(slugs), 29)
        i = slugs.index('champ-electrostatique')
        self.assertEqual(slugs[i:i + 3], ['champ-electrostatique', 'energie-electrostatique', 'transfert-energie'])
        self.assertEqual(sorted(Chapitre.objects.filter(niveau__slug='1bac').values_list('ordre', flat=True)),
                         list(range(1, 30)))

    def test_pied_de_page_annonce_le_bon_nombre_de_chapitres(self):
        for n in Niveau.objects.all():
            physique = n.chapitres.filter(matiere='Physique').count()
            chimie = n.chapitres.filter(matiere='Chimie').count()
            self.assertTrue(n.pied_texte.startswith(f'{n.nb_chapitres} chapitres complets'), n.pied_texte)
            self.assertIn(f'({physique} de physique, {chimie} de chimie)', n.pied_texte)

    def test_2bac_suit_le_cadre_de_reference_2025(self):
        """Tous les remplacements de la migration 0008 sont appliqués."""
        from importlib import import_module
        m = import_module('bac_facile.migrations.0008_programme_2bac_cadre_2025')
        for slug, remplacements in m.REMPLACEMENTS.items():
            c = Chapitre.objects.get(niveau__slug='2bac', slug=slug)
            for ancien, nouveau in remplacements:
                self.assertEqual(c.contenu.count(nouveau), 1, f'{slug} : {ancien[:50]}')

    def test_2bac_champ_electrique_reserve_a_sm(self):
        c = Chapitre.objects.get(niveau__slug='2bac', slug='mouvements-plans')
        self.assertIn('champ électrique uniforme <span class="sm">SM</span></h3>', c.contenu)
        self.assertIn("Déviation d'un électron <span class=\"sm\">SM</span>", c.contenu)

    def test_1bac_energie_interne_renforcee_sm(self):
        c = Chapitre.objects.get(niveau__slug='1bac', slug='energie-interne')
        self.assertIn('PV = nRT', c.contenu)
        self.assertIn('premier principe', c.contenu.lower())

    def test_1bac_optique_reservee_a_se(self):
        for slug in ('visibilite', 'miroir-plan', 'lentille', 'instruments'):
            c = Chapitre.objects.get(niveau__slug='1bac', slug=slug)
            self.assertIn('1re bac SE</div>', c.contenu)
            self.assertNotIn('SE et SM', c.contenu)

    def test_pas_de_point_median_dans_text_katex(self):
        """KaTeX 0.16.9 affiche « \\cdotp » en rouge pour « · » dans \\text{} : utiliser \\cdot."""
        import re
        for c in Chapitre.objects.all():
            self.assertIsNone(re.search(r'\\text\{[^}]*·', c.contenu), f'{c.niveau.slug}/{c.slug}')

    def test_script_du_niveau_est_versionne(self):
        r = self.client.get(reverse('bac_facile:niveau', args=['1bac']))
        self.assertRegex(r.content.decode(), r'bac_facile/js/1bac\.js\?v=\d+')

    def test_index_liste_les_niveaux_publies(self):
        Niveau.objects.filter(slug='1bac').update(publie=False)
        r = self.client.get(reverse('bac_facile:index'))
        self.assertContains(r, 'Tronc commun scientifique')
        self.assertContains(r, '2e année bac')
        self.assertNotContains(r, '1re année bac</h3>')
        self.assertContains(r, '29 chapitres complets')

    def test_pages_niveaux(self):
        for n in Niveau.objects.all():
            r = self.client.get(reverse('bac_facile:niveau', args=[n.slug]))
            self.assertEqual(r.status_code, 200)
            self.assertContains(r, 'BAC <b>FACILE</b>')
            self.assertContains(r, f'bac_facile/js/{n.slug}.js')
            for c in n.chapitres.all():
                self.assertContains(r, f'<div class="view" id="{c.slug}">')

    def test_menu_et_contenu_viennent_de_la_base(self):
        c = Chapitre.objects.get(niveau__slug='2bac', slug='dipole-rc')
        c.titre = 'Titre modifié dans admin'
        c.save()
        r = self.client.get(reverse('bac_facile:niveau', args=['2bac']))
        self.assertContains(r, '>Titre modifié dans admin</a>')

    def test_chapitre_non_publie_cache_et_hors_menu(self):
        Chapitre.objects.filter(niveau__slug='2bac', slug='dipole-rc').update(publie=False)
        r = self.client.get(reverse('bac_facile:niveau', args=['2bac']))
        self.assertContains(r, '<div class="view" id="dipole-rc" hidden>')
        html = r.content.decode()
        menu = html[html.index('<details class="menu"'):html.index('</details>')]
        self.assertNotIn('href="#dipole-rc"', menu)
        self.assertIn('href="#dipole-rl"', menu)

    def test_niveau_non_publie_ou_inconnu_404(self):
        Niveau.objects.filter(slug='2bac').update(publie=False)
        self.assertEqual(self.client.get(reverse('bac_facile:niveau', args=['2bac'])).status_code, 404)
        self.assertEqual(self.client.get('/bac-facile/inconnu/').status_code, 404)


class ChapitreAdminTests(TestCase):
    def setUp(self):
        from django.contrib.auth import get_user_model
        self.client.force_login(get_user_model().objects.create_superuser('admin', 'a@b.c', 'x'))

    def test_liste_et_modification(self):
        c = Chapitre.objects.get(niveau__slug='2bac', slug='dipole-rc')
        r = self.client.get(reverse('admin:bac_facile_chapitre_changelist'))
        self.assertContains(r, c.titre)
        r = self.client.get(reverse('admin:bac_facile_chapitre_change', args=[c.pk]))
        self.assertEqual(r.status_code, 200)

    def test_suppression_interdite(self):
        c = Chapitre.objects.first()
        r = self.client.post(reverse('admin:bac_facile_chapitre_delete', args=[c.pk]), {'post': 'yes'})
        self.assertEqual(r.status_code, 403)
        self.assertTrue(Chapitre.objects.filter(pk=c.pk).exists())
