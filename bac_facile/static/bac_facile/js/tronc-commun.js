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
st.n='0';
const list=(rows,f)=>{let part='',h='',n=0;rows.filter(r=>f==='all'||r[2].includes(f)).forEach(r=>{n++;if(r[0]!==part){if(part)h+='</ol>';part=r[0];h+=`<div class="part">${part}</div><ol class="ch">`}
 const sm=r[2]==='sm'?'<span class="sm">SM</span>':'';h+=`<li><span>${r[3]?`<a href="#${r[3]}">${r[1]}</a>`:r[1]}${sm}</span><span class="st${r[3]?' on':''}">${r[3]?'Disponible':'Bientôt'}</span></li>`});return [h+(part?'</ol>':''),n]};
const draw=()=>{const L=LV[st.n];if(!L.f.some(x=>x[0]===st.f))st.f='all';
 $('filieres').innerHTML=L.f.map(x=>`<button type="button" id="f-${x[0]}" data-f="${x[0]}" aria-pressed="${x[0]===st.f}">${x[1]}</button>`).join('');
 const a=list(L.P,st.f),b=list(L.C,st.f);$('phy').innerHTML=a[0];$('chi').innerHTML=b[0];$('nphy').textContent=a[1]+' chapitres';$('nchi').textContent=b[1]+' chapitres';$('prognote').textContent=L.note;
 document.querySelectorAll('[data-n]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.n===st.n));
 try{localStorage.setItem('bf-prog',JSON.stringify(st))}catch(e){}};
document.querySelectorAll('[data-n]').forEach(x=>x.addEventListener('click',()=>{st.n=x.dataset.n;draw()}));
$('filieres').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;st.f=b.dataset.f;draw()});
draw();
// Simulateur
const NA=200,life=[];let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
for(let i=0;i<NA;i++)life.push(-Math.log(1-rnd())/Math.LN2);
const fmt=x=>x.toFixed(2).replace('.',',');

// QCM
const quiz=(box,score,reset,key,Q)=>{let ans={};try{ans=JSON.parse(localStorage.getItem(key)||'{}')}catch(e){}
 const r=()=>{$(box).innerHTML=Q.map((q,i)=>`<div class="q"><p>${i+1}. ${q[0]}</p><div class="opts">${q[1].map((o,j)=>{const c=ans[i]===undefined?'':(j===q[2]?'ok':(j===ans[i]?'ko':''));return `<button type="button" id="${box}${i}o${j}" data-q="${i}" data-o="${j}" class="${c}" ${ans[i]!==undefined?'aria-disabled="true"':''}>${o}</button>`}).join('')}</div>${ans[i]!==undefined?`<div class="fb">${ans[i]===q[2]?'Bonne réponse. ':'Pas tout à fait. '}${q[3]}</div>`:''}</div>`).join('');
  $(score).textContent=`Score : ${Q.filter((q,i)=>ans[i]===q[2]).length} / ${Q.length}`;try{localStorage.setItem(key,JSON.stringify(ans))}catch(e){}};
 $(box).addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.q;if(ans[i]!==undefined)return;ans[i]=+b.dataset.o;r()});
 $(reset).addEventListener('click',()=>{ans={};r()});r()};

// Dipôle RL : courbes
const NS=(W,H,x0,y0,w,h)=>({px:t=>x0+t*w,py:y=>y0-y*h});
const curve=(f,a,b,px,py,n=120)=>{let p='';for(let k=0;k<=n;k++){const t=a+(b-a)*k/n;p+=(k?'L':'M')+px(t).toFixed(1)+' '+py(f(t)).toFixed(1)}return p};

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

// Animation commune (bouton Lancer)
const player=(btn,slider,go,speed)=>{let raf=0,last=0;const stop=()=>{cancelAnimationFrame(raf);raf=0;btn.setAttribute('aria-pressed','false');btn.textContent='Lancer'};
 const tick=ts=>{if(!last)last=ts;const dt=(ts-last)/1000;last=ts;let v=+slider.value+dt*speed;if(v>+slider.max){v=+slider.min}slider.value=v;go();raf=requestAnimationFrame(tick)};
 btn.addEventListener('click',()=>{if(raf)return stop();last=0;btn.setAttribute('aria-pressed','true');btn.textContent='Pause';raf=requestAnimationFrame(tick)});
 slider.addEventListener('pointerdown',()=>raf&&stop());addEventListener('hashchange',()=>raf&&stop())};

// Navigation entre pages
const views=[...document.querySelectorAll('.view')];
const route=()=>{const h=decodeURIComponent(location.hash.slice(1));let el=h&&document.getElementById(h);let v=el&&(el.classList.contains('view')?el:el.closest('.view'));if(v&&v.hidden)v=null;if(!v)v=$('accueil');
 views.forEach(x=>x.classList.toggle('on',x===v));
 document.querySelectorAll('nav.main a').forEach(a=>a.setAttribute('aria-current',a.getAttribute('href')==='#'+v.id?'page':'false'));
 if(el&&el!==v)el.scrollIntoView();else window.scrollTo(0,0);const m=$('menu');if(m)m.open=false};
