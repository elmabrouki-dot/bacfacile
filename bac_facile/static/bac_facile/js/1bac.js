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
 ['Électricité','Champ électrostatique','sm','champ-electrostatique'],['Électricité','Énergie potentielle électrostatique','sm','energie-electrostatique'],
 ['Électricité','Transfert d\'énergie dans un circuit électrique','se sm','transfert-energie'],['Électricité','Comportement global d\'un circuit électrique','se sm','comportement-circuit'],
 ['Électromagnétisme','Champ magnétique','se sm','champ-magnetique'],['Électromagnétisme','Champ magnétique créé par un courant électrique','se sm','champ-courant'],['Électromagnétisme','Forces électromagnétiques : loi de Laplace','se sm','laplace'],
 ['Optique','Visibilité d\'un objet','se','visibilite'],['Optique','Images formées par un miroir plan','se','miroir-plan'],['Optique','Images formées par une lentille mince convergente','se','lentille'],['Optique','Quelques instruments optiques','se','instruments']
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
 '1':{P:P1,C:C1,f:[['all','Toutes les filières'],['se','Sciences expérimentales'],['sm','Sciences maths']],note:'1re année bac, tronc commun des filières sciences expérimentales et sciences mathématiques. Liste établie d\'après le programme officiel ; les chapitres marqués SM (électrostatique) sont propres aux sciences maths, ceux marqués SE (optique) aux sciences expérimentales. L\'ordre des chapitres est à vérifier avec ton professeur.'},
 '2':{P:P2,C:C2,f:[['all','Toutes les filières'],['pc','Sciences physiques (PC)'],['sm','Sciences maths (SM)']],note:'2e année bac. Liste établie d\'après les orientations pédagogiques du programme. L\'ordre des chapitres et la répartition PC / SM sont à vérifier avec ton professeur ; les chapitres marqués SM sont propres à la filière sciences maths.'}
};
let st={n:'2',f:'all'};try{st=Object.assign(st,JSON.parse(localStorage.getItem('bf-prog')||'{}'))}catch(e){}
st.n='1';
const list=(rows,f)=>{let part='',h='',n=0;rows.filter(r=>f==='all'||r[2].includes(f)).forEach(r=>{n++;if(r[0]!==part){if(part)h+='</ol>';part=r[0];h+=`<div class="part">${part}</div><ol class="ch">`}
 const sm=r[2]==='sm'?'<span class="sm">SM</span>':r[2]==='se'?'<span class="sm">SE</span>':'';h+=`<li><span>${r[3]?`<a href="#${r[3]}">${r[1]}</a>`:r[1]}${sm}</span><span class="st${r[3]?' on':''}">${r[3]?'Disponible':'Bientôt'}</span></li>`});return [h+(part?'</ol>':''),n]};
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

