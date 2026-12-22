from django.test import TestCase
from django.urls import reverse

from .models import Article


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
