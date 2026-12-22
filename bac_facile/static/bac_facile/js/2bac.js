{
const $=id=>document.getElementById(id);
// KaTeX
try{renderMathInElement(document.body,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false})}catch(e){}
// Équations chimiques longues : sur une seule ligne, centrées
document.querySelectorAll('.katex').forEach(k=>{if(k.closest('.katex-display'))return;const t=k.querySelector('annotation')?.textContent||'';
 if(/\\mathrm/.test(t)&&/\\(rightleftharpoons|to)\b/.test(t)&&t.length>100){k.classList.add('eq');const n=k.nextSibling;if(n&&n.nodeType===3)n.textContent=n.textContent.replace(/^\s*[.,;:]/,'')}});

// Programme
const P1=[
 ['Mécanique','Rotation d\'un solide indéformable autour d\'un axe fixe','se sm','rotation-1bac'],['Mécanique','Travail et puissance d\'une force','se sm','travail-puissance'],['Mécanique','Travail et énergie cinétique','se sm','energie-cinetique'],['Mécanique','Énergie potentielle de pesanteur et énergie mécanique','se sm','energie-mecanique'],['Mécanique','Travail et énergie interne','se sm','energie-interne'],['Mécanique','Énergie thermique et transfert thermique','se sm','transfert-thermique'],
 ['Électricité','Transfert d\'énergie dans un circuit électrique','se sm','transfert-energie'],['Électricité','Comportement global d\'un circuit électrique','se sm','comportement-circuit'],
 ['Électromagnétisme','Champ magnétique','se sm','champ-magnetique'],['Électromagnétisme','Champ magnétique créé par un courant électrique','se sm','champ-courant'],['Électromagnétisme','Forces électromagnétiques : loi de Laplace','se sm','laplace'],
 ['Optique','Visibilité d\'un objet','se sm','visibilite'],['Optique','Images formées par un miroir plan','se sm','miroir-plan'],['Optique','Images formées par une lentille mince convergente','se sm','lentille'],['Optique','Quelques instruments optiques','se sm','instruments']
];
const C1=[
 ['Mesure des quantités de matière','Importance de la mesure en chimie','se sm','mesure-chimie'],['Mesure des quantités de matière','Grandeurs physiques liées aux quantités de matière','se sm','grandeurs-matiere'],['Mesure des quantités de matière','Concentration et solutions électrolytiques','se sm','concentration-electrolytes'],['Mesure des quantités de matière','Suivi d\'une transformation chimique : avancement','se sm','avancement'],
 ['Méthodes de mesure','Mesure de la conductance et de la conductivité','se sm','conductance'],['Méthodes de mesure','Réactions acido-basiques','se sm','acide-base-1bac'],['Méthodes de mesure','Réactions d\'oxydo-réduction','se sm','oxydoreduction'],['Méthodes de mesure','Dosages directs','se sm','dosages-directs'],
 ['Chimie organique','Expansion de la chimie organique','se sm','chimie-organique'],['Chimie organique','Les molécules organiques et leurs squelettes carbonés','se sm','squelettes-carbones'],['Chimie organique','Modification du squelette carboné','se sm','modification-squelette'],['Chimie organique','Groupes caractéristiques et réactivité','se sm','groupes-caracteristiques']
];
const P2=[
 ['Ondes','Ondes mécaniques progressives','pc sm','ondes-progressives'],['Ondes','Ondes mécaniques progressives périodiques','pc sm','ondes-periodiques'],['Ondes','Propagation d\'une onde lumineuse','pc sm','onde-lumineuse'],
 ['Transformations nucléaires','Décroissance radioactive','pc sm','radioactivite'],['Transformations nucléaires','Noyaux, masse et énergie','pc sm','noyaux-energie'],
 ['Électricité','Dipôle RC','pc sm','dipole-rc'],['Électricité','Dipôle RL','pc sm','dipole-rl'],['Électricité','Oscillations libres d\'un circuit RLC série','pc sm','rlc-libre'],['Électricité','Circuit RLC série en régime sinusoïdal forcé','sm','rlc-force'],['Électricité','Ondes électromagnétiques et modulation d\'amplitude','pc sm','modulation'],
 ['Mécanique','Lois de Newton','pc sm','lois-newton'],['Mécanique','Chute verticale d\'un solide','pc sm','chute-verticale'],['Mécanique','Mouvements plans','pc sm','mouvements-plans'],['Mécanique','Mouvement des satellites et des planètes','pc sm','satellites'],['Mécanique','Mouvement de rotation d\'un solide autour d\'un axe fixe','pc sm','rotation'],['Mécanique','Systèmes mécaniques oscillants','pc sm','oscillants'],['Mécanique','Aspects énergétiques des oscillations mécaniques','pc sm','energie-oscillations'],['Mécanique','L\'atome et la mécanique de Newton','pc sm','atome-newton']
];
const C2=[
 ['Transformations lentes et rapides','Transformations lentes et transformations rapides','pc sm','lentes-rapides'],['Transformations lentes et rapides','Suivi temporel et vitesse de réaction','pc sm','suivi-temporel'],
 ['Transformations non totales','Transformations chimiques s\'effectuant dans les deux sens','pc sm','deux-sens'],['Transformations non totales','État d\'équilibre d\'un système chimique','pc sm','equilibre'],['Transformations non totales','Transformations associées aux réactions acido-basiques','pc sm','acido-basiques'],['Transformations non totales','Dosage acido-basique','pc sm','dosage'],
 ['Sens d\'évolution d\'un système','Évolution spontanée d\'un système chimique','pc sm','evolution-spontanee'],['Sens d\'évolution d\'un système','Transformations spontanées dans les piles','pc sm','piles'],['Sens d\'évolution d\'un système','Transformations forcées : l\'électrolyse','pc sm','electrolyse'],
 ['Contrôle de l\'évolution','Réactions d\'estérification et d\'hydrolyse','pc sm','esterification'],['Contrôle de l\'évolution','Contrôle de l\'évolution des systèmes chimiques','pc sm','controle-evolution']
];
const P0=[
 ['Mécanique','La gravitation universelle','tc','gravitation'],['Mécanique','Exemples d\'actions mécaniques','tc','actions-mecaniques'],['Mécanique','Le mouvement','tc','mouvement'],['Mécanique','Le principe d\'inertie','tc','principe-inertie'],['Mécanique','Équilibre d\'un corps solide soumis à deux forces','tc','equilibre-deux-forces'],['Mécanique','Équilibre d\'un corps solide soumis à trois forces','tc','equilibre-trois-forces'],['Mécanique','Équilibre d\'un corps solide susceptible de tourner autour d\'un axe fixe','tc','equilibre-rotation'],
 ['Électricité','Le courant électrique continu','tc','courant-continu'],['Électricité','La tension électrique','tc','tension-electrique'],['Électricité','Association des conducteurs ohmiques','tc','association-resistances'],['Électricité','Caractéristiques de quelques dipôles passifs','tc','dipoles-passifs'],['Électricité','Caractéristique d\'un dipôle actif','tc','dipole-actif'],['Électricité','Le transistor','tc','transistor'],['Électricité','L\'amplificateur opérationnel','tc','amplificateur-operationnel']
];
const C0=[
 ['La chimie autour de nous','Espèces chimiques','tc','especes-chimiques'],['La chimie autour de nous','Extraction, séparation et identification d\'espèces chimiques','tc','extraction-separation'],['La chimie autour de nous','Synthèse des espèces chimiques','tc','synthese-especes'],
 ['Constitution de la matière','Modèle de l\'atome','tc','modele-atome'],['Constitution de la matière','Géométrie de quelques molécules','tc','geometrie-molecules'],['Constitution de la matière','Classification périodique des éléments chimiques','tc','classification-periodique'],
 ['Transformations de la matière','Les outils de mesure en chimie : la mole','tc','la-mole'],['Transformations de la matière','Concentration molaire des espèces en solution','tc','concentration-molaire'],['Transformations de la matière','Transformation chimique d\'un système','tc','transformation-chimique']
];
const LV={
 '0':{P:P0,C:C0,f:[['all','Tronc commun scientifique']],note:'Tronc commun scientifique (première année du lycée qualifiant). 23 chapitres complets, avec cours, résumé, exercices corrigés, QCM et simulation. Liste établie d\'après les orientations pédagogiques ; l\'ordre des chapitres est à vérifier avec ton professeur.'},
 '1':{P:P1,C:C1,f:[['all','Toutes les filières'],['se','Sciences expérimentales'],['sm','Sciences maths']],note:'1re année bac, tronc commun des filières sciences expérimentales et sciences mathématiques. Liste établie d\'après le programme officiel ; l\'ordre des chapitres et les approfondissements propres à SM sont à vérifier avec ton professeur.'},
 '2':{P:P2,C:C2,f:[['all','Toutes les filières'],['pc','Sciences physiques (PC)'],['sm','Sciences maths (SM)']],note:'2e année bac. Liste établie d\'après les orientations pédagogiques du programme. L\'ordre des chapitres et la répartition PC / SM sont à vérifier avec ton professeur ; les chapitres marqués SM sont propres à la filière sciences maths.'}
};
let st={n:'2',f:'all'};try{st=Object.assign(st,JSON.parse(localStorage.getItem('bf-prog')||'{}'))}catch(e){}
st.n='2';
const list=(rows,f)=>{let part='',h='',n=0;rows.filter(r=>f==='all'||r[2].includes(f)).forEach(r=>{n++;if(r[0]!==part){if(part)h+='</ol>';part=r[0];h+=`<div class="part">${part}</div><ol class="ch">`}
 const sm=r[2]==='sm'?'<span class="sm">SM</span>':'';h+=`<li><span>${r[3]?`<a href="#${r[3]}">${r[1]}</a>`:r[1]}${sm}</span><span class="st${r[3]?' on':''}">${r[3]?'Disponible':'Bientôt'}</span></li>`});return [h+(part?'</ol>':''),n]};
// Menu « Chapitres » : n'affiche que les chapitres de la filière choisie dans le programme
const menuFiltre=L=>{const rows=[...L.P,...L.C],connus=new Set(rows.map(r=>r[3])),ok=new Set(rows.filter(r=>st.f==='all'||r[2].includes(st.f)).map(r=>r[3]));
 const box=document.querySelector('#menu > div');if(!box)return;let titre=null,n=0;
 [...box.children].forEach(el=>{if(el.tagName==='SMALL'){if(titre)titre.hidden=!n;titre=el;n=0}else{const s=(el.getAttribute('href')||'').slice(1),v=!connus.has(s)||ok.has(s);el.hidden=!v;if(v)n++}});
 if(titre)titre.hidden=!n};
const draw=()=>{const L=LV[st.n];if(!L.f.some(x=>x[0]===st.f))st.f='all';
 $('filieres').innerHTML=L.f.map(x=>`<button type="button" id="f-${x[0]}" data-f="${x[0]}" aria-pressed="${x[0]===st.f}">${x[1]}</button>`).join('');
 const a=list(L.P,st.f),b=list(L.C,st.f);$('phy').innerHTML=a[0];$('chi').innerHTML=b[0];$('nphy').textContent=a[1]+' chapitres';$('nchi').textContent=b[1]+' chapitres';$('prognote').textContent=L.note;
 document.querySelectorAll('[data-n]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.n===st.n));
 menuFiltre(L);
 try{localStorage.setItem('bf-prog',JSON.stringify(st))}catch(e){}};
document.querySelectorAll('[data-n]').forEach(x=>x.addEventListener('click',()=>{st.n=x.dataset.n;draw()}));
$('filieres').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;st.f=b.dataset.f;draw()});
draw();
// Simulateur
const NA=200,life=[];let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
for(let i=0;i<NA;i++)life.push(-Math.log(1-rnd())/Math.LN2); // en unités de t1/2
$('atoms').innerHTML=life.map(()=>'<i></i>').join('');
const dots=[...$('atoms').children],svg=$('curve'),sl=$('tslider');
const fmt=x=>x.toFixed(2).replace('.',',');
const sim=()=>{const t=+sl.value,W=svg.clientWidth||400,H=150,px=x=>30+x/5*(W-40),py=y=>12+(1-y)*(H-36);
 let n=0;life.forEach((l,i)=>{const d=l<t;dots[i].classList.toggle('d',d);if(!d)n++});
 let path='';for(let k=0;k<=100;k++){const x=k/20;path+=(k?'L':'M')+px(x).toFixed(1)+' '+py(Math.pow(2,-x)).toFixed(1)}
 let ticks='';for(let k=0;k<=5;k++)ticks+=`<line x1="${px(k)}" x2="${px(k)}" y1="${py(0)}" y2="${py(1)}" stroke="#2c3d55"/><text x="${px(k)}" y="${H-6}" fill="#afc1d0" font-size="13" text-anchor="middle">${k}</text>`;
 svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
 svg.innerHTML=ticks+`<text x="4" y="${py(1)+4}" fill="#afc1d0" font-size="13">N₀</text><text x="4" y="${py(.5)+4}" fill="#afc1d0" font-size="13">½</text><line x1="${px(0)}" x2="${px(5)}" y1="${py(.5)}" y2="${py(.5)}" stroke="#2c3d55" stroke-dasharray="4 4"/><path d="${path}" fill="none" stroke="#fff" stroke-width="2.5"/><circle cx="${px(t)}" cy="${py(Math.pow(2,-t))}" r="6" fill="#afc1d0" stroke="#fff" stroke-width="2"/>`;
 $('rt').textContent=fmt(t);$('rn').textContent=n;$('rth').textContent=Math.round(NA*Math.pow(2,-t))};
sl.addEventListener('input',sim);const ro=new ResizeObserver(sim);ro.observe(svg);sim();

// Courbe du cours
const dsv=$('decay');{const W=440,H=240,x0=50,y0=200,sx=70,sy=170,px=t=>x0+t*sx,py=y=>y0-y*sy;let p='';for(let k=0;k<=110;k++){const t=k/20;p+=(k?'L':'M')+px(t).toFixed(1)+' '+py(Math.exp(-t)).toFixed(1)}
 const th=Math.LN2;dsv.innerHTML=`<line x1="${x0}" y1="${y0}" x2="${W-10}" y2="${y0}" stroke="currentColor"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="14" stroke="currentColor"/>
 <text x="${W-20}" y="${y0+20}" font-size="14" fill="currentColor">t</text><text x="10" y="22" font-size="14" fill="currentColor">N</text>
 <text x="16" y="${py(1)+5}" font-size="14" fill="currentColor">N₀</text><text x="8" y="${py(.5)+5}" font-size="14" fill="currentColor">N₀/2</text><text x="2" y="${py(.37)+5}" font-size="13" fill="var(--muted)">0,37N₀</text>
 <line x1="${x0}" y1="${py(1)}" x2="${px(1)}" y2="${py(0)}" stroke="#8799a7" stroke-width="2" stroke-dasharray="6 4"/>
 <line x1="${x0}" y1="${py(.5)}" x2="${px(th)}" y2="${py(.5)}" stroke="var(--muted)" stroke-dasharray="3 3"/><line x1="${px(th)}" y1="${py(.5)}" x2="${px(th)}" y2="${y0}" stroke="var(--muted)" stroke-dasharray="3 3"/>
 <line x1="${x0}" y1="${py(Math.exp(-1))}" x2="${px(1)}" y2="${py(Math.exp(-1))}" stroke="var(--muted)" stroke-dasharray="3 3"/>
 <path d="${p}" fill="none" stroke="var(--blueInk)" stroke-width="3"/>
 <text x="${px(th)-6}" y="${y0+20}" font-size="14" fill="var(--blueInk)" text-anchor="middle">t½</text><text x="${px(1)+8}" y="${y0+20}" font-size="14" fill="var(--coralInk)" text-anchor="middle">τ</text>
 <text x="${px(1.25)}" y="${py(.8)}" font-size="13" fill="var(--coralInk)">tangente à l'origine</text>`}

