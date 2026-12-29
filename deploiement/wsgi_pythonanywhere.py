# Fichier WSGI pour PythonAnywhere : à copier dans /var/www/ (voir DEPLOIEMENT.md).
# Les réglages secrets sont lus par config/settings.py dans ~/bacfacile/.env.
import os
import sys

sys.path.insert(0, os.path.expanduser('~/bacfacile'))
os.environ['DJANGO_SETTINGS_MODULE'] = 'config.settings'

from django.core.wsgi import get_wsgi_application

application = get_wsgi_application()