// 1re bac : rotation
{const s=$('uasim'),sN=$('uaN'),sR=$('uaR'),btn=$('uaPlay');let ang=0,raf=0,last=0;
 const go=()=>{const N=+sN.value,R=+sR.value,w=2*Math.PI*N/60,W=s.clientWidth||600,H=280,cx=W/2,cy=H/2,Rd=120,rm=R/20*Rd,rh=rm/2;
  s.setAttribute('viewBox',`0 0 ${W} ${H}`);
  const p=(r,a)=>[cx+r*Math.cos(a),cy-r*Math.sin(a)],[mx,my]=p(rm,ang),[hx,hy]=p(rh,ang);
  s.innerHTML=`<circle cx="${cx}" cy="${cy}" r="${Rd}" fill="var(--soft)" stroke="var(--line)" stroke-width="2"/>
   <line x1="${cx}" y1="${cy}" x2="${cx+Rd+20}" y2="${cy}" stroke="var(--muted)" stroke-dasharray="4 4"/><text x="${cx+Rd+22}" y="${cy+4}" font-size="12" fill="currentColor">référence</text>
   <circle cx="${cx}" cy="${cy}" r="${rm}" fill="none" stroke="var(--blueInk)" stroke-dasharray="3 5" opacity=".6"/>
   <path d="M${cx+30} ${cy} A30 30 0 ${((ang%(2*Math.PI))+2*Math.PI)%(2*Math.PI)>Math.PI?1:0} 0 ${cx+30*Math.cos(ang)} ${cy-30*Math.sin(ang)}" fill="none" stroke="currentColor"/>
   <text x="${cx+36}" y="${cy-10}" font-size="13" fill="currentColor">θ</text>
   <line x1="${cx}" y1="${cy}" x2="${mx}" y2="${my}" stroke="currentColor" stroke-width="1.5"/>
   <circle cx="${hx}" cy="${hy}" r="6" fill="#8799a7"/><circle cx="${mx}" cy="${my}" r="8" fill="var(--blueInk)"/><text x="${mx+10}" y="${my-8}" font-size="13" fill="currentColor">M</text>
   <circle cx="${cx}" cy="${cy}" r="4" fill="currentColor"/><text x="${cx-14}" y="${cy+18}" font-size="12" fill="currentColor">O</text>`;
  $('uaNv').textContent=fr(N);$('uaRv').textContent=fr(R);$('uaW').textContent=fr(w,2)+' rad/s';$('uaT').textContent=fr(60/N,2)+' s';$('uaF').textContent=fr(N/60,2)+' Hz';$('uaV').textContent=fr(R/100*w,2)+' m/s'};
 const stop=()=>{cancelAnimationFrame(raf);raf=0;btn.textContent='Lancer';btn.setAttribute('aria-pressed','false')};
 const tick=ts=>{if(last)ang+=(ts-last)/1000*2*Math.PI*(+sN.value)/60;last=ts;go();raf=requestAnimationFrame(tick)};
 btn.addEventListener('click',()=>{if(raf)return stop();last=0;btn.textContent='Pause';btn.setAttribute('aria-pressed','true');raf=requestAnimationFrame(tick)});
 addEventListener('hashchange',()=>raf&&stop());[sN,sR].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Travail d'une force
{const s=$('ubsim'),v=$('ubvec'),sF=$('ubF'),sA=$('ubA'),sD=$('ubD');
 const go=()=>{const F=+sF.value,a=+sA.value,D=+sD.value,W=F*D*Math.cos(a*Math.PI/180),ym=Math.max(10,F*D*1.1);
  plot(s,{x:[0,180],y:[-ym,ym],xt:[0,30,60,90,120,150,180],yt:ticks(-ym,ym,step(2*ym)),xl:'α (°)',lines:[{f:t=>F*D*Math.cos(t*Math.PI/180)},{f:()=>0,c:'var(--muted)',w:1}],
   extra:(px,py)=>`<circle cx="${px(a)}" cy="${py(W)}" r="6" fill="var(--blueInk)"/><text x="${px(0)+6}" y="${py(ym)+12}" font-size="12" fill="currentColor">W (J)</text>`});
  const VW=v.clientWidth||600,VH=140,x0=VW/2-60,y0=100,L=Math.min(110,F*1.1+10),ar=a*Math.PI/180;
  v.setAttribute('viewBox',`0 0 ${VW} ${VH}`);
  v.innerHTML=`<defs><marker id="ubm1" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#8799a7"/></marker><marker id="ubm2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="var(--blueInk)"/></marker></defs>
   <rect x="${x0-25}" y="${y0-20}" width="50" height="20" rx="4" fill="var(--soft)" stroke="var(--line)"/><line x1="20" x2="${VW-20}" y1="${y0}" y2="${y0}" stroke="var(--line)"/>
   <line x1="${x0}" y1="${y0+18}" x2="${x0+150}" y2="${y0+18}" stroke="#8799a7" stroke-width="3" marker-end="url(#ubm1)"/><text x="${x0+155}" y="${y0+22}" font-size="12" fill="currentColor">déplacement AB</text>
   <line x1="${x0}" y1="${y0-10}" x2="${x0+L*Math.cos(ar)}" y2="${y0-10-L*Math.sin(ar)}" stroke="var(--blueInk)" stroke-width="3" marker-end="url(#ubm2)"/><text x="${x0+L*Math.cos(ar)+6}" y="${y0-14-L*Math.sin(ar)}" font-size="13" fill="currentColor">F</text>`;
  $('ubFv').textContent=fr(F);$('ubAv').textContent=fr(a)+'°';$('ubDv').textContent=fr(D,1);$('ubW').textContent=fr(W,1)+' J';
  $('ubN').textContent=Math.abs(a-90)<0.5?'nul':a<90?'moteur':'résistant'};
 [sF,sA,sD].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Distance de freinage
{const s=$('ucsim'),sV=$('ucV'),sM=$('ucM'),sF=$('ucF');
 const go=()=>{const V=+sV.value,m=+sM.value,f=+sF.value,d=k=>m*(k/3.6)**2/(2*f),ym=Math.max(50,(d(140)+140/3.6)*1.05);
  plot(s,{x:[0,140],y:[0,ym],xt:[0,20,40,60,80,100,120,140],yt:ticks(0,ym,step(ym)),xl:'v (km/h)',lines:[{f:d},{f:k=>k/3.6,c:'#8799a7',d:'6 4'}],
   extra:(px,py)=>`<circle cx="${px(V)}" cy="${py(d(V))}" r="6" fill="var(--blueInk)"/><text x="${px(0)+6}" y="${py(ym)+12}" font-size="12" fill="currentColor">d (m)</text>`});
  $('ucVv').textContent=fr(V);$('ucMv').textContent=fr(m);$('ucFv').textContent=fr(f);$('ucE').textContent=fr(0.5*m*(V/3.6)**2/1000,1)+' kJ';$('ucD').textContent=fr(d(V),1)+' m';$('ucT').textContent=fr(d(V)+V/3.6,1)+' m'};
 [sV,sM,sF].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Énergie mécanique
{const s=$('udsim'),sV=$('udV'),sH=$('udH'),sM=$('udM'),g=10;
 const go=()=>{const v0=+sV.value,h=+sH.value,m=+sM.value/1000,te=Math.max(0.05,(v0+Math.sqrt(v0*v0+2*g*h))/g),Em=0.5*m*v0*v0+m*g*h,tm=Math.max(1,Math.ceil(te*1.1));
  const z=t=>t>te?NaN:h+v0*t-g*t*t/2,v=t=>v0-g*t,ym=Math.max(1,Em*1.15);
  plot(s,{x:[0,tm],y:[0,ym],xt:ticks(0,tm,step(tm)),xd:1,yt:ticks(0,ym,step(ym)),yd:1,xl:'t (s)',lines:[{f:t=>t>te?NaN:0.5*m*v(t)**2,n:300},{f:t=>t>te?NaN:m*g*z(t),c:'#8799a7',n:300},{f:t=>t>te?NaN:Em,c:'currentColor',w:1.6,d:'5 4'}],
   extra:(px,py)=>`<text x="${px(0)+6}" y="${py(ym)+12}" font-size="12" fill="currentColor">E (J)</text>`});
  $('udVv').textContent=fr(v0,1);$('udHv').textContent=fr(h,1);$('udMv').textContent=fr(+sM.value);$('udE').textContent=fr(Em,2)+' J';$('udZ').textContent=fr(h+v0*v0/(2*g),2)+' m';$('udS').textContent=fr(Math.sqrt(v0*v0+2*g*h),2)+' m/s'};
 [sV,sH,sM].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Expérience de Joule
{const s=$('uesim'),sM=$('ueM'),sH=$('ueH'),sN=$('ueN'),sE=$('ueE');
 const go=()=>{const M=+sM.value,h=+sH.value,N=+sN.value,me=+sE.value,k=M*10*h/(me*4180),th=n=>20+k*n,ym=Math.max(21,th(50)+0.2);
  plot(s,{x:[0,50],y:[20,ym],xt:[0,10,20,30,40,50],yt:ticks(20,ym,step(ym-20)),yd:1,xl:'nombre de chutes',lines:[{f:th}],
   extra:(px,py)=>`<circle cx="${px(N)}" cy="${py(th(N))}" r="6" fill="var(--blueInk)"/><text x="${px(0)+6}" y="${py(ym)+12}" font-size="12" fill="currentColor">θ (°C)</text>`});
  $('ueMv').textContent=fr(M);$('ueHv').textContent=fr(h,1);$('ueNv').textContent=fr(N);$('ueEv').textContent=fr(me,1);$('ueW').textContent=fr(N*M*10*h)+' J';$('ueD').textContent=fr(k*N,2)+' °C';$('ueT').textContent=fr(th(N),2)+' °C'};
 [sM,sH,sN,sE].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Calorimètre
{const s=$('ufsim'),sM1=$('ufM1'),sT1=$('ufT1'),sM2=$('ufM2'),sT2=$('ufT2'),sMu=$('ufMu'),c=4.18;
 const go=()=>{const m1=+sM1.value,t1=+sT1.value,m2=+sM2.value,t2=+sT2.value,mu=+sMu.value,te=(m1*c*t1+(m2*c+mu)*t2)/(m1*c+m2*c+mu),tau=15;
  plot(s,{x:[0,120],y:[0,100],xt:[0,20,40,60,80,100,120],yt:[0,20,40,60,80,100],xl:'t (s)',lines:[{f:t=>te+(t1-te)*Math.exp(-t/tau)},{f:t=>te+(t2-te)*Math.exp(-t/tau),c:'#8799a7'},{f:()=>te,c:'currentColor',w:1,d:'4 4'}],
   extra:(px,py)=>`<text x="${px(120)-4}" y="${py(te)-6}" font-size="12" fill="currentColor" text-anchor="end">θe</text><text x="${px(0)+6}" y="${py(100)+12}" font-size="12" fill="currentColor">θ (°C)</text>`});
  $('ufM1v').textContent=fr(m1);$('ufT1v').textContent=fr(t1);$('ufM2v').textContent=fr(m2);$('ufT2v').textContent=fr(t2);$('ufMuv').textContent=fr(mu);$('ufE').textContent=fr(te,1)+' °C';$('ufQ').textContent=fr(m1*c*(t1-te))+' J'};
 [sM1,sT1,sM2,sT2,sMu].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Générateur et résistance
{const s=$('ugsim'),sE=$('ugE'),sr=$('ugR0'),sR=$('ugR');
 const go=()=>{const E=+sE.value,r=+sr.value,R=+sR.value,I=E/(R+r),P=x=>E*E*x/(x+r)**2,J=x=>r*E*E/(x+r)**2,ym=Math.max(1,E*E/(4*r)*1.15,J(0)>E*E/(4*r)*3?E*E/(4*r)*1.15:0);
  plot(s,{x:[0,30],y:[0,ym],xt:[0,5,10,15,20,25,30],yt:ticks(0,ym,step(ym)),yd:1,xl:'R (Ω)',lines:[{f:P},{f:x=>Math.min(J(x),ym*1.2),c:'#8799a7'}],
   extra:(px,py)=>`<line x1="${px(r)}" x2="${px(r)}" y1="${py(ym)}" y2="${py(0)}" stroke="var(--muted)" stroke-dasharray="3 3"/><text x="${px(r)+4}" y="${py(ym)+14}" font-size="12" fill="currentColor">R = r</text><circle cx="${px(R)}" cy="${py(P(R))}" r="6" fill="var(--blueInk)"/><text x="${px(0)+6}" y="${py(ym)+12}" font-size="12" fill="currentColor">P (W)</text>`});
  $('ugEv').textContent=fr(E,1);$('ugR0v').textContent=fr(r,1);$('ugRv').textContent=fr(R,1);$('ugI').textContent=fr(I,2)+' A';$('ugU').textContent=fr(R*I,2)+' V';$('ugP').textContent=fr(P(R),2)+' W';$('ugJ').textContent=fr(r*I*I,2)+' W';$('ugN').textContent=fr(100*R/(R+r),1)+' %'};
 [sE,sr,sR].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Point de fonctionnement
{const s=$('uhsim'),sE=$('uhE'),sr=$('uhR0'),sR=$('uhR');
 const go=()=>{const E=+sE.value,r=+sr.value,R=+sR.value,Ic=E/r,I=E/(R+r),U=R*I,xm=Ic*1.05,ym=E*1.15;
  plot(s,{x:[0,xm],y:[0,ym],xt:ticks(0,xm,step(xm)),xd:2,yt:ticks(0,ym,step(ym)),yd:1,xl:'I (A)',lines:[{f:i=>i>Ic?NaN:E-r*i},{f:i=>R*i>ym?NaN:R*i,c:'#8799a7'}],
   extra:(px,py)=>`<line x1="${px(I)}" x2="${px(I)}" y1="${py(U)}" y2="${py(0)}" stroke="var(--muted)" stroke-dasharray="3 3"/><line x1="${px(0)}" x2="${px(I)}" y1="${py(U)}" y2="${py(U)}" stroke="var(--muted)" stroke-dasharray="3 3"/><circle cx="${px(I)}" cy="${py(U)}" r="7" fill="var(--blueInk)"/><text x="${px(I)+8}" y="${py(U)-8}" font-size="12" fill="currentColor">P</text><text x="${px(0)+6}" y="${py(ym)+12}" font-size="12" fill="currentColor">U (V)</text>`});
  $('uhEv').textContent=fr(E,1);$('uhR0v').textContent=fr(r,1);$('uhRv').textContent=fr(R,1);$('uhI').textContent=fr(I,2)+' A';$('uhU').textContent=fr(U,2)+' V';$('uhC').textContent=fr(Ic,2)+' A'};
 [sE,sr,sR].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Boussole
{const s=$('uisim'),sB=$('uiB'),sA=$('uiA'),BH=2.5;
 const go=()=>{const b=+sB.value,a=+sA.value*Math.PI/180,W=s.clientWidth||600,H=300,cx=W/2,cy=H/2+10,k=100/7;
  const bx=b*Math.sin(a),by=b*Math.cos(a),rx=bx,ry=BH+by,R=Math.hypot(rx,ry),dev=Math.atan2(rx,ry);
  s.setAttribute('viewBox',`0 0 ${W} ${H}`);
  const arr=(x,y,c,id)=>`<line x1="${cx}" y1="${cy}" x2="${cx+x*k}" y2="${cy-y*k}" stroke="${c}" stroke-width="3" marker-end="url(#${id})"/>`;
  const mk=(id,c)=>`<marker id="${id}" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="${c}"/></marker>`;
  const nl=95,nx=Math.sin(dev)*nl,ny=Math.cos(dev)*nl;
  s.innerHTML=`<defs>${mk('uim1','#8799a7')}${mk('uim2','var(--blueInk)')}${mk('uim3','currentColor')}</defs>
   <circle cx="${cx}" cy="${cy}" r="${nl+12}" fill="var(--soft)" stroke="var(--line)" stroke-width="2"/>
   <text x="${cx}" y="${cy-nl-18}" font-size="13" fill="currentColor" text-anchor="middle">N</text><text x="${cx+nl+18}" y="${cy+4}" font-size="13" fill="currentColor">E</text>
   <path d="M${cx-6*Math.cos(dev)} ${cy-6*Math.sin(dev)} L${cx+nx} ${cy-ny} L${cx+6*Math.cos(dev)} ${cy+6*Math.sin(dev)} Z" fill="#c0392b" opacity=".85"/>
   <path d="M${cx-6*Math.cos(dev)} ${cy-6*Math.sin(dev)} L${cx-nx} ${cy+ny} L${cx+6*Math.cos(dev)} ${cy+6*Math.sin(dev)} Z" fill="#8799a7" opacity=".85"/>
   ${arr(0,BH,'#8799a7','uim1')}${b>0.05?arr(bx,by,'var(--blueInk)','uim2'):''}${arr(rx,ry,'currentColor','uim3')}<circle cx="${cx}" cy="${cy}" r="4" fill="currentColor"/>`;
  $('uiBv').textContent=fr(b,1);$('uiAv').textContent=fr(+sA.value)+'°';$('uiR').textContent=fr(R,2)+' × 10⁻⁵ T';$('uiD').textContent=fr(Math.abs(dev*180/Math.PI),1)+'°'};
 [sB,sA].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Champ créé par un courant
{const s=$('ujsim'),sI=$('ujI'),sD=$('ujD'),sN=$('ujN'),sL=$('ujL');let m='f';
 document.querySelectorAll('#uj-sim [data-s]').forEach(b=>b.addEventListener('click',()=>{m=b.dataset.s;document.querySelectorAll('#uj-sim [data-s]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('ujF').hidden=m!=='f';$('ujS').hidden=m!=='s';go()}));
 const go=()=>{const I=+sI.value;let Bt;
  if(m==='f'){const d=+sD.value,Bd=x=>0.2*I/(x/100),ym=Math.max(30,Bd(1)*1.05);Bt=Bd(d)/1e6;
   plot(s,{x:[0,20],y:[0,ym],xt:[0,5,10,15,20],yt:ticks(0,ym,step(ym)),xl:'d (cm)',lines:[{f:x=>x<0.3||Bd(x)>ym?NaN:Bd(x),n:400},{f:()=>25,c:'#8799a7',d:'6 4'}],
    extra:(px,py)=>(Bd(d)<=ym?`<circle cx="${px(d)}" cy="${py(Bd(d))}" r="6" fill="var(--blueInk)"/>`:'')+`<text x="${px(0)+6}" y="${py(ym)+12}" font-size="12" fill="currentColor">B (µT)</text>`})}
  else{const n=+sN.value/(+sL.value/100),Bi=i=>4*Math.PI*1e-7*n*i*1000,ym=Math.max(0.1,Bi(10)*1.05);Bt=Bi(I)/1000;
   plot(s,{x:[0,10],y:[0,ym],xt:[0,2,4,6,8,10],yt:ticks(0,ym,step(ym)),yd:ym<1?2:1,xl:'I (A)',lines:[{f:Bi}],
    extra:(px,py)=>`<circle cx="${px(I)}" cy="${py(Bi(I))}" r="6" fill="var(--blueInk)"/><text x="${px(0)+6}" y="${py(ym)+12}" font-size="12" fill="currentColor">B (mT)</text>`})}
  $('ujIv').textContent=fr(I,1);$('ujDv').textContent=fr(+sD.value,1);$('ujNv').textContent=fr(+sN.value);$('ujLv').textContent=fr(+sL.value);
  $('ujB').textContent=Bt>=1e-3?fr(Bt*1000,2)+' mT':fr(Bt*1e6,1)+' µT';$('ujC').textContent=Bt>0?(Bt/2.5e-5>=1?fr(Bt/2.5e-5,1)+' fois B_H':fr(Bt/2.5e-5,2)+' × B_H'):'—'};
 [sI,sD,sN,sL].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Loi de Laplace
{const s=$('uksim'),sI=$('ukI'),sL=$('ukL'),sB=$('ukB'),sA=$('ukA');
 const go=()=>{const I=+sI.value,L=+sL.value/100,Bv=+sB.value/1000,a=+sA.value,F=t=>I*L*Bv*Math.abs(Math.sin(t*Math.PI/180))*1000,ym=Math.max(1,I*L*Bv*1000*1.1);
  plot(s,{x:[0,180],y:[0,ym],xt:[0,30,60,90,120,150,180],yt:ticks(0,ym,step(ym)),yd:ym<10?1:0,xl:'α (°)',lines:[{f:F}],
   extra:(px,py)=>`<circle cx="${px(a)}" cy="${py(F(a))}" r="6" fill="var(--blueInk)"/><text x="${px(0)+6}" y="${py(ym)+12}" font-size="12" fill="currentColor">F (mN)</text>`});
  $('ukIv').textContent=fr(I,1);$('ukLv').textContent=fr(+sL.value);$('ukBv').textContent=fr(+sB.value);$('ukAv').textContent=fr(a)+'°';$('ukF').textContent=fr(F(a),1)+' mN';$('ukW').textContent=fr(F(a)*0.1,2)+' mJ'};
 [sI,sL,sB,sA].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Chambre noire
{const s=$('ulsim'),sA=$('ulA'),sD=$('ulD'),sP=$('ulP');
 const go=()=>{const AB=+sA.value,d=+sD.value,dp=+sP.value,img=AB*dp/100/d,W=s.clientWidth||600,H=260,ay=H/2;
  s.setAttribute('viewBox',`0 0 ${W} ${H}`);
  const xh=W*0.62,xo=Math.max(30,xh-(d/40)*(xh-40)),xs=xh+dp*(W-xh-30)/50,ho=AB*10,hi=ho*(xs-xh)/(xh-xo);
  s.innerHTML=`<line x1="10" x2="${W-10}" y1="${ay}" y2="${ay}" stroke="var(--line)" stroke-dasharray="4 4"/>
   <rect x="${xh}" y="${ay-90}" width="${xs-xh}" height="180" fill="var(--soft)" stroke="currentColor" stroke-width="2"/><rect x="${xh-2}" y="${ay-3}" width="4" height="6" fill="var(--bg)"/>
   <line x1="${xo}" y1="${ay}" x2="${xo}" y2="${ay-ho}" stroke="#8799a7" stroke-width="4"/><text x="${xo-8}" y="${ay-ho-6}" font-size="12" fill="currentColor">B</text><text x="${xo-8}" y="${ay+16}" font-size="12" fill="currentColor">A</text>
   <line x1="${xo}" y1="${ay-ho}" x2="${xs}" y2="${ay+hi}" stroke="currentColor" stroke-width="1"/><line x1="${xo}" y1="${ay}" x2="${xs}" y2="${ay}" stroke="currentColor" stroke-width="1"/>
   <line x1="${xs}" y1="${ay}" x2="${xs}" y2="${ay+hi}" stroke="var(--blueInk)" stroke-width="4"/><text x="${xs+6}" y="${ay+hi+4}" font-size="12" fill="currentColor">B'</text>
   <text x="${(xh+xs)/2}" y="${ay-98}" font-size="12" fill="currentColor" text-anchor="middle">écran</text><text x="${xh}" y="${ay+108}" font-size="12" fill="currentColor" text-anchor="middle">trou</text>`;
  $('ulAv').textContent=fr(AB,1);$('ulDv').textContent=fr(d,1);$('ulPv').textContent=fr(dp);$('ulI').textContent=fr(img*100,2)+' cm';$('ulR').textContent=fr(dp/100/d,4)};
 [sA,sD,sP].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Miroir plan
{const s=$('umsim'),sI=$('umI'),sB=$('umB');
 const go=()=>{const i=+sI.value*Math.PI/180,b=+sB.value*Math.PI/180,W=s.clientWidth||600,H=280,Ix=W/2,Iy=H-50,L=Math.min(W/2-20,200);
  s.setAttribute('viewBox',`0 0 ${W} ${H}`);
  const d=[Math.sin(i),-Math.cos(i)],n=[-Math.sin(b),Math.cos(b)],dn=d[0]*n[0]+d[1]*n[1],r=[d[0]-2*dn*n[0],d[1]-2*dn*n[1]],ie=Math.acos(Math.max(-1,Math.min(1,-dn)));
  const P=(x,y)=>`${Ix+x} ${Iy-y}`,ok=dn<0;
  let g=`<line x1="${Ix-L*Math.cos(b)}" y1="${Iy+L*Math.sin(b)}" x2="${Ix+L*Math.cos(b)}" y2="${Iy-L*Math.sin(b)}" stroke="currentColor" stroke-width="4"/>`;
  for(let k=-L;k<L;k+=14)g+=`<line x1="${Ix+k*Math.cos(b)}" y1="${Iy-k*Math.sin(b)}" x2="${Ix+k*Math.cos(b)+8*Math.sin(b)-6*Math.cos(b)}" y2="${Iy-k*Math.sin(b)+8*Math.cos(b)+6*Math.sin(b)}" stroke="var(--muted)"/>`;
  g+=`<line x1="${Ix}" y1="${Iy}" x2="${Ix+n[0]*180}" y2="${Iy-n[1]*180}" stroke="currentColor" stroke-dasharray="5 5"/><text x="${Ix+n[0]*185+4}" y="${Iy-n[1]*185}" font-size="12" fill="currentColor">normale</text>`;
  g+=`<defs><marker id="umm1" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#8799a7"/></marker><marker id="umm2" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="var(--blueInk)"/></marker></defs>`;
  g+=`<path d="M${P(-d[0]*L,-d[1]*L)} L${P(-d[0]*L/2,-d[1]*L/2)}" stroke="#8799a7" stroke-width="3" marker-end="url(#umm1)"/><line x1="${Ix-d[0]*L/2}" y1="${Iy+d[1]*L/2}" x2="${Ix}" y2="${Iy}" stroke="#8799a7" stroke-width="3"/>`;
  if(ok)g+=`<line x1="${Ix}" y1="${Iy}" x2="${Ix+r[0]*L/2}" y2="${Iy-r[1]*L/2}" stroke="var(--blueInk)" stroke-width="3" marker-end="url(#umm2)"/><line x1="${Ix+r[0]*L/2}" y1="${Iy-r[1]*L/2}" x2="${Ix+r[0]*L}" y2="${Iy-r[1]*L}" stroke="var(--blueInk)" stroke-width="3"/>`;
  g+=`<circle cx="${Ix}" cy="${Iy}" r="4" fill="currentColor"/><text x="${Ix+6}" y="${Iy+18}" font-size="12" fill="currentColor">I</text>`;
  s.innerHTML=g;
  $('umIv').textContent=fr(+sI.value)+'°';$('umBv').textContent=fr(+sB.value)+'°';$('umIe').textContent=ok?fr(ie*180/Math.PI,1)+'°':'—';$('umR').textContent=ok?fr(ie*180/Math.PI,1)+'°':'pas de réflexion';$('umD').textContent=fr(2*Math.abs(+sB.value))+'°'};
 [sI,sB].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Lentille convergente
{const s=$('unsim'),sD=$('unD'),sF=$('unF');
 const go=()=>{const dd=+sD.value,f=+sF.value,W=s.clientWidth||600,H=300,ox=W/2,ay=H/2,k=(W/2-20)/65,hv=22,h=3;
  s.setAttribute('viewBox',`0 0 ${W} ${H}`);
  const OA=-dd,inf=Math.abs(dd-f)<1e-6,OAp=inf?Infinity:1/(1/f+1/OA),g=inf?Infinity:OAp/OA,X=x=>ox+x*k,Y=y=>ay-y*hv;
  const by=h,real=!inf&&OAp>0;
  const line=(x1,y1,x2,y2,dash,c='currentColor')=>`<line x1="${X(x1)}" y1="${Y(y1)}" x2="${X(x2)}" y2="${Y(y2)}" stroke="${c}" stroke-width="1.4"${dash?' stroke-dasharray="5 4"':''}/>`;
  const xr=65,xl=-65;let r='';
  // rayon par O
  r+=line(-dd,by,xr,by+(xr+dd)*(-by/dd));
  if(!real&&!inf)r+=line(0,0,xl,-by/dd*xl,true);
  // rayon parallèle puis par F'
  r+=line(-dd,by,0,by)+line(0,by,xr,by-by/f*xr);
  if(!real&&!inf)r+=line(0,by,xl,by-by/f*xl,true);
  // rayon par F
  if(dd>f){const yl=by*(-f)/(dd-f);r+=line(-dd,by,0,yl)+line(0,yl,xr,yl)}
  let im='';if(!inf){const xi=OAp,yi=g*h;im=`<line x1="${X(xi)}" y1="${Y(0)}" x2="${X(xi)}" y2="${Y(yi)}" stroke="var(--blueInk)" stroke-width="4"${real?'':' stroke-dasharray="6 4"'}/><text x="${X(xi)+6}" y="${Y(yi)+(yi>0?-6:14)}" font-size="12" fill="currentColor">B'</text>`}
  s.innerHTML=`<defs><clipPath id="uncl"><rect x="0" y="0" width="${W}" height="${H}"/></clipPath></defs><g clip-path="url(#uncl)">
   <line x1="0" x2="${W}" y1="${ay}" y2="${ay}" stroke="var(--line)"/>
   <line x1="${ox}" y1="${ay-110}" x2="${ox}" y2="${ay+110}" stroke="currentColor" stroke-width="2.5"/><path d="M${ox-7} ${ay-100}L${ox} ${ay-112}L${ox+7} ${ay-100}M${ox-7} ${ay+100}L${ox} ${ay+112}L${ox+7} ${ay+100}" fill="none" stroke="currentColor" stroke-width="2"/>
   <circle cx="${X(f)}" cy="${ay}" r="3.5" fill="currentColor"/><text x="${X(f)-4}" y="${ay+18}" font-size="12" fill="currentColor">F'</text><circle cx="${X(-f)}" cy="${ay}" r="3.5" fill="currentColor"/><text x="${X(-f)-4}" y="${ay+18}" font-size="12" fill="currentColor">F</text><text x="${ox+5}" y="${ay+18}" font-size="12" fill="currentColor">O</text>
   ${r}<line x1="${X(-dd)}" y1="${Y(0)}" x2="${X(-dd)}" y2="${Y(h)}" stroke="#8799a7" stroke-width="4"/><text x="${X(-dd)-6}" y="${Y(h)-6}" font-size="12" fill="currentColor">B</text>${im}</g>`;
  $('unDv').textContent=fr(dd,1);$('unFv').textContent=fr(f,1);
  $('unA').textContent=inf?'infini':fr(OAp,1)+' cm';$('unG').textContent=inf?'—':fr(g,2);$('unN').textContent=inf?'image à l\'infini':real?'réelle, renversée'+(Math.abs(g)>1?', agrandie':', réduite'):'virtuelle, droite, agrandie'};
 [sD,sF].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Lunette afocale
{const s=$('uosim'),s1=$('uoF1'),s2=$('uoF2'),sT=$('uoT');
 const go=()=>{const f1=+s1.value,f2=+s2.value,th=+sT.value,G=f1/f2,W=s.clientWidth||600,H=280,ay=H/2,x1=90,sc=(W-180)/(f1+f2),xF=x1+f1*sc,x2=xF+f2*sc;
  s.setAttribute('viewBox',`0 0 ${W} ${H}`);
  const ph=(10+30*th)*Math.PI/180,td=Math.atan(Math.tan(ph)/G),yI=f1*sc*Math.tan(td),mo=-(yI)/(x2-xF);
  let g=`<line x1="10" x2="${W-10}" y1="${ay}" y2="${ay}" stroke="var(--line)"/>`;
  const lens=(x,h)=>`<line x1="${x}" y1="${ay-h}" x2="${x}" y2="${ay+h}" stroke="currentColor" stroke-width="2.5"/><path d="M${x-6} ${ay-h+10}L${x} ${ay-h}L${x+6} ${ay-h+10}M${x-6} ${ay+h-10}L${x} ${ay+h}L${x+6} ${ay+h-10}" fill="none" stroke="currentColor" stroke-width="2"/>`;
  g+=lens(x1,90)+lens(x2,60)+`<text x="${x1}" y="${ay+108}" font-size="12" fill="currentColor" text-anchor="middle">objectif</text><text x="${x2}" y="${ay+78}" font-size="12" fill="currentColor" text-anchor="middle">oculaire</text><circle cx="${xF}" cy="${ay}" r="3.5" fill="currentColor"/><text x="${xF}" y="${ay-8}" font-size="12" fill="currentColor" text-anchor="middle">F'₁ = F₂</text>`;
  [-30,0,30].forEach(h0=>{const yh=ay+h0,ys=yh-80*Math.tan(td),ye=yh+(ay+yI-yh)*(x2-x1)/(xF-x1);
   g+=`<line x1="${x1-80}" y1="${ys}" x2="${x1}" y2="${yh}" stroke="#8799a7" stroke-width="1.6"/><line x1="${x1}" y1="${yh}" x2="${x2}" y2="${ye}" stroke="#8799a7" stroke-width="1.2"/>`;
   if(Math.abs(ye-ay)<60)g+=`<line x1="${x2}" y1="${ye}" x2="${x2+80}" y2="${ye+80*mo}" stroke="var(--blueInk)" stroke-width="1.8"/>`});
  g+=`<circle cx="${xF}" cy="${ay+yI}" r="4" fill="var(--blueInk)"/>`;
  s.innerHTML=g;
  $('uoF1v').textContent=fr(f1);$('uoF2v').textContent=fr(f2,1);$('uoTv').textContent=fr(th,2)+'°';$('uoG').textContent=fr(G,1);
  const tp=Math.atan(G*Math.tan(th*Math.PI/180))*180/Math.PI;$('uoTp').textContent=fr(tp,1)+'°';$('uoL').textContent=fr(f1+f2,1)+' cm'};
 [s1,s2,sT].forEach(x=>x.addEventListener('input',go));watch(s,go)}

quiz('ua-quiz','ua-score','ua-reset','bf-qcm-ua',[["Tous les points d'un solide en rotation ont la même :", ["vitesse linéaire", "vitesse angulaire", "trajectoire"], 1, "v = Rω dépend de R."], ["La relation entre v et ω est :", ["v = Rω", "v = ω/R", "v = R/ω"], 0, "R en m, ω en rad/s."], ["3 000 tr/min correspondent à :", ["3 000 rad/s", "50 rad/s", "100π rad/s"], 2, "ω = 2π × 3000/60."], ["La période d'une rotation uniforme vaut :", ["ω/2π", "2π/ω", "2πω"], 1, "Durée d'un tour."], ["L'équation horaire d'une rotation uniforme est :", ["θ = ½ωt²", "θ = ω/t", "θ = ωt + θ₀"], 2, "θ est affine en t."]]);
quiz('ub-quiz','ub-score','ub-reset','bf-qcm-ub',[["Le travail d'une force constante vaut :", ["F·AB·sin α", "F·AB·cos α", "F/AB"], 1, "Produit scalaire."], ["Si α > 90°, le travail est :", ["résistant", "moteur", "nul"], 0, "cos α < 0."], ["Le travail du poids dépend :", ["du chemin suivi", "de la vitesse", "des altitudes de départ et d'arrivée"], 2, "W = mg(zA − zB)."], ["La puissance instantanée vaut :", ["F·d", "F·v·cos α", "W·Δt"], 1, "P = F·v."], ["Le travail d'un couple de moment M vaut :", ["M·ω", "M/Δθ", "M·Δθ"], 2, "Puissance : M·ω."]]);
quiz('uc-quiz','uc-score','uc-reset','bf-qcm-uc',[["L'énergie cinétique d'un solide en translation vaut :", ["mv²", "½mv²", "mgz"], 1, "En joules."], ["Si la vitesse double, Ec est multipliée par :", ["4", "2", "8"], 0, "Ec est proportionnelle à v²."], ["En rotation, Ec vaut :", ["½mω²", "Jω", "½Jω²"], 2, "J : moment d'inertie."], ["Le théorème de l'énergie cinétique s'écrit :", ["Ec = ΣF", "ΔEc = ΣW(F_ext)", "ΔEc = 0"], 1, "Dans un référentiel galiléen."], ["La distance de freinage est proportionnelle à :", ["v", "√v", "v²"], 2, "d = mv²/(2f)."]]);
quiz('ud-quiz','ud-score','ud-reset','bf-qcm-ud',[["Avec Oz vers le haut, Epp vaut :", ["−mgz", "mgz + C", "½mgz"], 1, "C dépend de la référence."], ["ΔEpp est égale à :", ["−W(P)", "W(P)", "0"], 0, "L'énergie potentielle diminue quand le poids est moteur."], ["Sans frottement, l'énergie mécanique :", ["diminue", "augmente", "se conserve"], 2, "Ec et Epp s'échangent."], ["Avec frottements, ΔEm est égale :", ["à zéro", "au travail des frottements", "au travail du poids"], 1, "ΔEm = W(f) < 0."], ["Un corps lâché de h arrive au sol avec :", ["v = 2gh", "v = gh/2", "v = √(2gh)"], 2, "Indépendant de la masse."]]);
quiz('ue-quiz','ue-score','ue-reset','bf-qcm-ue',[["L'énergie interne est liée à :", ["la vitesse du corps", "l'agitation et aux interactions des particules", "l'altitude du corps"], 1, "C'est une énergie microscopique."], ["Le premier principe s'écrit :", ["ΔU = W + Q", "ΔU = W − Q", "U = mgz"], 0, "W et Q reçus sont positifs."], ["Sans changement d'état, ΔU vaut :", ["m·L", "m·g·h", "m·c·Δθ"], 2, "c : capacité thermique massique."], ["La capacité thermique massique de l'eau vaut :", ["418 J/(kg·°C)", "4 180 J/(kg·°C)", "1 J/(kg·°C)"], 1, "Valeur à retenir."], ["Un travail reçu peut provoquer :", ["une baisse de masse", "une charge électrique", "une élévation de température"], 2, "Ou un changement d'état, une déformation."]]);
quiz('uf-quiz','uf-score','uf-reset','bf-qcm-uf',[["La chaleur passe spontanément :", ["du froid vers le chaud", "du corps chaud vers le corps froid", "dans les deux sens"], 1, "Jusqu'à l'équilibre."], ["Le transfert par le Soleil se fait par :", ["rayonnement", "conduction", "convection"], 0, "Il traverse le vide."], ["Pendant la fusion de la glace, la température :", ["augmente", "diminue", "reste constante"], 2, "Q = mL."], ["Dans un calorimètre isolé :", ["ΣQ > 0", "ΣQ = 0", "Q = mL"], 1, "Pas d'échange avec l'extérieur."], ["Un bon isolant a :", ["une grande conductivité", "une faible épaisseur", "une grande résistance thermique"], 2, "R = e/(λS)."]]);
quiz('ug-quiz','ug-score','ug-reset','bf-qcm-ug',[["La puissance reçue par un récepteur vaut :", ["U/I", "U·I", "R·I"], 1, "En watts."], ["La puissance dissipée par effet Joule vaut :", ["R·I²", "R·I", "U/R"], 0, "Aussi U²/R."], ["La tension aux bornes d'un générateur est :", ["U = E + rI", "U = rI", "U = E − rI"], 2, "Elle baisse quand I augmente."], ["La puissance utile d'un moteur est :", ["r'·I²", "E'·I", "U·I"], 1, "Le reste est perdu par effet Joule."], ["Le rendement d'un générateur vaut :", ["E/U", "rI/E", "U/E"], 2, "Toujours inférieur à 1."]]);
quiz('uh-quiz','uh-score','uh-reset','bf-qcm-uh',[["Le point de fonctionnement est :", ["le point où I = 0", "l'intersection des caractéristiques", "le point où U = 0"], 1, "Même U et même I pour les deux dipôles."], ["Avec un générateur (E, r) et une résistance R : I vaut :", ["E/(R + r)", "E/R", "E·(R + r)"], 0, "Loi de Pouillet."], ["Deux générateurs en série ont pour f.é.m. :", ["E₁ − E₂", "E₁·E₂", "E₁ + E₂"], 2, "Et r = r₁ + r₂."], ["Deux résistances de 10 Ω en parallèle équivalent à :", ["20 Ω", "5 Ω", "10 Ω"], 1, "R₁R₂/(R₁ + R₂)."], ["Le courant de court-circuit d'un générateur vaut :", ["E·r", "r/E", "E/r"], 2, "Il peut être dangereux."]]);
quiz('ui-quiz','ui-score','ui-reset','bf-qcm-ui',[["Le sens de B est donné par l'aiguille aimantée :", ["du nord vers le sud", "du sud vers le nord de l'aiguille", "perpendiculaire à l'aiguille"], 1, "Convention."], ["L'unité du champ magnétique est :", ["le tesla", "le weber", "le volt"], 0, "Symbole T."], ["À l'extérieur d'un aimant, les lignes de champ :", ["sortent du pôle sud", "sont fermées sur elles-mêmes à l'extérieur", "sortent du pôle nord"], 2, "Elles entrent par le sud."], ["Un champ uniforme existe :", ["près d'un aimant droit", "entre les branches d'un aimant en U", "loin de toute source"], 1, "Lignes parallèles."], ["La boussole indique :", ["le champ terrestre total", "le nord géographique exact", "la composante horizontale du champ terrestre"], 2, "B_H = B_T cos I."]]);
quiz('uj-quiz','uj-score','uj-reset','bf-qcm-uj',[["L'expérience d'Oersted montre que :", ["un aimant crée un courant", "un courant crée un champ magnétique", "un champ arrête le courant"], 1, "1820."], ["Autour d'un fil rectiligne, les lignes de champ sont :", ["des cercles", "des droites", "des spirales"], 0, "Centrés sur le fil."], ["Dans un solénoïde, B vaut :", ["μ₀·I/(2πd)", "μ₀·N·I/(2R)", "μ₀·N·I/L"], 2, "Champ uniforme."], ["Si I double, B :", ["est divisé par 2", "double", "ne change pas"], 1, "B = kI."], ["Près d'un fil, B est inversement proportionnel à :", ["l'intensité", "la longueur du fil", "la distance au fil"], 2, "B = 2×10⁻⁷ I/d."]]);
quiz('uk-quiz','uk-score','uk-reset','bf-qcm-uk',[["La force de Laplace vaut :", ["I·ℓ·B·cos α", "I·ℓ·B·sin α", "I·B/ℓ"], 1, "α : angle entre conducteur et B."], ["Elle est nulle quand le conducteur est :", ["parallèle à B", "perpendiculaire à B", "incliné de 45°"], 0, "sin 0 = 0."], ["Sa direction est :", ["parallèle à B", "parallèle au conducteur", "perpendiculaire au plan (conducteur, B)"], 2, "Trièdre direct."], ["Si on inverse le courant, la force :", ["garde le même sens", "change de sens", "devient nulle"], 1, "Elle dépend du sens de I."], ["Le haut-parleur utilise :", ["l'effet Joule", "la réflexion", "la force de Laplace"], 2, "La bobine vibre dans le champ de l'aimant."]]);
quiz('ul-quiz','ul-score','ul-reset','bf-qcm-ul',[["Un objet est visible si :", ["il est éclairé", "de la lumière issue de lui entre dans l'œil", "il est dans le noir"], 1, "Condition de visibilité."], ["La Lune est :", ["un objet diffusant", "une source primaire", "une étoile"], 0, "Elle renvoie la lumière du Soleil."], ["Dans un milieu homogène transparent, la lumière se propage :", ["en courbe", "en zigzag", "en ligne droite"], 2, "Propagation rectiligne."], ["Une source étendue donne :", ["une ombre seulement", "une ombre et une pénombre", "aucune ombre"], 1, "Une partie de la source reste visible."], ["L'image dans une chambre noire est :", ["droite", "virtuelle", "renversée"], 2, "Les rayons se croisent au trou."]]);
quiz('um-quiz','um-score','um-reset','bf-qcm-um',[["Les angles de réflexion se mesurent par rapport :", ["au miroir", "à la normale", "à l'horizontale"], 1, "Normale au point d'incidence."], ["La deuxième loi de Descartes s'écrit :", ["r = i", "r = 2i", "r = 90° − i"], 0, "Égalité des angles."], ["L'image donnée par un miroir plan est :", ["réelle et renversée", "agrandie", "virtuelle et de même taille"], 2, "Symétrique de l'objet."], ["Pour se voir en entier, il faut un miroir de hauteur :", ["H", "H/2", "2H"], 1, "Quelle que soit la distance."], ["Si le miroir tourne de α, le rayon réfléchi tourne de :", ["α", "α/2", "2α"], 2, "Rayon incident fixe."]]);
quiz('un-quiz','un-score','un-reset','bf-qcm-un',[["Un rayon passant par le centre optique :", ["passe par F'", "n'est pas dévié", "ressort parallèle"], 1, "Rayon particulier."], ["Une lentille de f' = 20 cm a une vergence de :", ["5 δ", "20 δ", "0,2 δ"], 0, "C = 1/0,20."], ["Un objet placé entre F et O donne une image :", ["réelle et renversée", "à l'infini", "virtuelle, droite, agrandie"], 2, "Principe de la loupe."], ["Le grandissement vaut :", ["OA/OA'", "OA'/OA", "f'/OA"], 1, "En valeurs algébriques."], ["Si γ < 0, l'image est :", ["droite", "virtuelle", "renversée"], 2, "Signe opposé à l'objet."]]);
quiz('uo-quiz','uo-score','uo-reset','bf-qcm-uo',[["Le grossissement d'un instrument est :", ["θ/θ'", "θ'/θ", "A'B'/AB"], 1, "Rapport de diamètres apparents."], ["Une loupe de f' = 2,5 cm a un grossissement de :", ["10", "2,5", "25"], 0, "G = 0,25/f'."], ["L'oculaire d'un microscope fonctionne comme :", ["un miroir", "une chambre noire", "une loupe"], 2, "Il donne une image à l'infini."], ["Le grossissement d'une lunette afocale vaut :", ["f'₂/f'₁", "f'₁/f'₂", "f'₁·f'₂"], 1, "Objectif sur oculaire."], ["Une lunette astronomique donne une image :", ["droite", "réelle sur la rétine directement", "renversée"], 2, "Ce n'est pas gênant en astronomie."]]);

// 1re bac chimie : mesures répétées
{const s=$('vasim'),sV=$('vaV'),sS=$('vaS'),sN=$('vaN');let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const Z=[];for(let i=0;i<40;i++){const u=rnd()||1e-9,v=rnd();Z.push(Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v))}
 const go=()=>{const V=+sV.value,S=+sS.value,n=+sN.value,X=Z.slice(0,n).map(z=>V+S*z),m=X.reduce((a,b)=>a+b,0)/n,sd=Math.sqrt(X.reduce((a,b)=>a+(b-m)**2,0)/(n-1)),U=2*sd/Math.sqrt(n);
  plot(s,{x:[0,41],y:[20,80],xt:[0,10,20,30,40],yt:[20,30,40,50,60,70,80],xl:'numéro de la mesure',lines:[{f:()=>50,c:'currentColor',w:1.6,d:'6 4'}],
   extra:(px,py)=>`<rect x="${px(0)}" y="${py(m+U)}" width="${px(41)-px(0)}" height="${Math.max(1,py(m-U)-py(m+U))}" fill="var(--blueInk)" opacity=".15"/><line x1="${px(0)}" x2="${px(41)}" y1="${py(m)}" y2="${py(m)}" stroke="var(--blueInk)" stroke-width="2.5"/>`+X.map((x,i)=>`<circle cx="${px(i+1)}" cy="${py(Math.max(20,Math.min(80,x)))}" r="4.5" fill="#8799a7"/>`).join('')+`<text x="${px(0)+6}" y="${py(80)+12}" font-size="12" fill="currentColor">teneur (mg/L)</text>`});
  $('vaVv').textContent=fr(V,1);$('vaSv').textContent=fr(S,1);$('vaNv').textContent=n;$('vaM').textContent=fr(m,1)+' mg/L';$('vaU').textContent='± '+fr(U,1)+' mg/L';
  $('vaC').textContent=m+U<50?'conforme':m-U>50?'non conforme':'indéterminé : il faut plus de mesures'};
 [sV,sS,sN].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Gaz parfait
{const s=$('vbsim'),sN=$('vbN'),sT=$('vbT'),sV=$('vbV'),R=8.314;
 const go=()=>{const n=+sN.value,T=+sT.value+273.15,V=+sV.value,P=(v,t)=>n*R*t/(v*1e-3)/100,ym=Math.max(1500,P(15,T)*1.05),p=P(V,T);
  plot(s,{x:[0,60],y:[0,ym],xt:[0,10,20,30,40,50,60],yt:ticks(0,ym,step(ym)),xl:'V (L)',lines:[{f:v=>v<1||P(v,T)>ym?NaN:P(v,T),n:400},{f:v=>v<1||P(v,273.15)>ym?NaN:P(v,273.15),c:'#8799a7',d:'6 4',n:400}],
   extra:(px,py)=>(p<=ym?`<circle cx="${px(V)}" cy="${py(p)}" r="6" fill="var(--blueInk)"/>`:'')+`<text x="${px(0)+6}" y="${py(ym)+12}" font-size="12" fill="currentColor">P (hPa)</text>`});
  $('vbNv').textContent=fr(n,2);$('vbTv').textContent=fr(+sT.value);$('vbVv').textContent=fr(V,1);$('vbP').textContent=fr(p)+' hPa';$('vbVm').textContent=fr(V/n,1)+' L/mol'};
 [sN,sT,sV].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Dilution
{const s=$('vcsim'),sC=$('vcC'),s0=$('vcV0'),s1=$('vcV1');
 const go=()=>{const C0=+sC.value,V0=+s0.value,V1=+s1.value,C1=C0*V0/V1,W=s.clientWidth||600,H=260;
  s.setAttribute('viewBox',`0 0 ${W} ${H}`);
  const col=c=>`rgba(31,95,191,${(0.06+0.9*Math.min(1,c)).toFixed(3)})`,bx=W*0.2,fx=W*0.62,bw=110,base=225,fh=40+150*V1/500,lvl=fh*0.75;
  s.innerHTML=`<rect x="${bx-bw/2}" y="${base-150}" width="${bw}" height="150" fill="none" stroke="currentColor" stroke-width="2"/><rect x="${bx-bw/2+2}" y="${base-120}" width="${bw-4}" height="118" fill="${col(C0)}"/>
   <text x="${bx}" y="${base+22}" font-size="13" fill="currentColor" text-anchor="middle">solution mère</text><text x="${bx}" y="${base-130}" font-size="12" fill="currentColor" text-anchor="middle">C₀ = ${fr(C0,2)} mol/L</text>
   <path d="M${bx+bw/2+10} ${base-90} C ${(bx+fx)/2} ${base-200}, ${(bx+fx)/2} ${base-200}, ${fx-40} ${base-fh+10}" fill="none" stroke="var(--muted)" stroke-dasharray="5 5"/><text x="${(bx+fx)/2}" y="${base-170}" font-size="12" fill="currentColor" text-anchor="middle">V₀ = ${fr(V0)} mL</text>
   <path d="M${fx-8} ${base-fh} L${fx-8} ${base-70} L${fx-50} ${base} L${fx+50} ${base} L${fx+8} ${base-70} L${fx+8} ${base-fh}" fill="none" stroke="currentColor" stroke-width="2"/>
   <path d="M${fx-8} ${base-fh+fh-lvl} L${fx-8} ${base-70} L${fx-50} ${base-1} L${fx+50} ${base-1} L${fx+8} ${base-70} L${fx+8} ${base-fh+fh-lvl} Z" fill="${col(C1)}"/>
   <line x1="${fx-14}" x2="${fx+14}" y1="${base-fh+fh-lvl}" y2="${base-fh+fh-lvl}" stroke="currentColor"/><text x="${fx+18}" y="${base-fh+fh-lvl+4}" font-size="12" fill="currentColor">trait de jauge</text>
   <text x="${fx}" y="${base+22}" font-size="13" fill="currentColor" text-anchor="middle">fiole de ${fr(V1)} mL</text>`;
  $('vcCv').textContent=fr(C0,2);$('vcV0v').textContent=fr(V0);$('vcV1v').textContent=fr(V1);$('vcC1').textContent=(C1<0.01?C1.toExponential(2).replace('.',','):fr(C1,3))+' mol/L';$('vcF').textContent=fr(V1/V0,1);$('vcN').textContent=fr(C0*V0,2)+' mmol'};
 [sC,s0,s1].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Avancement
{const s=$('vdsim'),sA=$('vdA'),sB=$('vdB');
 const go=()=>{const a=+sA.value,b=+sB.value,xm=Math.min(a,b/2),X=Math.max(0.5,xm*1.2),ym=Math.max(a,b)*1.1;
  plot(s,{x:[0,X],y:[0,ym],xt:ticks(0,X,step(X)),xd:2,yt:ticks(0,ym,step(ym)),yd:1,xl:'x (mmol)',lines:[{f:x=>x>xm+1e-9?NaN:a-x},{f:x=>x>xm+1e-9?NaN:b-2*x,c:'#8799a7'},{f:x=>x>xm+1e-9?NaN:x,c:'currentColor',w:1.6,d:'5 4'}],
   extra:(px,py)=>`<line x1="${px(xm)}" x2="${px(xm)}" y1="${py(ym)}" y2="${py(0)}" stroke="var(--muted)" stroke-dasharray="3 3"/><text x="${px(xm)+4}" y="${py(ym)+14}" font-size="12" fill="currentColor">x_max</text><text x="${px(0)+6}" y="${py(ym)+12}" font-size="12" fill="currentColor">n (mmol)</text>`});
  $('vdAv').textContent=fr(a,1);$('vdBv').textContent=fr(b,1);$('vdX').textContent=fr(xm,2)+' mmol';
  $('vdL').textContent=Math.abs(a-b/2)<1e-9?'aucun (mélange stœchiométrique)':a<b/2?'Cu²⁺':'HO⁻';
  $('vdF').textContent=`Cu²⁺ ${fr(a-xm,2)} ; HO⁻ ${fr(b-2*xm,2)} ; Cu(OH)₂ ${fr(xm,2)} mmol`};
 [sA,sB].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Conductance : étalonnage
{const s=$('vesim'),sC=$('veC'),ch=$('veChips');const L=[['NaCl',12.64],['KCl',14.98],['HCl',42.63],['NaOH',24.91]];let k=0;
 ch.innerHTML=L.map((l,i)=>`<button type="button" aria-pressed="${i===0}" data-i="${i}">${l[0]}</button>`).join('');
 ch.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{k=+b.dataset.i;ch.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));go()}));
 const go=()=>{const C=+sC.value,l=L[k][1],G=c=>0.01*l*c,ym=Math.max(G(10),0.01*12.64*10)*1.1;
  plot(s,{x:[0,10],y:[0,ym],xt:[0,2,4,6,8,10],yt:ticks(0,ym,step(ym)),yd:1,xl:'C (mmol/L)',lines:[{f:c=>0.01*12.64*c,c:'#8799a7',d:'6 4'},{f:G}],
   extra:(px,py)=>`<line x1="${px(C)}" x2="${px(C)}" y1="${py(G(C))}" y2="${py(0)}" stroke="var(--muted)" stroke-dasharray="3 3"/><circle cx="${px(C)}" cy="${py(G(C))}" r="6" fill="var(--blueInk)"/><text x="${px(0)+6}" y="${py(ym)+12}" font-size="12" fill="currentColor">G (mS)</text>`});
  $('veCv').textContent=fr(C,1);$('veS').textContent=fr(l*1e-3*C,4)+' S/m';$('veG').textContent=fr(G(C),3)+' mS';$('veA').textContent=fr(0.01*l,3)+' mS·L/mmol'};
 sC.addEventListener('input',go);watch(s,go)}

// Indicateurs colorés
{const s=$('vfsim'),sP=$('vfP'),ch=$('vfChips');
 const I=[{n:'Hélianthine',lo:3.1,hi:4.4,c:[[215,38,61],[242,193,78]],a:'rouge',b:'jaune',m:'orange'},{n:'BBT',lo:6.0,hi:7.6,c:[[232,197,71],[76,175,80],[31,95,191]],a:'jaune',b:'bleu',m:'vert'},{n:'Phénolphtaléine',lo:8.2,hi:10,c:[[245,245,245],[214,51,138]],a:'incolore',b:'rose',m:'rose pâle'}];let k=1;
 ch.innerHTML=I.map((x,i)=>`<button type="button" aria-pressed="${i===k}" data-i="${i}">${x.n}</button>`).join('');
 ch.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{k=+b.dataset.i;ch.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));go()}));
 const colr=(x,p)=>{const t=Math.max(0,Math.min(1,(p-x.lo)/(x.hi-x.lo))),c=x.c;let r;if(c.length===2)r=c[0].map((v,j)=>v+(c[1][j]-v)*t);else{const u=t<.5?t*2:(t-.5)*2,A=t<.5?c[0]:c[1],Bc=t<.5?c[1]:c[2];r=A.map((v,j)=>v+(Bc[j]-v)*u)}return `rgb(${r.map(Math.round)})`};
 const go=()=>{const p=+sP.value,x=I[k],W=s.clientWidth||600,H=230,x0=30,x1=W-150,y0=60,bh=40,X=v=>x0+(x1-x0)*v/14;
  s.setAttribute('viewBox',`0 0 ${W} ${H}`);let g='';
  for(let i=0;i<140;i++){const v=i/10;g+=`<rect x="${X(v)}" y="${y0}" width="${(x1-x0)/140+0.6}" height="${bh}" fill="${colr(x,v)}"/>`}
  g+=`<rect x="${x0}" y="${y0}" width="${x1-x0}" height="${bh}" fill="none" stroke="var(--line)"/>`;
  for(let v=0;v<=14;v+=2)g+=`<text x="${X(v)}" y="${y0+bh+18}" font-size="12" fill="currentColor" text-anchor="middle">${v}</text>`;
  g+=`<rect x="${X(x.lo)}" y="${y0-14}" width="${X(x.hi)-X(x.lo)}" height="8" fill="var(--muted)"/><text x="${(X(x.lo)+X(x.hi))/2}" y="${y0-20}" font-size="12" fill="currentColor" text-anchor="middle">zone de virage</text>`;
  g+=`<path d="M${X(p)} ${y0+bh+24} l-7 12 h14 z" fill="currentColor"/><text x="${x0}" y="${y0+bh+56}" font-size="12" fill="currentColor">pH</text>`;
  const tx=W-80;g+=`<path d="M${tx-22} 30 L${tx-22} 175 A22 22 0 0 0 ${tx+22} 175 L${tx+22} 30" fill="${colr(x,p)}" stroke="currentColor" stroke-width="2"/><rect x="${tx-22}" y="30" width="44" height="40" fill="var(--bg)"/><path d="M${tx-22} 30 L${tx-22} 175 A22 22 0 0 0 ${tx+22} 175 L${tx+22} 30" fill="none" stroke="currentColor" stroke-width="2"/>`;
  s.innerHTML=g;
  $('vfPv').textContent=fr(p,1);$('vfT').textContent=p<x.lo?x.a:p>x.hi?x.b:x.m;$('vfZ').textContent=fr(x.lo,1)+' à '+fr(x.hi,1);$('vfF').textContent=p<(x.lo+x.hi)/2?'forme acide HInd':'forme basique Ind⁻'};
 sP.addEventListener('input',go);watch(s,go)}

// Oxydo-réduction : métal et ions
{const s=$('vgsim'),cm=$('vgMet'),ci=$('vgIon');
 const C=[['Ag','Ag^{+}',1,'Ag⁺'],['Cu','Cu^{2+}',2,'Cu²⁺'],['H_2','H^{+}',1,'H⁺'],['Pb','Pb^{2+}',2,'Pb²⁺'],['Fe','Fe^{2+}',2,'Fe²⁺'],['Zn','Zn^{2+}',2,'Zn²⁺'],['Al','Al^{3+}',3,'Al³⁺']];
 const mets=[0,1,3,4,5,6],ions=[0,1,3,4,5,6];let m=5,io=1;
 cm.innerHTML=mets.map(i=>`<button type="button" aria-pressed="${i===m}" data-i="${i}">${C[i][0]}</button>`).join('');
 ci.innerHTML=ions.map(i=>`<button type="button" aria-pressed="${i===io}" data-i="${i}">${C[i][3]}</button>`).join('');
 cm.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{m=+b.dataset.i;cm.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));go()}));
 ci.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{io=+b.dataset.i;ci.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));go()}));
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const go=()=>{const W=s.clientWidth||600,H=300,y=i=>34+i*38,xl=W/2-90,xr=W/2+90;s.setAttribute('viewBox',`0 0 ${W} ${H}`);let g='';
  g+=`<line x1="${W/2}" y1="${y(6)+10}" x2="${W/2}" y2="${y(0)-14}" stroke="var(--muted)" stroke-width="2"/><text x="${W/2+8}" y="${y(0)-14}" font-size="14" fill="currentColor">pouvoir oxydant croissant ↑</text>`;
  C.forEach((c,i)=>{const so=i===io,sr=i===m;g+=`<text x="${xl}" y="${y(i)+5}" font-size="18" text-anchor="end" fill="${so?'var(--blueInk)':'currentColor'}" font-weight="${so?700:400}">${c[3]}</text><text x="${xr}" y="${y(i)+5}" font-size="18" fill="${sr?'var(--blueInk)':'currentColor'}" font-weight="${sr?700:400}">${c[0].replace('_2','₂')}</text><line x1="${W/2-6}" x2="${W/2+6}" y1="${y(i)}" y2="${y(i)}" stroke="var(--muted)"/>`});
  const ok=io<m,same=io===m;
  if(!same)g+=`<line x1="${xl+6}" y1="${y(io)}" x2="${xr-6}" y2="${y(m)}" stroke="${ok?'var(--blueInk)':'#8799a7'}" stroke-width="2.5"${ok?'':' stroke-dasharray="6 5"'}/>`;
  s.innerHTML=g;
  const e=$('vgEq');let tex='';
  if(same){$('vgR').textContent='même couple : aucune réaction'}
  else if(!ok){$('vgR').textContent='pas de réaction : '+C[io][3]+' est un oxydant plus faible que '+C[m][3]}
  else{const p=C[io][2],q=C[m][2],l=p*q/gcd(p,q),a=l/p,b=l/q,co=v=>v===1?'':v+'\\,';tex=`${co(a)}\\mathrm{${C[io][1]}} + ${co(b)}\\mathrm{${C[m][0]}} \\to ${co(a)}\\mathrm{${C[io][0]}} + ${co(b)}\\mathrm{${C[m][1]}}`;$('vgR').textContent='réaction : le métal '+C[m][0]+' est oxydé, les ions '+C[io][3]+' sont réduits'}
  if(tex&&window.katex)katex.render(tex,e,{throwOnError:false});else e.textContent=''};
 addEventListener('load',go);watch(s,go)}

// Dosage conductimétrique
{const s=$('vhsim'),sCA=$('vhCA'),sVA=$('vhVA'),sCB=$('vhCB');
 const go=()=>{const CA=+sCA.value,VA=+sVA.value,CB=+sCB.value,VE=CA*VA/CB,xm=Math.min(40,Math.max(10,Math.ceil(2*VE/5)*5)),nA=CA*VA;
  const g=v=>{const nb=CB*v,Vt=(VA+200+v)/1000;let t=7.63*nA+5.01*nb+(nb<nA?35.0*(nA-nb):19.9*(nb-nA));return 0.01*t/Vt};
  const ym=Math.max(g(0),g(xm))*1.12;
  plot(s,{x:[0,xm],y:[0,ym],xt:ticks(0,xm,step(xm)),yt:ticks(0,ym,step(ym)),yd:2,xl:'V_B (mL)',lines:[{f:g,n:400}],
   extra:(px,py)=>`<line x1="${px(VE)}" x2="${px(VE)}" y1="${py(ym)}" y2="${py(0)}" stroke="#8799a7" stroke-dasharray="4 4"/><text x="${px(VE)+4}" y="${py(0)-6}" font-size="12" fill="currentColor">V_BE</text><text x="${px(0)+6}" y="${py(ym)+12}" font-size="12" fill="currentColor">G (mS)</text>`});
  $('vhCAv').textContent=fr(CA,3);$('vhVAv').textContent=fr(VA);$('vhCBv').textContent=fr(CB,2);$('vhVE').textContent=fr(VE,2)+' mL';$('vhC').textContent=fr(CB*VE/VA,3)+' mol/L'};
 [sCA,sVA,sCB].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Combustion des alcanes
{const s=$('visim'),sN=$('viN'),sM=$('viM'),nm=['méthane','éthane','propane','butane','pentane','hexane','heptane','octane','nonane','décane'],sub=v=>String(v).split('').map(d=>'₀₁₂₃₄₅₆₇₈₉'[d]).join('');
 const go=()=>{const n=+sN.value,m=+sM.value,M=14*n+2,pc=k=>1200*k/(14*k+2),ph=k=>100*(2*k+2)/(14*k+2);
  plot(s,{x:[0,11],y:[0,100],xt:[1,2,3,4,5,6,7,8,9,10],yt:[0,20,40,60,80,100],xl:'n',lines:[{f:k=>k<1||k>10?NaN:pc(k)},{f:k=>k<1||k>10?NaN:ph(k),c:'#8799a7'}],
   extra:(px,py)=>`<circle cx="${px(n)}" cy="${py(pc(n))}" r="6" fill="var(--blueInk)"/><circle cx="${px(n)}" cy="${py(ph(n))}" r="5" fill="#8799a7"/><text x="${px(0)+6}" y="${py(100)+12}" font-size="12" fill="currentColor">% en masse</text>`});
  $('viNv').textContent=n;$('viMv').textContent=fr(m,1);$('viF').textContent=`C${n>1?sub(n):''}H${sub(2*n+2)} (${nm[n-1]})`;$('viMM').textContent=fr(M)+' g/mol';$('viC').textContent=fr(m/M*n*44,2)+' g';$('viH').textContent=fr(m/M*(n+1)*18,2)+' g'};
 [sN,sM].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Températures d'ébullition des alcanes
{const s=$('vjsim'),sN=$('vjN'),T=[-162,-89,-42,-0.5,36,69,98,126,151,174],I=[1,1,1,2,3,5,9,18,35,75],nm=['méthane','éthane','propane','butane','pentane','hexane','heptane','octane','nonane','décane'];
 const go=()=>{const n=+sN.value,f=k=>{if(k<1||k>10)return NaN;const i=Math.floor(k)-1,t=k-Math.floor(k);return i>=9?T[9]:T[i]+(T[i+1]-T[i])*t};
  plot(s,{x:[0,11],y:[-180,200],xt:[1,2,3,4,5,6,7,8,9,10],yt:[-150,-100,-50,0,50,100,150,200],xl:'nombre d\'atomes de carbone',lines:[{f,n:300},{f:()=>0,c:'#8799a7',w:1,d:'4 4'},{f:()=>20,c:'#8799a7',w:1,d:'2 4'}],
   extra:(px,py)=>T.map((t,i)=>`<circle cx="${px(i+1)}" cy="${py(t)}" r="${i+1===n?7:4}" fill="${i+1===n?'var(--blueInk)':'#8799a7'}"/>`).join('')+`<text x="${px(0)+6}" y="${py(200)+12}" font-size="12" fill="currentColor">θéb (°C)</text>`});
  $('vjNv').textContent=n;$('vjA').textContent=nm[n-1];$('vjT').textContent=fr(T[n-1],1)+' °C';$('vjE').textContent=T[n-1]<20?'gaz':'liquide';$('vjI').textContent=I[n-1]};
 sN.addEventListener('input',go);watch(s,go)}

// Polyaddition
{const s=$('vksim'),sN=$('vkN'),ch=$('vkChips');
 const P=[['éthylène','CH₂=CH₂',28,'–CH₂–CH₂–','PE : sacs, bouteilles, films'],['propène','CH₂=CH–CH₃',42,'–CH₂–CH(CH₃)–','PP : boîtes, pièces auto, tapis'],['chlorure de vinyle','CH₂=CHCl',62.5,'–CH₂–CHCl–','PVC : tuyaux, fenêtres, câbles'],['styrène','CH₂=CH–C₆H₅',104,'–CH₂–CH(C₆H₅)–','PS : emballages, isolants'],['tétrafluoroéthylène','CF₂=CF₂',100,'–CF₂–CF₂–','PTFE : poêles antiadhésives']];let k=0;
 ch.innerHTML=P.map((p,i)=>`<button type="button" aria-pressed="${i===0}" data-i="${i}">${p[0]}</button>`).join('');
 ch.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{k=+b.dataset.i;ch.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));go()}));
 const go=()=>{const n=+sN.value,M=P[k][2],ym=M*20000/1000*1.05;
  plot(s,{x:[0,20000],y:[0,ym],xt:[0,5000,10000,15000,20000],xf:x=>fr(x),yt:ticks(0,ym,step(ym)),xl:'n',lines:[{f:x=>M*x/1000}],
   extra:(px,py)=>`<circle cx="${px(n)}" cy="${py(M*n/1000)}" r="6" fill="var(--blueInk)"/><text x="${px(0)+6}" y="${py(ym)+12}" font-size="12" fill="currentColor">M (kg/mol)</text>`});
  $('vkNv').textContent=fr(n);$('vkMo').textContent=P[k][1]+' ('+fr(M,1)+' g/mol)';$('vkMf').textContent=P[k][3];$('vkM').textContent=fr(M*n/1000,1)+' kg/mol';$('vkU').textContent=P[k][4]};
 sN.addEventListener('input',go);watch(s,go)}

// Tests d'identification
{const s=$('vlsim'),ch=$('vlChips');
 const M=[['éthanol','alcool primaire','CH₃–CH₂–OH',[0,0,0,0,1]],['propan-2-ol','alcool secondaire','CH₃–CH(OH)–CH₃',[0,0,0,0,1]],['2-méthylpropan-2-ol','alcool tertiaire','(CH₃)₃C–OH',[0,0,0,0,0]],['éthanal','aldéhyde','CH₃–CHO',[1,1,1,0,1]],['propanone','cétone','CH₃–CO–CH₃',[1,0,0,0,0]],['acide éthanoïque','acide carboxylique','CH₃–COOH',[0,0,0,1,0]]];
 const Tn=[['2,4-DNPH','précipité jaune-orangé','#f39c12','pas de précipité','transparent'],['Liqueur de Fehling (chaud)','précipité rouge brique','#b03a2e','reste bleue','#3b7dd8'],['Réactif de Tollens','miroir d\'argent','#c9ccd1','pas de dépôt','transparent'],['BBT','jaune : solution acide','#e8c547','vert : neutre','#4caf50'],['Permanganate acidifié','se décolore','#f5f5f5','reste violet','#7d3c98']];let k=0;
 ch.innerHTML=M.map((m,i)=>`<button type="button" aria-pressed="${i===0}" data-i="${i}">${m[0]}</button>`).join('');
 ch.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{k=+b.dataset.i;ch.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));go()}));
 const go=()=>{const W=s.clientWidth||600,H=5*44+10;s.setAttribute('viewBox',`0 0 ${W} ${H}`);let g='';const r=M[k][3];
  Tn.forEach((t,i)=>{const y=6+i*44,pos=r[i]===1,c=pos?t[2]:t[4];g+=`<text x="8" y="${y+26}" font-size="13" fill="currentColor">${t[0]}</text><rect x="${W*0.45}" y="${y+6}" width="30" height="30" rx="6" fill="${c==='transparent'?'none':c}" stroke="var(--line)"/><text x="${W*0.45+40}" y="${y+26}" font-size="13" fill="${pos?'var(--blueInk)':'currentColor'}" font-weight="${pos?700:400}">${pos?'positif : '+t[1]:'négatif : '+t[3]}</text>`});
  s.innerHTML=g;$('vlF').textContent=M[k][1];$('vlFo').textContent=M[k][2]};
 watch(s,go)}