// QCM
const quiz=(box,score,reset,key,Q)=>{let ans={};try{ans=JSON.parse(localStorage.getItem(key)||'{}')}catch(e){}
 const r=()=>{$(box).innerHTML=Q.map((q,i)=>`<div class="q"><p>${i+1}. ${q[0]}</p><div class="opts">${q[1].map((o,j)=>{const c=ans[i]===undefined?'':(j===q[2]?'ok':(j===ans[i]?'ko':''));return `<button type="button" id="${box}${i}o${j}" data-q="${i}" data-o="${j}" class="${c}" ${ans[i]!==undefined?'aria-disabled="true"':''}>${o}</button>`}).join('')}</div>${ans[i]!==undefined?`<div class="fb">${ans[i]===q[2]?'Bonne réponse. ':'Pas tout à fait. '}${q[3]}</div>`:''}</div>`).join('');
  $(score).textContent=`Score : ${Q.filter((q,i)=>ans[i]===q[2]).length} / ${Q.length}`;try{localStorage.setItem(key,JSON.stringify(ans))}catch(e){}};
 $(box).addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.q;if(ans[i]!==undefined)return;ans[i]=+b.dataset.o;r()});
 $(reset).addEventListener('click',()=>{ans={};r()});r()};
quiz('quiz','score','reset','bf-qcm-radio',[
 ['Le noyau uranium 238 (A = 238, Z = 92) contient :',['92 neutrons','146 neutrons','238 neutrons'],1,'N = A − Z = 238 − 92 = 146.'],
 ['Lors d\'une désintégration β⁻, le nombre de charge Z :',['diminue de 1','ne change pas','augmente de 1'],2,'Un neutron devient un proton : Z augmente de 1 et A ne change pas.'],
 ['Après 3 demi-vies, il reste :',['1/3 des noyaux','1/8 des noyaux','1/6 des noyaux'],1,'N = N₀/2³ = N₀/8.'],
 ['La relation entre t½ et λ est :',['t½ = λ ln2','t½ = ln2 / λ','t½ = 1 / λ'],1,'N₀/2 = N₀e^(−λt½) donne λt½ = ln2. Et 1/λ, c\'est τ.'],
 ['L\'activité d\'un échantillon s\'exprime en :',['becquerel (Bq)','s⁻¹ par noyau','joule (J)'],0,'1 Bq = 1 désintégration par seconde.']
]);
quiz('rl-quiz','rl-score','rl-reset','bf-qcm-rl',[
 ['En régime permanent, une bobine (L, r) se comporte comme :',['un fil sans résistance','un conducteur ohmique de résistance r','un interrupteur ouvert'],1,'i est constant donc di/dt = 0 et u_L = r·i.'],
 ['La constante de temps τ = L/(R + r) s\'exprime en :',['secondes','ohms','henrys'],0,'Par analyse dimensionnelle, L/R est homogène à un temps.'],
 ['À l\'établissement du courant, pour t = τ, l\'intensité vaut :',['37 % de I₀','63 % de I₀','100 % de I₀'],1,'i(τ) = I₀(1 − e⁻¹) ≈ 0,63 I₀.'],
 ['Si on double L sans changer R et r, la constante de temps :',['est divisée par 2','ne change pas','double'],2,'τ est proportionnelle à L.'],
 ['L\'énergie emmagasinée dans une bobine s\'écrit :',['½ L i²','½ C u²','L i²'],0,'½ C u² est l\'énergie d\'un condensateur.']
]);

// Dipôle RL : courbes
const NS=(W,H,x0,y0,w,h)=>({px:t=>x0+t*w,py:y=>y0-y*h});
const curve=(f,a,b,px,py,n=120)=>{let p='';for(let k=0;k<=n;k++){const t=a+(b-a)*k/n;p+=(k?'L':'M')+px(t).toFixed(1)+' '+py(f(t)).toFixed(1)}return p};
{const s=$('rlcurves'),{px,py}=NS(460,230,50,195,72,160);
 s.innerHTML=`<g stroke="currentColor"><line x1="50" y1="195" x2="450" y2="195"/><line x1="50" y1="195" x2="50" y2="15"/></g>
 <line x1="50" y1="${py(1)}" x2="450" y2="${py(1)}" stroke="var(--muted)" stroke-dasharray="4 4"/>
 <line x1="50" y1="195" x2="${px(1)}" y2="${py(1)}" stroke="#8799a7" stroke-width="2" stroke-dasharray="6 4"/>
 <line x1="${px(1)}" y1="${py(1)}" x2="${px(1)}" y2="195" stroke="var(--muted)" stroke-dasharray="3 3"/>
 <path d="${curve(t=>1-Math.exp(-t),0,5.4,px,py)}" fill="none" stroke="var(--blueInk)" stroke-width="3"/>
 <path d="${curve(t=>Math.exp(-t),0,5.4,px,py)}" fill="none" stroke="var(--blueInk)" stroke-width="2.5" stroke-dasharray="7 5"/>
 <circle cx="${px(1)}" cy="${py(.632)}" r="5" fill="var(--blueInk)"/><circle cx="${px(1)}" cy="${py(.368)}" r="5" fill="var(--blueInk)"/>
 <text x="14" y="${py(1)+5}" font-size="14" fill="currentColor">I₀</text><text x="${px(1)+10}" y="${py(.632)+18}" font-size="13" fill="currentColor">0,63 I₀</text><text x="${px(1)+10}" y="${py(.368)+4}" font-size="13" fill="currentColor">0,37 I₀</text>
 <text x="${px(1)}" y="214" font-size="14" fill="currentColor" text-anchor="middle">τ</text><text x="${px(5)}" y="214" font-size="14" fill="currentColor" text-anchor="middle">5τ</text>
 <text x="440" y="214" font-size="14" fill="currentColor">t</text><text x="22" y="24" font-size="14" fill="currentColor">i</text>`}
{const s=$('rlex2'),{px,py}=NS(460,240,56,200,18,3.2);let g='';
 for(let t=0;t<=20;t+=2)g+=`<line x1="${px(t)}" y1="200" x2="${px(t)}" y2="${py(55)}" stroke="var(--line)"/><text x="${px(t)}" y="218" font-size="12" fill="currentColor" text-anchor="middle">${t}</text>`;
 for(let i=0;i<=50;i+=10)g+=`<line x1="56" y1="${py(i)}" x2="${px(21)}" y2="${py(i)}" stroke="var(--line)"/><text x="48" y="${py(i)+4}" font-size="12" fill="currentColor" text-anchor="end">${i}</text>`;
 s.innerHTML=g+`<g stroke="currentColor"><line x1="56" y1="200" x2="${px(21)}" y2="200"/><line x1="56" y1="200" x2="56" y2="${py(56)}"/></g>
 <line x1="56" y1="200" x2="${px(5)}" y2="${py(62.5)}" stroke="#8799a7" stroke-width="2" stroke-dasharray="6 4"/>
 <path d="${curve(t=>50*(1-Math.exp(-t/4)),0,21,px,py)}" fill="none" stroke="var(--blueInk)" stroke-width="3"/>
 <text x="${px(21)}" y="236" font-size="13" fill="currentColor" text-anchor="end">t (ms)</text><text x="8" y="${py(56)-4}" font-size="13" fill="currentColor">i (mA)</text>`}
{const s=$('rlsim'),sL=$('rlL'),sR=$('rlR'),E=6,r=10;const fr=x=>String(x).replace('.',',');
 const go=()=>{const L=+sL.value,R=+sR.value,I0=E/(R+r),tau=L/(R+r),W=s.clientWidth||420,H=220,tmax=0.05;
  const px=t=>44+t/tmax*(W-60),py=i=>H-30-i/0.3*(H-50);let g='';
  for(let k=0;k<=5;k++){const t=k*0.01;g+=`<line x1="${px(t)}" y1="${H-30}" x2="${px(t)}" y2="14" stroke="var(--line)"/><text x="${px(t)}" y="${H-12}" font-size="12" fill="currentColor" text-anchor="middle">${k*10}</text>`}
  for(let k=0;k<=3;k++){const i=k*0.1;g+=`<line x1="44" y1="${py(i)}" x2="${W-16}" y2="${py(i)}" stroke="var(--line)"/><text x="38" y="${py(i)+4}" font-size="12" fill="currentColor" text-anchor="end">${k*100}</text>`}
  s.setAttribute('viewBox',`0 0 ${W} ${H}`);
  s.innerHTML=g+`<text x="${W-16}" y="${H-36}" font-size="12" fill="currentColor" text-anchor="end">t (ms)</text><text x="6" y="12" font-size="12" fill="currentColor">mA</text>
  <line x1="44" y1="${py(I0)}" x2="${W-16}" y2="${py(I0)}" stroke="var(--muted)" stroke-dasharray="4 4"/>
  ${tau<=tmax?`<line x1="${px(tau)}" y1="${py(I0)}" x2="${px(tau)}" y2="${H-30}" stroke="var(--muted)" stroke-dasharray="3 3"/><line x1="44" y1="${H-30}" x2="${px(tau)}" y2="${py(I0)}" stroke="#8799a7" stroke-width="2" stroke-dasharray="6 4"/><text x="${px(tau)+6}" y="${H-36}" font-size="13" fill="var(--blueInk)">τ</text>`:''}
  <path d="${curve(t=>I0*(1-Math.exp(-t/tau)),0,tmax,px,py)}" fill="none" stroke="var(--blueInk)" stroke-width="3"/>`;
  $('rlLv').textContent=L.toFixed(2).replace('.',',');$('rlRv').textContent=R;$('rlI0').textContent=fr(Math.round(I0*1000))+' mA';$('rlTau').textContent=fr((tau*1000).toFixed(1))+' ms'};
 sL.addEventListener('input',go);sR.addEventListener('input',go);const ro2=new ResizeObserver(go);ro2.observe(s);go()}

// Outils de tracé
const fr=(x,d=0)=>x.toFixed(d).replace('.',',').replace('-','−');
const plot=(svg,o)=>{const W=svg.clientWidth||600,H=o.H||230,L=46,Rm=14,T=12,B=30;
 const px=x=>L+(x-o.x[0])/(o.x[1]-o.x[0])*(W-L-Rm),py=y=>T+(o.y[1]-y)/(o.y[1]-o.y[0])*(H-T-B);
 let g='';(o.xt||[]).forEach(x=>{g+=`<line x1="${px(x)}" x2="${px(x)}" y1="${T}" y2="${H-B}" stroke="var(--line)"/><text x="${px(x)}" y="${H-B+18}" font-size="12" fill="currentColor" text-anchor="middle">${o.xf?o.xf(x):fr(x,o.xd||0)}</text>`});
 (o.yt||[]).forEach(y=>{g+=`<line x1="${L}" x2="${W-Rm}" y1="${py(y)}" y2="${py(y)}" stroke="var(--line)"/><text x="${L-6}" y="${py(y)+4}" font-size="12" fill="currentColor" text-anchor="end">${o.yf?o.yf(y):fr(y,o.yd||0)}</text>`});
 if(o.y[0]<0&&o.y[1]>0)g+=`<line x1="${L}" x2="${W-Rm}" y1="${py(0)}" y2="${py(0)}" stroke="currentColor" opacity=".6"/>`;
 g+=`<line x1="${L}" x2="${L}" y1="${T}" y2="${H-B}" stroke="currentColor" opacity=".6"/>`;
 (o.lines||[]).forEach(l=>{const n=l.n||300;let p='',pen=0;for(let k=0;k<=n;k++){const x=o.x[0]+(o.x[1]-o.x[0])*k/n,y=l.f(x);if(!isFinite(y)){pen=0;continue}p+=(pen?'L':'M')+px(x).toFixed(1)+' '+py(y).toFixed(1);pen=1}
  g+=`<path d="${p}" fill="none" stroke="${l.c||'var(--blueInk)'}" stroke-width="${l.w||2.5}" ${l.d?`stroke-dasharray="${l.d}"`:''}/>`});
 if(o.extra)g+=o.extra(px,py,W,H);
 if(o.xl)g+=`<text x="${W-Rm}" y="${H-B-6}" font-size="12" fill="currentColor" text-anchor="end">${o.xl}</text>`;
 svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.style.height=H+'px';svg.innerHTML=g};
const watch=(svg,fn)=>{const ob=new ResizeObserver(fn);ob.observe(svg);return ob};
const ticks=(a,b,s)=>{const t=[];for(let x=Math.ceil(a/s)*s;x<=b+1e-9;x+=s)t.push(+x.toFixed(6));return t};
const step=r=>{const e=Math.pow(10,Math.floor(Math.log10(r/5))),m=r/5/e;return (m<1.5?1:m<3.5?2:m<7.5?5:10)*e};

// Dipôle RC : simulation
{const E=6;let mode='c';const s=$('rcsim'),sR=$('rcR'),sC=$('rcC');
 const go=()=>{const R=+sR.value*1000,C=+sC.value*1e-6,tau=R*C,tmax=0.05;
  const uc=mode==='c'?t=>E*(1-Math.exp(-t/tau)):t=>E*Math.exp(-t/tau),ur=mode==='c'?t=>E*Math.exp(-t/tau):t=>-E*Math.exp(-t/tau);
  plot(s,{x:[0,tmax*1000],y:mode==='c'?[0,6.5]:[-6.5,6.5],xt:ticks(0,50,10),yt:mode==='c'?[0,2,4,6]:[-6,-3,0,3,6],xl:'t (ms)',
   lines:[{f:t=>uc(t/1000)},{f:t=>ur(t/1000),c:'#8799a7',d:'6 4'}],
   extra:(px,py)=>tau<=tmax?`<line x1="${px(tau*1000)}" x2="${px(tau*1000)}" y1="${py(uc(tau))}" y2="${py(0)}" stroke="var(--muted)" stroke-dasharray="3 3"/><circle cx="${px(tau*1000)}" cy="${py(uc(tau))}" r="5" fill="var(--blueInk)"/><text x="${px(tau*1000)+8}" y="${py(0)-6}" font-size="13" fill="var(--blueInk)">τ</text>`:''});
  $('rcRv').textContent=fr(R/1000,1)+' kΩ';$('rcCv').textContent=fr(C*1e6)+' µF';$('rcTau').textContent=fr(tau*1000,1)+' ms';
  $('rcI0').textContent=(mode==='c'?'':'−')+fr(E/R*1000,1)+' mA';$('rcEn').textContent=mode==='c'?fr(0.5*C*E*E*1e6,0)+' µJ':'0 µJ'};
 document.querySelectorAll('#rc-sim [data-m]').forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.m;document.querySelectorAll('#rc-sim [data-m]').forEach(x=>x.setAttribute('aria-pressed',x===b));go()}));
 sR.addEventListener('input',go);sC.addEventListener('input',go);watch(s,go)}
