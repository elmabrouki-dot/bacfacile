"""Met le niveau « 1re année bac » en conformité avec le programme officiel de la filière SM.

- ajoute les chapitres « Champ électrostatique » et « Énergie potentielle électrostatique » ;
- renforce « Travail et énergie interne » (gaz parfaits, premier principe), marqué « renforcé en SM » ;
- l'optique ne figure pas au programme SM : ses chapitres sont réservés à la filière SE.
"""
from pathlib import Path

from django.db import migrations
from django.db.models import F

DATA = Path(__file__).resolve().parent.parent / 'data' / '1bac_sm'

NOUVEAUX = [
    # (slug, titre, ordre) : placés en tête du groupe « Électricité », avant « Transfert d'énergie ».
    ('champ-electrostatique', 'Champ électrostatique', 7),
    ('energie-electrostatique', 'Énergie potentielle électrostatique', 8),
]

CARTES = ('<a href="#champ-electrostatique"><span>Électricité · simulateur</span><b>Champ électrostatique</b></a>'
          '<a href="#energie-electrostatique"><span>Électricité · simulateur</span>'
          '<b>Énergie potentielle électrostatique</b></a>')
AVANT_CARTES = '<a href="#transfert-energie">'

SECTION_SM = r'''
    <h3 id="ue5">5. Renforcement SM : gaz parfaits et premier principe <span class="sm">SM</span></h3>
    <p>Un <b>gaz parfait</b> est un gaz dont les molécules n'interagissent pas : son énergie interne ne dépend que de sa température. Son état obéit à l'équation d'état :</p>
    <div class="box law" style="text-align:center;font-size:19px">$$P\,V = n\,R\,T \qquad R = 8{,}314\ \text{J·mol}^{-1}\text{·K}^{-1}$$</div>
    <p>$P$ en pascals, $V$ en m³, $T = \theta + 273{,}15$ en kelvins. Pour un gaz parfait, $\Delta U$ ne dépend que de $\Delta T$ : $\Delta U = n\,C_V\,\Delta T$ ($C_V$ : capacité thermique molaire à volume constant).</p>
    <p><b>Premier principe</b> : pour un système au repos macroscopique, $\Delta U = W + Q$. Si la pression extérieure $P$ est constante, le travail des forces de pression est :</p>
    <div class="box law" style="text-align:center;font-size:19px">$$W = -P\,\Delta V = -P\,(V_f - V_i)$$</div>
    <ul>
      <li>Compression ($\Delta V<0$) : $W>0$, le gaz reçoit du travail ; détente : $W<0$.</li>
      <li>Transformation <b>isochore</b> ($V$ constant) : $W = 0$ donc $\Delta U = Q$.</li>
      <li>Transformation <b>isotherme</b> d'un gaz parfait : $\Delta U = 0$ donc $Q = -W$.</li>
      <li>Transformation <b>adiabatique</b> ($Q = 0$) : $\Delta U = W$.</li>
    </ul>
'''

EXERCICE_SM = r'''  <div class="ex">
    <h3>Exercice 4 · Compression d'un gaz <span class="sm">SM</span> <span class="lvl">Moyen</span></h3>
    <p>Un échantillon de 0,10 mol de gaz parfait est à 300 K sous $1{,}0\times10^{5}$ Pa. Ensuite, sous la pression extérieure constante $P = 2{,}0\times10^{5}$ Pa, on le comprime de $V_i = 5{,}0$ L à $V_f = 3{,}0$ L en lui retirant $Q = -300$ J sous forme de chaleur.</p><ol><li>Calculer le volume initial du gaz dans l'état à 300 K, 1,0×10⁵ Pa.</li><li>Calculer le travail $W$ reçu lors de la compression.</li><li>En déduire la variation d'énergie interne $\Delta U$.</li></ol>
    <details><summary>Voir la correction</summary><div><p><b>1.</b> $V = \dfrac{nRT}{P} = \dfrac{0{,}10 \times 8{,}314 \times 300}{1{,}0\times10^{5}} = 2{,}5\times10^{-3}$ m³ = 2,5 L.</p><p><b>2.</b> $W = -P\,(V_f - V_i) = -2{,}0\times10^{5} \times (3{,}0\times10^{-3} - 5{,}0\times10^{-3}) = +400$ J.</p><p><b>3.</b> $\Delta U = W + Q = 400 - 300 = +100$ J : l'énergie interne augmente.</p></div></details>
  </div>
'''


def appliquer(apps, schema_editor):
    Niveau = apps.get_model('bac_facile', 'Niveau')
    Chapitre = apps.get_model('bac_facile', 'Chapitre')
    niveau = Niveau.objects.get(slug='1bac')

    # 1. Nouveaux chapitres d'électrostatique (on décale les suivants de 2 rangs)
    if not Chapitre.objects.filter(niveau=niveau, slug=NOUVEAUX[0][0]).exists():
        Chapitre.objects.filter(niveau=niveau, ordre__gte=NOUVEAUX[0][2]).update(ordre=F('ordre') + len(NOUVEAUX))
        for slug, titre, ordre in NOUVEAUX:
            Chapitre.objects.create(
                niveau=niveau, slug=slug, titre=titre, matiere='Physique', partie='Électricité',
                ordre=ordre, contenu=(DATA / f'{slug}.html').read_text(encoding='utf-8'))

    # 2. Énergie interne : renforcement SM
    c = Chapitre.objects.get(niveau=niveau, slug='energie-interne')
    if 'id="ue5"' not in c.contenu:
        t = c.contenu
        t = t.replace('<a href="#ue-sim">Simulation</a>', '<a href="#ue5">5. Gaz parfaits (SM)</a><a href="#ue-sim">Simulation</a>', 1)
        t = t.replace('\n  </article>', SECTION_SM + '\n  </article>', 1)
        t = t.replace('<div class="card"><h4>Eau</h4>$c = 4\\,180$ J·kg⁻¹·°C⁻¹</div>',
                      '<div class="card"><h4>Eau</h4>$c = 4\\,180$ J·kg⁻¹·°C⁻¹</div>'
                      '<div class="card"><h4>Gaz parfait (SM)</h4>$PV = nRT$ ; $\\Delta U = nC_V\\Delta T$</div>'
                      '<div class="card"><h4>Travail des pressions (SM)</h4>$W = -P\\Delta V$ ; $\\Delta U = W + Q$</div>', 1)
        t = t.replace('\n</div></section>\n\n<section class="band prog" id="ue-qcm">',
                      '\n' + EXERCICE_SM + '</div></section>\n\n<section class="band prog" id="ue-qcm">', 1)
        c.contenu = t
        c.save()

    # 3. Optique : hors programme SM, réservée à la filière SE
    for slug in ('visibilite', 'miroir-plan', 'lentille', 'instruments'):
        o = Chapitre.objects.get(niveau=niveau, slug=slug)
        o.contenu = o.contenu.replace('Optique · 1re bac SE et SM', 'Optique · 1re bac SE', 1)
        o.save()

    # 4. Page d'accueil et description du niveau
    if CARTES not in niveau.accueil_html:
        niveau.accueil_html = niveau.accueil_html.replace(AVANT_CARTES, CARTES + AVANT_CARTES, 1)
    niveau.description = ("Énergie, électrostatique, électricité, électromagnétisme, mesure en chimie et chimie "
                          "organique. L'optique est réservée aux sciences expérimentales.")
    niveau.save()


class Migration(migrations.Migration):
    dependencies = [('bac_facile', '0004_charger_chapitres')]
    operations = [migrations.RunPython(appliquer, migrations.RunPython.noop)]
