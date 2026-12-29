"""Aligne la 2e année bac sur les cadres de référence 2025 de l'examen national (filières PC et SM).

- « Mouvements plans » : la particule dans un champ électrique n'est qu'au programme SM ; ajout de la déflexion magnétique ;
- « Aspects énergétiques » : énergie mécanique des pendules de torsion et pesant ;
- compléments : frottements solides et fluides, diagramme d'énergie nucléaire, dangers de la radioactivité,
  techniques expérimentales de chimie organique.

Chaque remplacement ne s'applique que si le texte d'origine est présent : un passage modifié dans l'admin est laissé tel quel.
"""
from django.db import migrations

SM = ' <span class="sm">SM</span>'
LOI = '<div class="box law" style="text-align:center;font-size:19px">'

DEFLEXION = r'''    <p><b>Déflexion magnétique</b> : si le champ ne règne que sur une largeur $\ell$, la particule en sort déviée d'un angle $\alpha$ tel que $\sin\alpha = \dfrac{\ell}{R}$, puis continue en ligne droite. Sur un écran placé à la distance $D$ de l'entrée du champ, avec $\ell \ll D$ et $\alpha$ petit :</p>
    ''' + LOI + r'''$$D_m \approx D\,\tan\alpha \approx \frac{D\,\ell}{R} = \frac{|q|\,B\,\ell\,D}{m\,v_0}$$</div>
'''

PENDULES = r'''    <p><b>Pendule de torsion</b> (sans frottement, amplitude $\theta_m$) :</p>
    ''' + LOI + r'''$$\begin{gathered}E_m = \tfrac12 J_\Delta\,\dot\theta^2 + \tfrac12 C\,\theta^2 \\[4pt] E_m = \tfrac12 C\,\theta_m^2\end{gathered}$$</div>
    <p><b>Pendule pesant</b> ($d$ : distance du centre d'inertie à l'axe, $E_{pp} = 0$ à l'équilibre) : $E_{pp} = m g d\,(1 - \cos\theta)$. Pour de faibles oscillations, $1 - \cos\theta \approx \dfrac{\theta^2}{2}$ ($\theta$ en rad) :</p>
    ''' + LOI + r'''$$\begin{gathered}E_m = \tfrac12 J_\Delta\,\dot\theta^2 + \tfrac12 m g d\,\theta^2 \\[4pt] E_m = \tfrac12 m g d\,\theta_m^2\end{gathered}$$</div>
'''

EXERCICE_PESANT = r'''  <div class="ex">
    <h3>Exercice 4 · Énergie d'un pendule pesant <span class="lvl">Type bac</span></h3>
    <p>Une tige homogène ($m = 0{,}20$ kg, longueur $L = 0{,}60$ m) oscille sans frottement autour d'un axe horizontal passant par son extrémité ; $J_\Delta = \tfrac13 mL^2$. On la lâche sans vitesse avec $\theta_m = 0{,}10$ rad. On prend $E_{pp} = 0$ à l'équilibre et $g = 10\ \mathrm{m\,s^{-2}}$.</p><ol><li>Calculer $J_\Delta$ et la distance $d$ du centre d'inertie à l'axe.</li><li>Calculer l'énergie mécanique.</li><li>En déduire la vitesse angulaire au passage par l'équilibre.</li></ol>
    <details><summary>Voir la correction</summary><div><p><b>1.</b> $J_\Delta = \tfrac13 \times 0{,}20 \times (0{,}60)^2$ $= 2{,}4\times10^{-2}$ kg·m² ; $d = \dfrac{L}{2} = 0{,}30$ m.</p><p><b>2.</b> $E_m = \tfrac12 mgd\,\theta_m^2$ $= 0{,}5 \times 0{,}20 \times 10$ $\times\ 0{,}30 \times (0{,}10)^2$ $= 3{,}0\times10^{-3}$ J.</p><p><b>3.</b> À l'équilibre, $E_{pp} = 0$ : $E_m = \tfrac12 J_\Delta\,\dot\theta^2$ donc $|\dot\theta| = \sqrt{\dfrac{2E_m}{J_\Delta}} = \sqrt{0{,}25} = 0{,}50$ rad/s.</p></div></details>
  </div>
'''