addEventListener('hashchange',route);route();
// TC : gravitation
{const s=$('xasim'),sH=$('xaH'),sM=$('xaM'),g0=9.8,R=6380;
 const go=()=>{const h=+sH.value,m=+sM.value,g=k=>g0*R*R/((R+k)**2),gh=g(h);
  plot(s,{x:[0,40000],y:[0,10],xt:[0,10000,20000,30000,40000],xf:x=>fr(x/1000)+'k',yt:[0,2,4,6,8,10],xl:'h (km)',lines:[{f:g}],
   extra:(px,py)=>`<circle cx="${px(h)}" cy="${py(gh)}" r="6" fill="var(--blueInk)"/><text x="${px(0)+6}" y="${py(10)+12}" font-size="12" fill="currentColor">g (N/kg)</text>`});
  $('xaHv').textContent=fr(h);$('xaMv').textContent=fr(m);$('xaG').textContent=fr(gh,2)+' N/kg';$('xaP').textContent=fr(m*gh,1)+' N';$('xaR').textContent=fr(100*gh/g0,1)+' %'};
 [sH,sM].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// TC : ressort
{const s=$('xbsim'),sK=$('xbK'),sM=$('xbM');
 const go=()=>{const k=+sK.value,m=+sM.value/1000,T=m*9.8,dl=T/k,W=s.clientWidth||600,H=260;
  const L0=60,sc=400,y0=20,L=L0+dl*sc,x0=70,n=14;let p=`M${x0} ${y0}`;for(let i=1;i<=n;i++)p+=`L${x0+(i%2?-12:12)} ${y0+L*i/(n+1)}`;p+=`L${x0} ${y0+L}`;
  const bw=Math.max(16,Math.min(40,10+m*60));
  const gx0=150,gw=W-gx0-20,gh=H-50,dmax=0.25,Tmax=5,px=x=>gx0+30+x/dmax*(gw-30),py=y=>H-30-y/Tmax*(gh-10);
  let gr=`<line x1="${px(0)}" y1="${py(0)}" x2="${px(dmax)}" y2="${py(0)}" stroke="currentColor" opacity=".6"/><line x1="${px(0)}" y1="${py(0)}" x2="${px(0)}" y2="${py(Tmax)}" stroke="currentColor" opacity=".6"/>`;
  [0,0.05,0.1,0.15,0.2,0.25].forEach(x=>gr+=`<text x="${px(x)}" y="${py(0)+16}" font-size="11" text-anchor="middle" fill="currentColor">${fr(x*100)}</text>`);
  [0,1,2,3,4,5].forEach(y=>gr+=`<text x="${px(0)-6}" y="${py(y)+4}" font-size="11" text-anchor="end" fill="currentColor">${y}</text>`);
  const xe=Math.min(dmax,Tmax/k);gr+=`<line x1="${px(0)}" y1="${py(0)}" x2="${px(xe)}" y2="${py(k*xe)}" stroke="var(--blueInk)" stroke-width="2.5"/>`;
  if(dl<=dmax)gr+=`<circle cx="${px(dl)}" cy="${py(T)}" r="6" fill="var(--blueInk)"/>`;
  gr+=`<text x="${px(dmax)}" y="${py(0)-6}" font-size="12" text-anchor="end" fill="currentColor">Δℓ (cm)</text><text x="${px(0)+6}" y="${py(Tmax)+4}" font-size="12" fill="currentColor">T (N)</text>`;
  s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.style.height=H+'px';
  s.innerHTML=`<line x1="30" y1="${y0}" x2="110" y2="${y0}" stroke="currentColor" stroke-width="3"/><path d="${p}" fill="none" stroke="currentColor" stroke-width="1.8"/>
   <line x1="20" y1="${y0+L0}" x2="120" y2="${y0+L0}" stroke="var(--muted)" stroke-dasharray="4 4"/><text x="122" y="${y0+L0+4}" font-size="11" fill="currentColor">ℓ₀</text>
   ${m>0?`<rect x="${x0-bw/2}" y="${y0+L}" width="${bw}" height="${bw}" rx="3" fill="var(--blueInk)"/>`:''}${gr}`;
  $('xbKv').textContent=fr(k);$('xbMv').textContent=fr(+sM.value);$('xbL').textContent=fr(dl*100,1)+' cm';$('xbT').textContent=fr(T,2)+' N'};
 [sK,sM].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// TC : enregistrement
{const s=$('xcsim'),sT=$('xcT'),sV=$('xcV'),sI=$('xcI'),tau=0.06;
 const go=()=>{const ty=sT.value,v0=+sV.value,a=ty==='u'?0:ty==='a'?4:-Math.min(4,v0/(10*tau)*0.95),i0=+sI.value;
  const x=k=>{const t=k*tau;return v0*t+a*t*t/2},W=s.clientWidth||600,H=170,X=x(9)||1,px=d=>30+d/X*(W-60);
  let g=`<line x1="20" x2="${W-20}" y1="90" y2="90" stroke="var(--line)"/>`;
  for(let k=0;k<=9;k++){const c=k===i0?'var(--blueInk)':(k===i0-1||k===i0+1)?'#c0563b':'currentColor';g+=`<circle cx="${px(x(k))}" cy="90" r="${k===i0?6:4}" fill="${c}"/><text x="${px(x(k))}" y="${k%2?118:72}" font-size="11" text-anchor="middle" fill="currentColor">M${k}</text>`}
  const vi=(x(i0+1)-x(i0-1))/(2*tau);
  g+=`<defs><marker id="xcm" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="var(--blueInk)"/></marker></defs><line x1="${px(x(i0))}" y1="140" x2="${px(x(i0))+Math.max(2,vi*40)}" y2="140" stroke="var(--blueInk)" stroke-width="3" marker-end="url(#xcm)"/><text x="${px(x(i0))}" y="160" font-size="12" fill="currentColor">v${i0}</text>`;
  s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.style.height=H+'px';s.innerHTML=g;
  $('xcVv').textContent=fr(v0,1);$('xcIv').textContent=i0;$('xcVi').textContent=fr(vi,2)+' m/s';$('xcX').textContent=fr(x(i0)*100,1)+' cm'};
 [sT,sV,sI].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// TC : centre d'inertie
{const s=$('xdsim'),sA=$('xdA'),sB=$('xdB'),sL=$('xdL');
 const go=()=>{const m1=+sA.value,m2=+sB.value,L=+sL.value,xg=m2*L/(m1+m2),W=s.clientWidth||600,H=160,sc=(W-120)/60,x1=60,x2=60+L*sc,y=80,r=m=>8+Math.cbrt(m)*2.2;
  s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.style.height=H+'px';
  s.innerHTML=`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="currentColor" stroke-width="3"/>
   <circle cx="${x1}" cy="${y}" r="${r(m1)}" fill="#8799a7"/><circle cx="${x2}" cy="${y}" r="${r(m2)}" fill="#8799a7"/>
   <text x="${x1}" y="${y+r(m1)+16}" font-size="12" text-anchor="middle" fill="currentColor">G₁</text><text x="${x2}" y="${y+r(m2)+16}" font-size="12" text-anchor="middle" fill="currentColor">G₂</text>
   <line x1="${x1+xg*sc}" y1="${y-34}" x2="${x1+xg*sc}" y2="${y+34}" stroke="var(--blueInk)" stroke-dasharray="4 3"/><circle cx="${x1+xg*sc}" cy="${y}" r="6" fill="var(--blueInk)"/><text x="${x1+xg*sc}" y="${y-40}" font-size="14" font-weight="700" text-anchor="middle" fill="var(--blueInk)">G</text>`;
  $('xdAv').textContent=fr(m1);$('xdBv').textContent=fr(m2);$('xdLv').textContent=fr(L);$('xdG1').textContent=fr(xg,1)+' cm';$('xdG2').textContent=fr(L-xg,1)+' cm'};
 [sA,sB,sL].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// TC : flottaison
{const s=$('xesim'),sC=$('xeC'),sF=$('xeF');
 const go=()=>{const rc=+sC.value,rf=+sF.value,f=rc/rf,W=s.clientWidth||600,H=260,wl=90,bottom=240,a=90,cx=W/2;
  const fi=Math.min(1,f),top=f>=1?bottom-a:wl-a*(1-fi);
  const col=rf>10000?'#b8c0c8':rf===800?'#e9d9a6':'#cfe0ee';
  const Pl=50,Fa=f>=1?Pl/f:Pl;
  s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.style.height=H+'px';
  s.innerHTML=`<defs><marker id="xem1" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#8799a7"/></marker><marker id="xem2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="var(--blueInk)"/></marker></defs>
   <rect x="${cx-170}" y="${wl}" width="340" height="${bottom-wl}" fill="${col}"/><line x1="${cx-170}" y1="${wl}" x2="${cx+170}" y2="${wl}" stroke="var(--blueInk)" opacity=".5"/>
   <path d="M${cx-170} 20 V${bottom} H${cx+170} V20" fill="none" stroke="currentColor" stroke-width="2"/>
   <rect x="${cx-a/2}" y="${top}" width="${a}" height="${a}" fill="#a07a4f" stroke="currentColor"/>
   <line x1="${cx-14}" y1="${top+a/2}" x2="${cx-14}" y2="${top+a/2+Pl}" stroke="#8799a7" stroke-width="4" marker-end="url(#xem1)"/>
   <line x1="${cx+14}" y1="${top+a/2}" x2="${cx+14}" y2="${top+a/2-Fa}" stroke="var(--blueInk)" stroke-width="4" marker-end="url(#xem2)"/>`;
  $('xeCv').textContent=fr(rc);$('xeR').textContent=f>=1?'100 %':fr(100*f,1)+' %';$('xeE').textContent=f>1?'il coule':f===1?'entre deux eaux':'il flotte'};
 [sC,sF].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// TC : plan incliné, trois forces
{const s=$('xfsim'),sA=$('xfA'),sM=$('xfM');
 const go=()=>{const a=+sA.value*Math.PI/180,m=+sM.value,P=m*10,T=P*Math.sin(a),R=P*Math.cos(a),W=s.clientWidth||600,H=280;
  const ox=30,oy=250,Lp=Math.min(260,W*0.45),tx=ox+Lp*Math.cos(a),ty=oy-Lp*Math.sin(a);
  const bx=ox+0.55*Lp*Math.cos(a),by=oy-0.55*Lp*Math.sin(a),nx=-Math.sin(a),ny=-Math.cos(a),ux=Math.cos(a),uy=-Math.sin(a),k=60/Math.max(P,1)*1.6;
  const cx=bx+nx*16,cy=by+ny*16;
  const ar=(x1,y1,dx,dy,c,id)=>`<line x1="${x1}" y1="${y1}" x2="${x1+dx}" y2="${y1+dy}" stroke="${c}" stroke-width="3" marker-end="url(#${id})"/>`;
  const mk=(id,c)=>`<marker id="${id}" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="${c}"/></marker>`;
  const sc=Math.min(2.5,120/Math.max(P,1));const gx=W*0.62+30,gy=60;
  const p1=[gx,gy],p2=[gx,gy+P*sc],p3=[p2[0]+R*sc*nx,p2[1]+R*sc*ny];
  s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.style.height=H+'px';
  s.innerHTML=`<defs>${mk('xfm1','#8799a7')}${mk('xfm2','var(--blueInk)')}${mk('xfm3','#c0563b')}</defs>
   <path d="M${ox} ${oy} L${tx} ${ty} L${tx} ${oy} Z" fill="var(--soft)" stroke="currentColor"/>
   <line x1="${tx}" y1="${ty}" x2="${tx}" y2="${ty-40}" stroke="currentColor" stroke-width="3"/>
   <line x1="${cx}" y1="${cy}" x2="${tx-6}" y2="${ty-6+((cy-ty)*0)}" stroke="#c0563b" stroke-width="1" opacity=".5"/>
   <g transform="translate(${cx} ${cy}) rotate(${-a*180/Math.PI})"><rect x="-18" y="-16" width="36" height="32" rx="3" fill="#a07a4f" stroke="currentColor"/></g>
   ${ar(cx,cy,0,P*k*0.5,'#8799a7','xfm1')}${ar(cx,cy,nx*R*k*0.5,ny*R*k*0.5,'var(--blueInk)','xfm2')}${ar(cx,cy,ux*T*k*0.5,uy*T*k*0.5,'#c0563b','xfm3')}
   <text x="${ox+34}" y="${oy-6}" font-size="13" fill="currentColor">α</text>
   <text x="${gx-10}" y="${gy-14}" font-size="12" fill="currentColor">triangle des forces</text>
   ${ar(p1[0],p1[1],p2[0]-p1[0],p2[1]-p1[1],'#8799a7','xfm1')}${ar(p2[0],p2[1],p3[0]-p2[0],p3[1]-p2[1],'var(--blueInk)','xfm2')}${ar(p3[0],p3[1],p1[0]-p3[0],p1[1]-p3[1],'#c0563b','xfm3')}`;
  $('xfAv').textContent=fr(+sA.value)+'°';$('xfMv').textContent=fr(m,1);$('xfP').textContent=fr(P,1)+' N';$('xfT').textContent=fr(T,1)+' N';$('xfR').textContent=fr(R,1)+' N'};
 [sA,sM].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// TC : théorème des moments
{const s=$('xgsim'),sA=$('xgA'),sD=$('xgD'),sB=$('xgB'),sE=$('xgE');
 const go=()=>{const m1=+sA.value,d1=+sD.value,m2=+sB.value,d2=+sE.value,M1=m1/1000*10*d1/100,M2=-m2/1000*10*d2/100,S=M1+M2;
  const W=s.clientWidth||600,H=230,cx=W/2,cy=90,sc=Math.min(9,(W/2-40)/30),th=Math.max(-14,Math.min(14,-S*40))*Math.PI/180;
  const pt=d=>[cx+d*sc*Math.cos(th),cy+d*sc*Math.sin(th)],[ax,ay]=pt(-d1),[bx,by]=pt(d2),[l1,l2]=[pt(-30),pt(30)];
  const box=(x,y,m)=>{const w=10+Math.sqrt(m)*1.6;return `<line x1="${x}" y1="${y}" x2="${x}" y2="${y+30}" stroke="currentColor"/><rect x="${x-w/2}" y="${y+30}" width="${w}" height="${w}" fill="var(--blueInk)"/><text x="${x}" y="${y+30+w+14}" font-size="12" text-anchor="middle" fill="currentColor">${m} g</text>`};
  s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.style.height=H+'px';
  s.innerHTML=`<path d="M${cx} ${cy} L${cx-16} ${cy+40} L${cx+16} ${cy+40} Z" fill="var(--soft)" stroke="currentColor"/>
   <line x1="${l1[0]}" y1="${l1[1]}" x2="${l2[0]}" y2="${l2[1]}" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="4" fill="#fff" stroke="currentColor"/>
   ${box(ax,ay,m1)}${box(bx,by,m2)}<text x="${cx}" y="${H-8}" font-size="13" text-anchor="middle" fill="currentColor">${Math.abs(S)<1e-9?'équilibre':S>0?'la barre tourne vers la gauche':'la barre tourne vers la droite'}</text>`;
  $('xgAv').textContent=fr(m1);$('xgDv').textContent=fr(d1);$('xgBv').textContent=fr(m2);$('xgEv').textContent=fr(d2);
  $('xgM1').textContent=fr(M1,3)+' N·m';$('xgM2').textContent=fr(M2,3)+' N·m';$('xgS').textContent=fr(S,3)+' N·m'};
 [sA,sD,sB,sE].forEach(x=>x.addEventListener('input',go));watch(s,go)}

quiz('xa-quiz','xa-score','xa-reset','bf-qcm-xa',[["La force de gravitation entre deux corps est :", ["répulsive", "attractive", "nulle si les masses sont petites"], 1, "Toujours attractive."], ["Si la distance entre deux corps double, la force est :", ["divisée par 4", "divisée par 2", "doublée"], 0, "F varie en 1/d²."], ["L'unité de G est :", ["N·kg", "m/s²", "N·m²·kg⁻²"], 2, "G = F·d²/(m·m)."], ["Le poids d'un corps sur la Lune, comparé à la Terre, est :", ["identique", "environ 6 fois plus petit", "6 fois plus grand"], 1, "g ≈ 1,6 N/kg sur la Lune."], ["L'année-lumière est une unité de :", ["temps", "vitesse", "distance"], 2, "Environ 9,46 × 10¹⁵ m."]]);
quiz('xb-quiz','xb-score','xb-reset','bf-qcm-xb',[["La tension d'un ressort vaut :", ["k·ℓ", "k·|ℓ − ℓ₀|", "ℓ/k"], 1, "Proportionnelle à l'allongement."], ["Le poids est une action :", ["à distance", "de contact localisée", "de contact répartie"], 0, "Exercée par la Terre."], ["La poussée d'Archimède est dirigée :", ["vers le bas", "horizontalement", "vers le haut"], 2, "Verticale ascendante."], ["Sans frottement, la réaction d'un support est :", ["parallèle au support", "perpendiculaire au support", "nulle"], 1, "Seule R_N existe."], ["La force s'exprime en :", ["joules", "kilogrammes", "newtons"], 2, "Symbole N."]]);
quiz('xc-quiz','xc-score','xc-reset','bf-qcm-xc',[["Le mouvement d'un corps dépend :", ["de sa masse", "du référentiel choisi", "de sa couleur"], 1, "Relativité du mouvement."], ["Dans un mouvement rectiligne uniforme, les points d'un enregistrement sont :", ["alignés et équidistants", "alignés et de plus en plus espacés", "sur un cercle"], 0, "Vitesse constante."], ["36 km/h correspondent à :", ["36 m/s", "3,6 m/s", "10 m/s"], 2, "Diviser par 3,6."], ["La vitesse instantanée en Mᵢ se calcule sur la durée :", ["τ", "2τ", "τ/2"], 1, "Entre Mᵢ₋₁ et Mᵢ₊₁."], ["Le vecteur vitesse est :", ["perpendiculaire à la trajectoire", "toujours vertical", "tangent à la trajectoire"], 2, "Dans le sens du mouvement."]]);
quiz('xd-quiz','xd-score','xd-reset','bf-qcm-xd',[["Un système pseudo-isolé est soumis à des forces :", ["nulles", "qui se compensent", "toutes verticales"], 1, "Somme vectorielle nulle."], ["Le centre d'inertie d'un système pseudo-isolé a un mouvement :", ["rectiligne uniforme ou nul", "circulaire", "accéléré"], 0, "Principe d'inertie."], ["Pour deux masses, G est plus proche :", ["de la plus légère", "du milieu toujours", "de la plus lourde"], 2, "m₁·G₁G = m₂·GG₂."], ["Un corps en mouvement circulaire uniforme est :", ["pseudo-isolé", "soumis à des forces qui ne se compensent pas", "isolé"], 1, "La direction de la vitesse change."], ["Pour une sphère homogène, G est :", ["à la surface", "en bas", "au centre"], 2, "Centre de symétrie."]]);
quiz('xe-quiz','xe-score','xe-reset','bf-qcm-xe',[["À l'équilibre sous deux forces, celles-ci ont :", ["même sens", "même droite d'action, sens opposés, même intensité", "des droites parallèles distinctes"], 1, "F₁ + F₂ = 0 et même droite."], ["Un corps suspendu à un fil : le fil est :", ["vertical", "horizontal", "incliné à 45°"], 0, "T = −P."], ["Pour trouver G d'une plaque, on la suspend :", ["par son centre", "par un seul point", "par deux points successifs"], 2, "Intersection des verticales."], ["Un cube de 600 kg/m³ dans l'eau a une fraction immergée de :", ["40 %", "60 %", "100 %"], 1, "ρc/ρf."], ["Sur un plan incliné, un corps immobile subit :", ["aucune réaction", "une réaction perpendiculaire au plan", "des frottements"], 2, "Sinon il glisserait."]]);
quiz('xf-quiz','xf-score','xf-reset','bf-qcm-xf',[["À l'équilibre sous trois forces non parallèles, les droites d'action sont :", ["parallèles", "concourantes", "confondues"], 1, "Elles se coupent en un point."], ["La ligne polygonale des forces à l'équilibre est :", ["fermée", "ouverte", "une droite"], 0, "Somme nulle."], ["Sur un plan incliné sans frottement, la tension d'un fil parallèle au plan vaut :", ["P·cos α", "P", "P·sin α"], 2, "Projection sur le plan."], ["La réaction du plan incliné (sans frottement) vaut :", ["P·sin α", "P·cos α", "P·tan α"], 1, "Projection sur la normale."], ["Les trois forces à l'équilibre sont :", ["dans trois plans différents", "toujours verticales", "coplanaires"], 2, "Dans un même plan."]]);
quiz('xg-quiz','xg-score','xg-reset','bf-qcm-xg',[["Une force n'a aucun effet de rotation si sa droite d'action :", ["est perpendiculaire à l'axe", "rencontre l'axe", "est loin de l'axe"], 1, "Bras de levier nul."], ["Le moment d'une force s'exprime en :", ["N·m", "N/m", "J/s"], 0, "F × d."], ["À l'équilibre, la somme algébrique des moments est :", ["positive", "égale au poids", "nulle"], 2, "Théorème des moments."], ["Le moment d'un couple de forces vaut :", ["2F·d", "F·d, d distance entre les droites d'action", "F/d"], 1, "Indépendant de l'axe."], ["Le couple de torsion d'un fil vaut :", ["C/θ", "C·θ²", "−C·θ"], 2, "C : constante de torsion."]]);
// TC : loi des noeuds
{const s=$('xhsim'),sA=$('xhA'),sB=$('xhB'),sT=$('xhT');let ph=0,raf=0;
 const draw=()=>{const I1=+sA.value,I2=+sB.value,I3=I1+I2,W=s.clientWidth||600,H=220,nx=W/2,ny=110;
  const br=[[30,40,I1,1],[30,180,I2,1],[W-30,110,I3,-1]];let g='';
  br.forEach(([x,y,I,dir],k)=>{g+=`<line x1="${x}" y1="${y}" x2="${nx}" y2="${ny}" stroke="currentColor" stroke-width="${2+I/120}"/>`;
   const n=6;for(let j=0;j<n;j++){let t=((j/n)+(dir>0?-1:1)*ph*I/800)%1;if(t<0)t+=1;g+=`<circle cx="${x+(nx-x)*t}" cy="${y+(ny-y)*t}" r="3" fill="#8799a7"/>`}
   const mx=(x+nx)/2,my=(y+ny)/2;g+=`<text x="${mx}" y="${my-10}" font-size="13" text-anchor="middle" fill="var(--blueInk)" font-weight="700">I${k+1} = ${fr(I)} mA</text>`;
   const ax=x+(nx-x)*0.75,ay=y+(ny-y)*0.75,ang=Math.atan2((ny-y)*dir,(nx-x)*dir)*180/Math.PI;g+=`<path d="M-7 -6L5 0L-7 6Z" transform="translate(${dir>0?ax:x+(nx-x)*0.35} ${dir>0?ay:y+(ny-y)*0.35}) rotate(${ang})" fill="var(--blueInk)"/>`});
  g+=`<circle cx="${nx}" cy="${ny}" r="7" fill="var(--blueInk)"/><text x="${nx}" y="${ny+26}" font-size="13" text-anchor="middle" fill="currentColor">N</text>`;
  s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.style.height=H+'px';s.innerHTML=g};
 const go=()=>{const I3=(+sA.value+ +sB.value)/1000,T=+sT.value;$('xhAv').textContent=fr(+sA.value);$('xhBv').textContent=fr(+sB.value);$('xhTv').textContent=fr(T);
  $('xhC').textContent=fr(I3*1000)+' mA';$('xhQ').textContent=fr(I3*T,2)+' C';const N=I3*T/1.6e-19,e=Math.floor(Math.log10(N||1));$('xhN').textContent=N?fr(N/10**e,2)+' × 10'+String(e).split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join(''):'0';draw()};
 const tick=()=>{ph+=0.02;draw();raf=requestAnimationFrame(tick)};
 [sA,sB,sT].forEach(x=>x.addEventListener('input',go));watch(s,go);
 const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){if(!raf)raf=requestAnimationFrame(tick)}else{cancelAnimationFrame(raf);raf=0}});io.observe(s)}

// TC : oscilloscope
{const s=$('xisim'),sU=$('xiU'),sS=$('xiS');
 const go=()=>{const U=+sU.value,Sv=+sS.value,y=U/Sv,W=s.clientWidth||600,H=260,w=Math.min(W-40,400),h=w*0.6,x0=(W-w)/2,y0=10,dv=h/8,dx=w/10;let g=`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#0b1320" rx="6"/>`;
  for(let i=1;i<10;i++)g+=`<line x1="${x0+i*dx}" y1="${y0}" x2="${x0+i*dx}" y2="${y0+h}" stroke="#2b3d55"/>`;
  for(let i=1;i<8;i++)g+=`<line x1="${x0}" y1="${y0+i*dv}" x2="${x0+w}" y2="${y0+i*dv}" stroke="${i===4?'#56708f':'#2b3d55'}"/>`;
  const yc=y0+h/2-y*dv;if(Math.abs(y)<=4)g+=`<line x1="${x0}" y1="${yc}" x2="${x0+w}" y2="${yc}" stroke="#afc1d0" stroke-width="3"/>`;else g+=`<text x="${x0+w/2}" y="${y0+(y>0?18:h-8)}" font-size="13" text-anchor="middle" fill="#e98a6c">trace hors de l'écran</text>`;
  g+=`<text x="${x0+6}" y="${y0+h/2-4}" font-size="11" fill="#8799a7">0</text>`;
  s.setAttribute('viewBox',`0 0 ${W} ${h+20}`);s.style.height=(h+20)+'px';s.innerHTML=g;
  $('xiUv').textContent=fr(U,1)+' V';$('xiY').textContent=fr(y,2)+' div';$('xiL').textContent=Math.abs(y)<=4?fr(Sv,1)+' × '+fr(y,2)+' = '+fr(U,1)+' V':'impossible, change de sensibilité'};
 [sU,sS].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// TC : association de résistances
{const s=$('xjsim'),sA=$('xjA'),sB=$('xjB'),sU=$('xjU');
 const go=()=>{const R1=+sA.value,R2=+sB.value,U=+sU.value,Rs=R1+R2,Rp=R1*R2/(R1+R2),ym=Math.max(200,R1+500);
  plot(s,{x:[0,500],y:[0,ym],xt:[0,100,200,300,400,500],yt:ticks(0,ym,step(ym)),xl:'R₂ (Ω)',lines:[{f:r=>R1+r},{f:r=>r>0?R1*r/(R1+r):NaN,c:'#8799a7'},{f:()=>R1,c:'currentColor',w:1,d:'4 4'}],
   extra:(px,py)=>`<circle cx="${px(R2)}" cy="${py(Rs)}" r="6" fill="var(--blueInk)"/><circle cx="${px(R2)}" cy="${py(Rp)}" r="6" fill="#8799a7"/><text x="${px(0)+6}" y="${py(ym)+12}" font-size="12" fill="currentColor">R_eq (Ω)</text><text x="${px(500)-4}" y="${py(R1)-6}" font-size="11" text-anchor="end" fill="currentColor">R₁</text>`});
  $('xjAv').textContent=fr(R1);$('xjBv').textContent=fr(R2);$('xjUv').textContent=fr(U,1);$('xjS').textContent=fr(Rs)+' Ω';$('xjIs').textContent=fr(1000*U/Rs,1)+' mA';$('xjP').textContent=fr(Rp,1)+' Ω';$('xjIp').textContent=fr(1000*U/Rp,1)+' mA'};
 [sA,sB,sU].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// TC : caractéristiques de dipôles passifs
{const s=$('xksim'),sD=$('xkD'),sU=$('xkU');
 const F={r:u=>u/100*1000,l:u=>Math.sign(u)*60*Math.sqrt(Math.abs(u))*0.9,d:u=>u<0.6?0:(u-0.6)/2*1000,z:u=>u>=0.6?(u-0.6)/2*1000:u<=-5.6?(u+5.6)/2*1000:0};
 const go=()=>{const d=sD.value,U=+sU.value,f=F[d],I=Math.max(-200,Math.min(200,f(U)));
  plot(s,{x:[-8,8],y:[-200,200],xt:[-8,-6,-4,-2,0,2,4,6,8],yt:[-200,-100,0,100,200],xl:'U (V)',lines:[{f:u=>{const v=f(u);return Math.abs(v)>200?NaN:v},n:600}],
   extra:(px,py)=>`<line x1="${px(0)}" x2="${px(0)}" y1="${py(200)}" y2="${py(-200)}" stroke="currentColor" opacity=".6"/><circle cx="${px(U)}" cy="${py(I)}" r="6" fill="var(--blueInk)"/><text x="${px(0)+6}" y="${py(200)+12}" font-size="12" fill="currentColor">I (mA)</text>`});
  $('xkUv').textContent=fr(U,1)+' V';$('xkI').textContent=Math.abs(f(U))>200?'> 200 mA':fr(f(U),1)+' mA';
  $('xkE').textContent=(d==='d'||d==='z')?(Math.abs(f(U))<1e-9?'bloquée':U>0?'passante':'conduction Zener'):'conducteur'};
 [sD,sU].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// TC : point de fonctionnement
{const s=$('xlsim'),sE=$('xlE'),sr=$('xlr'),sR=$('xlR');
 const go=()=>{const E=+sE.value,r=+sr.value,R=+sR.value,I=E/(R+r),U=R*I,Im=Math.max(1,Math.min(E/r,I*2.2));
  plot(s,{x:[0,Im],y:[0,13],xt:ticks(0,Im,step(Im)),xd:Im<2?1:0,yt:[0,2,4,6,8,10,12],xl:'I (A)',lines:[{f:i=>E-r*i>=0?E-r*i:NaN},{f:i=>R*i<=13?R*i:NaN,c:'#8799a7'}],
   extra:(px,py)=>`<line x1="${px(I)}" x2="${px(I)}" y1="${py(U)}" y2="${py(0)}" stroke="var(--blueInk)" stroke-dasharray="4 3"/><line x1="${px(0)}" x2="${px(I)}" y1="${py(U)}" y2="${py(U)}" stroke="var(--blueInk)" stroke-dasharray="4 3"/><circle cx="${px(I)}" cy="${py(U)}" r="6" fill="var(--blueInk)"/><text x="${px(0)+6}" y="${py(13)+12}" font-size="12" fill="currentColor">U (V)</text>`});
  $('xlEv').textContent=fr(E,1);$('xlrv').textContent=fr(r,1);$('xlRv').textContent=fr(R,1);$('xlI').textContent=fr(I,3)+' A';$('xlU').textContent=fr(U,2)+' V';$('xlC').textContent=fr(E/r,2)+' A'};
 [sE,sr,sR].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// TC : transistor
{const s=$('xmsim'),sI=$('xmI'),sB=$('xmB'),sR=$('xmR'),E=9;
 const go=()=>{const IB=+sI.value,b=+sB.value,R=+sR.value,Isat=E/R*1000,IC=Math.min(b*IB/1000,Isat),ym=Math.max(20,Math.min(Isat*1.4,b*0.4*1.05));
  plot(s,{x:[0,400],y:[0,ym],xt:[0,100,200,300,400],yt:ticks(0,ym,step(ym)),xl:'I_B (µA)',lines:[{f:i=>b*i/1000,c:'#8799a7',d:'5 4',w:1.6},{f:i=>Math.min(b*i/1000,Isat)}],
   extra:(px,py)=>`<circle cx="${px(IB)}" cy="${py(IC)}" r="6" fill="var(--blueInk)"/><text x="${px(0)+6}" y="${py(ym)+12}" font-size="12" fill="currentColor">I_C (mA)</text>`});
  $('xmIv').textContent=fr(IB);$('xmBv').textContent=fr(b);$('xmRv').textContent=fr(R);$('xmC').textContent=fr(IC,1)+' mA';$('xmE').textContent=fr(IC+IB/1000,2)+' mA';$('xmS').textContent=IB===0?'bloqué':b*IB/1000>=Isat?'saturé':'amplification'};
 [sI,sB,sR].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// TC : amplificateur operationnel
{const s=$('xnsim'),sM=$('xnM'),sA=$('xnA'),sB=$('xnB'),sU=$('xnU'),Us=13.5;
 const go=()=>{const m=sM.value,R1=+sA.value,R2=+sB.value,Ue=+sU.value,A=m==='i'?-R2/R1:m==='n'?1+R2/R1:1,f=u=>Math.max(-Us,Math.min(Us,A*u)),S=f(Ue);
  [sA,sB].forEach(x=>x.disabled=m==='s');
  plot(s,{x:[-10,10],y:[-15,15],xt:[-10,-5,0,5,10],yt:[-15,-10,-5,0,5,10,15],xl:'U_e (V)',lines:[{f},{f:()=>Us,c:'#8799a7',w:1,d:'4 4'},{f:()=>-Us,c:'#8799a7',w:1,d:'4 4'}],
   extra:(px,py)=>`<line x1="${px(0)}" x2="${px(0)}" y1="${py(15)}" y2="${py(-15)}" stroke="currentColor" opacity=".6"/><circle cx="${px(Ue)}" cy="${py(S)}" r="6" fill="var(--blueInk)"/><text x="${px(0)+6}" y="${py(15)+12}" font-size="12" fill="currentColor">U_S (V)</text>`});
  $('xnAv').textContent=fr(R1);$('xnBv').textContent=fr(R2);$('xnUv').textContent=fr(Ue,1);$('xnG').textContent=fr(A,2);$('xnS').textContent=fr(S,2)+' V';$('xnR').textContent=Math.abs(A*Ue)>=Us?'saturé':'linéaire'};
 [sM,sA,sB,sU].forEach(x=>x.addEventListener('input',go));watch(s,go)}

quiz('xh-quiz','xh-score','xh-reset','bf-qcm-xh',[["Dans un métal, le courant est dû au déplacement :", ["des ions", "des électrons libres", "des protons"], 1, "Les ions circulent dans les solutions."], ["Le sens conventionnel du courant, hors du générateur, va :", ["de la borne + vers la borne −", "de la borne − vers la borne +", "dans les deux sens"], 0, "Les électrons vont en sens inverse."], ["L'ampèremètre se branche :", ["en dérivation", "entre les bornes du générateur seul", "en série"], 2, "Le courant doit le traverser."], ["Q = 6 C en 3 s donne I = :", ["18 A", "2 A", "0,5 A"], 1, "I = Q/Δt."], ["À un nœud, I₁ = 2 A et I₂ = 3 A arrivent ; I₃ repart avec :", ["1 A", "6 A", "5 A"], 2, "Loi des nœuds."]]);
quiz('xi-quiz','xi-score','xi-reset','bf-qcm-xi',[["U_AB est égale à :", ["V_B − V_A", "V_A − V_B", "V_A + V_B"], 1, "Différence de potentiel."], ["Le voltmètre se branche :", ["en dérivation", "en série", "à la place du générateur"], 0, "Entre les deux points."], ["Avec 2 V/div et une déviation de 3 divisions, U vaut :", ["1,5 V", "5 V", "6 V"], 2, "U = S_v × y."], ["Des dipôles en dérivation ont :", ["la même intensité", "la même tension", "la même résistance"], 1, "Entre les mêmes nœuds."], ["Dans une maille, la somme algébrique des tensions est :", ["égale à E", "maximale", "nulle"], 2, "Loi des mailles."]]);
quiz('xj-quiz','xj-score','xj-reset','bf-qcm-xj',[["En série, la résistance équivalente vaut :", ["R₁R₂/(R₁ + R₂)", "R₁ + R₂", "R₁ − R₂"], 1, "Les tensions s'additionnent."], ["Deux résistances de 100 Ω en dérivation équivalent à :", ["50 Ω", "200 Ω", "100 Ω"], 0, "R/2."], ["En dérivation, R_eq est :", ["plus grande que la plus grande", "égale à la moyenne", "plus petite que la plus petite"], 2, "Le courant a plus de chemins."], ["La conductance s'exprime en :", ["ohms", "siemens", "volts"], 1, "G = 1/R."], ["Un fil deux fois plus long a une résistance :", ["deux fois plus petite", "identique", "deux fois plus grande"], 2, "R = ρL/S."]]);
quiz('xk-quiz','xk-score','xk-reset','bf-qcm-xk',[["La caractéristique d'un conducteur ohmique est :", ["une courbe", "une droite passant par l'origine", "une droite horizontale"], 1, "U = RI."], ["La tension seuil d'une diode au silicium vaut environ :", ["0,6 V", "6 V", "0 V"], 0, "Entre 0,6 et 0,7 V."], ["La caractéristique d'une lampe est :", ["linéaire", "non symétrique", "symétrique et non linéaire"], 2, "Le filament chauffe."], ["Une diode Zener sert à :", ["amplifier un courant", "stabiliser une tension", "produire de la lumière"], 1, "Tension U_Z en inverse."], ["En sens bloqué, une diode ordinaire :", ["laisse passer un grand courant", "s'allume", "ne laisse passer aucun courant"], 2, "I = 0."]]);
quiz('xl-quiz','xl-score','xl-reset','bf-qcm-xl',[["La caractéristique d'une pile s'écrit :", ["U = E + rI", "U = E − rI", "U = rI"], 1, "Convention générateur."], ["La f.é.m. d'une pile est :", ["sa tension à vide", "sa tension en court-circuit", "son intensité maximale"], 0, "Quand I = 0."], ["La loi de Pouillet donne :", ["I = E/R", "I = (E − r)/R", "I = E/(R + r)"], 2, "Pour un circuit série simple."], ["Le point de fonctionnement est :", ["l'origine", "l'intersection des deux caractéristiques", "le point de court-circuit"], 1, "Même U et même I."], ["Deux piles identiques en série ont pour r_eq :", ["r/2", "r", "2r"], 2, "Les résistances internes s'additionnent."]]);
quiz('xm-quiz','xm-score','xm-reset','bf-qcm-xm',[["Le transistor NPN a pour bornes :", ["anode, cathode, grille", "base, collecteur, émetteur", "entrée, sortie, masse"], 1, "B, C, E."], ["La loi des nœuds donne :", ["I_E = I_B + I_C", "I_C = I_B + I_E", "I_B = I_C + I_E"], 0, "Le courant sort par l'émetteur."], ["En amplification, I_C vaut :", ["I_B/β", "β + I_B", "β·I_B"], 2, "Effet transistor."], ["Un transistor bloqué se comporte comme :", ["un interrupteur fermé", "un interrupteur ouvert", "une résistance nulle"], 1, "I_B = 0, I_C = 0."], ["À la saturation, I_C :", ["augmente plus vite", "s'annule", "n'augmente plus avec I_B"], 2, "Il est limité par le circuit du collecteur."]]);
quiz('xn-quiz','xn-score','xn-reset','bf-qcm-xn',[["En régime linéaire, pour l'AO idéal :", ["U_S = 0", "ε = 0", "i⁺ = U_S"], 1, "Entrées au même potentiel."], ["Les courants d'entrée d'un AO idéal sont :", ["nuls", "égaux à I_S", "très grands"], 0, "Impédance d'entrée infinie."], ["Le gain du montage inverseur est :", ["R₂/R₁", "1 + R₂/R₁", "−R₂/R₁"], 2, "Signe moins."], ["Le montage suiveur donne :", ["U_S = −U_e", "U_S = U_e", "U_S = 0"], 1, "Gain 1."], ["Saturé, l'AO donne en sortie :", ["0 V", "μ·ε", "±U_sat"], 2, "La sortie plafonne."]]);
// TC : masse volumique
{const s=$('yasim'),sX=$('yaX'),sV=$('yaV'),REF=[['éthanol',0.79],['cyclohexane',0.78],['huile',0.92],['eau',1.00],['glycérol',1.26]];
 const go=()=>{const r=+sX.value,V=+sV.value,m=r*V;
  plot(s,{x:[0,50],y:[0,65],xt:[0,10,20,30,40,50],yt:[0,10,20,30,40,50,60],xl:'V (mL)',lines:[...REF.map(x=>({f:v=>x[1]*v,c:'#8799a7',w:1.2,d:'4 3'})),{f:v=>v<=V?r*v:NaN}],
   extra:(px,py)=>REF.filter((x,i)=>i!==1).map(x=>`<text x="${px(50)-2}" y="${py(x[1]*50)-4}" font-size="11" text-anchor="end" fill="currentColor">${x[0]}</text>`).join('')+`<circle cx="${px(V)}" cy="${py(m)}" r="6" fill="var(--blueInk)"/><text x="${px(0)+6}" y="${py(65)+12}" font-size="12" fill="currentColor">m (g)</text>`});
  const best=REF.filter(x=>Math.abs(x[1]-r)<0.015).map(x=>x[0]);
  $('yaVv').textContent=fr(V);$('yaM').textContent=fr(m,2)+' g';$('yaR').textContent=fr(r,2)+' g/mL';$('yaI').textContent=best.length>1?best.join(' ou ')+' (autre test nécessaire)':best[0]};
 [sX,sV].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// TC : CCM
{const s=$('ybsim'),sT=$('ybT'),b=$('ybGo'),RA=0.35,RB=0.62;let raf=0;
 const go=()=>{const p=+sT.value/100,W=s.clientWidth||600,H=300,w=200,x0=(W-w)/2,yb=270,yd=245,Hmax=200,front=yd-Hmax*p;
  const spot=(x,R,c)=>`<ellipse cx="${x}" cy="${yd-Hmax*p*R}" rx="9" ry="${6+4*p}" fill="${c}" opacity="${0.35+0.6*Math.min(1,p*3)}"/>`;
  const X=[x0+45,x0+100,x0+155];
  s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.style.height=H+'px';
  s.innerHTML=`<rect x="${x0-30}" y="20" width="${w+60}" height="${H-25}" rx="8" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="${x0-29}" y="${yb-5}" width="${w+58}" height="${H-yb}" fill="#cfe0ee" opacity=".7"/>
   <rect x="${x0}" y="35" width="${w}" height="${yb-30}" fill="#fff" stroke="var(--line)"/>
   <rect x="${x0}" y="${front}" width="${w}" height="${yb+5-front}" fill="#dbe8f2" opacity=".6"/>
   <line x1="${x0}" x2="${x0+w}" y1="${yd}" y2="${yd}" stroke="currentColor" stroke-dasharray="3 3"/>
   ${p>0?`<line x1="${x0}" x2="${x0+w}" y1="${front}" y2="${front}" stroke="var(--blueInk)" stroke-width="1.5"/><text x="${x0+w+6}" y="${front+4}" font-size="11" fill="currentColor">front</text>`:''}
   ${spot(X[0],RA,'#c98b1e')}${spot(X[1],RB,'#7a4fa0')}${spot(X[2],RA,'#c98b1e')}${spot(X[2],RB,'#7a4fa0')}
   ${X.map((x,i)=>`<text x="${x}" y="${yd+18}" font-size="12" text-anchor="middle" fill="currentColor">${i+1}</text>`).join('')}`;
  const Hc=8*p;$('ybTv').textContent=fr(100*p);$('ybH').textContent=fr(Hc,1)+' cm';$('ybA').textContent=p>0?fr(RA,2):'—';$('ybB').textContent=p>0?fr(RB,2):'—'};
 const stop=()=>{cancelAnimationFrame(raf);raf=0;b.textContent='Lancer l\u2019élution';b.setAttribute('aria-pressed','false')};
 b.addEventListener('click',()=>{if(raf)return stop();if(+sT.value>=100)sT.value=0;b.textContent='Pause';b.setAttribute('aria-pressed','true');
  const t=()=>{sT.value=Math.min(100,+sT.value+0.4);go();if(+sT.value>=100)return stop();raf=requestAnimationFrame(t)};raf=requestAnimationFrame(t)});
 sT.addEventListener('input',go);watch(s,go)}

// TC : synthèse et température
{const s=$('ycsim'),sT=$('ycT'),sD=$('ycD'),nmax=0.10;
 const k=T=>0.004*Math.pow(2,(T-20)/10),n=(T,t)=>nmax*0.67*(1-Math.exp(-k(T)*t));
 const go=()=>{const T=+sT.value,t=+sD.value;
  plot(s,{x:[0,120],y:[0,0.1],xt:[0,20,40,60,80,100,120],yt:[0,0.02,0.04,0.06,0.08,0.1],yd:2,xl:'t (min)',lines:[{f:x=>n(20,x),c:'#8799a7'},{f:x=>n(T,x)},{f:()=>nmax*0.67,c:'currentColor',w:1,d:'4 4'}],
   extra:(px,py)=>`<circle cx="${px(t)}" cy="${py(n(T,t))}" r="6" fill="var(--blueInk)"/><text x="${px(0)+6}" y="${py(0.1)+12}" font-size="12" fill="currentColor">n (mol)</text><text x="${px(120)-4}" y="${py(0.067)-6}" font-size="11" text-anchor="end" fill="currentColor">état final (67 %)</text>`});
  $('ycTv').textContent=fr(T);$('ycDv').textContent=fr(t);$('ycN').textContent=fr(n(T,t),3)+' mol';$('ycR').textContent=fr(100*n(T,t)/nmax)+' %'};
 [sT,sD].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// TC : atome
{const s=$('ydsim'),sZ=$('ydZ'),sN=$('ydN'),sC=$('ydC');
 const EL=[['hydrogène','H'],['hélium','He'],['lithium','Li'],['béryllium','Be'],['bore','B'],['carbone','C'],['azote','N'],['oxygène','O'],['fluor','F'],['néon','Ne'],['sodium','Na'],['magnésium','Mg'],['aluminium','Al'],['silicium','Si'],['phosphore','P'],['soufre','S'],['chlore','Cl'],['argon','Ar']];
 const sup=n=>String(n).split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join(''),sub=n=>String(n).split('').map(c=>'₀₁₂₃₄₅₆₇₈₉'[c]).join('');
 const go=()=>{const Z=+sZ.value,N=+sN.value,q=+sC.value,ne=Math.max(0,Z-q),A=Z+N,W=s.clientWidth||600,H=280,cx=W/2,cy=H/2;
  const sh=[Math.min(ne,2),Math.min(Math.max(ne-2,0),8),Math.max(ne-10,0)],R=[52,86,120];
  let g=`<circle cx="${cx}" cy="${cy}" r="22" fill="var(--soft)" stroke="currentColor"/>`;
  for(let i=0;i<Z+N;i++){const a=i*2.4,r=3+Math.sqrt(i)*3;g+=`<circle cx="${cx+r*Math.cos(a)}" cy="${cy+r*Math.sin(a)}" r="4" fill="${i<Z?'#c0563b':'#8799a7'}"/>`}
  sh.forEach((n,k)=>{if(!n&&k>0&&!sh.slice(k).some(x=>x))return;g+=`<circle cx="${cx}" cy="${cy}" r="${R[k]}" fill="none" stroke="var(--line)" stroke-width="1.5"/><text x="${cx+R[k]*0.71+4}" y="${cy-R[k]*0.71}" font-size="12" fill="currentColor">${'KLM'[k]}</text>`;
   for(let j=0;j<n;j++){const a=-Math.PI/2+j*2*Math.PI/Math.max(n,1);g+=`<circle cx="${cx+R[k]*Math.cos(a)}" cy="${cy+R[k]*Math.sin(a)}" r="5" fill="var(--blueInk)"/>`}});
  g+=`<g font-size="12" fill="currentColor"><circle cx="20" cy="${H-46}" r="5" fill="#c0563b"/><text x="30" y="${H-42}">proton</text><circle cx="20" cy="${H-28}" r="5" fill="#8799a7"/><text x="30" y="${H-24}">neutron</text><circle cx="20" cy="${H-10}" r="5" fill="var(--blueInk)"/><text x="30" y="${H-6}">électron</text></g>`;
  s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.style.height=H+'px';s.innerHTML=g;
  const [nm,sy]=EL[Z-1];$('ydZv').textContent=Z;$('ydNv').textContent=N;$('ydCv').textContent=q>0?'+'+q:q;
  $('ydE').textContent=nm+(q?(q>0?' (ion positif)':' (ion négatif)'):'');$('ydS').textContent=sup(A)+sub(Z)+sy+(q?sup(Math.abs(q)>1?Math.abs(q):'')+(q>0?'⁺':'⁻'):'');
  $('ydK').textContent=sh.map((n,k)=>n?'('+'KLM'[k]+')'+sup(n):'').join('')||'aucun électron';$('ydM').textContent=fr(A*0.167,2)+' × 10⁻²⁶ kg'};
 [sZ,sN,sC].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// TC : Lewis et géométrie
{const s=$('yesim'),sM=$('yeM');
 const D={ch4:{e:8,l:4,n:0,g:'tétraédrique (109,5°)',lew:[['C',0,0],['H',0,-1],['H',0,1],['H',-1,0],['H',1,0]],b:[[0,1],[0,2],[0,3],[0,4]],np:[],geo:{c:'C',arms:[[0,-1,'H'],[-0.9,0.45,'H'],[0.9,0.45,'H'],[0.25,0.15,'H']],lone:[]}},
  nh3:{e:8,l:3,n:1,g:'pyramidale (107°)',lew:[['N',0,0],['H',-1,0],['H',1,0],['H',0,1]],b:[[0,1],[0,2],[0,3]],np:[[0,0,-1]],geo:{c:'N',arms:[[-0.9,0.5,'H'],[0.9,0.5,'H'],[0.2,0.75,'H']],lone:[[0,-1]]}},
  h2o:{e:8,l:2,n:2,g:'coudée (104,5°)',lew:[['O',0,0],['H',-1,0],['H',0,1]],b:[[0,1],[0,2]],np:[[0,0,-1],[0,1,0]],geo:{c:'O',arms:[[-0.8,0.6,'H'],[0.8,0.6,'H']],lone:[[-0.5,-0.85],[0.5,-0.85]]}},
  co2:{e:16,l:4,n:4,g:'linéaire (180°)',lew:[['C',0,0],['O',-1.2,0],['O',1.2,0]],b:[[0,1,2],[0,2,2]],np:[[1,-0.35,-0.75],[1,-0.35,0.75],[2,0.35,-0.75],[2,0.35,0.75]],geo:{c:'C',arms:[[-1,0,'O'],[1,0,'O']],lone:[]}},
  hcl:{e:8,l:1,n:3,g:'linéaire (diatomique)',lew:[['Cl',0,0],['H',-1.2,0]],b:[[0,1]],np:[[0,0,-1],[0,0,1],[0,1,0]],geo:{c:'Cl',arms:[[-1,0,'H']],lone:[]}},
  c2h4:{e:12,l:5,n:0,g:'plane (120°)',lew:[['C',-0.6,0],['C',0.6,0],['H',-1.4,-0.8],['H',-1.4,0.8],['H',1.4,-0.8],['H',1.4,0.8]],b:[[0,1,2],[0,2],[0,3],[1,4],[1,5]],np:[],geo:{c:'C=C',arms:[[-0.9,-0.6,'H'],[-0.9,0.6,'H'],[0.9,-0.6,'H'],[0.9,0.6,'H']],lone:[]}}};
 const go=()=>{const d=D[sM.value],W=s.clientWidth||600,H=240,u=48,lx=W*0.27,ly=H/2,gx=W*0.72;let g='';
  const P=([,x,y])=>[lx+x*u,ly+y*u];
  d.b.forEach(([i,j,o])=>{const[a,b]=P(d.lew[i]),[c,e]=P(d.lew[j]),dx=c-a,dy=e-b,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,nx=-uy*3.5,ny=ux*3.5;const k=o===2?[-1,1]:[0];
   k.forEach(t=>g+=`<line x1="${a+ux*13+nx*t}" y1="${b+uy*13+ny*t}" x2="${c-ux*13+nx*t}" y2="${e-uy*13+ny*t}" stroke="currentColor" stroke-width="2.2"/>`)});
  d.lew.forEach(a=>{const[x,y]=P(a);g+=`<text x="${x}" y="${y+6}" font-size="18" font-weight="700" text-anchor="middle" fill="var(--blueInk)">${a[0]}</text>`});
  d.np.forEach(([i,dx,dy])=>{const[x,y]=P(d.lew[i]);const cx=x+dx*20,cy=y+dy*20;const h=dx===0;g+=`<line x1="${cx-(h?8:0)}" y1="${cy-(h?0:8)}" x2="${cx+(h?8:0)}" y2="${cy+(h?0:8)}" stroke="#8799a7" stroke-width="2.4"/>`});
  const G=d.geo,R=70;g+=`<line x1="${W/2}" y1="20" x2="${W/2}" y2="${H-20}" stroke="var(--line)"/>`;
  G.lone.forEach(([x,y])=>g+=`<ellipse cx="${gx+x*R*0.55}" cy="${ly+y*R*0.55}" rx="13" ry="20" transform="rotate(${Math.atan2(y,x)*180/Math.PI+90} ${gx+x*R*0.55} ${ly+y*R*0.55})" fill="#8799a7" opacity=".35"/>`);
  G.arms.forEach(([x,y,t])=>g+=`<line x1="${gx}" y1="${ly}" x2="${gx+x*R}" y2="${ly+y*R}" stroke="currentColor" stroke-width="3"/><circle cx="${gx+x*R}" cy="${ly+y*R}" r="13" fill="var(--soft)" stroke="currentColor"/><text x="${gx+x*R}" y="${ly+y*R+5}" font-size="13" text-anchor="middle" fill="currentColor">${t}</text>`);
  g+=`<circle cx="${gx}" cy="${ly}" r="${G.c.length>2?24:17}" fill="var(--blueInk)"/><text x="${gx}" y="${ly+5}" font-size="14" font-weight="700" text-anchor="middle" fill="#fff">${G.c}</text><text x="${lx}" y="${H-6}" font-size="12" text-anchor="middle" fill="currentColor">Lewis</text><text x="${gx}" y="${H-6}" font-size="12" text-anchor="middle" fill="currentColor">géométrie</text>`;
  s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.style.height=H+'px';s.innerHTML=g;
  $('yeE').textContent=d.e;$('yeL').textContent=d.l;$('yeN').textContent=d.n;$('yeG').textContent=d.g};
 sM.addEventListener('input',go);watch(s,go)}

// TC : classification
{const box=$('yfsim'),SY=['H','He','Li','Be','B','C','N','O','F','Ne','Na','Mg','Al','Si','P','S','Cl','Ar'],NM=['hydrogène','hélium','lithium','béryllium','bore','carbone','azote','oxygène','fluor','néon','sodium','magnésium','aluminium','silicium','phosphore','soufre','chlore','argon'];
 const pos=Z=>Z===1?[1,1]:Z===2?[1,8]:Z<=10?[2,Z-2]:[3,Z-10];
 const fam=c=>({1:'alcalins',2:'alcalino-terreux',7:'halogènes',8:'gaz rares'})[c]||'';
 const sup=n=>String(n).split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
 let h='';for(let Z=1;Z<=18;Z++){const[p,c]=pos(Z);const f=Z===1?'':fam(c);h+=`<button type="button" data-z="${Z}" class="${f?'f-'+c:''}" style="grid-row:${p};grid-column:${c}"><small>${Z}</small><b>${SY[Z-1]}</b></button>`}
 box.innerHTML=h;
 const show=Z=>{const[p,c]=pos(Z),n=[Math.min(Z,2),Math.min(Math.max(Z-2,0),8),Math.max(Z-10,0)],ve=n[p-1],f=Z===1?'(non classé, colonne 1)':fam(c)||'—';
  box.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.z===Z?'true':'false'));
  let io;if(c===8)io='aucun (stable)';else if(Z<=4)io=Z===1?'H⁺ ou 1 liaison':'ion '+SY[Z-1]+(ve>1?sup(ve):'')+'⁺';else if(ve<=3)io='ion '+SY[Z-1]+(ve>1?sup(ve):'')+'⁺';else if(ve>=5)io='ion '+SY[Z-1]+(8-ve>1?sup(8-ve):'')+'⁻ ou '+(8-ve)+' liaison'+(8-ve>1?'s':'');else io='4 liaisons covalentes';
  $('yfE').textContent=NM[Z-1]+' ('+SY[Z-1]+')';$('yfZ').textContent=Z;$('yfK').textContent=n.map((x,k)=>x?'('+'KLM'[k]+')'+sup(x):'').join('');$('yfP').textContent=p+' · '+c;$('yfF').textContent=f;$('yfI').textContent=io};
 box.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(+b.dataset.z)});show(11)}

// TC : la mole
{const s=$('ygsim'),sS=$('ygS'),sM=$('ygM');
 const go=()=>{const[Ms,nm]=sS.value.split('|'),M=+Ms,m=+sM.value,n=m/M,N=n*6.02e23,e=Math.floor(Math.log10(N)),ym=6;
  plot(s,{x:[0,100],y:[0,ym],xt:[0,20,40,60,80,100],yt:[0,1,2,3,4,5,6],xl:'m (g)',lines:[{f:x=>x/M<=ym?x/M:NaN}],
   extra:(px,py)=>`<circle cx="${px(m)}" cy="${py(Math.min(n,ym))}" r="6" fill="var(--blueInk)"/><text x="${px(0)+6}" y="${py(ym)+12}" font-size="12" fill="currentColor">n (mol)</text>`});
  $('ygMv').textContent=fr(m);$('ygMM').textContent=fr(M,1)+' g/mol';$('ygN').textContent=fr(n,3)+' mol';$('ygE').textContent=fr(N/10**e,2)+' × 10'+String(e).split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')};
 [sS,sM].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// TC : dilution
{const s=$('yhsim'),sC=$('yhC'),sP=$('yhP'),sF=$('yhF');
 const col=c=>{const a=Math.min(1,c/200);return `rgba(122,47,140,${0.08+0.85*a})`};
 const go=()=>{const C0=+sC.value,V0=+sP.value,V1=+sF.value,C1=C0*V0/V1,W=s.clientWidth||600,H=240,a=W*0.25,b=W*0.72;
  const flask=(x,c,lab)=>`<path d="M${x-10} 30 V100 L${x-55} 200 Q${x-60} 222 ${x-38} 222 H${x+38} Q${x+60} 222 ${x+55} 200 L${x+10} 100 V30" fill="none" stroke="currentColor" stroke-width="2"/><path d="M${x-10} 60 V100 L${x-55} 200 Q${x-60} 222 ${x-38} 222 H${x+38} Q${x+60} 222 ${x+55} 200 L${x+10} 100 V60 Z" fill="${col(c)}"/><line x1="${x-14}" x2="${x+14}" y1="60" y2="60" stroke="currentColor"/><text x="${x}" y="${H-2}" font-size="12" text-anchor="middle" fill="currentColor">${lab}</text>`;
  s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.style.height=H+'px';
  s.innerHTML=flask(a,C0,'solution mère')+flask(b,C1,'solution fille')+`<path d="M${a+70} 120 C ${(a+b)/2} 60, ${(a+b)/2} 60, ${b-70} 120" fill="none" stroke="var(--blueInk)" stroke-width="2" stroke-dasharray="5 4"/><text x="${(a+b)/2}" y="70" font-size="12" text-anchor="middle" fill="currentColor">V₀ = ${V0} mL, puis eau jusqu'à ${V1} mL</text>`;
  $('yhCv').textContent=fr(C0);$('yhR').textContent=fr(C1,2)+' mmol/L';$('yhD').textContent=fr(V1/V0,1);$('yhN').textContent=fr(C0*V0/1000,3)+' mmol'};
 [sC,sP,sF].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// TC : avancement propane
{const s=$('yisim'),sA=$('yiA'),sB=$('yiB'),sX=$('yiX');
 const go=()=>{const a=+sA.value,b=+sB.value,xm=Math.min(a,b/5),x=Math.min(+sX.value,xm),ym=Math.max(b,4*xm)*1.08;
  sX.max=xm.toFixed(2);
  plot(s,{x:[0,xm],y:[0,ym],xt:ticks(0,xm,step(xm)),xd:2,yt:ticks(0,ym,step(ym)),yd:1,xl:'x (mol)',lines:[{f:t=>a-t},{f:t=>b-5*t,c:'#8799a7'},{f:t=>3*t,c:'#c0563b'},{f:t=>4*t,c:'#5f9e8f'}],
   extra:(px,py)=>`<line x1="${px(x)}" x2="${px(x)}" y1="${py(ym)}" y2="${py(0)}" stroke="var(--blueInk)" stroke-dasharray="4 3"/><text x="${px(0)+6}" y="${py(ym)+12}" font-size="12" fill="currentColor">n (mol)</text>`});
  const lim=Math.abs(a-b/5)<1e-9?'mélange stœchiométrique':a<b/5?'C₃H₈':'O₂';
  $('yiAv').textContent=fr(a,2);$('yiBv').textContent=fr(b,1);$('yiXv').textContent=fr(x,2);$('yiM').textContent=fr(xm,3)+' mol';$('yiL').textContent=lim;
  $('yiF').textContent=`C₃H₈ ${fr(a-xm,2)} ; O₂ ${fr(b-5*xm,2)} ; CO₂ ${fr(3*xm,2)} ; H₂O ${fr(4*xm,2)} mol`};
 [sA,sB,sX].forEach(x=>x.addEventListener('input',go));watch(s,go)}

quiz('ya-quiz','ya-score','ya-reset','bf-qcm-ya',[["Une espèce artificielle :", ["est extraite d'une plante", "n'existe pas dans la nature", "est toujours un gaz"], 1, "Exemple : le nylon."], ["Un corps pur change d'état :", ["à température constante", "avec une température qui varie", "jamais"], 0, "Palier de température."], ["Un liquide de densité 0,8, non miscible à l'eau :", ["coule", "se dissout", "flotte sur l'eau"], 2, "d < 1."], ["Le sulfate de cuivre anhydre met en évidence :", ["le dioxyde de carbone", "l'eau", "le glucose"], 1, "Il devient bleu."], ["L'eau de chaux se trouble en présence de :", ["dioxygène", "dihydrogène", "dioxyde de carbone"], 2, "Test du CO₂."]]);
quiz('yb-quiz','yb-score','yb-reset','bf-qcm-yb',[["Un solvant extracteur doit être :", ["miscible à l'eau", "non miscible à l'eau", "plus dense que l'eau"], 1, "Pour former deux phases."], ["Dans l'ampoule à décanter, en haut se trouve la phase :", ["la moins dense", "la plus dense", "aqueuse toujours"], 0, "Selon les densités."], ["Le rapport frontal vaut :", ["H/h", "h × H", "h/H"], 2, "Distances depuis la ligne de dépôt."], ["Une espèce pure donne en CCM :", ["deux taches", "une seule tache", "aucune tache"], 1, "Une espèce, une tache."], ["L'hydrodistillation permet d'obtenir :", ["du sel", "un métal", "une huile essentielle"], 2, "Entraînement à la vapeur."]]);
quiz('yc-quiz','yc-score','yc-reset','bf-qcm-yc',[["Le chauffage à reflux permet de :", ["refroidir le mélange", "chauffer sans perte de matière", "filtrer le produit"], 1, "Le réfrigérant condense les vapeurs."], ["Élever la température :", ["accélère la transformation", "ralentit la transformation", "n'a aucun effet"], 0, "Facteur cinétique."], ["Le rendement vaut :", ["n max / n obtenue", "m réactifs / m produit", "n obtenue / n max"], 2, "Toujours ≤ 1."], ["Pour vérifier la pureté d'un solide, on mesure :", ["sa couleur seulement", "sa température de fusion", "son volume"], 1, "Banc Kofler."], ["Une espèce synthétique identique à l'espèce naturelle :", ["est moins efficace", "est toujours toxique", "a les mêmes propriétés"], 2, "Même molécule."]]);
quiz('yd-quiz','yd-score','yd-reset','bf-qcm-yd',[["Le numéro atomique Z est le nombre de :", ["neutrons", "protons", "nucléons"], 1, "Il caractérise l'élément."], ["Le nombre de neutrons vaut :", ["A − Z", "A + Z", "Z"], 0, "N = A − Z."], ["Des isotopes ont :", ["le même A, des Z différents", "le même nombre de neutrons", "le même Z, des A différents"], 2, "Même élément."], ["La masse de l'atome est concentrée :", ["dans les électrons", "dans le noyau", "uniformément"], 1, "Les électrons sont très légers."], ["La structure du sodium (Z = 11) est :", ["(K)²(L)⁹", "(K)¹(L)⁸(M)²", "(K)²(L)⁸(M)¹"], 2, "K puis L puis M."]]);
quiz('ye-quiz','ye-score','ye-reset','bf-qcm-ye',[["La règle de l'octet correspond à :", ["8 protons", "8 électrons sur la couche externe", "8 liaisons"], 1, "Comme les gaz rares."], ["Une liaison covalente est :", ["un doublet d'électrons mis en commun", "un échange de protons", "une force magnétique"], 0, "Deux électrons partagés."], ["L'oxygène établit :", ["4 liaisons", "1 liaison", "2 liaisons"], 2, "Il lui manque 2 électrons."], ["La molécule d'eau est :", ["linéaire", "coudée", "plane carrée"], 1, "Deux doublets non liants."], ["La molécule de méthane est :", ["plane", "linéaire", "tétraédrique"], 2, "Angles de 109,5°."]]);
quiz('yf-quiz','yf-score','yf-reset','bf-qcm-yf',[["Les éléments sont classés par :", ["masse croissante", "Z croissant", "ordre alphabétique"], 1, "Classification actuelle."], ["Les éléments d'une même colonne ont :", ["le même nombre d'électrons externes", "le même Z", "la même masse"], 0, "Propriétés analogues."], ["Les halogènes forment des ions :", ["X⁺", "X²⁺", "X⁻"], 2, "Ils gagnent un électron."], ["Les gaz rares sont :", ["très réactifs", "chimiquement inertes", "des métaux"], 1, "Couche externe saturée."], ["Un élément de la 3e période a :", ["3 électrons externes", "Z = 3", "3 couches occupées"], 2, "K, L, M."]]);
quiz('yg-quiz','yg-score','yg-reset','bf-qcm-yg',[["Une mole contient :", ["10²³ entités", "6,02 × 10²³ entités", "1 000 entités"], 1, "Constante d'Avogadro."], ["La masse molaire de H₂O vaut :", ["18 g/mol", "10 g/mol", "17 g/mol"], 0, "2 × 1 + 16."], ["n = m/M donne pour 36 g d'eau :", ["0,5 mol", "36 mol", "2 mol"], 2, "36/18."], ["Pour un gaz, n vaut :", ["V × V_m", "V/V_m", "M/V"], 1, "Volume molaire."], ["Un gaz de M = 44 g/mol par rapport à l'air est :", ["moins dense", "aussi dense", "plus dense"], 2, "d = 44/29 > 1."]]);
quiz('yh-quiz','yh-score','yh-reset','bf-qcm-yh',[["La concentration molaire vaut :", ["m/V", "n/V", "n × V"], 1, "En mol/L."], ["C_m et C sont liées par :", ["C_m = C × M", "C = C_m × M", "C_m = C/M"], 0, "g/L = mol/L × g/mol."], ["Lors d'une dilution, ce qui se conserve est :", ["la concentration", "le volume", "la quantité de soluté"], 2, "C₀V₀ = C₁V₁."], ["Pour diluer 10 fois avec une fiole de 100 mL, on prélève :", ["1 mL", "10 mL", "100 mL"], 1, "V₀ = V₁/F."], ["On prélève la solution mère avec :", ["un bécher", "une éprouvette approximative", "une pipette jaugée"], 2, "Verrerie précise."]]);
quiz('yi-quiz','yi-score','yi-reset','bf-qcm-yi',[["Une équation chimique doit respecter :", ["la conservation des molécules", "la conservation des éléments et des charges", "le même nombre de réactifs et de produits"], 1, "Coefficients stœchiométriques."], ["L'avancement s'exprime en :", ["mol", "g", "L"], 0, "Quantité de matière."], ["Le réactif limitant est :", ["le réactif en plus grande quantité", "toujours le dioxygène", "le premier réactif épuisé"], 2, "Il fixe x_max."], ["Pour 2A + B → C, avec n_A = 0,4 et n_B = 0,3 mol, x_max vaut :", ["0,3 mol", "0,2 mol", "0,4 mol"], 1, "min(0,4/2 ; 0,3)."], ["Un mélange stœchiométrique :", ["ne réagit pas", "laisse un excès de chaque réactif", "épuise tous les réactifs en même temps"], 2, "n_A/a = n_B/b."]]);

}
