#!/bin/bash
# Installe ou met à jour le site sur PythonAnywhere. Peut être relancé sans danger.
# Utilisation : bash ~/bacfacile/deploiement/installer.sh
set -euo pipefail

VERSION_PYTHON=3.13
PROJET="$(cd "$(dirname "$0")/.." && pwd)"
VENV="$HOME/.virtualenvs/bacfacile"
PYTHON="$VENV/bin/python"
ARCHIVE="$HOME/articles-bacfacile.zip"
ADRESSE="${USER,,}.pythonanywhere.com"
cd "$PROJET"

if ! command -v "python$VERSION_PYTHON" > /dev/null; then
    echo "ERREUR : Python $VERSION_PYTHON n'est pas disponible. Voir « En cas de problème » dans le guide."
    exit 1
fi

echo "1/5  Installation de Django (une à deux minutes)..."
[ -x "$PYTHON" ] || "python$VERSION_PYTHON" -m venv "$VENV"
"$PYTHON" -m pip install --quiet --no-cache-dir --disable-pip-version-check -r requirements.txt

echo "2/5  Réglages secrets..."
if [ ! -f .env ]; then
    cle="$("$PYTHON" -c 'import secrets; print(secrets.token_urlsafe(50))')"
    (umask 077; printf 'DJANGO_SECRET_KEY=%s\nDJANGO_DEBUG=0\nDJANGO_ALLOWED_HOSTS=%s\n' "$cle" "$ADRESSE" > .env)
fi

echo "3/5  Base de données..."
[ ! -f db.sqlite3 ] || cp db.sqlite3 "$HOME/sauvegarde-avant-mise-a-jour.sqlite3"
"$PYTHON" manage.py migrate --verbosity 0

echo "4/5  Articles et images..."
nombre_articles() {
    "$PYTHON" manage.py shell --verbosity 0 -c 'from blog.models import Article; print(Article.objects.count())'
}
if [ "$(nombre_articles)" != 0 ]; then
    echo "     Le site a déjà des articles : rien n'est modifié."
elif [ -f "$ARCHIVE" ]; then
    tmp="$(mktemp -d)"
    trap 'rm -rf "$tmp"' EXIT
    "$PYTHON" -m zipfile -e "$ARCHIVE" "$tmp"
    mkdir -p media
    cp -r "$tmp/media/." media/
    "$PYTHON" manage.py loaddata --verbosity 0 "$tmp/articles.json"
else
    echo "     ATTENTION : articles-bacfacile.zip est introuvable. Envoyez-le (étape 3), puis relancez."
fi

echo "5/5  Fichiers de présentation..."
"$PYTHON" manage.py collectstatic --noinput --verbosity 0
"$PYTHON" manage.py check --deploy --verbosity 0

echo
echo "TERMINÉ : $(nombre_articles) article(s) dans le blog."
echo
echo "Valeurs à copier dans l'onglet Web :"
echo "  Virtualenv         $VENV"
echo "  /static/           $PROJET/staticfiles"
echo "  /media/            $PROJET/media"