DIAGRAMME = r'''    <p><b>Diagramme d'énergie</b> : on imagine que les noyaux de départ sont d'abord séparés en nucléons (il faut fournir leurs énergies de liaison), puis que ces nucléons se regroupent (ils libèrent celles des produits).</p>
    <figure class="fig"><svg viewBox="0 0 360 210" style="display:block;width:100%;max-width:440px;height:auto;margin:auto" role="img" aria-label="Diagramme d'énergie d'une réaction nucléaire : réactifs, nucléons séparés, produits" fill="currentColor" font-size="13">
      <g stroke="currentColor" stroke-width="2"><path d="M20 120H120M20 30H340M240 180H340"/></g>
      <g stroke="currentColor" stroke-width="1.5" fill="none"><path d="M70 120V36M65 44L70 35L75 44M290 30V174M285 166L290 175L295 166M180 120V174M175 166L180 175L185 166"/><path d="M120 120H190M170 180H240" stroke-dasharray="4 4"/></g>
      <text x="180" y="20" text-anchor="middle">nucléons séparés</text><text x="70" y="140" text-anchor="middle">réactifs</text><text x="290" y="200" text-anchor="middle">produits</text>
      <text x="78" y="82">+ ΣEℓ(réactifs)</text><text x="282" y="82" text-anchor="end">− ΣEℓ(produits)</text><text x="172" y="154" text-anchor="end">ΔE &lt; 0</text>
    </svg><figcaption>L'énergie augmente vers le haut. Si les produits sont plus bas que les réactifs, la réaction libère $|\Delta E|$.</figcaption></figure>
'''

DANGERS = r'''
    <h3 id="c5">5. Applications et dangers de la radioactivité</h3>
    <ul>
      <li><b>Applications</b> : datation, imagerie et traitement en médecine (scintigraphie, radiothérapie), stérilisation de matériel médical, production d'énergie.</li>
      <li><b>Dangers</b> : les rayonnements sont ionisants. Ils peuvent abîmer les cellules et l'ADN : brûlures et lésions à forte dose, risque accru de cancer.</li>
      <li><b>Pénétration</b> : les particules α sont arrêtées par une feuille de papier, les β par quelques millimètres d'aluminium ; les rayons γ sont seulement atténués par une forte épaisseur de plomb ou de béton. Une source α devient très dangereuse si on l'inhale ou l'avale.</li>
      <li><b>Se protéger</b> : s'éloigner de la source, réduire la durée d'exposition, interposer un écran.</li>
    </ul>
'''

TECHNIQUES = r'''
    <h3 id="co6">6. Choisir le matériel expérimental</h3>
    <ul>
      <li><b>Chauffage à reflux</b> : accélérer la réaction sans perdre de matière.</li>
      <li><b>Distillation fractionnée</b> : séparer des liquides miscibles de températures d'ébullition différentes. Le plus volatil sort en premier en haut de la colonne ; on peut ainsi retirer l'ester au fur et à mesure.</li>
      <li><b>Cristallisation</b> : obtenir un solide à partir d'une solution, en général en la refroidissant. Pour purifier le solide, on le dissout à chaud dans un minimum de solvant, puis on laisse refroidir : les impuretés restent dissoutes (recristallisation).</li>
      <li><b>Filtration sous vide</b> (entonnoir Büchner, fiole à vide, trompe à eau) : séparer rapidement un solide du liquide et obtenir un solide mieux essoré, par exemple l'aspirine ou un savon.</li>
    </ul>
'''

FIN_ARTICLE = '\n  </article>'