// RC exercice 2
{const s=$('rcex2');watch(s,()=>plot(s,{x:[0,12],y:[0,7],xt:ticks(0,12,2),yt:[0,2,4,6],xl:'t (ms)',lines:[{f:t=>6*(1-Math.exp(-t/2))}],
 extra:(px,py)=>`<line x1="${px(0)}" y1="${py(0)}" x2="${px(2.33)}" y2="${py(7)}" stroke="#8799a7" stroke-width="2" stroke-dasharray="6 4"/><line x1="${px(0)}" x2="${px(12)}" y1="${py(6)}" y2="${py(6)}" stroke="var(--muted)" stroke-dasharray="4 4"/><text x="${px(0)+6}" y="${py(6.5)}" font-size="12" fill="currentColor">u_C (V)</text>`}))}

// RLC libre : simulation (intégration numérique)
{const E=6,s=$('lcsim'),se=$('lcen'),sL=$('lcL'),sC=$('lcC'),sR=$('lcR');
 const go=()=>{const L=+sL.value,C=+sC.value*1e-6,R=+sR.value,T0=2*Math.PI*Math.sqrt(L*C),Rc=2*Math.sqrt(L/C),tmax=4*T0,n=2000,dt=tmax/n;
  let u=E,i=0;const U=[],I=[];
  for(let k=0;k<=n;k++){U.push(u);I.push(i);
   const f=(u,i)=>[i/C,(-u-R*i)/L];const a=f(u,i),b=f(u+a[0]*dt/2,i+a[1]*dt/2),c=f(u+b[0]*dt/2,i+b[1]*dt/2),d=f(u+c[0]*dt,i+c[1]*dt);
   u+=dt/6*(a[0]+2*b[0]+2*c[0]+d[0]);i+=dt/6*(a[1]+2*b[1]+2*c[1]+d[1])}
  const at=(A,t)=>A[Math.min(n,Math.max(0,Math.round(t/dt)))],ms=tmax*1000,E0=0.5*C*E*E;
  plot(s,{x:[0,ms],y:[-6.5,6.5],xt:ticks(0,ms,step(ms)),yt:[-6,-3,0,3,6],xd:ms<10?1:0,xl:'t (ms)',lines:[{f:t=>at(U,t/1000),n:600}]});
  plot(se,{H:160,x:[0,ms],y:[0,E0*1e6*1.08],xt:ticks(0,ms,step(ms)),yt:ticks(0,E0*1e6,step(E0*1e6)),xd:ms<10?1:0,xl:'t (ms)',
   lines:[{f:t=>0.5*C*at(U,t/1000)**2*1e6,n:600},{f:t=>0.5*L*at(I,t/1000)**2*1e6,c:'#8799a7',n:600},{f:t=>(0.5*C*at(U,t/1000)**2+0.5*L*at(I,t/1000)**2)*1e6,c:'currentColor',w:1.5,d:'5 4',n:600}],
   extra:(px,py)=>`<text x="${px(0)+6}" y="${py(E0*1e6*1.08)+12}" font-size="12" fill="currentColor">µJ</text>`});
  const reg=R===0?'Régime périodique':R<Rc?'Régime pseudo-périodique':Math.abs(R-Rc)<5?'Régime critique':'Régime apériodique';
  $('lcReg').textContent=reg;$('lcLv').textContent=fr(L,2)+' H';$('lcCv').textContent=fr(C*1e6)+' µF';$('lcRv').textContent=fr(R)+' Ω';
  $('lcT0').textContent=fr(T0*1000,1)+' ms';$('lcRc').textContent=fr(Rc)+' Ω'};
 [sL,sC,sR].forEach(x=>x.addEventListener('input',go));watch(s,go)}
// RLC libre exercice 2 : T = 4 ms, maximums 6 V puis 4 V
{const s=$('lcex2'),T=4,b=Math.log(1.5)/T,w=2*Math.PI/T;
 watch(s,()=>plot(s,{x:[0,16],y:[-6.5,6.5],xt:ticks(0,16,2),yt:[-6,-4,-2,0,2,4,6],xl:'t (ms)',lines:[{f:t=>6*Math.exp(-b*t)*Math.cos(w*t)}],
  extra:(px,py)=>`<text x="${px(0)+6}" y="${py(6.5)+12}" font-size="12" fill="currentColor">u_C (V)</text>`}))}

// RLC forcé : simulation
{const U=10,L=0.1,C=1e-6,N0=1/(2*Math.PI*Math.sqrt(L*C)),s=$('fosim'),sw=$('fowave'),sN=$('foN'),sR=$('foR');
 const Z=(N,R)=>{const w=2*Math.PI*N;return Math.sqrt(R*R+(L*w-1/(C*w))**2)},ph=(N,R)=>{const w=2*Math.PI*N;return Math.atan((L*w-1/(C*w))/R)};
 const go=()=>{const N=+sN.value,R=+sR.value,z=Z(N,R),I=U/z,p=ph(N,R),I0=U/R,dN=R/(2*Math.PI*L),Q=N0/dN,ymax=Math.max(550,I0*1000*1.08);
  const N1=N0*(Math.sqrt(1+1/(4*Q*Q))-1/(2*Q)),N2=N1+dN;
  plot(s,{x:[100,1000],y:[0,ymax],xt:ticks(100,1000,100),yt:ticks(0,ymax,step(ymax)),xl:'N (Hz)',lines:[{f:n=>U/Z(n,R)*1000,n:500}],
   extra:(px,py)=>`<rect x="${px(Math.max(100,N1))}" y="${py(ymax)}" width="${Math.max(0,px(Math.min(1000,N2))-px(Math.max(100,N1)))}" height="${py(0)-py(ymax)}" fill="#8799a7" opacity=".25"/>
   <line x1="${px(100)}" x2="${px(1000)}" y1="${py(I0*1000/Math.SQRT2)}" y2="${py(I0*1000/Math.SQRT2)}" stroke="#8799a7" stroke-dasharray="4 4"/>
   <line x1="${px(N)}" x2="${px(N)}" y1="${py(I*1000)}" y2="${py(0)}" stroke="var(--muted)" stroke-dasharray="3 3"/><circle cx="${px(N)}" cy="${py(I*1000)}" r="6" fill="var(--blueInk)" stroke="var(--bg)" stroke-width="2"/>
   <text x="${px(N0)}" y="${py(0)-6}" font-size="12" fill="currentColor" text-anchor="middle">N₀</text>`});
  const Um=U*Math.SQRT2;
  plot(sw,{H:150,x:[0,2],y:[-16,16],xt:[0,0.5,1,1.5,2],xd:1,yt:[-14,0,14],xl:'t / T',lines:[{f:x=>Um*Math.cos(2*Math.PI*x+p)},{f:x=>R*I*Math.SQRT2*Math.cos(2*Math.PI*x),c:'#8799a7',d:'6 4'}]});
  $('foNv').textContent=fr(N)+' Hz';$('foRv').textContent=fr(R)+' Ω';$('foZ').textContent=fr(z)+' Ω';$('foI').textContent=fr(I*1000,1)+' mA';
  $('foPhi').textContent=fr(p*180/Math.PI)+'°';$('foP').textContent=fr(R*I*I,2)+' W';$('foQ').textContent=fr(Q,1);
  $('foNat').textContent=Math.abs(N-N0)<5?'Résonance : u et i en phase':N<N0?'Circuit capacitif : u en retard sur i':'Circuit inductif : u en avance sur i'};
 [sN,sR].forEach(x=>x.addEventListener('input',go));watch(s,go)}
// RLC forcé exercice 3
{const s=$('foex3'),U=5,R=50,L=50/(2*Math.PI*100),C=1/(4*Math.PI**2*1e6*L),Z=n=>{const w=2*Math.PI*n;return Math.sqrt(R*R+(L*w-1/(C*w))**2)};
 watch(s,()=>plot(s,{x:[800,1200],y:[0,110],xt:ticks(800,1200,50),yt:ticks(0,100,20),xl:'N (Hz)',lines:[{f:n=>U/Z(n)*1000,n:400}],
  extra:(px,py)=>`<line x1="${px(800)}" x2="${px(1200)}" y1="${py(70.7)}" y2="${py(70.7)}" stroke="#8799a7" stroke-dasharray="4 4"/><text x="${px(800)+6}" y="${py(110)+12}" font-size="12" fill="currentColor">I (mA)</text>`}))}

quiz('rc-quiz','rc-score','rc-reset','bf-qcm-rc',[
 ['La relation entre l\'intensité et la tension d\'un condensateur est :',['i = C·u_C','i = C·du_C/dt','i = u_C/C'],1,'i = dq/dt et q = C·u_C.'],
 ['Pendant la charge, à t = τ, u_C vaut :',['37 % de E','63 % de E','50 % de E'],1,'u_C(τ) = E(1 − e⁻¹) ≈ 0,63 E.'],
 ['Deux condensateurs de 4 µF montés en série ont une capacité équivalente de :',['8 µF','4 µF','2 µF'],2,'1/C = 1/4 + 1/4 = 1/2, donc C = 2 µF.'],
 ['Quelle grandeur est toujours continue dans un dipôle RC ?',['l\'intensité i','la tension u_C','la tension u_R'],1,'La charge q = C·u_C ne peut pas varier instantanément.'],
 ['Avec R = 10 kΩ et C = 1 µF, la constante de temps vaut :',['10 ms','1 ms','10 s'],0,'τ = RC = 10⁴ × 10⁻⁶ = 10⁻² s.']
]);
quiz('lc-quiz','lc-score','lc-reset','bf-qcm-lc',[
 ['La période propre d\'un circuit LC s\'écrit :',['T₀ = 2π√(LC)','T₀ = 2π/√(LC)','T₀ = LC'],0,'Elle vient de l\'équation ü + u/(LC) = 0.'],
 ['Si on multiplie C par 4, la période propre :',['est multipliée par 4','est multipliée par 2','ne change pas'],1,'T₀ est proportionnelle à √C.'],
 ['Dans un circuit RLC où R ≠ 0, l\'énergie totale :',['reste constante','augmente','diminue'],2,'dℰ/dt = −R·i² : elle est dissipée par effet Joule.'],
 ['Pour une grande résistance R, le régime est :',['apériodique','périodique','pseudo-périodique'],0,'Au-delà de R_c = 2√(L/C), il n\'y a plus d\'oscillation.'],
 ['Pour entretenir les oscillations, le générateur doit fournir :',['u_g = R₀·i avec R₀ = R','une tension constante E','u_g = L·di/dt'],0,'Il compense exactement le terme d\'amortissement.']
]);
quiz('fo-quiz','fo-score','fo-reset','bf-qcm-fo',[
 ['À la résonance d\'intensité, l\'impédance du circuit vaut :',['Z = R','Z = 0','Z = Lω'],0,'Lω = 1/(Cω), donc Z = √(R²) = R.'],
 ['En régime forcé, le circuit oscille à la fréquence :',['propre N₀','du générateur N','2N₀'],1,'Le générateur impose sa fréquence : c\'est l\'excitateur.'],
 ['Si N < N₀, le circuit est :',['inductif','capacitif','résistif'],1,'1/(Cω) > Lω donc φ < 0.'],
 ['Quand R augmente, la résonance devient :',['plus aiguë','plus floue','impossible'],1,'ΔN = R/(2πL) augmente et Q diminue.'],
 ['La puissance moyenne consommée s\'écrit :',['P = U·I','P = U·I·cos φ','P = Z·I'],1,'Et aussi P = R·I².']
]);

// Noyaux : courbe d'Aston interactive
{const NU=[['²H',2,1.112],['⁴He',4,7.074],['⁷Li',7,5.606],['¹²C',12,7.680],['¹⁶O',16,7.976],['⁵⁶Fe',56,8.790],['⁶²Ni',62,8.795],['⁹⁴Sr',94,8.594],['¹⁴⁰Xe',140,8.291],['²⁰⁶Pb',206,7.875],['²³⁵U',235,7.591],['²³⁸U',238,7.570]];
 const B=A=>{const Z=A/(1.98+0.0155*Math.pow(A,2/3));return (15.75*A-17.8*Math.pow(A,2/3)-0.711*Z*(Z-1)/Math.cbrt(A)-23.7*(A-2*Z)**2/A)/A};
 let sel=10;const s=$('nesim'),ch=$('neChips');
 ch.innerHTML=NU.map((n,i)=>`<button type="button" id="ne-${i}" data-i="${i}">${n[0]}</button>`).join('');
 ch.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sel=+b.dataset.i;go()});
 const go=()=>{const n=NU[sel];
  plot(s,{H:300,x:[0,250],y:[-9.5,0],xt:ticks(0,250,50),yt:[-9,-8,-7,-6,-5,-4,-3,-2,-1,0],xl:'A',
   lines:[{f:A=>A<12?NaN:-B(A),n:240}],
   extra:(px,py)=>`<rect x="${px(0)}" y="${py(0)}" width="${px(20)-px(0)}" height="${py(-9.5)-py(0)}" fill="#8799a7" opacity=".18"/><rect x="${px(190)}" y="${py(0)}" width="${px(250)-px(190)}" height="${py(-9.5)-py(0)}" fill="#8799a7" opacity=".18"/>
   <text x="${px(10)}" y="${py(-0.5)}" font-size="12" fill="currentColor" text-anchor="middle">fusion</text><text x="${px(220)}" y="${py(-0.5)}" font-size="12" fill="currentColor" text-anchor="middle">fission</text>
   <text x="${px(60)}" y="${py(-7.6)}" font-size="12" fill="currentColor" text-anchor="middle">les plus stables</text>
   ${NU.map((m,i)=>`<circle cx="${px(m[1])}" cy="${py(-m[2])}" r="${i===sel?8:4.5}" fill="${i===sel?'var(--blueInk)':'#8799a7'}" stroke="var(--bg)" stroke-width="2"/>`).join('')}
   <text x="${px(n[1])+(n[1]>200?-12:12)}" y="${py(-n[2])-10}" font-size="14" font-weight="700" fill="var(--blueInk)" text-anchor="${n[1]>200?'end':'start'}">${n[0]}</text>`});
  const El=n[1]*n[2];$('neName').textContent=n[0];$('nePer').textContent=fr(n[2],2)+' MeV';$('neEl').textContent=fr(El,El<100?1:0)+' MeV';$('neDm').textContent=fr(El/931.5,4)+' u';
  $('neTip').textContent=n[1]<20?'Noyau léger : en fusionnant, ces noyaux forment des noyaux plus stables et libèrent de l\'énergie.':n[1]>190?'Noyau lourd : sa fission produit deux noyaux moyens plus stables et libère de l\'énergie.':n[1]>=50&&n[1]<=70?'Noyau parmi les plus stables : il ne libère d\'énergie ni par fusion ni par fission.':'Noyau moyen, très stable : il est au fond du creux de la courbe.';
  ch.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===sel))};
 watch(s,go)}

