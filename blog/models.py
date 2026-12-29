import re

from django.db import models

# Repère à écrire dans le texte d'un article, ex. : [image 1]
REPERE_IMAGE = re.compile(r'\[\s*image\s*(\d+)\s*\]', re.IGNORECASE)


class Article(models.Model):
    titre = models.CharField(max_length=200)
    contenu = models.TextField(
        help_text="Pour placer une image dans le texte, ajoutez-la plus bas, puis écrivez "
                  "[image 1] sur une ligne à part, à l'endroit voulu ([image 2] pour la deuxième, etc.). "
                  "Une image sans repère s'affiche à la fin de l'article."
    )
    date_creation = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.titre

    def numeros_cites(self):
        """Numéros des repères [image N] présents dans le texte."""
        return {int(n) for n in REPERE_IMAGE.findall(self.contenu)}

    def contenu_sans_reperes(self):
        return REPERE_IMAGE.sub('', self.contenu)

    def blocs(self):
        """Découpe l'article en blocs {'texte': ...} et {'image': ...}, dans l'ordre d'affichage.

        Un repère sans image correspondante est ignoré ; les images non citées sont mises à la fin.
        """
        images = {image.numero: image for image in self.images.all()}
        blocs = []
        # split() avec un groupe capturant alterne : texte, numéro, texte, numéro, ..., texte
        for i, morceau in enumerate(REPERE_IMAGE.split(self.contenu)):
            if i % 2:
                image = images.get(int(morceau))
                if image:
                    blocs.append({'image': image})
            elif morceau.strip():
                blocs.append({'texte': morceau.strip()})
        cites = self.numeros_cites()
        blocs += [{'image': image} for n, image in images.items() if n not in cites]
        return blocs


class ImageArticle(models.Model):
    article = models.ForeignKey(Article, on_delete=models.CASCADE, related_name='images')
    # Attribué à l'enregistrement et jamais modifié : les repères du texte en dépendent.
    numero = models.PositiveIntegerField('numéro', editable=False)
    fichier = models.ImageField('image', upload_to='articles/')
    legende = models.CharField(
        'légende', max_length=300, blank=True, help_text="Facultative, affichée sous l'image."
    )

    class Meta:
        verbose_name = 'image'
        verbose_name_plural = 'images'
        ordering = ['numero']
        constraints = [
            models.UniqueConstraint(fields=['article', 'numero'], name='numero_unique_par_article'),
        ]

    def __str__(self):
        return f'Image {self.numero}'

    def save(self, *args, **kwargs):
        if self.numero is None:
            dernier = self.article.images.aggregate(models.Max('numero'))['numero__max']
            self.numero = (dernier or 0) + 1
        super().save(*args, **kwargs)