# slug : [(texte d'origine, nouveau texte)]
REMPLACEMENTS = {
    'mouvements-plans': [
        ('3. Particule dans un champ électrique</a>', '3. Particule dans un champ électrique (SM)</a>'),
        ('3. Particule chargée dans un champ électrique uniforme</h3>',
         f'3. Particule chargée dans un champ électrique uniforme{SM}</h3>'),
        ("<li>Étudier la déviation d'une particule dans un champ électrique.</li><li>Calculer le rayon dans un champ magnétique.</li>",
         f"<li>Étudier la déviation d'une particule dans un champ électrique.{SM}</li><li>Calculer le rayon et la déflexion dans un champ magnétique.</li>"),
        ('<h4>Champ électrique</h4>', f'<h4>Champ électrique{SM}</h4>'),
        ("Exercice 2 · Déviation d'un électron <span", f"Exercice 2 · Déviation d'un électron{SM} <span"),
        ('    <p>Applications : spectrographe de masse', DEFLEXION + '    <p>Applications : spectrographe de masse'),
        (r'cercle de rayon $R = \dfrac{mv_0}{|q|B}$</p>',
         r'cercle de rayon $R = \dfrac{mv_0}{|q|B}$ ; déflexion $D_m \approx \dfrac{D\,\ell}{R}$</p>'),
        ('<li>Calculer le rayon de la trajectoire.</li></ol>',
         r"<li>Calculer le rayon de la trajectoire.</li><li>Le champ ne règne que sur une largeur $\ell = 1{,}0$ cm. Calculer la déflexion magnétique sur un écran placé à $D = 50$ cm de l'entrée du champ.</li></ol>"),
        (r'{eB} = \dfrac{1{,}67', r'{eB}$ $= \dfrac{1{,}67'),
        (r'{1{,}6\times10^{-19} \times 0{,}10} \approx 0{,}10$ m.</p>',
         r'{1{,}6\times10^{-19} \times 0{,}10} \approx 0{,}104$ m, soit environ 10 cm.</p>'
         r'<p><b>3.</b> $D_m \approx \dfrac{D\,\ell}{R}$ $= \dfrac{0{,}50 \times 0{,}010}{0{,}104}$ $\approx 4{,}8\times10^{-2}$ m, soit 4,8 cm.</p>'),
    ],
    'energie-oscillations': [
        ('    <figure class="fig simbox" id="en-sim">', PENDULES + '    <figure class="fig simbox" id="en-sim">'),
        ("<li>Exprimer et exploiter l'énergie mécanique d'un oscillateur.</li>",
         "<li>Exprimer et exploiter l'énergie mécanique d'un oscillateur (ressort, torsion, pendule pesant).</li>"),
        (r'<p>Sans frottement : $E_m$ constante ($\tfrac12kX_m^2$).</p></div>',
         r'<p>Sans frottement : $E_m$ constante ($\tfrac12kX_m^2$).</p></div>'
         r'<div class="card"><h4>Pendules</h4><p>Torsion : $E_m = \tfrac12C\theta_m^2$ ; pesant (faibles angles) : $E_m = \tfrac12mgd\,\theta_m^2$.</p></div>'),
        ('\n</div></section>\n\n<section class="band prog" id="en-qcm">',
         '\n' + EXERCICE_PESANT + '</div></section>\n\n<section class="band prog" id="en-qcm">'),
    ],
    'oscillants': [
        ('      <li><b>Oscillations forcées</b>',
         "      <li>Le graphe de $x(t)$ ou de $\\theta(t)$ révèle le type de frottement : avec un <b>frottement solide</b>, les maximums successifs diminuent linéairement (ils sont alignés sur une droite) ; avec un <b>frottement fluide</b>, ils diminuent de façon exponentielle.</li>\n"
         '      <li><b>Oscillations forcées</b>'),
    ],
    'noyaux-energie': [
        ("      <li>La même méthode s'applique aux désintégrations α et β du chapitre précédent.</li>\n    </ul>\n",
         "      <li>La même méthode s'applique aux désintégrations α et β du chapitre précédent.</li>\n    </ul>\n" + DIAGRAMME),
    ],
    'radioactivite': [
        ('4. Datation</a>', '4. Datation</a><a href="#c5">5. Applications et dangers</a>'),
        ('(uranium-plomb, potassium-argon).</p>\n', '(uranium-plomb, potassium-argon).</p>\n' + DANGERS),
    ],
    'controle-evolution': [
        ('5. Rôle du catalyseur</a>', '5. Rôle du catalyseur</a><a href="#co6">6. Matériel expérimental</a>'),
        (FIN_ARTICLE, TECHNIQUES + FIN_ARTICLE),
    ],
}


def appliquer(apps, schema_editor):
    Chapitre = apps.get_model('bac_facile', 'Chapitre')
    for slug, remplacements in REMPLACEMENTS.items():
        for c in Chapitre.objects.filter(niveau__slug='2bac', slug=slug):
            for ancien, nouveau in remplacements:
                c.contenu = c.contenu.replace(ancien, nouveau, 1)
            c.save()


class Migration(migrations.Migration):
    dependencies = [('bac_facile', '0007_pied_de_page_1bac')]
    operations = [migrations.RunPython(appliquer, migrations.RunPython.noop)]