// Modulation d'amplitude : simulation
{const Fp=20,A=4,s=$('amsim'),sd=$('amdem'),sM=$('amM'),sF=$('amF'),sT=$('amT');
 const go=()=>{const m=+sM.value,fs=+sF.value,RC=Math.pow(10,0.3+0.85*+sT.value)/1000,tmax=2,n=4000,dt=tmax/n;
  const u=t=>A*(1+m*Math.cos(2*Math.PI*fs*t))*Math.cos(2*Math.PI*Fp*t),env=t=>A*(1+m*Math.cos(2*Math.PI*fs*t));
  const V=[];let v=0;for(let k=0;k<=n;k++){const x=u(k*dt);v=Math.max(x,v*Math.exp(-dt/RC));V.push(v)}
  const ym=Math.max(8.5,A*(1+m)*1.08);
  plot(s,{x:[0,tmax],y:[-ym,ym],xt:[0,0.5,1,1.5,2],xd:1,yt:ticks(-8,8,4),xl:'t (ms)',lines:[{f:u,n:1600,w:1.4},{f:env,c:'#8799a7',d:'6 4',w:2},{f:t=>-env(t),c:'#8799a7',d:'6 4',w:2}]});
  plot(sd,{H:170,x:[0,tmax],y:[-0.5,ym],xt:[0,0.5,1,1.5,2],xd:1,yt:ticks(0,8,2),xl:'t (ms)',lines:[{f:env,c:'#8799a7',d:'6 4',w:2},{f:t=>V[Math.min(n,Math.round(t/dt))],n:1200}]});
  $('amMv').textContent=fr(m,2);$('amFv').textContent=fr(fs,2)+' kHz';$('amTv').textContent=RC<1?fr(RC*1000)+' µs':fr(RC,1)+' ms';
  $('amUmax').textContent=fr(A*(1+m),1)+' V';$('amUmin').textContent=fr(A*(1-m),1)+' V';$('amSpec').textContent=`${String(Fp-fs).replace('.',',')} · ${Fp} · ${String(Fp+fs).replace('.',',')} kHz`;
  $('amQual').textContent=m>1?'Surmodulation (m > 1)':m===0?'Porteuse seule (m = 0)':'Bonne modulation (m < 1)';
  const Tp=1/Fp,Ts=1/fs;$('amRC').textContent=RC<2*Tp?'RC trop petit : la tension retombe':RC>=Ts?'RC trop grand : l\'enveloppe n\'est pas suivie':'Bon choix : Tp ≪ RC < Ts'};
 [sM,sF,sT].forEach(x=>x.addEventListener('input',go));watch(s,go)}
// Modulation exercice 2 : Umax 6 V, Umin 2 V, fs = 1 kHz, Fp = 20 kHz
{const s=$('amex2'),u=t=>4*(1+0.5*Math.cos(2*Math.PI*t))*Math.cos(2*Math.PI*20*t);
 watch(s,()=>plot(s,{x:[0,2],y:[-7,7],xt:[0,0.25,0.5,0.75,1,1.25,1.5,1.75,2],xd:2,yt:[-6,-4,-2,0,2,4,6],xl:'t (ms)',lines:[{f:u,n:1600,w:1.4}],
  extra:(px,py)=>`<text x="${px(0)+6}" y="${py(7)+12}" font-size="12" fill="currentColor">u (V)</text>`}))}

quiz('ne-quiz','ne-score','ne-reset','bf-qcm-ne',[
 ['Le défaut de masse d\'un noyau est :',['toujours positif','toujours négatif','nul pour les noyaux stables'],0,'La masse du noyau est inférieure à celle de ses nucléons séparés.'],
 ['Pour comparer la stabilité de deux noyaux, on compare :',['leurs énergies de liaison E_ℓ','leurs énergies de liaison par nucléon E_ℓ/A','leurs masses'],1,'Plus E_ℓ/A est grande, plus le noyau est stable.'],
 ['1 u correspond à une énergie d\'environ :',['931,5 MeV','1,6 × 10⁻¹⁹ J','1 MeV'],0,'1 u·c² ≈ 931,5 MeV.'],
 ['Les noyaux les plus stables ont un nombre de masse voisin de :',['4','60','235'],1,'Fer et nickel sont au fond de la courbe d\'Aston.'],
 ['Une réaction nucléaire libère de l\'énergie si :',['la masse des produits est supérieure à celle des réactifs','la masse des produits est inférieure à celle des réactifs','le nombre de nucléons augmente'],1,'ΔE = Δm·c² < 0 : la perte de masse devient énergie.']
]);
quiz('am-quiz','am-score','am-reset','bf-qcm-am',[
 ['Dans le vide, une onde électromagnétique de fréquence 1 MHz a une longueur d\'onde de :',['300 m','3 km','30 m'],0,'λ = c/N = 3×10⁸ / 10⁶ = 300 m.'],
 ['Pour une bonne modulation d\'amplitude, il faut :',['m > 1','m < 1 et F_p ≫ f_s','F_p < f_s'],1,'Sinon il y a surmodulation ou une enveloppe mal définie.'],
 ['Avec U_max = 9 V et U_min = 3 V, le taux de modulation vaut :',['0,33','0,5','3'],1,'m = (9 − 3)/(9 + 3) = 0,5.'],
 ['Dans le détecteur d\'enveloppe, la constante RC doit vérifier :',['RC < T_p','T_p ≪ RC < T_s','RC > T_s'],1,'Assez grande pour lisser la porteuse, assez petite pour suivre le signal.'],
 ['Le circuit d\'accord d\'un récepteur sert à :',['amplifier le son','sélectionner une station','supprimer la composante continue'],1,'Sa fréquence propre 1/(2π√LC) est réglée sur la porteuse de la station.']
]);

// Animation commune (bouton Lancer)
const player=(btn,slider,go,speed)=>{let raf=0,last=0;const stop=()=>{cancelAnimationFrame(raf);raf=0;btn.setAttribute('aria-pressed','false');btn.textContent='Lancer'};
 const tick=ts=>{if(!last)last=ts;const dt=(ts-last)/1000;last=ts;let v=+slider.value+dt*speed;if(v>+slider.max){v=+slider.min}slider.value=v;go();raf=requestAnimationFrame(tick)};
 btn.addEventListener('click',()=>{if(raf)return stop();last=0;btn.setAttribute('aria-pressed','true');btn.textContent='Pause';raf=requestAnimationFrame(tick)});
 slider.addEventListener('pointerdown',()=>raf&&stop());addEventListener('hashchange',()=>raf&&stop())};

// Ondes progressives : impulsion
{const s=$('omsim'),sT=$('omT'),sV=$('omV'),xm=3,w=0.5;
 const yS=t=>t>0&&t<0.25?Math.sin(Math.PI*t/0.25):0;
 const go=()=>{const t=+sT.value,v=+sV.value,front=Math.min(v*t,10),tau=xm/v;
  plot(s,{H:200,x:[0,10],y:[-0.4,1.3],xt:ticks(0,10,1),yt:[0,1],xl:'x (m)',lines:[{f:x=>yS(t-x/v),n:500}],
   extra:(px,py)=>`<line x1="${px(xm)}" x2="${px(xm)}" y1="${py(1.25)}" y2="${py(-0.35)}" stroke="#8799a7" stroke-dasharray="3 3"/><circle cx="${px(xm)}" cy="${py(yS(t-tau))}" r="7" fill="#8799a7" stroke="var(--bg)" stroke-width="2"/><text x="${px(xm)+8}" y="${py(1.15)}" font-size="13" fill="currentColor">M</text>
   <circle cx="${px(0)}" cy="${py(yS(t))}" r="5" fill="var(--blueInk)"/><text x="${px(0)+6}" y="${py(-0.25)}" font-size="13" fill="currentColor">S</text>`});
  $('omTv').textContent=fr(t,2)+' s';$('omVv').textContent=fr(v,1)+' m/s';$('omFront').textContent=fr(front,2)+' m';$('omTau').textContent=fr(tau,2)+' s';
  $('omEtat').textContent=t<tau?'au repos (pas encore atteint)':t<tau+0.25?'en mouvement':'de nouveau au repos'};
 sT.addEventListener('input',go);sV.addEventListener('input',go);player($('omPlay'),sT,go,0.4);watch(s,go)}

