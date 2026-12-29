# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Small Django 6.1 blog (UI text in French). One project package (`config/`) and two apps: `blog/` and `bac_facile/`. SQLite database at `db.sqlite3`. A virtualenv lives in `venv/` (not a git repo).

## Commands

Run from the repo root, with the venv active (`source venv/bin/activate`) or via `venv/bin/python`:

- Dev server: `python manage.py runserver`
- Migrations: `python manage.py makemigrations` then `python manage.py migrate`
- Create admin user: `python manage.py createsuperuser` (admin at `/admin/`)
- All tests: `python manage.py test`
- Single test: `python manage.py test blog.tests.NomDeLaClasse.test_methode`

No linter or formatter is configured. `blog/tests.py` holds view tests (`AccueilViewTests`, `DetailArticleViewTests`, ...) that use `reverse()` on the URL names and the Django test client, with articles created through `Article.objects.create`.

## Architecture

- `config/urls.py` mounts `bac_facile.urls` at `bac-facile/`, `blog.urls` at the site root (`''`), and `admin/`. The URL names `accueil` (list) and `detail_article` (`article/<int:article_id>/`) are used in templates via `{% url %}`, so renaming them means updating the templates.
- `blog/models.py` has `Article` (`titre`, plain-text `contenu`, `date_creation` with `auto_now_add`) and `ImageArticle` (uploaded image, FK to `Article`, optional `legende`). Articles are created through the admin, with images as an inline.
- Images are placed in the text with a `[image N]` marker, where `N` is `ImageArticle.numero` (assigned on save, never changed). `Article.blocs()` splits the text into text/image blocks for `detail.html`; images without a marker go at the end. Uploads go to `media/articles/` (gitignored, served by Django only when `DEBUG` is on).
- `blog/views.py` has two function-based views. `accueil` lists articles newest first. `detail_article` uses `get_object_or_404`.
- Templates are in `blog/templates/blog/`. `accueil.html` and `detail.html` extend `base.html`, which loads Bootstrap and `style.css` from `blog/static/blog/` through `{% static %}`. Bootstrap is served locally, not from a CDN.

### `bac_facile` app

A French high-school (Moroccan bac) course site. Content lives in the database, not in templates.

- Models: `Niveau` (a level, with `slug`, `accueil_html`, `publie`) and `Chapitre` (FK to `Niveau`, `contenu` is raw HTML). Migrations 0002 and 0004 seed 3 levels and 79 chapters from `bac_facile/data/chapitres.json`; 0005 adds 2 `1bac` SM chapters from `bac_facile/data/1bac_sm/*.html` (81 total, 29 for `1bac` and for `2bac`). Tests assert those counts, so changing the seed data breaks them. Content changes to existing chapters are made by a new data migration that patches `contenu` (as 0005 does), not by editing the JSON.
- Views: `index` lists published levels. `niveau` renders every chapter into one page and loads `static/bac_facile/js/<niveau.slug>.js` (existing files: `1bac.js`, `2bac.js`, `tronc-commun.js`). That JS looks up each chapter's `<div class="view" id="<slug>">`, so unpublishing hides a chapter from the menu but keeps it in the page. Chapter slugs must stay in sync with the JS. The JS also holds the "Programme" lists (`P1`, `C1`, `P2`, `C2`) with a per-row track tag (`se`, `sm`, `pc`, combinations) that drives the track filter; a new chapter needs a row there as well as a `Chapitre`, a simulation block and a `quiz(...)` call. Official 1re bac SM programme: electrostatics is SM-only and optics is SE-only (the "Chapitres" menu is not filtered by track). This is why `ChapitreAdmin` disallows deletion (use `publie` instead).
- The `avec_logo` filter in `templatetags/bac_facile.py` replaces `%%LOGO%%` in `accueil_html` and marks it safe.
- URL names are namespaced (`bac_facile:index`, `bac_facile:niveau`), unlike the un-namespaced `blog` ones.
- Run its tests with `python manage.py test bac_facile`.

## Gotchas

- `index.html` at the repo root is a ~500 KB saved GitHub page. It is not part of the Django app, so ignore it.
- `config/settings.py` is dev by default and configured through env vars: `DJANGO_SECRET_KEY` (insecure dev fallback; required when `DJANGO_DEBUG=0`, otherwise settings raise), `DJANGO_DEBUG` (default on), `DJANGO_ALLOWED_HOSTS` (comma-separated). `STATIC_ROOT` is `staticfiles/` (gitignored). `LANGUAGE_CODE = 'fr'` (dates and admin in French); `TIME_ZONE = 'UTC'` is still the default. These variables can also come from a gitignored `.env` at the repo root (written on the server by `deploiement/installer.sh`); real environment variables win. With debug off, cookies are HTTPS-only. `MAILERS` is Django 6.1's email setting; its console backend is fine because the site sends no email.
- `DEPLOIEMENT.md` is the PythonAnywhere deployment guide, written for a beginner. `deploiement/installer.sh` does both the first install and updates, so it must stay safe to re-run; `deploiement/wsgi_pythonanywhere.py` is copied to `/var/www/` there; `requirements.txt` pins Django and Pillow (needed by `ImageField`).
