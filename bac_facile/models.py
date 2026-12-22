from django.db import models


class Niveau(models.Model):
    slug = models.SlugField(unique=True)
    titre = models.CharField(max_length=100)
    nom_court = models.CharField(max_length=40, blank=True, help_text="Nom dans les menus (ex. « 2e bac »). Vide : le titre.")
    filieres = models.CharField(max_length=150)
    description = models.TextField()
    pied_texte = models.CharField('texte du pied de page', max_length=250, blank=True)
    accueil_html = models.TextField(
        "HTML d'accueil du niveau", blank=True,
        help_text="Bandeau d'introduction et programme. %%LOGO%% est remplacé par l'URL du logo.")
    ordre = models.PositiveIntegerField(default=0)
    publie = models.BooleanField(default=True)

    class Meta:
        ordering = ['ordre']
        verbose_name_plural = 'niveaux'

    def __str__(self):
        return self.titre

    @property
    def nom_menu(self):
        return self.nom_court or self.titre

    @property
    def nb_chapitres(self):
        return self.chapitres.filter(publie=True).count()


class Chapitre(models.Model):
    niveau = models.ForeignKey(Niveau, on_delete=models.CASCADE, related_name='chapitres')
    slug = models.SlugField(help_text="Identifiant dans l'URL du chapitre (ex. #dipole-rc). Ne pas le changer sans adapter le JavaScript.")
    titre = models.CharField(max_length=200)
    matiere = models.CharField('matière', max_length=50)
    partie = models.CharField(max_length=100, help_text="Groupe dans le menu « Chapitres ».")
    contenu = models.TextField(help_text="HTML du chapitre : cours, simulation, résumé, exercices et QCM.")
    ordre = models.PositiveIntegerField(default=0)
    publie = models.BooleanField(
        default=True,
        help_text="Décochez pour masquer le chapitre (il reste dans la page, car le JavaScript du niveau en a besoin).")

    class Meta:
        ordering = ['niveau__ordre', 'ordre']
        constraints = [models.UniqueConstraint(fields=['niveau', 'slug'], name='chapitre_slug_unique_par_niveau')]

    def __str__(self):
        return f'{self.niveau} · {self.titre}'