// Ondes périodiques
{const s=$('opsim'),sN=$('opN'),sV=$('opV'),sD=$('opD'),xM=1;let t0=0;const sT={value:0,min:0,max:1e9};
 const go=()=>{const N=+sN.value,v=+sV.value,d=+sD.value,L=v/N,t=+sT.value,front=v*(t+3);
  const y=x=>x>front?0:Math.cos(2*Math.PI*N*(t+3-x/v));const r=d/L,fr2=r-Math.floor(r);
  plot(s,{H:200,x:[0,6],y:[-1.6,1.6],xt:ticks(0,6,1),yt:[-1,0,1],xl:'x (m)',lines:[{f:y,n:600}],
   extra:(px,py)=>`<circle cx="${px(xM)}" cy="${py(y(xM))}" r="7" fill="#8799a7" stroke="var(--bg)" stroke-width="2"/><text x="${px(xM)-4}" y="${py(1.45)}" font-size="13" fill="currentColor">M</text>
   ${xM+d<=6?`<circle cx="${px(xM+d)}" cy="${py(y(xM+d))}" r="7" fill="#8799a7" stroke="var(--bg)" stroke-width="2"/><text x="${px(xM+d)-4}" y="${py(1.45)}" font-size="13" fill="currentColor">P</text>`:''}
   <line x1="${px(0.2)}" x2="${px(0.2+L)}" y1="${py(-1.35)}" y2="${py(-1.35)}" stroke="var(--blueInk)" stroke-width="2"/><text x="${px(0.2+L/2)}" y="${py(-1.35)-6}" font-size="13" fill="var(--blueInk)" text-anchor="middle">λ</text>`});
  $('opNv').textContent=fr(N,1)+' Hz';$('opVv').textContent=fr(v,1)+' m/s';$('opDv').textContent=fr(d,2)+' m';$('opT').textContent=fr(1/N,2)+' s';$('opL').textContent=fr(L,2)+' m';$('opR').textContent=fr(r,2);
  $('opRel').textContent=fr2<0.03||fr2>0.97?'M et P vibrent en phase':Math.abs(fr2-0.5)<0.03?'M et P vibrent en opposition de phase':'Ni en phase, ni en opposition'};
 const btn=$('opPlay');let raf=0,last=0;const tick=ts=>{if(last)sT.value=+sT.value+(ts-last)/1000*0.25;last=ts;go();raf=requestAnimationFrame(tick)};
 btn.addEventListener('click',()=>{if(raf){cancelAnimationFrame(raf);raf=0;btn.textContent='Lancer';btn.setAttribute('aria-pressed','false')}else{last=0;btn.textContent='Pause';btn.setAttribute('aria-pressed','true');raf=requestAnimationFrame(tick)}});
 addEventListener('hashchange',()=>{if(raf){cancelAnimationFrame(raf);raf=0;btn.textContent='Lancer';btn.setAttribute('aria-pressed','false')}});
 [sN,sV,sD].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Diffraction
{const s=$('olsim'),sc=$('olscreen'),sL=$('olL'),sA=$('olA'),sD=$('olD');
 const col=l=>{let r=0,g=0,b=0;if(l<440){r=(440-l)/60;b=1}else if(l<490){g=(l-440)/50;b=1}else if(l<510){g=1;b=(510-l)/20}else if(l<580){r=(l-510)/70;g=1}else if(l<645){r=1;g=(645-l)/65}else r=1;return [r,g,b].map(x=>Math.round(255*x))};
 const go=()=>{const l=+sL.value*1e-9,a=+sA.value*1e-3,D=+sD.value,L=2*l*D/a,xmax=0.06,c=col(+sL.value);
  const I=x=>{const u=Math.PI*a*x/(l*D);return x===0?1:(Math.sin(u)/u)**2};
  let st='';for(let k=0;k<=60;k++){const x=-xmax+2*xmax*k/60;st+=`rgba(${c},${Math.min(1,Math.pow(I(x),0.45)).toFixed(3)}) ${(k/60*100).toFixed(1)}%,`}
  sc.style.background=`linear-gradient(90deg,${st.slice(0,-1)}),#000`;
  plot(s,{H:150,x:[-6,6],y:[0,1.1],xt:ticks(-6,6,2),yt:[0,0.5,1],yd:1,xl:'x (cm)',lines:[{f:x=>I(x/100),n:500,c:`rgb(${c})`}],
   extra:(px,py)=>`<line x1="${px(-L*50)}" x2="${px(L*50)}" y1="${py(0.04)}" y2="${py(0.04)}" stroke="currentColor" stroke-width="2"/><text x="${px(0)}" y="${py(0.12)}" font-size="13" fill="currentColor" text-anchor="middle">L</text>`});
  $('olLv').textContent=fr(+sL.value)+' nm';$('olAv').textContent=fr(+sA.value,2)+' mm';$('olDv').textContent=fr(D,1)+' m';$('olTh').textContent=fr(l/a*1000,2)+' mrad';$('olLc').textContent=fr(L*100,2)+' cm'};
 [sL,sA,sD].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Facteurs cinétiques
{const s=$('tlsim'),sT=$('tlT'),sC=$('tlC'),k0=Math.LN2/10;
 const go=()=>{const T=+sT.value,c=+sC.value,k=k0*Math.pow(2,(T-20)/10)*c;
  plot(s,{x:[0,40],y:[0,1.08],xt:ticks(0,40,5),yt:[0,0.25,0.5,0.75,1],yd:2,xl:'t (min)',lines:[{f:t=>1-Math.exp(-k0*t),c:'#8799a7',d:'6 4'},{f:t=>1-Math.exp(-k*t)}],
   extra:(px,py)=>`<text x="${px(0)+6}" y="${py(1.08)+12}" font-size="12" fill="currentColor">x / x_max</text><line x1="${px(0)}" x2="${px(40)}" y1="${py(0.5)}" y2="${py(0.5)}" stroke="var(--line)" stroke-dasharray="3 3"/>`});
  $('tlTv').textContent=fr(T)+' °C';$('tlCv').textContent=fr(c,2);$('tlHalf').textContent=fr(Math.LN2/k,1)+' min'};
 [sT,sC].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Vitesse de réaction
{const s=$('svsim'),sT=$('svT'),tau=8,V=0.1;
 const go=()=>{const t=+sT.value,x=1-Math.exp(-t/tau),dx=Math.exp(-t/tau)/tau,th=tau*Math.LN2;
  plot(s,{x:[0,40],y:[0,1.15],xt:ticks(0,40,5),yt:[0,0.25,0.5,0.75,1],yd:2,xl:'t (min)',lines:[{f:u=>1-Math.exp(-u/tau)},{f:u=>x+dx*(u-t),c:'#8799a7',d:'6 4',w:2}],
   extra:(px,py)=>`<circle cx="${px(t)}" cy="${py(x)}" r="6" fill="var(--blueInk)" stroke="var(--bg)" stroke-width="2"/><line x1="${px(0)}" x2="${px(th)}" y1="${py(0.5)}" y2="${py(0.5)}" stroke="var(--muted)" stroke-dasharray="3 3"/><line x1="${px(th)}" x2="${px(th)}" y1="${py(0.5)}" y2="${py(0)}" stroke="var(--muted)" stroke-dasharray="3 3"/><text x="${px(th)}" y="${py(0)-6}" font-size="13" fill="currentColor" text-anchor="middle">t½</text><text x="${px(0)+6}" y="${py(1.15)+12}" font-size="12" fill="currentColor">x (mmol)</text>`});
  $('svTv').textContent=fr(t,1)+' min';$('svX').textContent=fr(x,2)+' mmol';$('svV').textContent=fr(dx/V,2)+' mmol·L⁻¹·min⁻¹';$('svHalf').textContent=fr(th,1)+' min'};
 sT.addEventListener('input',go);watch(s,go)}

// Acide éthanoïque : tau(C)
{const s=$('dssim'),sC=$('dsC'),K=1.8e-5,tau=C=>(-K+Math.sqrt(K*K+4*K*C))/(2*C);
 const sci=(x,d=1)=>{const e=Math.floor(Math.log10(x)),m=x/10**e;return fr(m,d)+' × 10'+String(e).split('').map(c=>'⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-0123456789'.indexOf(c)]).join('')};
 const go=()=>{const lc=+sC.value,C=10**lc,t=tau(C),h=C*t,sig=(35.0e-3+4.09e-3)*h*1000;
  plot(s,{x:[-4,-1],y:[0,0.4],xt:[-4,-3,-2,-1],yt:[0,0.1,0.2,0.3,0.4],yd:1,xf:x=>'10'+({'-4':'⁻⁴','-3':'⁻³','-2':'⁻²','-1':'⁻¹'})[x],xl:'C (mol/L)',lines:[{f:x=>tau(10**x)}],
   extra:(px,py)=>`<circle cx="${px(lc)}" cy="${py(t)}" r="7" fill="var(--blueInk)" stroke="var(--bg)" stroke-width="2"/><text x="${px(-4)+6}" y="${py(0.4)+12}" font-size="12" fill="currentColor">τ</text>`});
  $('dsCv').textContent=sci(C)+' mol/L';$('dsPH').textContent=fr(-Math.log10(h),2);$('dsH').textContent=sci(h,2)+' mol/L';$('dsTau').textContent=fr(t*100,1)+' %';$('dsSig').textContent=sci(sig,2)+' S/m'};
 sC.addEventListener('input',go);watch(s,go)}

// Qr et K
{const s=$('eesim'),sK=$('eeK'),sC=$('eeC');
 const go=()=>{const lK=+sK.value,K=10**lK,C=10**+sC.value,t=(-K+Math.sqrt(K*K+4*K*C))/(2*C);
  plot(s,{x:[0,1],y:[-12,6],xt:[0,0.25,0.5,0.75,1],xd:2,yt:[-12,-9,-6,-3,0,3,6],xl:'x / x_max',lines:[{f:x=>x<=0?NaN:Math.log10(C*x*x/(1-x)),n:400},{f:()=>lK,c:'#8799a7',d:'6 4',w:2}],
   extra:(px,py)=>`<line x1="${px(t)}" x2="${px(t)}" y1="${py(lK)}" y2="${py(-12)}" stroke="var(--muted)" stroke-dasharray="3 3"/><circle cx="${px(t)}" cy="${py(lK)}" r="7" fill="var(--blueInk)" stroke="var(--bg)" stroke-width="2"/><text x="${px(t)}" y="${py(-12)-6}" font-size="13" fill="currentColor" text-anchor="middle">τ</text><text x="${px(0)+6}" y="${py(6)+12}" font-size="12" fill="currentColor">log Qr</text>`});
  $('eeKv').textContent=fr(lK,1);$('eeCv').textContent=fr(+sC.value,2);$('eeKval').textContent='10^'+fr(lK,1);$('eeCval').textContent='10^'+fr(+sC.value,2)+' mol/L';$('eeTau').textContent=t>0.999?'> 99,9 %':fr(t*100,t<0.01?2:1)+' %';
  $('eeTot').textContent=t>0.99?'Réaction pratiquement totale':'Réaction limitée'};
 [sK,sC].forEach(x=>x.addEventListener('input',go));watch(s,go)}
quiz('om-quiz','om-score','om-reset','bf-qcm-om',[["Le son est une onde :", ["transversale", "longitudinale", "électromagnétique"], 1, "Compressions et dilatations dans la direction de propagation."], ["Une onde mécanique transporte :", ["de la matière", "de l'énergie sans matière", "de la matière et de l'énergie"], 1, "Les points du milieu reviennent à leur position."], ["Le point M à 10 m de la source, avec v = 5 m/s, a un retard de :", ["50 s", "2 s", "0,5 s"], 1, "τ = SM/v = 10/5 = 2 s."], ["La célérité d'une onde dépend :", ["de l'amplitude", "du milieu de propagation", "de la forme de la perturbation"], 1, "Pour une corde, v = √(T/μ)."], ["Si on quadruple la tension d'une corde, la célérité :", ["double", "quadruple", "ne change pas"], 0, "v est proportionnelle à √T."]]);
quiz('op-quiz','op-score','op-reset','bf-qcm-op',[["La longueur d'onde s'écrit :", ["λ = v·N", "λ = v/N", "λ = N/v"], 1, "λ = vT = v/N."], ["Deux points distants de 3λ vibrent :", ["en phase", "en opposition de phase", "sans relation"], 0, "d = kλ avec k = 3."], ["Deux points distants de 2,5λ vibrent :", ["en phase", "en opposition de phase", "en quadrature"], 1, "d = (2k+1)λ/2 avec k = 2."], ["La diffraction est nette quand :", ["a ≫ λ", "a ≤ λ", "a = 0"], 1, "L'ouverture doit être de l'ordre de λ ou plus petite."], ["Dans un milieu dispersif, la célérité :", ["est constante", "dépend de la fréquence", "dépend de l'amplitude"], 1, "C'est la définition d'un milieu dispersif."]]);
quiz('ol-quiz','ol-score','ol-reset','bf-qcm-ol',[["La largeur de la tache centrale vaut :", ["L = 2λD/a", "L = λa/D", "L = aD/λ"], 0, "θ = λ/a et θ ≈ L/2D."], ["Si la fente devient plus fine, la tache centrale :", ["rétrécit", "s'élargit", "ne change pas"], 1, "L est inversement proportionnelle à a."], ["Quand la lumière passe de l'air au verre, ce qui ne change pas est :", ["la célérité", "la longueur d'onde", "la fréquence"], 2, "La fréquence est imposée par la source."], ["La lumière visible a des longueurs d'onde entre :", ["400 et 800 nm", "4 et 8 µm", "400 et 800 mm"], 0, "Du violet (400 nm) au rouge (800 nm)."], ["Un prisme décompose la lumière blanche car :", ["le verre est dispersif", "la lumière est diffractée", "le verre absorbe le rouge"], 0, "L'indice dépend de la fréquence."]]);
quiz('tl-quiz','tl-score','tl-reset','bf-qcm-tl',[["Un oxydant est une espèce qui :", ["cède des électrons", "capte des électrons", "cède des protons"], 1, "Ox + n e⁻ ⇌ Red."], ["Dans une équation d'oxydoréduction, les électrons :", ["apparaissent à gauche", "apparaissent à droite", "n'apparaissent pas"], 2, "Ils sont échangés entre les deux couples."], ["Quand la température augmente, une réaction lente :", ["devient plus rapide", "devient plus lente", "ne change pas"], 0, "La température est un facteur cinétique."], ["La trempe consiste à :", ["chauffer le mélange", "refroidir brutalement le mélange", "ajouter un catalyseur"], 1, "Elle bloque presque la réaction avant un dosage."], ["Dans le couple I₂/I⁻, la demi-équation est :", ["I₂ + 2e⁻ ⇌ 2I⁻", "I₂ ⇌ 2I⁻ + 2e⁻", "I₂ + e⁻ ⇌ I⁻"], 0, "Deux électrons pour deux ions iodure."]]);
quiz('sv-quiz','sv-score','sv-reset','bf-qcm-sv',[["La vitesse volumique de réaction s'écrit :", ["v = V·dx/dt", "v = (1/V)·dx/dt", "v = x/t"], 1, "C'est la pente de x(t) divisée par V."], ["Au cours du temps, la vitesse de réaction en général :", ["augmente", "diminue", "reste constante"], 1, "Les réactifs s'épuisent."], ["Le temps de demi-réaction correspond à :", ["x = x_f/2", "x = x_max", "la moitié de la durée totale"], 0, "Définition de t½."], ["Pour suivre une réaction qui produit un gaz, on peut mesurer :", ["la pression", "la masse volumique de l'eau", "la couleur"], 0, "PV = nRT donne n(gaz)."], ["Le réactif limitant est celui qui :", ["est en plus grande quantité", "est totalement consommé le premier", "n'est pas consommé"], 1, "Il fixe x_max."]]);
quiz('ds-quiz','ds-score','ds-reset','bf-qcm-ds',[["Selon Brønsted, un acide est une espèce qui :", ["capte un proton", "cède un proton", "cède un électron"], 1, "AH ⇌ A⁻ + H⁺."], ["Une solution de pH = 3 a une concentration en H₃O⁺ de :", ["10⁻³ mol/L", "3 mol/L", "10³ mol/L"], 0, "[H₃O⁺] = 10⁻ᵖᴴ."], ["Une transformation est limitée si :", ["τ = 1", "τ < 1", "τ > 1"], 1, "L'avancement final est inférieur à x_max."], ["Pour un acide de concentration C, τ vaut :", ["10⁻ᵖᴴ / C", "C / 10⁻ᵖᴴ", "pH / C"], 0, "x_f = [H₃O⁺]·V et x_max = C·V."], ["À l'équilibre dynamique :", ["plus aucune réaction n'a lieu", "les deux réactions inverses ont la même vitesse", "la réaction est totale"], 1, "La composition ne varie plus, mais les réactions continuent."]]);
quiz('ee-quiz','ee-score','ee-reset','bf-qcm-ee',[["Dans l'expression de Qr, on n'écrit pas :", ["les ions", "l'eau et les solides", "les produits"], 1, "Leur « concentration » est prise égale à 1."], ["La constante d'équilibre K dépend :", ["de l'état initial", "de la température", "du volume de solution"], 1, "Elle ne dépend que de la réaction et de la température."], ["Si K vaut 10⁻⁵, la constante de la réaction inverse vaut :", ["10⁵", "−10⁻⁵", "10⁻⁵"], 0, "K' = 1/K."], ["Quand on dilue une solution d'acide faible, τ :", ["augmente", "diminue", "ne change pas"], 0, "K = Cτ²/(1 − τ) : si C diminue, τ augmente."], ["Une réaction est pratiquement totale quand :", ["K < 1", "K > 10⁴", "K = 1"], 1, "Alors τ est très proche de 1."]]);

// Diagramme de distribution
{const CP=[['HCOOH/HCOO⁻',3.8,null],['CH₃COOH/CH₃COO⁻',4.8,null],['BBT',6.8,['jaune','vert','bleu']],['NH₄⁺/NH₃',9.2,null]];
 let sel=1;const s=$('absim'),sP=$('abP'),ch=$('abChips');
 ch.innerHTML=CP.map((c,i)=>`<button type="button" id="ab-${i}" data-i="${i}">${c[0]}</button>`).join('');
 ch.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sel=+b.dataset.i;go()});
 const go=()=>{const [n,pk,cols]=CP[sel],pH=+sP.value,fa=p=>100/(1+10**(p-pk));
  plot(s,{x:[0,14],y:[0,105],xt:ticks(0,14,1),yt:[0,25,50,75,100],xl:'pH',lines:[{f:fa},{f:p=>100-fa(p),c:'#8799a7'}],
   extra:(px,py)=>`<line x1="${px(pk)}" x2="${px(pk)}" y1="${py(105)}" y2="${py(0)}" stroke="var(--muted)" stroke-dasharray="3 3"/><text x="${px(pk)+5}" y="${py(100)}" font-size="12" fill="currentColor">pKA = ${fr(pk,1)}</text>
   <line x1="${px(pH)}" x2="${px(pH)}" y1="${py(105)}" y2="${py(0)}" stroke="var(--blueInk)" stroke-width="2"/><circle cx="${px(pH)}" cy="${py(fa(pH))}" r="6" fill="var(--blueInk)"/><circle cx="${px(pH)}" cy="${py(100-fa(pH))}" r="6" fill="#8799a7"/><text x="${px(0)+6}" y="${py(105)+12}" font-size="12" fill="currentColor">%</text>`});
  const a=fa(pH);$('abPv').textContent=fr(pH,1);$('abPk').textContent=fr(pk,1);$('abA').textContent=fr(a,1)+' %';$('abB').textContent=fr(100-a,1)+' %';
  $('abDom').textContent=(Math.abs(pH-pk)<0.05?'Les deux formes à égalité':pH<pk?'La forme acide prédomine':'La forme basique prédomine')+(cols?` · teinte ${pH<pk-1?cols[0]:pH>pk+1?cols[2]:cols[1]}`:'');
  ch.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===sel))};
 sP.addEventListener('input',go);watch(s,go)}