quiz('va-quiz','va-score','va-reset','bf-qcm-va',[["Une mesure chimique sert notamment à :", ["changer la couleur du produit", "surveiller la qualité de l'eau", "augmenter la masse"], 1, "Informer, surveiller, agir."], ["Un résultat de mesure s'écrit :", ["x = moyenne ± U", "x = moyenne seulement", "x = U"], 0, "Avec son incertitude."], ["Quand on augmente le nombre de mesures, l'incertitude :", ["augmente", "ne change pas", "diminue"], 2, "Elle varie comme 1/√n."], ["Mesurer un pH est une méthode :", ["chimique", "physique", "biologique"], 1, "Avec un pH-mètre."], ["Un dosage est une méthode :", ["physique", "mécanique", "chimique"], 2, "Il utilise une réaction."]]);
quiz('vb-quiz','vb-score','vb-reset','bf-qcm-vb',[["La quantité de matière d'un solide vaut :", ["M/m", "m/M", "m·M"], 1, "n en mol."], ["À 20 °C et 1 013 hPa, Vm vaut environ :", ["24 L/mol", "22,4 mL/mol", "1 L/mol"], 0, "22,4 L/mol à 0 °C."], ["Pour un liquide, n vaut :", ["V/Vm", "M/ρV", "ρV/M"], 2, "On mesure un volume."], ["Dans PV = nRT, T s'exprime en :", ["degrés Celsius", "kelvins", "pascals"], 1, "T = θ + 273,15."], ["La constante d'Avogadro vaut :", ["8,314", "96 500", "6,02 × 10²³ mol⁻¹"], 2, "Nombre d'entités par mole."]]);
quiz('vc-quiz','vc-score','vc-reset','bf-qcm-vc',[["La concentration molaire vaut :", ["m/V", "n/V", "n·V"], 1, "En mol/L."], ["Dans CuCl₂ à C = 0,1 mol/L, [Cl⁻] vaut :", ["0,2 mol/L", "0,1 mol/L", "0,05 mol/L"], 0, "Deux ions chlorure par formule."], ["L'eau dissout bien les ions car elle est :", ["neutre", "organique", "polaire"], 2, "Charges partielles sur O et H."], ["Lors d'une dilution, ce qui se conserve est :", ["la concentration", "la quantité de soluté", "le volume"], 1, "C₀V₀ = C₁V₁."], ["Pour une dilution par 10, on prélève 10 mL pour une fiole de :", ["10 mL", "1 L", "100 mL"], 2, "F = V₁/V₀."]]);
quiz('vd-quiz','vd-score','vd-reset','bf-qcm-vd',[["L'avancement x s'exprime en :", ["mol/L", "mol", "g"], 1, "C'est une quantité de matière."], ["Le réactif limitant est celui :", ["qui est épuisé en premier", "qui est en plus grande quantité", "qui a la plus grande masse molaire"], 0, "Il fixe x_max."], ["Pour aA + bB, x_max vaut :", ["max(n_A ; n_B)", "n_A + n_B", "min(n_A/a ; n_B/b)"], 2, "La plus petite valeur."], ["Dans un mélange stœchiométrique :", ["il reste un réactif", "tous les réactifs sont épuisés", "aucun produit ne se forme"], 1, "n_A/a = n_B/b."], ["Une équation équilibrée conserve :", ["les molécules", "les volumes", "les éléments et les charges"], 2, "Grâce aux coefficients."]]);
quiz('ve-quiz','ve-score','ve-reset','bf-qcm-ve',[["La conductance s'exprime en :", ["ohms", "siemens", "volts"], 1, "G = I/U."], ["G et σ sont reliées par :", ["G = σ·S/L", "G = σ·L/S", "G = σ"], 0, "k = S/L."], ["Dans σ = Σλᵢ[Xᵢ], les concentrations sont en :", ["mol/L", "g/L", "mol/m³"], 2, "1 mmol/L = 1 mol/m³."], ["L'ion le plus conducteur est :", ["Na⁺", "H₃O⁺", "Cl⁻"], 1, "λ = 35 mS·m²/mol."], ["On mesure G avec une tension alternative pour :", ["augmenter G", "chauffer la solution", "éviter l'électrolyse"], 2, "Les électrodes ne se polarisent pas."]]);
quiz('vf-quiz','vf-score','vf-reset','bf-qcm-vf',[["Selon Brønsted, un acide :", ["capte un proton", "cède un proton", "cède un électron"], 1, "H⁺."], ["La base conjuguée de CH₃COOH est :", ["CH₃COO⁻", "CH₃COOH₂⁺", "H₂O"], 0, "On retire un H⁺."], ["L'eau est :", ["seulement un acide", "seulement une base", "un ampholyte"], 2, "H₃O⁺/H₂O et H₂O/HO⁻."], ["Une réaction acido-basique est un transfert :", ["d'électrons", "de proton", "de neutron"], 1, "Entre deux couples."], ["Le BBT est bleu dans une solution :", ["acide", "neutre", "basique"], 2, "Jaune en milieu acide, vert vers pH 7."]]);
quiz('vg-quiz','vg-score','vg-reset','bf-qcm-vg',[["Un oxydant :", ["cède des électrons", "capte des électrons", "cède un proton"], 1, "Ox + ne⁻ ⇌ Red."], ["Une oxydation est :", ["une perte d'électrons", "un gain d'électrons", "un gain de protons"], 0, "Le réducteur est oxydé."], ["Dans Cu²⁺ + Zn → Cu + Zn²⁺, le zinc est :", ["réduit", "spectateur", "oxydé"], 2, "Il perd 2 électrons."], ["En milieu acide, on équilibre O avec :", ["H⁺", "H₂O", "e⁻"], 1, "Puis H avec H⁺, puis les charges."], ["MnO₄⁻/Mn²⁺ échange :", ["2 électrons", "8 électrons", "5 électrons"], 2, "MnO₄⁻ + 8H⁺ + 5e⁻."]]);
quiz('vh-quiz','vh-score','vh-reset','bf-qcm-vh',[["Une réaction de dosage doit être :", ["lente et totale", "rapide, totale et unique", "limitée"], 1, "Trois qualités."], ["À l'équivalence :", ["les réactifs sont en proportions stœchiométriques", "le pH vaut 7", "la conductance est maximale"], 0, "Changement de réactif limitant."], ["Dans le dosage Fe²⁺/MnO₄⁻, l'équivalence est repérée par :", ["un dégagement gazeux", "un précipité blanc", "une teinte violette persistante"], 2, "MnO₄⁻ en excès."], ["Dans le dosage conductimétrique de HCl par la soude, G avant l'équivalence :", ["augmente", "diminue", "reste constante"], 1, "H₃O⁺ remplacé par Na⁺."], ["Le volume équivalent conductimétrique se lit :", ["au début de la courbe", "à la fin", "à l'intersection des deux droites"], 2, "Changement de pente."]]);
quiz('vi-quiz','vi-score','vi-reset','bf-qcm-vi',[["La chimie organique étudie les composés :", ["du fer", "du carbone", "de l'azote seulement"], 1, "Sauf CO₂, CO, carbonates."], ["Le CO₂ est mis en évidence par :", ["l'eau de chaux qui se trouble", "le sulfate de cuivre anhydre", "la DNPH"], 0, "Précipité de carbonate de calcium."], ["L'atome de carbone est :", ["divalent", "monovalent", "tétravalent"], 2, "Quatre liaisons."], ["La combustion complète d'un hydrocarbure donne :", ["CO et H₂", "CO₂ et H₂O", "C et H₂O"], 1, "Avec le dioxygène."], ["Wöhler a synthétisé en 1828 :", ["l'aspirine", "le nylon", "l'urée"], 2, "Début de la synthèse organique."]]);
quiz('vj-quiz','vj-score','vj-reset','bf-qcm-vj',[["La formule générale des alcanes est :", ["CₙH₂ₙ", "CₙH₂ₙ₊₂", "CₙHₙ"], 1, "Saturés, non cycliques."], ["Des isomères de constitution ont :", ["la même formule brute", "la même formule développée", "la même température d'ébullition"], 0, "Structures différentes."], ["CH₃–CH(CH₃)–CH₂–CH₃ se nomme :", ["3-méthylbutane", "pentane", "2-méthylbutane"], 2, "Plus petit indice."], ["Plus un alcane est ramifié, sa température d'ébullition est :", ["plus haute", "plus basse", "identique"], 1, "Molécule plus compacte."], ["Le but-2-ène présente :", ["aucune isomérie", "un cycle", "l'isomérie Z/E"], 2, "Double liaison bloquée."]]);
quiz('vk-quiz','vk-score','vk-reset','bf-qcm-vk',[["Le craquage permet de :", ["allonger les chaînes", "raccourcir les chaînes", "polymériser"], 1, "Il produit aussi des alcènes."], ["Le reformage améliore :", ["l'indice d'octane", "la masse molaire", "la solubilité"], 0, "Chaînes ramifiées et cycliques."], ["Un monomère de polyaddition possède :", ["un groupe –OH", "un cycle", "une double liaison C=C"], 2, "La double liaison s'ouvre."], ["Le degré de polymérisation vaut :", ["M(monomère)/M(polymère)", "M(polymère)/M(monomère)", "M(polymère) × M(monomère)"], 1, "Nombre de motifs."], ["Le motif du polyéthylène est :", ["CH₂=CH₂", "–CH=CH–", "–CH₂–CH₂–"], 2, "La double liaison a disparu."]]);
quiz('vl-quiz','vl-score','vl-reset','bf-qcm-vl',[["Le groupe –OH caractérise :", ["les acides", "les alcools", "les amines"], 1, "Groupe hydroxyle."], ["La DNPH donne un précipité avec :", ["les aldéhydes et les cétones", "les alcools", "les acides"], 0, "Groupe carbonyle."], ["La liqueur de Fehling est positive avec :", ["les cétones", "les alcools tertiaires", "les aldéhydes seulement"], 2, "Précipité rouge brique."], ["Le propan-2-ol est un alcool :", ["primaire", "secondaire", "tertiaire"], 1, "Deux carbones liés au carbone fonctionnel."], ["L'oxydation ménagée d'un alcool secondaire donne :", ["un aldéhyde", "un acide", "une cétone"], 2, "Primaire → aldéhyde."]]);

