# Déploiement sur PythonAnywhere

Compte gratuit : `https://<utilisateur>.pythonanywhere.com`. Remplacer `<utilisateur>` partout.

## 1. Récupérer le code (console Bash)

```bash
git clone https://github.com/elmabrouki-dot/bacfacile.git
cd bacfacile
mkvirtualenv --python=/usr/bin/python3.13 bacfacile   # Django 6.1 exige Python 3.12+ ; choisir une version disponible
pip install -r requirements.txt
```

## 2. Variables d'environnement

Ajouter à la fin de `~/.bashrc` (console) **et** dans le fichier WSGI (étape 4) :

```bash
export DJANGO_SECRET_KEY='<clé aléatoire>'
export DJANGO_DEBUG=0
export DJANGO_ALLOWED_HOSTS='<utilisateur>.pythonanywhere.com'
```

Générer la clé : `python -c "from django.core.management.utils import get_random_secret_key as g; print(g())"`

## 3. Base de données et fichiers statiques

```bash
source ~/.bashrc
python manage.py migrate          # crée aussi les 81 chapitres de Bac Facile
python manage.py createsuperuser  # accès à /admin/
python manage.py collectstatic
```

`db.sqlite3` n'est pas dans le dépôt : les articles du blog se recréent via `/admin/`. Le dossier `media/` (images des articles) n'y est pas non plus : si vous copiez `db.sqlite3` sur le serveur, copiez aussi `media/`.

## 4. Application web (onglet Web)

1. *Add a new web app* > *Manual configuration* > même version de Python que le virtualenv.
2. *Virtualenv* : `/home/<utilisateur>/.virtualenvs/bacfacile`
3. *Static files* : URL `/static/` -> dossier `/home/<utilisateur>/bacfacile/staticfiles`, et URL `/media/` -> dossier `/home/<utilisateur>/bacfacile/media`
4. Fichier WSGI : remplacer son contenu par :

```python
import os
import sys

chemin = '/home/<utilisateur>/bacfacile'
if chemin not in sys.path:
    sys.path.insert(0, chemin)

os.environ['DJANGO_SETTINGS_MODULE'] = 'config.settings'
os.environ['DJANGO_SECRET_KEY'] = '<clé aléatoire>'
os.environ['DJANGO_DEBUG'] = '0'
os.environ['DJANGO_ALLOWED_HOSTS'] = '<utilisateur>.pythonanywhere.com'

from django.core.wsgi import get_wsgi_application
application = get_wsgi_application()
```

5. Cliquer sur *Reload*.

## Mettre à jour après un `git push`

```bash
cd ~/bacfacile && git pull
pip install -r requirements.txt
python manage.py migrate && python manage.py collectstatic --noinput
```
puis *Reload* dans l'onglet Web.