// Courbe de dosage
{const CA=0.01,VA=20,CB=0.01,Kw=1e-14,Ka=10**-4.8,IND=[['Hélianthine',3.1,4.4,['rouge','orange','jaune']],['BBT',6.0,7.6,['jaune','vert','bleu']],['Phénolphtaléine',8.2,10,['incolore','rose pâle','rose']]];
 let acid='w',ind=2;const s=$('dosim'),sV=$('doV'),ch=$('doChips');
 ch.innerHTML=IND.map((c,i)=>`<button type="button" id="do-i-${i}" data-i="${i}">${c[0]}</button>`).join('');
 ch.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;ind=+b.dataset.i;go()});
 document.querySelectorAll('#do-sim [data-a]').forEach(b=>b.addEventListener('click',()=>{acid=b.dataset.a;document.querySelectorAll('#do-sim [data-a]').forEach(x=>x.setAttribute('aria-pressed',x===b));go()}));
 const pHof=V=>{const Vt=VA+V,Ca=CA*VA/Vt,Na=CB*V/Vt;let lo=-14,hi=0;
  for(let k=0;k<60;k++){const m=(lo+hi)/2,h=10**m,A=acid==='f'?Ca:Ca*Ka/(Ka+h),f=h+Na-Kw/h-A;if(f>0)hi=m;else lo=m}return -(lo+hi)/2};
 const go=()=>{const V=+sV.value,pH=pHof(V),VE=CA*VA/CB,pHE=pHof(VE),[nm,z1,z2,cols]=IND[ind];
  plot(s,{x:[0,30],y:[0,13],xt:ticks(0,30,5),yt:[0,2,4,6,8,10,12],xl:'V_B (mL)',lines:[{f:pHof,n:300}],
   extra:(px,py)=>`<rect x="${px(0)}" y="${py(z2)}" width="${px(30)-px(0)}" height="${py(z1)-py(z2)}" fill="#8799a7" opacity=".22"/>
   <line x1="${px(VE)}" x2="${px(VE)}" y1="${py(pHE)}" y2="${py(0)}" stroke="var(--muted)" stroke-dasharray="3 3"/><text x="${px(VE)+5}" y="${py(0)-6}" font-size="12" fill="currentColor">E</text>
   ${acid==='w'?`<line x1="${px(VE/2)}" x2="${px(VE/2)}" y1="${py(4.8)}" y2="${py(0)}" stroke="var(--muted)" stroke-dasharray="3 3"/><text x="${px(VE/2)+5}" y="${py(4.8)+16}" font-size="12" fill="currentColor">½ éq.</text>`:''}
   <circle cx="${px(V)}" cy="${py(pH)}" r="7" fill="var(--blueInk)" stroke="var(--bg)" stroke-width="2"/><text x="${px(0)+6}" y="${py(13)+12}" font-size="12" fill="currentColor">pH</text>`});
  $('doVv').textContent=fr(V,1)+' mL';$('doPH').textContent=fr(pH,2);$('doVe').textContent=fr(VE,1)+' mL';$('doPHe').textContent=fr(pHE,2);
  $('doCol').textContent=pH<z1?cols[0]:pH>z2?cols[2]:cols[1];
  $('doInd').textContent=pHE>=z1&&pHE<=z2?nm+' : adapté':nm+' : pH_E hors de sa zone de virage';
  ch.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===ind))};
 sV.addEventListener('input',go);watch(s,go)}
quiz('ab-quiz','ab-score','ab-reset','bf-qcm-ab',[["À 25 °C, le produit ionique de l'eau vaut :", ["10⁻⁷", "10⁻¹⁴", "14"], 1, "Ke = [H₃O⁺][HO⁻] = 10⁻¹⁴."], ["Si pH < pKA, l'espèce qui prédomine est :", ["la forme acide AH", "la forme basique A⁻", "aucune des deux"], 0, "pH − pKA = log([A⁻]/[AH]) < 0."], ["Quand pH = pKA :", ["[AH] = [A⁻]", "[AH] = 0", "[A⁻] = 2[AH]"], 0, "log([A⁻]/[AH]) = 0."], ["L'acide le plus fort a :", ["le plus grand pKA", "le plus petit pKA", "un pKA égal à 7"], 1, "Petit pKA = grand KA."], ["La zone de virage d'un indicateur est environ :", ["pKA ± 1", "pKA ± 3", "7 ± 1"], 0, "De part et d'autre de son pKA."]]);
quiz('do-quiz','do-score','do-reset','bf-qcm-do',[["À l'équivalence d'un dosage acide-base mole à mole :", ["C_A·V_A = C_B·V_BE", "C_A = C_B", "V_A = V_BE"], 0, "Les réactifs sont dans les proportions stœchiométriques."], ["Pour un acide fort dosé par une base forte, pH_E vaut :", ["7", "plus de 7", "moins de 7"], 0, "Il ne reste que des ions spectateurs."], ["À la demi-équivalence du dosage d'un acide faible :", ["pH = 7", "pH = pKA", "pH = pH_E / 2"], 1, "[AH] = [A⁻]."], ["Une réaction de dosage doit être :", ["lente et totale", "rapide, totale et unique", "limitée"], 1, "Sinon l'équivalence serait mal définie."], ["Pour doser l'acide éthanoïque par la soude, on choisit :", ["l'hélianthine", "la phénolphtaléine", "aucun indicateur"], 1, "pH_E ≈ 8,3 est dans sa zone de virage."]]);