// Champ électrostatique
{const s=$('wasim'),sQ=$('waQ'),sR=$('waR'),sq=$('waq');
 const go=()=>{const Q=+sQ.value,r=+sR.value,q=+sq.value,Ek=x=>90*Q/(x*x),ym=Ek(2)*1.05,E=Ek(r);
  plot(s,{x:[2,20],y:[0,ym],xt:[2,5,10,15,20],yt:ticks(0,ym,step(ym)),yd:ym<10?1:0,xl:'r (cm)',lines:[{f:Ek,n:400}],
   extra:(px,py)=>`<circle cx="${px(r)}" cy="${py(E)}" r="6" fill="var(--blueInk)"/><text x="${px(2)+6}" y="${py(ym)+12}" font-size="12" fill="currentColor">E (kV/m)</text>`});
  const F=q*1e-9*E*1e3;
  $('waQv').textContent=fr(Q);$('waRv').textContent=fr(r,1);$('waqv').textContent=fr(q);
  $('waE').textContent=fr(E,E<10?2:1)+' kV/m';$('waF').textContent=F>=1e-3?fr(F*1e3,2)+' mN':fr(F*1e6,1)+' µN'};
 [sQ,sR,sq].forEach(x=>x.addEventListener('input',go));watch(s,go)}

// Énergie potentielle électrostatique
{const s=$('wbsim'),sU=$('wbU'),sD=$('wbD'),sQ=$('wbQ'),sX=$('wbX');
 const go=()=>{const U=+sU.value,d=+sD.value,q=+sQ.value,f=+sX.value/100,x=f*d,Em=q*U*1e-3,Ep=Em*(1-f),Ec=Em*f,ym=Em*1.1,sy=step(ym);
  plot(s,{x:[0,d],y:[0,ym],xt:ticks(0,d,step(d)),yt:ticks(0,ym,sy),yd:sy<0.1?2:sy<1?1:0,xl:'x (cm)',
   lines:[{f:t=>Em*(1-t/d)},{f:t=>Em*t/d,c:'#c0392b'},{f:()=>Em,c:'#8799a7',d:'6 4'}],
   extra:(px,py)=>`<circle cx="${px(x)}" cy="${py(Ep)}" r="6" fill="var(--blueInk)"/><circle cx="${px(x)}" cy="${py(Ec)}" r="6" fill="#c0392b"/><text x="${px(0)+6}" y="${py(ym)+12}" font-size="12" fill="currentColor">énergie (µJ)</text>`});
  $('wbUv').textContent=fr(U);$('wbDv').textContent=fr(d);$('wbQv').textContent=fr(q);$('wbXv').textContent=fr(f*100);
  $('wbE').textContent=fr(U/(10*d),2)+' kV/m';$('wbP').textContent=fr(Ep,2)+' µJ';$('wbC').textContent=fr(Ec,2)+' µJ';$('wbV').textContent=fr(Math.sqrt(2*Ec),2)+' m/s'};
 [sU,sD,sQ,sX].forEach(x=>x.addEventListener('input',go));watch(s,go)}

