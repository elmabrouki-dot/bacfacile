import tempfile
from datetime import datetime, timezone
from io import BytesIO

from django.contrib.auth.models import User
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import TestCase, override_settings
from django.urls import reverse
from PIL import Image

from bac_facile.models import Niveau

from .models import Article, ImageArticle


class AccueilViewTests(TestCase):
    def test_status_and_template(self):
        response = self.client.get(reverse('accueil'))
        self.assertEqual(response.status_code, 200)
        self.assertTemplateUsed(response, 'blog/accueil.html')
        self.assertTemplateUsed(response, 'blog/base.html')

    def test_empty_list(self):
        response = self.client.get(reverse('accueil'))
        self.assertQuerySetEqual(response.context['articles'], [])

    def test_articles_ordered_newest_first(self):
        ancien = Article.objects.create(titre='Ancien', contenu='a')
        recent = Article.objects.create(titre='Récent', contenu='b')
        response = self.client.get(reverse('accueil'))
        self.assertEqual(list(response.context['articles']), [recent, ancien])

    def test_titles_and_detail_links_rendered(self):
        article = Article.objects.create(titre='Mon titre', contenu='texte')
        response = self.client.get(reverse('accueil'))
        self.assertContains(response, 'Mon titre')
        self.assertContains(
            response, reverse('detail_article', args=[article.id])
        )

    def test_cours_affiches_avant_les_articles(self):
        Article.objects.create(titre='Mon titre', contenu='texte')
        html = self.client.get(reverse('accueil')).content.decode()
        for niveau in Niveau.objects.all():
            lien = reverse('bac_facile:niveau', args=[niveau.slug])
            self.assertIn(lien, html)
            self.assertLess(html.index(lien), html.index('Mon titre'))

    def test_niveau_non_publie_absent(self):
        Niveau.objects.filter(slug='1bac').update(publie=False)
        response = self.client.get(reverse('accueil'))
        self.assertNotContains(
            response, reverse('bac_facile:niveau', args=['1bac'])
        )


class DetailArticleViewTests(TestCase):
    def setUp(self):
        self.article = Article.objects.create(
            titre='Titre détail', contenu='Contenu détaillé'
        )

    def test_status_and_template(self):
        response = self.client.get(
            reverse('detail_article', args=[self.article.id])
        )
        self.assertEqual(response.status_code, 200)
        self.assertTemplateUsed(response, 'blog/detail.html')
        self.assertEqual(response.context['article'], self.article)

    def test_content_rendered(self):
        response = self.client.get(
            reverse('detail_article', args=[self.article.id])
        )
        self.assertContains(response, 'Titre détail')
        self.assertContains(response, 'Contenu détaillé')

    def test_missing_article_returns_404(self):
        response = self.client.get(reverse('detail_article', args=[9999]))
        self.assertEqual(response.status_code, 404)

    def test_non_integer_id_does_not_match_url(self):
        response = self.client.get('/article/abc/')
        self.assertEqual(response.status_code, 404)


class BoutonAdminTests(TestCase):
    lien = 'href="/admin/"'

    def test_cache_aux_visiteurs(self):
        self.assertNotContains(self.client.get(reverse('accueil')), self.lien)

    def test_cache_aux_comptes_sans_acces_admin(self):
        self.client.force_login(User.objects.create_user('eleve'))
        self.assertNotContains(self.client.get(reverse('accueil')), self.lien)

    def test_visible_pour_un_administrateur(self):
        self.client.force_login(User.objects.create_user('prof', is_staff=True))
        self.assertContains(self.client.get(reverse('accueil')), self.lien)


class DatesEnFrancaisTests(TestCase):
    def test_mois_en_francais(self):
        article = Article.objects.create(titre='Titre', contenu='texte')
        Article.objects.filter(pk=article.pk).update(
            date_creation=datetime(2026, 8, 5, 9, 30, tzinfo=timezone.utc)
        )
        self.assertContains(self.client.get(reverse('accueil')), '5 août 2026')
        self.assertContains(
            self.client.get(reverse('detail_article', args=[article.pk])),
            'Publié le 5 août 2026 à 09:30',
        )


def fichier_png(nom='photo.png'):
    tampon = BytesIO()
    Image.new('RGB', (4, 4), 'red').save(tampon, 'PNG')
    return SimpleUploadedFile(nom, tampon.getvalue(), content_type='image/png')