// Plan incliné
{const s=$('nwsim'),sA=$('nwA'),sF=$('nwF'),sM=$('nwM'),g=10;
 const go=()=>{const al=+sA.value*Math.PI/180,f=+sF.value,m=+sM.value,mot=m*g*Math.sin(al),a=mot>f?g*Math.sin(al)-f/m:0;
  plot(s,{x:[0,3],y:[0,Math.max(10,a*3*1.05)],xt:[0,0.5,1,1.5,2,2.5,3],xd:1,yt:ticks(0,Math.max(10,a*3),step(Math.max(10,a*3))),xl:'t (s)',lines:[{f:t=>a*t},{f:t=>0.5*a*t*t,c:'#8799a7',d:'6 4'}]});
  $('nwAv').textContent=fr(+sA.value)+'°';$('nwFv').textContent=fr(f,1)+' N';$('nwMv').textContent=fr(m,2)+' kg';$('nwAcc').textContent=fr(a,2)+' m/s²';$('nwV2').textContent=fr(2*a,1)+' m/s';$('nwX2').textContent=fr(2*a,1)+' m';
  $('nwNat').textContent=a>0?'Mouvement rectiligne uniformément accéléré':'Le solide reste immobile'};
 [sA,sF,sM].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Chute verticale : Euler
{const s=$('cvsim'),sA=$('cvA'),sB=$('cvB'),sT=$('cvT');let mode=1;
 document.querySelectorAll('#cv-sim [data-f]').forEach(b=>b.addEventListener('click',()=>{mode=+b.dataset.f;document.querySelectorAll('#cv-sim [data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));go()}));
 const go=()=>{const A=+sA.value,B=+sB.value,dt=+sT.value,vl=mode===1?A/B:Math.sqrt(A/B),tau=vl/A,tmax=Math.max(0.3,6*tau);
  const ex=t=>mode===1?vl*(1-Math.exp(-t/tau)):vl*Math.tanh(t*Math.sqrt(A*B));
  const pts=[];let v=0;for(let t=0;t<=tmax+1e-9;t+=dt){pts.push([t,v]);v+=(A-B*(mode===1?v:v*v))*dt}
  const ym=vl*1.3;
  plot(s,{x:[0,tmax],y:[0,ym],xt:ticks(0,tmax,step(tmax)),xd:2,yt:ticks(0,ym,step(ym)),yd:2,xl:'t (s)',lines:[{f:ex},{f:t=>A*t,c:'currentColor',w:1.2,d:'4 4'}],
   extra:(px,py)=>`<line x1="${px(0)}" x2="${px(tmax)}" y1="${py(vl)}" y2="${py(vl)}" stroke="var(--muted)" stroke-dasharray="4 4"/><text x="${px(tmax)-4}" y="${py(vl)-6}" font-size="12" fill="currentColor" text-anchor="end">v_lim</text>
   <line x1="${px(tau)}" x2="${px(tau)}" y1="${py(vl)}" y2="${py(0)}" stroke="var(--muted)" stroke-dasharray="3 3"/><text x="${px(tau)+4}" y="${py(0)-6}" font-size="12" fill="currentColor">τ</text>
   ${pts.filter((p,i)=>pts.length<80||i%Math.ceil(pts.length/80)===0).map(p=>`<circle cx="${px(p[0])}" cy="${py(p[1])}" r="3.5" fill="#8799a7"/>`).join('')}<text x="${px(0)+6}" y="${py(ym)+12}" font-size="12" fill="currentColor">v (m/s)</text>`});
  $('cvAv').textContent=fr(A,1)+' m/s²';$('cvBv').textContent=fr(B)+(mode===1?' s⁻¹':' m⁻¹');$('cvTv').textContent=fr(dt,3)+' s';$('cvVl').textContent=fr(vl,3)+' m/s';$('cvTau').textContent=fr(tau,3)+' s';
  $('cvV1').textContent=fr(pts[1]?pts[1][1]:0,3)+' m/s';$('cvV2').textContent=fr(pts[2]?pts[2][1]:0,3)+' m/s'};
 [sA,sB,sT].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Projectile
{const s=$('mpsim'),sV=$('mpV'),sA=$('mpA'),g=10;
 const go=()=>{const v=+sV.value,al=+sA.value*Math.PI/180,D=v*v*Math.sin(2*al)/g,H=(v*Math.sin(al))**2/(2*g),T=2*v*Math.sin(al)/g,Dm=40,Hm=21;
  const traj=a=>x=>{const z=-g*x*x/(2*v*v*Math.cos(a)**2)+x*Math.tan(a);return z<-0.01?NaN:z};
  plot(s,{H:260,x:[0,Dm],y:[0,Hm],xt:ticks(0,Dm,5),yt:ticks(0,20,5),xl:'x (m)',lines:[{f:traj(Math.PI/4),c:'#8799a7',d:'6 4',w:2,n:400},{f:traj(al),n:400}],
   extra:(px,py)=>`<line x1="${px(D/2)}" x2="${px(D/2)}" y1="${py(H)}" y2="${py(0)}" stroke="var(--muted)" stroke-dasharray="3 3"/><text x="${px(D/2)+5}" y="${py(H/2)}" font-size="12" fill="currentColor">H</text>
   <circle cx="${px(D)}" cy="${py(0)}" r="6" fill="var(--blueInk)"/><text x="${px(D)}" y="${py(0)-10}" font-size="12" fill="currentColor" text-anchor="middle">D</text><text x="${px(0)+6}" y="${py(Hm)+12}" font-size="12" fill="currentColor">z (m)</text>`});
  $('mpVv').textContent=fr(v,1)+' m/s';$('mpAv').textContent=fr(+sA.value)+'°';$('mpD').textContent=fr(D,2)+' m';$('mpH').textContent=fr(H,2)+' m';$('mpT').textContent=fr(T,2)+' s'};
 [sV,sA].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Satellite
{const s=$('sasim'),sT=$('saT'),sH=$('saH'),GM=3.98e14,R=6.38e6,g0=9.8;let ang=0,raf=0,last=0;
 const per=h=>2*Math.PI*Math.sqrt((R+h)**3/GM);
 const go=()=>{const h=+sH.value*1000,r=R+h,v=Math.sqrt(GM/r),T=per(h),W=s.clientWidth||600,H=300,cx=W/2,cy=H/2,sc=(H/2-14)/(R+4.2e7),rr=r*sc;
  s.setAttribute('viewBox',`0 0 ${W} ${H}`);
  const geo=(R+3.58e7)*sc;
  s.innerHTML=`<circle cx="${cx}" cy="${cy}" r="${geo}" fill="none" stroke="var(--line)" stroke-dasharray="4 5"/><text x="${cx+geo*0.72}" y="${cy-geo*0.72}" font-size="12" fill="var(--muted)">orbite géostationnaire</text>
  <circle cx="${cx}" cy="${cy}" r="${R*sc}" fill="#2c6fb3"/><circle cx="${cx-R*sc*0.3}" cy="${cy-R*sc*0.3}" r="${R*sc*0.45}" fill="#5aa36b" opacity=".8"/>
  <circle cx="${cx}" cy="${cy}" r="${rr}" fill="none" stroke="var(--blueInk)" stroke-width="2"/>
  <circle cx="${cx+rr*Math.cos(ang)}" cy="${cy-rr*Math.sin(ang)}" r="7" fill="var(--blueInk)" stroke="var(--bg)" stroke-width="2"/><text x="${cx}" y="${cy+4}" font-size="12" fill="#fff" text-anchor="middle">Terre</text>`;
  plot(sT,{H:160,x:[0,40000],y:[0,30],xt:ticks(0,40000,10000),yt:[0,6,12,18,24,30],xf:x=>fr(x/1000)+' 000',xl:'h (km)',lines:[{f:x=>per(x*1000)/3600}],
   extra:(px,py)=>`<circle cx="${px(h/1000)}" cy="${py(T/3600)}" r="6" fill="var(--blueInk)"/><line x1="${px(0)}" x2="${px(40000)}" y1="${py(23.93)}" y2="${py(23.93)}" stroke="#8799a7" stroke-dasharray="4 4"/>`});
  $('saHv').textContent=fr(h/1000)+' km';$('saV').textContent=fr(v/1000,2)+' km/s';$('saPer').textContent=T<7200?fr(T/60,1)+' min':fr(T/3600,2)+' h';$('saG').textContent=fr(g0*R*R/r/r,2)+' m/s²';
  $('saNote').textContent=Math.abs(T-86164)<1500?'Orbite géostationnaire':''};
 const tick=ts=>{if(last)ang+=(ts-last)/1000*2*Math.PI*(5400/per(+sH.value*1000))/3;last=ts;go();raf=requestAnimationFrame(tick)};
 const btn=$('saPlay');const stop=()=>{cancelAnimationFrame(raf);raf=0;btn.textContent='Lancer';btn.setAttribute('aria-pressed','false')};
 btn.addEventListener('click',()=>{if(raf)return stop();last=0;btn.textContent='Pause';btn.setAttribute('aria-pressed','true');raf=requestAnimationFrame(tick)});
 addEventListener('hashchange',()=>raf&&stop());sH.addEventListener('input',go);watch(s,go)}

// Poulie
{const s=$('rosim'),sM=$('roM'),sJ=$('roJ'),g=10,r=0.1;
 const go=()=>{const m=+sM.value,J=+sJ.value,a=m*g/(m+J/(r*r)),T=m*(g-a);
  plot(s,{x:[0,2],y:[0,21],xt:[0,0.5,1,1.5,2],xd:1,yt:[0,5,10,15,20],xl:'t (s)',lines:[{f:t=>g*t,c:'#8799a7',d:'6 4',w:2},{f:t=>a*t}]});
  $('roMv').textContent=fr(m,2)+' kg';$('roJv').textContent=fr(J*1000,1)+' × 10⁻³ kg·m²';$('roA').textContent=fr(a,2)+' m/s²';$('roTh').textContent=fr(a/r,1)+' rad/s²';$('roT').textContent=fr(T,2)+' N';$('roW').textContent=fr(a/r,1)+' rad/s'};
 [sM,sJ].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Oscillateurs
{const s=$('ossim'),sK=$('osK'),sM=$('osM'),sL=$('osL'),sX=$('osX');let o='e';
 document.querySelectorAll('#os-sim [data-o]').forEach(b=>b.addEventListener('click',()=>{o=b.dataset.o;document.querySelectorAll('#os-sim [data-o]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('osCtlE').hidden=o!=='e';$('osCtlS').hidden=o!=='s';go()}));
 const go=()=>{const X=+sX.value,T0=o==='e'?2*Math.PI*Math.sqrt(+sM.value/+sK.value):2*Math.PI*Math.sqrt(+sL.value/9.8),tm=4;
  plot(s,{x:[0,tm],y:[-5.5,5.5],xt:[0,1,2,3,4],yt:[-5,-2.5,0,2.5,5],yd:1,xl:'t (s)',lines:[{f:t=>X*Math.cos(2*Math.PI*t/T0),n:600}],
   extra:(px,py)=>T0<=tm?`<line x1="${px(0)}" x2="${px(T0)}" y1="${py(-5.2)}" y2="${py(-5.2)}" stroke="#8799a7" stroke-width="3"/><text x="${px(T0/2)}" y="${py(-5.2)-6}" font-size="12" fill="currentColor" text-anchor="middle">T₀</text>`:''});
  $('osLab').textContent=o==='e'?'x(t) (cm)':'θ(t) (°)';$('osKv').textContent=fr(+sK.value)+' N/m';$('osMv').textContent=fr(+sM.value,2)+' kg';$('osLv').textContent=fr(+sL.value,2)+' m';$('osXv').textContent=fr(X,1)+(o==='e'?' cm':'°');
  $('osT0').textContent=fr(T0,3)+' s';$('osVm').textContent=o==='e'?fr(X/100*2*Math.PI/T0,3)+' m/s':fr(X*Math.PI/180*2*Math.PI/T0*(+sL.value),3)+' m/s'};
 [sK,sM,sL,sX].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Énergies
{const s=$('ensim'),sX=$('enX'),sH=$('enH'),k=20,m=0.2;
 const go=()=>{const X=+sX.value/100,h=+sH.value,b=h*2,n=3000,tm=2,dt=tm/n;let x=X,v=0;const E=[];
  for(let i=0;i<=n;i++){E.push([0.5*m*v*v*1000,0.5*k*x*x*1000]);const a=(-k*x-b*v)/m;v+=a*dt;x+=v*dt}
  const at=t=>E[Math.min(n,Math.round(t/dt))],E0=0.5*k*X*X*1000,ym=Math.max(E0*1.1,1),i3=Math.round(3*0.6283/dt),Ef=E[i3][0]+E[i3][1];
  plot(s,{x:[0,tm],y:[0,ym],xt:[0,0.5,1,1.5,2],xd:1,yt:ticks(0,ym,step(ym)),yd:1,xl:'t (s)',lines:[{f:t=>at(t)[0],n:600},{f:t=>at(t)[1],c:'#8799a7',n:600},{f:t=>at(t)[0]+at(t)[1],c:'currentColor',w:1.6,d:'5 4',n:600}],
   extra:(px,py)=>`<text x="${px(0)+6}" y="${py(ym)+12}" font-size="12" fill="currentColor">mJ</text>`});
  $('enXv').textContent=fr(+sX.value,1)+' cm';$('enHv').textContent=fr(h,2)+' kg/s';$('enEm').textContent=fr(E0,2)+' mJ';$('enEf').textContent=fr(Ef,2)+' mJ';$('enD').textContent=fr(Math.max(0,E0-Ef),2)+' mJ'};
 [sX,sH].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Niveaux de l'hydrogène
{const s=$('atsim'),sP=$('atP'),sN=$('atN'),col=l=>{let r=0,g=0,b=0;if(l<440){r=(440-l)/60;b=1}else if(l<490){g=(l-440)/50;b=1}else if(l<510){g=1;b=(510-l)/20}else if(l<580){r=(l-510)/70;g=1}else if(l<645){r=1;g=(645-l)/65}else r=1;return `rgb(${[r,g,b].map(x=>Math.round(255*x))})`};
 const go=()=>{let p=+sP.value,n=+sN.value;if(n>=p){n=p-1;sN.value=n}
  const W=s.clientWidth||600,H=320,y=E=>20+(-E/13.6)*(H-50),x0=90,x1=W-20,dE=13.6*(1/(n*n)-1/(p*p)),lam=1240/dE,vis=lam>=400&&lam<=750,c=vis?col(lam):'var(--blueInk)';
  s.setAttribute('viewBox',`0 0 ${W} ${H}`);let g='';
  for(let k=1;k<=7;k++){const E=-13.6/k/k;g+=`<line x1="${x0}" x2="${x1}" y1="${y(E)}" y2="${y(E)}" stroke="${k===p||k===n?'currentColor':'var(--line)'}" stroke-width="${k===p||k===n?2:1}"/>`;if(k<=4||k===p||k===n)g+=`<text x="${x0-8}" y="${y(E)+4}" font-size="12" fill="currentColor" text-anchor="end">n=${k} · ${fr(E,2)}</text>`}
  g+=`<line x1="${x0}" x2="${x1}" y1="${y(0)}" y2="${y(0)}" stroke="var(--muted)" stroke-dasharray="4 4"/><text x="${x1}" y="${y(0)-5}" font-size="12" fill="currentColor" text-anchor="end">E∞ = 0 eV</text>`;
  const ax=(x0+x1)/2;g+=`<line x1="${ax}" x2="${ax}" y1="${y(-13.6/p/p)}" y2="${y(-13.6/n/n)-10}" stroke="${c}" stroke-width="4"/><path d="M${ax-8} ${y(-13.6/n/n)-12} L${ax+8} ${y(-13.6/n/n)-12} L${ax} ${y(-13.6/n/n)} Z" fill="${c}"/>`;
  g+=`<path d="M${ax+12} ${(y(-13.6/p/p)+y(-13.6/n/n))/2} q12 -10 24 0 t24 0 t24 0" fill="none" stroke="${c}" stroke-width="2.5"/><text x="${ax+90}" y="${(y(-13.6/p/p)+y(-13.6/n/n))/2+4}" font-size="13" fill="currentColor">photon</text><text x="${x0-8}" y="14" font-size="12" fill="currentColor" text-anchor="end">E (eV)</text>`;
  s.innerHTML=g;
  $('atPv').textContent=p;$('atNv').textContent=n;$('atE').textContent=fr(dE,2)+' eV';$('atL').textContent=fr(lam)+' nm';$('atD').textContent=lam<400?'ultraviolet':lam>750?'infrarouge':'visible';
  $('atS').textContent=['Lyman','Balmer','Paschen','Brackett','Pfund','Humphreys'][n-1]};
 [sP,sN].forEach(x=>x.addEventListener('input',go));watch(s,go)}

quiz('nw-quiz','nw-score','nw-reset','bf-qcm-nw',[["La deuxième loi de Newton s'écrit :", ["ΣF = m·v", "ΣF = m·a_G", "ΣF = 0"], 1, "Dans un référentiel galiléen."], ["Dans le repère de Frenet, l'accélération normale vaut :", ["dv/dt", "v²/ρ", "v/ρ"], 1, "Elle est dirigée vers le centre de courbure."], ["Si ΣF = 0, le centre d'inertie est :", ["immobile ou en MRU", "forcément immobile", "en mouvement circulaire"], 0, "Principe d'inertie."], ["Sans frottement, sur un plan incliné d'angle α, a vaut :", ["g·cos α", "g·sin α", "g"], 1, "Projection du poids sur l'axe du plan."], ["En MRUV, la relation indépendante du temps est :", ["v² − v₀² = 2a(x − x₀)", "v = a·x", "x = v·t"], 0, "On élimine t entre v(t) et x(t)."]]);
quiz('cv-quiz','cv-score','cv-reset','bf-qcm-cv',[["En chute libre, l'accélération :", ["dépend de la masse", "vaut g", "augmente avec le temps"], 1, "a = g pour tout corps."], ["La poussée d'Archimède vaut :", ["ρ_solide·V·g", "ρ_fluide·V·g", "m·g"], 1, "Poids du fluide déplacé."], ["Pour dv/dt = A − Bv, la vitesse limite vaut :", ["A·B", "A/B", "B/A"], 1, "Quand dv/dt = 0."], ["Avec f = kv², la vitesse limite vaut :", ["A/B", "√(A/B)", "(A/B)²"], 1, "A − B·v² = 0."], ["Dans la méthode d'Euler, v_{i+1} vaut :", ["v_i + a_i·Δt", "v_i·Δt", "a_i/Δt"], 0, "On approche la courbe par sa tangente sur Δt."]]);
quiz('mp-quiz','mp-score','mp-reset','bf-qcm-mp',[["La trajectoire d'un projectile sans frottement est :", ["une droite", "une parabole", "un cercle"], 1, "z est un polynôme du 2e degré en x."], ["La portée est maximale pour α égal à :", ["30°", "45°", "90°"], 1, "sin 2α est maximal pour 2α = 90°."], ["La composante horizontale de la vitesse d'un projectile :", ["est constante", "augmente", "diminue"], 0, "a_x = 0."], ["Dans un champ magnétique, avec v₀ ⟂ B, le mouvement est :", ["rectiligne uniforme", "circulaire uniforme", "parabolique"], 1, "R = mv₀/(|q|B)."], ["Entre deux plaques, le champ électrique vaut :", ["E = U·d", "E = U/d", "E = d/U"], 1, "En V/m."]]);
quiz('sa-quiz','sa-score','sa-reset','bf-qcm-sa',[["La vitesse d'un satellite en orbite circulaire dépend :", ["de sa masse", "du rayon de l'orbite", "de sa forme"], 1, "v = √(GM/r)."], ["La troisième loi de Kepler s'écrit :", ["T/a = cte", "T²/a³ = cte", "T³/a² = cte"], 1, "Loi des périodes."], ["Plus un satellite est haut, plus sa période est :", ["courte", "longue", "identique"], 1, "T ∝ r^(3/2)."], ["Un satellite géostationnaire tourne dans le plan :", ["de l'équateur", "des pôles", "de l'écliptique"], 0, "Et dans le sens de rotation de la Terre."], ["Selon la loi des aires, une planète va plus vite :", ["loin du Soleil", "près du Soleil", "à vitesse constante"], 1, "Elle balaie des aires égales en des durées égales."]]);
quiz('ro-quiz','ro-score','ro-reset','bf-qcm-ro',[["La vitesse d'un point à la distance r de l'axe vaut :", ["v = ω/r", "v = r·ω", "v = r·ω²"], 1, "Tous les points ont le même ω."], ["La RFD en rotation s'écrit :", ["ΣM = J·θ̈", "ΣF = J·ω", "ΣM = m·a"], 0, "J est le moment d'inertie."], ["Le moment d'inertie d'un disque plein est :", ["m·R²", "½·m·R²", "2/5·m·R²"], 1, "m·R² est celui de l'anneau."], ["Une force dont la droite d'action passe par l'axe a un moment :", ["maximal", "nul", "négatif"], 1, "Le bras de levier est nul."], ["Un tour correspond à :", ["π rad", "2π rad", "360 rad"], 1, "360° = 2π rad."]]);
quiz('os-quiz','os-score','os-reset','bf-qcm-os',[["La période propre d'un pendule élastique vaut :", ["2π√(k/m)", "2π√(m/k)", "2π·m/k"], 1, "Plus la masse est grande, plus il oscille lentement."], ["La période d'un pendule simple dépend :", ["de sa masse", "de sa longueur", "de son amplitude (petits angles)"], 1, "T₀ = 2π√(ℓ/g)."], ["La vitesse d'un oscillateur est maximale :", ["aux extrémités", "au passage par l'équilibre", "à mi-chemin"], 1, "L'énergie cinétique y est maximale."], ["L'équation ẍ + (k/m)x = 0 décrit :", ["un oscillateur amorti", "un oscillateur harmonique", "une chute libre"], 1, "Sa solution est sinusoïdale."], ["La résonance a lieu quand :", ["T_e ≈ T₀", "T_e = 2T₀", "T_e ≫ T₀"], 0, "L'amplitude est alors maximale."]]);
quiz('en-quiz','en-score','en-reset','bf-qcm-en',[["L'énergie potentielle élastique vaut :", ["½·k·x²", "k·x", "½·m·v²"], 0, "Elle est nulle à l'équilibre."], ["Le travail du poids de A à B vaut :", ["m·g·(z_A − z_B)", "m·g·(z_B − z_A)", "m·g·AB"], 0, "Positif quand le corps descend."], ["Sans frottement, l'énergie mécanique d'un oscillateur :", ["diminue", "se conserve", "augmente"], 1, "Ec et Ep s'échangent."], ["Le théorème de l'énergie cinétique s'écrit :", ["ΔEc = ΣW(F_ext)", "Ec = Ep", "ΔEm = 0 toujours"], 0, "Valable dans un référentiel galiléen."], ["L'énergie mécanique d'un pendule élastique vaut :", ["½·k·X_m²", "k·X_m", "½·m·X_m²"], 0, "Aux extrémités, toute l'énergie est potentielle."]]);
quiz('at-quiz','at-score','at-reset','bf-qcm-at',[["L'énergie d'un photon vaut :", ["h·λ", "h·c/λ", "h/ν"], 1, "E = hν = hc/λ."], ["Les spectres des atomes sont :", ["continus", "discontinus (raies)", "identiques pour tous les atomes"], 1, "Chaque élément a ses raies."], ["L'énergie d'ionisation de l'hydrogène dans l'état fondamental vaut :", ["13,6 eV", "3,4 eV", "1,89 eV"], 0, "E∞ − E₁ = 13,6 eV."], ["La série de Balmer correspond au retour au niveau :", ["1", "2", "3"], 1, "Ses premières raies sont visibles."], ["Un atome absorbe un photon seulement si son énergie :", ["est quelconque", "égale une différence de niveaux", "est inférieure à 1 eV"], 1, "L'énergie est quantifiée."]]);

// Évolution spontanée : Qr vers K
{const s=$('essim'),sK=$('esK'),sA=$('esA'),sC=$('esC');
 const go=()=>{const K=10**+sK.value,a=+sA.value,c=+sC.value,r=Math.sqrt(K),xe=(r*a-c)/(1+r),Q=x=>((c+x)/(a-x))**2,lo=-c,hi=a;
  const Qi=a>0?(c>0?Q(0):0):Infinity,L=v=>Math.log10(v);
  const x0=lo-0.02,x1=hi+0.02;
  plot(s,{x:[Math.min(-0.05,x0),Math.max(0.05,x1)],y:[-4,4],xt:ticks(-1,1,0.25).filter(t=>t>=Math.min(-0.05,x0)-1e-9&&t<=Math.max(0.05,x1)+1e-9),xd:2,yt:[-4,-2,0,2,4],yf:v=>'10'+['⁻⁴','⁻²','⁰','²','⁴'][(v+4)/2],xl:'x (mol)',
   lines:[{f:x=>x>lo+1e-6&&x<hi-1e-6?Math.max(-4.5,Math.min(4.5,L(Q(x)))):NaN,n:500},{f:()=>L(K),c:'#8799a7',d:'6 4',w:2}],
   extra:(px,py)=>{let g='';const cl=v=>Math.max(-4,Math.min(4,v));
    if(a>0||c>0){const qi=isFinite(Qi)&&Qi>0?cl(L(Qi)):(Qi===0?-4:4);g+=`<circle cx="${px(0)}" cy="${py(qi)}" r="6" fill="var(--bg)" stroke="var(--blueInk)" stroke-width="2.5"/>`;
     g+=`<line x1="${px(0)}" x2="${px(xe)}" y1="${py(qi)}" y2="${py(qi)}" stroke="var(--blueInk)" stroke-width="1.5" marker-end="url(#esArr)"/>`}
    g+=`<defs><marker id="esArr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="var(--blueInk)"/></marker></defs>`;
    g+=`<circle cx="${px(xe)}" cy="${py(cl(L(K)))}" r="6" fill="var(--blueInk)"/><text x="${px(0)+6}" y="${py(4)+12}" font-size="12" fill="currentColor">Q_r (échelle log)</text>`;return g}});
  $('esKv').textContent=fr(+sK.value,1);$('esAv').textContent=fr(a,2);$('esCv').textContent=fr(c,2);
  $('esQ').textContent=!isFinite(Qi)?'infini':Qi<1e-3||Qi>1e3?Qi.toExponential(1).replace('.',','):fr(Qi,3);$('esKk').textContent=K<1e-2||K>1e3?K.toExponential(1).replace('.',','):fr(K,3);$('esX').textContent=fr(xe,3)+' mol';
  const d=Math.abs(xe)<1e-4;$('esSens').textContent=d?'Équilibre : pas d\'évolution':xe>0?'Qr,i < K : sens direct':'Qr,i > K : sens inverse'};
 [sK,sA,sC].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Pile Daniell
{const s=$('pisim'),sC=$('piC'),sI=$('piI'),sT=$('piT'),F=96500,V=0.1,z0=0.1;
 const go=()=>{const c0=+sC.value,I=+sI.value/1000,tmax=2*c0*V*F/I/3600,th=+sT.value,t=Math.min(th,tmax),x=I*t*3600/(2*F),T=Math.max(30,Math.ceil(tmax*1.15/5)*5),ym=Math.max(c0,z0+c0)*1.1;
  sT.max=T;
  plot(s,{x:[0,T],y:[0,ym],xt:ticks(0,T,step(T)),yt:ticks(0,ym,step(ym)),yd:2,xl:'t (h)',lines:[{f:u=>Math.max(0,c0-I*Math.min(u,tmax)*3600/(2*F)/V)},{f:u=>z0+I*Math.min(u,tmax)*3600/(2*F)/V,c:'#8799a7'}],
   extra:(px,py)=>`<line x1="${px(th)}" x2="${px(th)}" y1="${py(ym)}" y2="${py(0)}" stroke="currentColor" stroke-dasharray="4 4"/><line x1="${px(tmax)}" x2="${px(tmax)}" y1="${py(ym)}" y2="${py(0)}" stroke="#8799a7" stroke-dasharray="2 4"/><text x="${px(tmax)+4}" y="${py(ym)+14}" font-size="12" fill="currentColor">pile usée</text><text x="${px(0)+6}" y="${py(ym)+12}" font-size="12" fill="currentColor">mol/L</text>`});
  $('piCv').textContent=fr(c0,2);$('piIv').textContent=fr(I*1000);$('piTv').textContent=fr(th,1)+' h';
  $('piQ').textContent=fr(I*t*3600)+' C';$('piZn').textContent=fr(x*65.4,2)+' g';$('piCu').textContent=fr(x*63.5,2)+' g';
  const hh=Math.floor(tmax),mm=Math.round((tmax-hh)*60);$('piMax').textContent=`${hh} h ${String(mm).padStart(2,'0')} min`;
  $('piNote').textContent=th>=tmax?'Cu²⁺ épuisé : la pile ne débite plus':'La pile débite'};
 [sC,sI,sT].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Électrolyse
{const s=$('elsim'),sI=$('elI'),sT=$('elT'),ch=$('elChips'),F=96500;
 const M=[['Cuivre',2,63.5,'Cu²⁺ + 2e⁻ → Cu'],['Zinc',2,65.4,'Zn²⁺ + 2e⁻ → Zn'],['Argent',1,107.9,'Ag⁺ + e⁻ → Ag'],['Nickel',2,58.7,'Ni²⁺ + 2e⁻ → Ni']];let k=0;
 ch.innerHTML=M.map((m,i)=>`<button type="button" aria-pressed="${i===0}" data-i="${i}">${m[0]}</button>`).join('');
 ch.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{k=+b.dataset.i;ch.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));go()}));
 const go=()=>{const I=+sI.value,t=+sT.value,[nm,n,Mm,eq]=M[k],m=u=>I*u*60*Mm/(n*F),ym=Math.max(1,m(120)*1.05);
  plot(s,{x:[0,120],y:[0,ym],xt:[0,20,40,60,80,100,120],yt:ticks(0,ym,step(ym)),yd:1,xl:'t (min)',lines:[{f:m}],
   extra:(px,py)=>`<circle cx="${px(t)}" cy="${py(m(t))}" r="6" fill="var(--blueInk)"/><text x="${px(0)+6}" y="${py(ym)+12}" font-size="12" fill="currentColor">m (g)</text>`});
  $('elIv').textContent=fr(I,1);$('elTv').textContent=fr(t)+' min';$('elQ').textContent=fr(I*t*60)+' C';$('elN').textContent=(I*t*60/F).toExponential(2).replace('.',',')+' mol';$('elM').textContent=fr(m(t),3)+' g';$('elEq').textContent='Cathode : '+eq};
 [sI,sT].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Estérification : cinétique
{const s=$('ehsim'),sB=$('ehB');let c=1;const KK={1:4,2:2.25,3:0.0028};
 document.querySelectorAll('#eh-sim [data-c]').forEach(b=>b.addEventListener('click',()=>{c=+b.dataset.c;document.querySelectorAll('#eh-sim [data-c]').forEach(x=>x.setAttribute('aria-pressed',x===b));go()}));
 const run=(k,a,b,K)=>{const n=4000,T=100,dt=T/n,X=[0];let x=0;for(let i=0;i<n;i++){x+=k*((a-x)*(b-x)-x*x/K)*dt;X.push(x)}return X};
 const half=(X,xe)=>{const i=X.findIndex(v=>v>=xe/2);return i<0?NaN:i*100/4000};
 const go=()=>{const b=+sB.value,a=1,K=KK[c],xm=Math.min(a,b);
  const A=K-1,B=-K*(a+b),C=K*a*b;let xe=Math.abs(A)<1e-9?-C/B:(-B-Math.sqrt(B*B-4*A*C))/(2*A);if(xe<0||xe>xm)xe=(-B+Math.sqrt(B*B-4*A*C))/(2*A);
  const X1=run(0.15,a,b,K),X2=run(0.012,a,b,K),at=X=>t=>X[Math.min(4000,Math.round(t*40))];
  plot(s,{x:[0,100],y:[0,1],xt:[0,20,40,60,80,100],yt:[0,0.25,0.5,0.75,1],yd:2,xl:'t (h)',lines:[{f:at(X1),n:400},{f:at(X2),c:'#8799a7',n:400},{f:()=>xe,c:'currentColor',w:1,d:'4 4'}],
   extra:(px,py)=>`<text x="${px(100)-4}" y="${py(xe)-6}" font-size="12" fill="currentColor" text-anchor="end">x_éq</text><text x="${px(0)+6}" y="${py(1)+12}" font-size="12" fill="currentColor">n(ester) (mol)</text>`});
  $('ehBv').textContent=fr(b,1);$('ehX').textContent=fr(xe,3)+' mol';$('ehR').textContent=fr(100*xe/xm,1)+' %';
  const h1=half(X1,xe),h2=half(X2,xe);$('ehT1').textContent=isNaN(h1)?'—':fr(h1,1)+' h';$('ehT2').textContent=isNaN(h2)?'> 100 h':fr(h2,1)+' h'};
 sB.addEventListener('input',go);watch(s,go)}

// Contrôle de l'évolution : rendement
{const s=$('cosim'),sR=$('coR'),sE=$('coE'),K=4;
 const yld=(r,e)=>{let lo=0,hi=1-1e-9;for(let i=0;i<60;i++){const x=(lo+hi)/2,q=x*x*(1-e)/((1-x)*(r-x));q<K?lo=x:hi=x}return lo};
 const go=()=>{const r=+sR.value,e=+sE.value/100;
  plot(s,{x:[1,6],y:[0,100],xt:[1,2,3,4,5,6],yt:[0,20,40,60,80,100],xl:'n(alcool)₀ / n(acide)₀',lines:[{f:u=>100*yld(u,0),c:'#8799a7',n:120},{f:u=>100*yld(u,e),n:120},{f:()=>100,c:'currentColor',w:1.4,d:'5 4'}],
   extra:(px,py)=>`<circle cx="${px(r)}" cy="${py(100*yld(r,0))}" r="5" fill="#8799a7"/><circle cx="${px(r)}" cy="${py(100*yld(r,e))}" r="6" fill="var(--blueInk)"/><text x="${px(1)+6}" y="${py(100)+14}" font-size="12" fill="currentColor">rendement (%)</text>`});
  $('coRv').textContent=fr(r,1);$('coEv').textContent=fr(+sE.value)+' %';$('coR1').textContent=fr(100*yld(r,0),1)+' %';$('coR2').textContent=fr(100*yld(r,e),1)+' %';$('coR3').textContent='≈ 100 %'};
 [sR,sE].forEach(x=>x.addEventListener('input',go));watch(s,go)}

quiz('es-quiz','es-score','es-reset','bf-qcm-es',[["Le quotient de réaction de Cu²⁺ + Zn ⇌ Cu + Zn²⁺ s'écrit :", ["[Cu][Zn²⁺]/([Cu²⁺][Zn])", "[Zn²⁺]/[Cu²⁺]", "[Cu²⁺]/[Zn²⁺]"], 1, "Les solides ne figurent pas dans Qr."], ["Si Qr,i < K, le système évolue :", ["dans le sens direct", "dans le sens inverse", "il n'évolue pas"], 0, "Qr augmente vers K."], ["Si Qr,i = K :", ["la réaction est totale", "le système évolue dans le sens inverse", "le système est à l'équilibre"], 2, "Aucune évolution."], ["La constante d'équilibre K dépend :", ["des concentrations initiales", "de la température seulement", "du volume"], 1, "K ne dépend que de T."], ["Zn dans une solution de Cu²⁺ : le transfert d'électrons est :", ["indirect", "impossible", "direct"], 2, "Au contact de la lame."]]);
quiz('pi-quiz','pi-score','pi-reset','bf-qcm-pi',[["Dans une pile, l'oxydation a lieu :", ["à la cathode, pôle ⊕", "à l'anode, pôle ⊖", "dans le pont salin"], 1, "Anode = oxydation."], ["Dans le circuit extérieur, les électrons vont :", ["du ⊖ vers le ⊕", "du ⊕ vers le ⊖", "dans les deux sens"], 0, "Le courant va en sens inverse."], ["Le rôle du pont salin est :", ["fournir des électrons", "accélérer la réaction", "fermer le circuit et garder les solutions neutres"], 2, "Il assure l'électroneutralité."], ["La quantité d'électricité débitée vaut :", ["Q = I/Δt", "Q = I·Δt", "Q = U·I"], 1, "Q = I·Δt = n(e⁻)·F."], ["Une pile est usée quand :", ["Qr = 0", "Qr = 1", "Qr = K"], 2, "Le système a atteint l'équilibre."]]);
quiz('el-quiz','el-score','el-reset','bf-qcm-el',[["Une électrolyse est une transformation :", ["spontanée", "forcée", "à l'équilibre"], 1, "Elle nécessite un générateur."], ["L'anode d'un électrolyseur est reliée :", ["au pôle ⊕ du générateur", "au pôle ⊖ du générateur", "à la terre"], 0, "Elle est le siège de l'oxydation."], ["Pendant une électrolyse, Qr :", ["tend vers K", "reste égal à K", "s'éloigne de K"], 2, "Sens inverse de l'évolution spontanée."], ["La masse de métal déposée est proportionnelle à :", ["I/Δt", "I·Δt", "Δt seulement"], 1, "m = I·Δt·M/(nF)."], ["Pendant sa charge, un accumulateur fonctionne :", ["en pile", "en condensateur", "en électrolyseur"], 2, "C'est une transformation forcée."]]);
quiz('eh-quiz','eh-score','eh-reset','bf-qcm-eh',[["L'estérification est une réaction :", ["rapide et totale", "lente, limitée et athermique", "lente et totale"], 1, "Ses trois caractéristiques."], ["CH₃COOC₂H₅ s'appelle :", ["éthanoate d'éthyle", "éthyle d'éthanoate", "acide éthanoïque"], 0, "Acide → -oate, alcool → -yle."], ["Rendement d'un mélange équimolaire acide + alcool primaire :", ["100 %", "5 %", "67 %"], 2, "K = 4."], ["Un catalyseur :", ["augmente le rendement", "accélère la réaction sans changer le rendement", "rend la réaction totale"], 1, "Il ne modifie pas l'état final."], ["L'hydrolyse d'un ester donne :", ["un ester et de l'eau", "un savon", "un acide et un alcool"], 2, "Réaction inverse de l'estérification."]]);
quiz('co-quiz','co-score','co-reset','bf-qcm-co',[["Pour augmenter le rendement d'une estérification, on peut :", ["ajouter un catalyseur", "mettre un réactif en excès", "ajouter de l'eau"], 1, "Qr diminue, la réaction avance."], ["Avec un anhydride d'acide, l'estérification est :", ["rapide et totale", "lente et limitée", "impossible"], 0, "Pas d'eau formée."], ["La saponification d'un ester par la soude donne :", ["un acide et un alcool", "un ester et de l'eau", "un ion carboxylate et un alcool"], 2, "Réaction totale."], ["La chaîne carbonée d'un savon est :", ["hydrophile", "hydrophobe et lipophile", "chargée négativement"], 1, "C'est la tête -COO⁻ qui est hydrophile."], ["Un catalyseur modifie :", ["la constante K", "le rendement", "la vitesse de la réaction"], 2, "Il ne change pas l'état final."]]);

// Navigation entre pages
const views=[...document.querySelectorAll('.view')];
const route=()=>{const h=decodeURIComponent(location.hash.slice(1));let el=h&&document.getElementById(h);let v=el&&(el.classList.contains('view')?el:el.closest('.view'));if(v&&v.hidden)v=null;if(!v)v=$('accueil');
 views.forEach(x=>x.classList.toggle('on',x===v));
 document.querySelectorAll('nav.main a').forEach(a=>a.setAttribute('aria-current',a.getAttribute('href')==='#'+v.id?'page':'false'));
 if(el&&el!==v)el.scrollIntoView();else window.scrollTo(0,0);const m=$('menu');if(m)m.open=false};
addEventListener('hashchange',route);route();
}