quiz('wa-quiz','wa-score','wa-reset','bf-qcm-wa',[["La charge élémentaire vaut :", ["1,6×10⁻¹⁹ C", "9,0×10⁹ C", "1,6×10⁻⁹ C"], 0, "Toute charge est un multiple entier de e."], ["Si l'on double la distance entre deux charges, la force de Coulomb est :", ["doublée", "divisée par 2", "divisée par 4"], 2, "F varie en 1/d²."], ["Le champ créé par une charge ponctuelle négative est :", ["centrifuge", "centripète", "nul"], 1, "Il est dirigé vers la charge."], ["Une charge négative placée dans un champ E subit une force :", ["de même sens que E", "de sens opposé à E", "perpendiculaire à E"], 1, "F = qE avec q < 0."], ["Entre deux plaques de tension U distantes de d, le champ vaut :", ["U × d", "U / d", "d / U"], 1, "E = U/d, en V/m."]]);
quiz('wb-quiz','wb-score','wb-reset','bf-qcm-wb',[["Le travail de la force électrostatique entre A et B dépend :", ["du chemin suivi", "seulement de A et de B", "de la durée du trajet"], 1, "Force conservative : W = q(V_A − V_B)."], ["L'énergie potentielle électrostatique d'une charge q au potentiel V s'écrit :", ["qV", "q/V", "V/q"], 0, "E_p = qV, à une constante près."], ["Un déplacement le long d'une équipotentielle correspond à un travail :", ["positif", "négatif", "nul"], 2, "U_AB = 0 donc W = 0."], ["Une particule partant du repos et accélérée par la tension U acquiert l'énergie cinétique :", ["|q|·U", "|q|/U", "U/|q|"], 0, "ΔE_c = qU_AB."], ["1 eV vaut :", ["1,6×10⁻¹⁹ J", "1,6×10¹⁹ J", "9,1×10⁻³¹ J"], 0, "Énergie gagnée par un électron sous 1 V."]]);

// Navigation entre pages
const views=[...document.querySelectorAll('.view')];
const route=()=>{const h=decodeURIComponent(location.hash.slice(1));let el=h&&document.getElementById(h);let v=el&&(el.classList.contains('view')?el:el.closest('.view'));if(v&&v.hidden)v=null;if(!v)v=$('accueil');
 views.forEach(x=>x.classList.toggle('on',x===v));
 document.querySelectorAll('nav.main a').forEach(a=>a.setAttribute('aria-current',a.getAttribute('href')==='#'+v.id?'page':'false'));
 if(el&&el!==v)el.scrollIntoView();else window.scrollTo(0,0);const m=$('menu');if(m)m.open=false};
addEventListener('hashchange',route);route();
}
