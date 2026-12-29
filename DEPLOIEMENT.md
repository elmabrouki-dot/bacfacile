# Mettre le site en ligne sur PythonAnywhere

Votre site sera à l'adresse `https://votrenom.pythonanywhere.com`, où `votrenom` est le nom d'utilisateur que vous allez choisir.

Pour chaque commande : cliquez sur l'icône de copie à droite du bloc, collez dans la console de PythonAnywhere (Ctrl+V, ou Ctrl+Maj+V), puis appuyez sur Entrée. Vous n'avez rien à remplacer dans les commandes.

## Étape 1 : créer le compte gratuit

1. Allez sur <https://www.pythonanywhere.com/pricing/> et créez un compte gratuit.
2. Choisissez bien le nom d'utilisateur : il fera partie de l'adresse du site.
3. Confirmez votre adresse e-mail avec le lien reçu.

Gardez votre mot de passe pour vous : personne n'en a besoin pour la suite.

## Étape 2 : copier le site depuis GitHub

Onglet **Consoles**, puis cliquez sur **Bash**. Une fenêtre noire s'ouvre. Collez :

```bash
git clone https://github.com/elmabrouki-dot/bacfacile.git ~/bacfacile
```

**Vous devez voir** : `Cloning into ...`, puis quelques lignes qui finissent par `done.`

## Étape 3 : envoyer vos articles et leurs images

1. Sur votre ordinateur, téléchargez le fichier `articles-bacfacile.zip` joint à la conversation. Ne le décompressez pas.
2. Sur PythonAnywhere, onglet **Files**, cliquez sur le bouton orange **Upload a file** et choisissez ce fichier.

**Vous devez voir** : `articles-bacfacile.zip` dans la liste des fichiers, exactement avec ce nom.

## Étape 4 : installer le site

Revenez dans la console Bash (onglet **Consoles**) et collez :

```bash
bash ~/bacfacile/deploiement/installer.sh
```

**Vous devez voir** : cinq lignes numérotées de `1/5` à `5/5`, puis `TERMINÉ : 2 article(s) dans le blog.` et trois valeurs à copier. Laissez cette console ouverte, ces valeurs servent à l'étape 6.

## Étape 5 : créer votre compte administrateur

C'est le compte qui sert à écrire des articles en ligne. Il est différent de celui de votre ordinateur.

```bash
cd ~/bacfacile && ~/.virtualenvs/bacfacile/bin/python manage.py createsuperuser
```

Répondez aux questions : nom d'utilisateur, e-mail (vous pouvez laisser vide), puis mot de passe deux fois. **Rien ne s'affiche pendant que vous tapez le mot de passe, c'est normal.** Choisissez un mot de passe solide : la page de connexion sera visible sur Internet.

**Vous devez voir** : une phrase qui dit que le superutilisateur a été créé.

## Étape 6 : créer le site dans l'onglet Web

1. Onglet **Web**, cliquez sur **Add a new web app**, puis **Next**.
2. Choisissez **Manual configuration** (surtout pas « Django »), puis **Python 3.13**, puis **Next**.
3. Sur la page qui s'affiche, descendez et remplissez avec les valeurs affichées à la fin de l'étape 4 :

| Partie de la page | À remplir |
|---|---|
| **Virtualenv** | la valeur de la ligne `Virtualenv` |
| **Static files**, première ligne | URL : `/static/` et Directory : la valeur de la ligne `/static/` |
| **Static files**, deuxième ligne | URL : `/media/` et Directory : la valeur de la ligne `/media/` |
| **Security** | activez **Force HTTPS** |

## Étape 7 : relier le site à PythonAnywhere

Revenez dans la console Bash et collez :

```bash
cp ~/bacfacile/deploiement/wsgi_pythonanywhere.py /var/www/${USER,,}_pythonanywhere_com_wsgi.py && echo "C'est bon"
```

**Vous devez voir** : `C'est bon`

## Étape 8 : ouvrir le site

Onglet **Web**, cliquez sur le gros bouton vert **Reload**, attendez quelques secondes, puis ouvrez l'adresse de votre site.

Vérifiez :

- la page d'accueil avec les cours et les deux articles ;
- l'image dans l'article sur le bac 2026 ;
- un chapitre de cours avec ses formules ;
- la connexion sur `/admin/` avec le compte de l'étape 5.

## Ensuite

**Écrire des articles** : faites-le maintenant en ligne, sur `/admin/`. Un article ajouté sur votre ordinateur n'apparaît pas en ligne, et l'inverse non plus.

**Garder le site en ligne** : avec un compte gratuit, le site s'arrête au bout d'un mois. PythonAnywhere vous envoie un e-mail avec un lien pour le prolonger. S'il s'arrête, un bouton de l'onglet **Web** le réactive ; vos fichiers sont conservés.

**Mettre à jour le site** après un changement sur GitHub : collez cette commande dans une console Bash, puis cliquez sur **Reload** dans l'onglet **Web**. Vos articles en ligne ne sont pas touchés.

```bash
cd ~/bacfacile && git pull && bash deploiement/installer.sh
```

**Faire une sauvegarde** : de temps en temps, collez cette commande, puis téléchargez `sauvegarde-site.zip` depuis l'onglet **Files**. Ce fichier contient vos articles, vos images et vos comptes : ne le partagez pas.

```bash
cd ~/bacfacile && rm -f ~/sauvegarde-site.zip && python3 -m zipfile -c ~/sauvegarde-site.zip db.sqlite3 media && echo "Sauvegarde faite"
```

## En cas de problème

| Ce que vous voyez | Que faire |
|---|---|
| `Python 3.13 n'est pas disponible` | Page **Account**, onglet **System image** : choisissez **innit**. Ouvrez une nouvelle console et refaites l'étape 4. |
| `articles-bacfacile.zip est introuvable` | Vérifiez le nom du fichier dans l'onglet **Files**, puis refaites l'étape 4. |
| « Something went wrong » sur le site | Vérifiez la ligne **Virtualenv** et la version de Python (étape 6), refaites l'étape 7, puis **Reload**. |
| `Bad Request (400)` | L'adresse du site n'est pas `votrenom.pythonanywhere.com`. Dites-moi l'adresse affichée dans l'onglet **Web**. |
| Site sans couleurs ni mise en page, ou image absente | Vérifiez les deux lignes **Static files** (étape 6), puis **Reload**. |

Pour une autre erreur, ouvrez **Error log** dans l'onglet **Web** et envoyez-moi les dernières lignes. N'envoyez jamais un mot de passe ni le contenu du fichier `.env`.