class ImagesTestCase(TestCase):
    """Les images envoyées pendant les tests vont dans un dossier temporaire."""

    def setUp(self):
        dossier = tempfile.TemporaryDirectory()
        self.addCleanup(dossier.cleanup)
        reglages = override_settings(MEDIA_ROOT=dossier.name)
        reglages.enable()
        self.addCleanup(reglages.disable)


class ImagesArticleTests(ImagesTestCase):
    def html(self, article):
        return self.client.get(reverse('detail_article', args=[article.pk])).content.decode()

    def ajouter(self, article, legende=''):
        return ImageArticle.objects.create(article=article, fichier=fichier_png(), legende=legende)

    def test_image_placee_entre_les_textes(self):
        article = Article.objects.create(titre='T', contenu='AVANT\n\n[image 1]\n\nAPRES')
        image = self.ajouter(article, 'Une légende')
        html = self.html(article)
        self.assertLess(html.index('AVANT'), html.index(image.fichier.url))
        self.assertLess(html.index('Une légende'), html.index('APRES'))
        self.assertNotIn('[image 1]', html)

    def test_reperes_dans_le_desordre(self):
        article = Article.objects.create(titre='T', contenu='a [Image2] b [image 1] c')
        un, deux = self.ajouter(article), self.ajouter(article)
        self.assertEqual(article.blocs(), [
            {'texte': 'a'}, {'image': deux}, {'texte': 'b'}, {'image': un}, {'texte': 'c'},
        ])

    def test_image_sans_repere_a_la_fin(self):
        article = Article.objects.create(titre='T', contenu='texte')
        image = self.ajouter(article)
        self.assertEqual(article.blocs(), [{'texte': 'texte'}, {'image': image}])

    def test_repere_sans_image_ignore(self):
        article = Article.objects.create(titre='T', contenu='texte [image 7]')
        self.assertNotIn('[image 7]', self.html(article))

    def test_numeros_stables_apres_suppression(self):
        article = Article.objects.create(titre='T', contenu='')
        un, deux = self.ajouter(article), self.ajouter(article)
        un.delete()
        self.assertEqual(self.ajouter(article).numero, 3)
        deux.refresh_from_db()
        self.assertEqual(deux.numero, 2)

    def test_html_du_texte_et_de_la_legende_echappe(self):
        article = Article.objects.create(titre='T', contenu='<b>x</b> [image 1]')
        self.ajouter(article, '<i>y</i>')
        html = self.html(article)
        self.assertNotIn('<b>x</b>', html)
        self.assertNotIn('<i>y</i>', html)

    def test_reperes_absents_de_l_accueil(self):
        Article.objects.create(titre='T', contenu='[image 1] début')
        response = self.client.get(reverse('accueil'))
        self.assertContains(response, 'début')
        self.assertNotContains(response, '[image 1]')


class ImagesAdminTests(ImagesTestCase):
    def setUp(self):
        super().setUp()
        self.client.force_login(User.objects.create_superuser('prof'))

    def envoyer(self, contenu, fichiers):
        donnees = {
            'titre': 'Avec images', 'contenu': contenu,
            'images-TOTAL_FORMS': len(fichiers), 'images-INITIAL_FORMS': 0,
        }
        for i, fichier in enumerate(fichiers):
            donnees[f'images-{i}-fichier'] = fichier
        return self.client.post(reverse('admin:blog_article_add'), donnees, follow=True)

    def test_images_numerotees_dans_l_ordre(self):
        self.envoyer('[image 1] [image 2]', [fichier_png('a.png'), fichier_png('b.png')])
        images = Article.objects.get().images.all()
        self.assertEqual([i.numero for i in images], [1, 2])
        self.assertIn('a', images[0].fichier.name)
        page = self.client.get(reverse('admin:blog_article_change', args=[images[0].article_id]))
        self.assertContains(page, images[1].fichier.url)

    def test_avertit_si_le_repere_n_a_pas_d_image(self):
        reponse = self.envoyer('[image 1] [image 2]', [fichier_png()])
        self.assertContains(reponse, "pas d&#x27;image 2")
        self.assertNotContains(reponse, "pas d&#x27;image 1")

    def test_fichier_qui_n_est_pas_une_image_refuse(self):
        self.envoyer('texte', [SimpleUploadedFile('faux.png', b'pas une image')])
        self.assertFalse(Article.objects.exists())
