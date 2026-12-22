/* La soirée : l'appli enchaîne les jeux, compte les points et finit sur une carte souvenir.
   Tout est dans S.so, gardé dans le téléphone. */
/* pour chaque ambiance, les jeux possibles au début (d), au milieu (m) et à la fin (f) */
const SOI={
 tout:{n:'Un peu de tout',t:'On rit, puis on parle',d:['tf','um','bo','pf'],m:['af','mo','de','inf','cg','av'],f:['de','av','qs']},
 rire:{n:'On se marre',t:'Bluff, vitesse et mauvaise foi',d:['tf','bo','um'],m:['pf','mo','inf','af','de','cg'],f:['um','bo','mo','tf']},
 chauffe:{n:'On se chauffe',t:'Entre adultes, cartes 18+',d:['bo','um','pf'],m:['av','de','af'],f:['av','qs']},
 confie:{n:'On se confie',t:'Moins de cris, plus de vrai',d:['af','pf','de'],m:['qs','de','av'],f:['qs']}};
const SOID={c:['Courte','4 jeux, une petite heure',4],n:['Normale','7 jeux, une grosse heure',7],l:['Longue','11 jeux, environ 2 heures',11],x:['Nuit blanche','Sans fin, vous dites stop',99]};
const SOIL={amis:['Potes','Cartes entre amis'],date:['Un date','Ça commence, ou presque'],couple:['En couple','Cartes à deux, intimes']};
/* les portraits de fin : ce qui est compté pendant les jeux */
const SOIT={
 boum:['Mains de beurre',n=>`${n} ${n>1?'explosions':'explosion'}`],
 mots:['Radar humain',n=>`${n} ${n>1?'mots devinés':'mot deviné'}`],
 reflexe:['Réflexes de félin',n=>`${n} ${n>1?'points':'point'} à Tout faux`],
 feeling:['Télépathie confirmée',n=>`${n} ${n>1?'points':'point'} au feeling`],
 mytho:['Mytho de la soirée',n=>`${n} ${n>1?'mensonges avalés':'mensonge avalé'}`],
 culture:['Encyclopédie sur pattes',n=>`${n} ${n>1?'bonnes réponses':'bonne réponse'}`],
 ose:['Rien ne fait peur',n=>`${n} ${n>1?'actions relevées':'action relevée'}`],
 vrai:['Livre ouvert',n=>`${n} ${n>1?'vérités lâchées':'vérité lâchée'}`],
 refus:['Esquive de compétition',n=>`${n} refus`],
 casier:['Casier chargé',n=>`${n} ${n>1?'dossiers':'dossier'}`],
 flair:['Flair infaillible',n=>`${n} fois dans le vrai`],
 bluff:['Bluff parfait',n=>`${n} fois sans se faire prendre`],
 infiltre:['Agent double',n=>`${n} ${n>1?'infiltrations réussies':'infiltration réussie'}`]};
const SOIR=['Force tranquille','Mystère total','Calme avant la tempête','Dossier à ouvrir','Discrétion absolue','Atout caché','Sourire en coin','Zéro pression','Regard qui en dit long','Présence remarquée','Élégance naturelle','Secret bien gardé'];

/* ---------- Choisir le prochain jeu ---------- */
const soiPhase=(i,n)=>n>50?(i<2?'d':i%4===3?'f':'m'):i<Math.max(1,n*.28)?'d':i>=n-Math.max(1,Math.round(n*.25))?'f':'m';
function soiChoix(o,sauf){const n=o.pl.length,a=SOI[o.amb],ok=l=>[...new Set(l)].filter(t=>JEUX[t]&&n>=JEUX[t].min&&t!==sauf&&t!==o.der),use=t=>o.faits.filter(x=>x===t).length;
 let l=ok(a[soiPhase(o.i,o.n)]);if(!l.length)l=ok([...a.d,...a.m,...a.f]);
 /* le moins joué d'abord ; un jeu déjà fait cède sa place à un jeu neuf de la même ambiance */
 const m=Math.min(...l.map(use));if(m>0){const neufs=ok([...a.m,...a.d]).filter(t=>use(t)<m);if(neufs.length&&soiPhase(o.i,o.n)!=='f')l=neufs}
 const k=Math.min(...l.map(use));l=l.filter(t=>use(t)===k);o.t=l[rnd(l.length)]}
/* version courte de chaque jeu, adaptée à l'ambiance et au nombre de joueurs */
function soiOpt(o){const n=o.pl.length,a=o.amb,c=a==='chauffe',d=n<3,deja=o.faits.filter(x=>x===o.t).length,au=l=>l[rnd(l.length)];
 return {qs:{qp:d?o.lien:c?'v2':au(['base','v2','amis']),qd:a==='confie'?['a','p','t'][Math.min(2,deja)]:'m',qnb:a==='confie'?10:8},
  av:{lvl:c?'hot':a==='tout'?'corse':'soft',avt:Math.max(6,Math.min(14,n*2))},
  pf:{pf:d&&o.lien==='couple'?'c':a==='rire'||c?au(['l','p']):'l',pfn:7},
  bo:{bo:c?'h':au(['t','t','e']),bmx:2},
  um:{th:c?'hot':'mix',umt2:d?2:1},tf:{nq:12},af:{aft:n<4?2:1},mo:{mon:4},cg:{cgt:n<5?3:2},
  de:{dep:c?'c':a==='confie'?'p':a==='tout'&&deja?'c':'l',den:d?5:4},
  inf:{inf:n>6?2:1,ghost:n>=6&&rnd(2)===1}}[o.t]||{}}
/* ---------- Points ---------- */
/* 3, 2, 1 pour le podium d'un jeu ; à trois joueurs 2 et 1 ; à deux, un seul point */
const soiJou=g=>g.pl||(Array.isArray(g.p)?g.p.map(x=>x.n):S.so.pl);
function soiPoints(g){const j=JEUX[g.t],pl=soiJou(g),v=j.bilan?j.bilan(g):g.t==='qs'?null:g.pts;if(!v)return {};const m=Math.min(...v),M=Math.max(...v);if(m===M)return {};
 const b=pl.length<3?[1]:pl.length<4?[2,1]:[3,2,1],r={};pl.forEach((p,i)=>{const k=v.filter(x=>x>v[i]).length;if(v[i]>m&&b[k])r[p]=b[k]});return r}
const soiRang=o=>Object.entries(o.tot).filter(([n])=>o.pl.includes(n)||o.tot[n]).sort((a,b)=>b[1]-a[1]);
/* un portrait par personne, le plus marquant d'abord, jamais deux fois le même */
function soiPortraits(o){const l=[];for(const [k,v] of Object.entries(o.st)){if(!SOIT[k])continue;const e=Object.entries(v),s=e.reduce((a,[,x])=>a+x,0);for(const [n,x] of e)if(x>0&&(o.tot[n]!=null))l.push([x/s*e.length+Math.min(x,6)*.06,n,k,x])}
 l.sort((a,b)=>b[0]-a[0]);const r={},pris=new Set();for(const [,n,k,x] of l)if(!r[n]&&!pris.has(k)){r[n]=[SOIT[k][0],SOIT[k][1](x)];pris.add(k)}
 let i=0;for(const n of Object.keys(o.tot))if(!r[n])r[n]=[SOIR[i++%SOIR.length],''];return r}
/* ---------- Écrans ---------- */
function soiPage(){const o=S.so,n=S.pl.length;
 if(!o){const p=S.opt;return page('so',quiJoue()+(n===2?pan('Vous deux, c\'est quoi ?',choix(Object.entries(SOIL).map(([k,[t,d]])=>[k,t,d]),'soil',p.sol)):'')+pan('Quelle ambiance ?',choix(Object.entries(SOI).map(([k,a])=>[k,a.n,a.t]),'soia',p.soa))+pan('Combien de temps ?',choix(Object.entries(SOID).map(([k,[t,d]])=>[k,t,d]),'soid',p.sod))+penalites()+`<div class="go">${btn(n<2?'Il faut au moins 2 joueurs':'Lancer la soirée','soist','','main tall',n<2?'disabled':'',n<2?'':'joue')}</div>`)}
 if(o.s==='pl')return page('so',quiJoue()+`<p class="dim" style="text-align:center">Les points de chacun sont gardés. Une personne qui arrive commence à zéro.</p><div class="go">${btn(n<2?'Il faut au moins 2 joueurs':"C'est bon",'soipk','','main tall',n<2?'disabled':'','ok')}</div>`);
 if(o.s==='fin')return o.vue==='carte'?soiSouvenir():soiFin(o);
 const j=JEUX[o.t],r=soiRang(o),top=r[0]?.[1];
 return `<div class="in vitrine"><div class="vide"></div><div class="affiche"><p class="dim">${o.n>50?`Jeu ${o.i+1}`:`Jeu ${o.i+1} sur ${o.n}`}</p><h2${j.nom.length>12?' class="long"':''}>${j.nom}</h2><p>${j.accroche}</p></div>${o.i?`<div class="mini" role="list" aria-label="Classement">${r.slice(0,3).map(([n,p])=>`<div role="listitem" class="${p===top&&top>0?'un':''}">${ava(n)}<b>${p}</b>${o.gain[n]?`<i>+${o.gain[n]}</i>`:''}</div>`).join('')}${r.length>3?`<button data-a="soicl">Tout voir</button>`:''}</div>`:''}<div class="bas">${btn("C'est parti",'soiva','','main tall','','joue')}<div class="row">${btn('Autre jeu','soiau','','alt','','autre')}${btn('Options','soiop','','alt','','menu')}</div></div></div>`}
function soiTable(o){const p=soiPortraits(o),r=soiRang(o),m=r[0]?.[1]||0;return `<div class="tab">${r.map(([n,x])=>`<div class="sc por${x===m&&m>0?' un':''}">${ava(n)}<div><span>${esc(n)}</span><small>${p[n][0]}${p[n][1]?`, ${p[n][1]}`:''}</small></div><b>${x}</b></div>`).join('')}</div>`}
function soiFin(o){const r=soiRang(o),m=r[0]?.[1]||0,g=r.filter(([,x])=>x===m).map(([n])=>n);
 return `<div class="in finso"><div class="affiche"><p class="dim">${o.faits.length} ${o.faits.length>1?'jeux':'jeu'}, ${soiDuree(o)}</p><h2>${!m?'Quelle soirée':g.length>1?'Égalité au sommet':`La nuit est à ${esc(g[0])}`}</h2></div>${soiTable(o)}${btn('La carte souvenir','soivu','carte','main tall')}<div class="row">${btn('Encore un jeu','soipl','','alt')}${btn('Nouvelle soirée','soine','','alt')}</div></div>`}
const soiDuree=o=>{const m=Math.max(1,Math.round(((o.fini||Date.now())-o.deb)/60000));return m<60?`${m} min`:`${Math.floor(m/60)} h ${String(m%60).padStart(2,'0')}`};
const soiPhF=(o,x='')=>`<form data-f="soiph1" class="colonne"><input id="phq" maxlength="90" placeholder="« Moi, jaloux ? Jamais. »" aria-label="La phrase" autocomplete="off" enterkeyhint="done"><fieldset><legend class="dim">Qui a dit ça ?</legend><div class="chips">${o.pl.map((n,i)=>`<label class="puce"><input type="radio" name="phn" value="${i}"${i?'':' checked'}><span>${esc(n)}</span></label>`).join('')}</div></fieldset><button class="main"><span>Garder cette phrase</span></button></form>`;
const soiPhL=o=>o.ph.length?`<div class="list">${o.ph.map((p,i)=>`<button class="alt rep" data-a="soiph" data-x="${i}" aria-pressed="${o.phk===i}"><span>« ${esc(p.q)} » <small>${esc(p.n)}</small></span></button>`).join('')}</div>`:'';
/* menu pendant un jeu de la soirée, et options entre deux jeux */
function soiMenu(t,f){const o=S.so,c=JEUX[t].sansscore||f;feuille(`<div class="rgt">${embleme(t)}${enseigne(t)}${croix}</div><div class="rgb" style="padding-top:22px">${btn(f?'Revenir aux scores':'Reprendre','ferme','','main','','joue')}${btn('Règles du jeu','regles','','alt','','regles')}${f?'':btn('Terminer ce jeu',c?'soips':'stop','','alt','','drap')}${btn('Garder une phrase culte','soiq','','alt','','bulle')}${btn('Finir la soirée','soien','','alt','','lune')}<small>Tu peux quitter l'appli, la soirée reste en mémoire.</small></div>`,t)}
function soiOptions(){feuille(`<div class="rgt">${embleme('so')}${enseigne('so')}${croix}</div><div class="rgb" style="padding-top:22px">${btn('Règles du prochain jeu','regles','','main','','regles')}${btn("Quelqu'un arrive ou s'en va",'soijo','','alt','','jeux')}${btn('Voir le classement','soicl','','alt','','drap')}${btn('Garder une phrase culte','soiq','','alt','','bulle')}${btn('Finir la soirée','soien','','alt','','lune')}</div>`,'so')}
function soiPhrase(){feuille(`<div class="rgt">${embleme('so')}<span class="enseigne">Phrase culte</span>${croix}</div><div class="rgc"><p class="dim">Quelqu'un vient de sortir une énormité ? Garde-la, elle pourra finir sur la carte souvenir.</p>${soiPhF(S.so)}</div><div style="height:1.2rem"></div>`,'so')}
/* ---------- Carte souvenir ---------- */
let soiImg=null;
function soiSouvenir(){const o=S.so;return `<div class="in souv"><div class="cadre"><img id="souv" alt="Carte souvenir de la soirée"></div><div class="bas">${btn('Partager','soisha','','main tall','','part')}<p class="dim" id="souvm" role="status">Ou appuie longtemps sur l'image pour l'enregistrer.</p>${pan('La phrase de la soirée',soiPhL(o)+soiPhF(o))}${btn('Retour au classement','soivu','','alt','','retour')}</div></div>`}
function soiApres(){if(S.v==='so'&&S.so?.s==='fin'&&S.so.vue==='carte')soiDessin(S.so).then(b=>{const i=$('souv');if(!i||!b)return;if(soiImg)URL.revokeObjectURL(soiImg.u);soiImg={b,u:URL.createObjectURL(b)};i.src=soiImg.u})}
async function soiDessin(o){const W=1080,H=1920,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),T='"Bodoni Moda",Didot,Georgia,serif',U='Jost,Futura,sans-serif';
 try{await Promise.all([document.fonts.load(`600 90px "Bodoni Moda"`),document.fonts.load(`italic 600 90px "Bodoni Moda"`),document.fonts.load('400 30px Jost'),document.fonts.load('500 30px Jost')])}catch(e){}
 const or=(y0,y1,x0=0,x1=W)=>{const g=x.createLinearGradient(x0,y0,x1,y1);[[0,'#a87a30'],[.32,'#f0d794'],[.55,'#c5963f'],[.78,'#f3dda6'],[1,'#b98a3a']].forEach(a=>g.addColorStop(...a));return g};
 let g=x.createRadialGradient(W/2,520,60,W/2,560,1250);g.addColorStop(0,'#5c0f1c');g.addColorStop(.45,'#260910');g.addColorStop(1,'#0b0708');x.fillStyle=g;x.fillRect(0,0,W,H);
 /* la lune rayonne en couches */
 const M=new Path2D(EMB.so),pal=['#0b0708','#4c0c17','#1a0a10','#7a1626','#0b0708','#b98f45','#2f0810','#0b0708'];x.save();x.beginPath();x.roundRect(50,50,W-100,H-100,34);x.clip();x.translate(W/2,520);x.scale(1.75,1.75);x.translate(-100,-100);x.lineJoin='round';
 for(let i=11;i>0;i--){const c=pal[(i-1)%8];x.globalAlpha=1;x.shadowColor='#000c';x.shadowBlur=44;x.lineWidth=i*36+2;x.strokeStyle='#d2a856';x.stroke(M);x.shadowBlur=0;x.lineWidth=i*36;x.strokeStyle=c;x.stroke(M);x.fillStyle=c;x.fill(M);if(i>5){x.globalAlpha=(i-5)*.13;x.strokeStyle=x.fillStyle='#0b0708';x.stroke(M);x.fill(M)}}x.globalAlpha=1;x.fillStyle=or(0,200,0,200);x.fill(M);x.restore();
 g=x.createLinearGradient(0,600,0,960);g.addColorStop(0,'#0b070800');g.addColorStop(1,'#0b0708f5');x.fillStyle=g;x.fillRect(0,600,W,H-600);g=x.createLinearGradient(0,60,0,330);g.addColorStop(0,'#0b0708f5');g.addColorStop(.35,'#0b0708c8');g.addColorStop(1,'#0b070800');x.fillStyle=g;x.fillRect(0,0,W,330);
 /* grain */
 const b=document.createElement('canvas');b.width=b.height=256;const bx=b.getContext('2d'),d=bx.createImageData(256,256);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=Math.random()*255;d.data[i+3]=15}bx.putImageData(d,0,0);x.fillStyle=x.createPattern(b,'repeat');x.fillRect(0,0,W,H);
 x.strokeStyle=or(0,H);x.lineWidth=3;x.beginPath();x.roundRect(34,34,W-68,H-68,44);x.stroke();x.globalAlpha=.4;x.lineWidth=1.5;x.beginPath();x.roundRect(50,50,W-100,H-100,34);x.stroke();x.globalAlpha=1;
 x.textAlign='center';x.textBaseline='alphabetic';const ec=(t,y,f,co,max=W-180)=>{x.font=f;let s=parseFloat(f.match(/(\d+)px/)[1]);while(x.measureText(t).width>max&&s>20){s-=2;x.font=f.replace(/\d+px/,s+'px')}x.fillStyle=co;x.fillText(t,W/2,y);if(f.includes('Bodoni')){x.strokeStyle=co;x.lineWidth=1.6;x.lineJoin='round';x.strokeText(t,W/2,y)}return s};
 const coupe=(t,f,max)=>{x.font=f;const l=[''];for(const m of t.split(' ')){const e=l[l.length-1]?l[l.length-1]+' '+m:m;if(x.measureText(e).width>max&&l[l.length-1])l.push(m);else l[l.length-1]=e}return l};
 /* lignes équilibrées : la plus petite largeur qui garde le même nombre de lignes */
 const equi=(t,f,max)=>{const n=coupe(t,f,max).length;let w=max;while(w>200&&coupe(t,f,w-20).length===n)w-=20;return coupe(t,f,w)};
 ec('Nuit blanche',150,`italic 600 74px ${T}`,or(90,150,300,780));
 const r=soiRang(o),m=r[0]?.[1]||0,win=r.filter(([,p])=>p===m).map(([n])=>n),po=soiPortraits(o),ph=o.ph[o.phk],n=r.length;
 let y=n>8?870:920;
 if(m){ec(win.length>1?'Égalité entre':'La nuit est à',y,`400 38px ${U}`,'#c4b29f');y+=112;ec(win.length>3?`${win.length} personnes`:win.join(win.length>2?', ':' et '),y,`600 128px ${T}`,or(y-90,y+10,240,840))}else{y+=112;ec('Quelle soirée',y,`600 128px ${T}`,or(y-90,y+10,240,840))}
 y+=58;const dt=new Date(o.deb).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'});ec(`${dt.charAt(0).toUpperCase()+dt.slice(1)}, ${o.faits.length} ${o.faits.length>1?'jeux':'jeu'}`,y,`400 32px ${U}`,'#c4b29f');y+=52;
 /* les portraits, sur une ou deux colonnes, avec la place qui reste */
 let lp=null,hp=0;if(ph){for(const s of [54,46,40,34]){lp=equi(`«\u00a0${ph.q}\u00a0»`,`italic 600 ${s}px ${T}`,W-220);hp=lp.length*s*1.2+92;lp.s=s;if(lp.length<4)break}}
 const bas=H-96-hp,co=n>6?2:1,li=Math.ceil(n/co),hl=Math.min(n>6?108:n<4?156:118,(bas-y)/li),lw=co>1?(W-176)/2:W-200;y+=Math.max(0,(bas-y-hl*li)*.4);
 r.forEach(([nom,p],i)=>{const cx=co>1?80+(i%2)*(lw+16):100,cy=y+Math.floor(i/co)*hl,ho=hl-14,un=p===m&&m>0;x.fillStyle=un?or(cy,cy+ho,cx,cx+lw):'#0c0708d9';x.beginPath();x.roundRect(cx,cy,lw,ho,24);x.fill();if(!un){x.strokeStyle='#d2a85655';x.lineWidth=1.5;x.stroke()}
  const R=ho*.32,k=Math.min(1.3,ho/98);x.fillStyle=COUL[Math.max(0,o.pl.indexOf(nom))%12];x.beginPath();x.arc(cx+24+R,cy+ho/2,R,0,7);x.fill();x.strokeStyle=un?'#1c0c0c':'#f3dda6a6';x.stroke();x.fillStyle='#f4ead7';x.textAlign='center';x.font=`600 ${R*1.05}px ${T}`;x.fillText([...nom][0].toUpperCase(),cx+24+R,cy+ho/2+R*.36);
  x.textAlign='left';const tx=cx+48+2*R,mx=lw-(tx-cx)-(co>1?70:120),fit=(t,f,yy,cc)=>{x.font=f;let s=parseFloat(f.match(/([\d.]+)px/)[1]);while(x.measureText(t).width>mx&&s>15){s-=1;x.font=f.replace(/[\d.]+px/,s+'px')}x.fillStyle=cc;x.fillText(t,tx,yy)};
  fit(nom,`500 ${Math.round((co>1?33:40)*k)}px ${U}`,cy+ho*.44,un?'#1c0c0c':'#f4ead7');fit(po[nom][0]+(co<2&&po[nom][1]?', '+po[nom][1]:''),`400 ${Math.round((co>1?24:30)*k)}px ${U}`,cy+ho*.8,un?'#43241a':'#d9c08a');
  x.textAlign='right';x.font=`600 ${Math.round((co>1?44:58)*k)}px ${T}`;x.fillStyle=un?'#1c0c0c':'#f3dda6';x.fillText(p,cx+lw-28,cy+ho*.66);x.strokeStyle=x.fillStyle;x.lineWidth=1.6;x.strokeText(p,cx+lw-28,cy+ho*.66)});
 if(lp){let py=bas+44+lp.s*.7;x.textAlign='center';x.font=`italic 600 ${lp.s}px ${T}`;x.fillStyle='#f4ead7';for(const t of lp){x.fillText(t,W/2,py);x.strokeStyle='#f4ead7';x.lineWidth=1.2;x.strokeText(t,W/2,py);py+=lp.s*1.2}x.font=`400 30px ${U}`;x.fillStyle='#c4b29f';x.fillText(ph.n,W/2,py+6)}
 return new Promise(r=>c.toBlob(r,'image/png'))}

ajoute('so',{
 nom:"La soirée", min:2,
 joueurs:"2 à 12 joueurs",
 accroche:"L'appli enchaîne les jeux, vous jouez.",
 regles:{
  but:"Passer une soirée entière sans jamais se demander à quoi on joue.",
  etapes:[
   ["Réglez une seule fois", "Les prénoms, l'ambiance, la durée. L'appli s'occupe du reste."],
   ["Les jeux s'enchaînent", "Des versions courtes, choisies pour votre ambiance et votre nombre. Un jeu ne vous dit rien ? Touchez « Autre jeu »."],
   ["Les points s'additionnent", "3 points au premier de chaque jeu, 2 au deuxième, 1 au troisième. À deux, un point par jeu gagné. Les Questions ne comptent pas."],
   ["Gardez les phrases cultes", "Quelqu'un sort une énormité ? Menu, puis « Garder une phrase culte »."]],
  exemple:"Sept jeux plus tard, Inès gagne avec 14 points, et Tom repart avec le titre de Mytho de la soirée.",
  fin:"Le plus de points à la fin. Chacun reçoit son portrait, et une carte souvenir à partager."},
 options:{soa:'tout',sod:'n',sol:'amis'},
 actions:{
  soire(){const o=S.so;S.sel='so';if(o&&o.s==='fin'){S.v='so';return}if(o&&S.g?.so&&o.s==='jeu'){S.v='game';return}if(o&&o.s==='jeu')o.s='inter';A.open('so')},
  soil(x){S.opt.sol=x},soia(x){S.opt.soa=x},soid(x){S.opt.sod=x},
  soist(){const p=S.opt,pl=[...S.pl];S.mv={};S.so={s:'inter',i:0,n:SOID[p.sod][2],pl,amb:p.soa,lien:p.sol,t:'',der:'',faits:[],tot:Object.fromEntries(pl.map(n=>[n,0])),gain:{},st:{},ph:[],phk:0,deb:Date.now(),vue:''};soiChoix(S.so);S.v='so'},
  soiva(){const o=S.so,t=o.t;S.g=Object.assign({t},JEUX[t].depart([...o.pl],{...S.opt,...soiOpt(o)}),{so:1});o.s='jeu';S.v='game';if(!S.vu[t])setTimeout(()=>{if(S.v==='game'&&S.g?.t===t)montreRegles(t)},calme()?0:500)},
  soiau(){soiChoix(S.so,S.so.t)},
  soif(_,g){const o=S.so,p=soiPoints(g),q=soiJou(g);o.gain=p;for(const n in p)o.tot[n]=(o.tot[n]||0)+p[n];for(const [k,v] of Object.entries(JEUX[g.t].traits?.(g)||{}))v.forEach((x,i)=>{const e=o.st[k]=o.st[k]||{};e[q[i]]=(e[q[i]]||0)+(+x||0)});soiSuite(o,g.t)},
  soips(_,g){S.so.gain={};soiSuite(S.so,g.t)},
  soijo(){S.so.s='pl';S.pl=[...S.so.pl]},
  soipk(){const o=S.so;o.pl=[...S.pl];for(const n of o.pl)if(o.tot[n]==null)o.tot[n]=0;for(const n in o.tot)if(!o.pl.includes(n)&&!o.tot[n]&&!Object.values(o.st).some(v=>v[n]))delete o.tot[n];o.s='inter';if(JEUX[o.t].min>o.pl.length)soiChoix(o,o.t)},
  soiop(){setTimeout(soiOptions)},soiq(){setTimeout(soiPhrase)},
  soicl(){setTimeout(()=>feuille(`<div class="rgt">${embleme('so')}<span class="enseigne">Classement</span>${croix}</div><div class="rgc" style="padding-bottom:1.6rem">${soiTable(S.so)}</div>`,'so'))},
  soien(){const o=S.so;o.fini=Date.now();if(o.faits.length){o.s='fin';o.vue='';o.t=''}else{S.so=null;S.v='home'}if(S.v==='game'||S.so)S.v='so';S.g=null},
  soipl(){const o=S.so;if(o.n<50)o.n=o.faits.length+1;o.i=o.faits.length;o.s='inter';soiChoix(o)},
  soine(){S.pl=[...S.so.pl];S.so=null},
  soivu(x){S.so.vue=x},
  soiph(x){S.so.phk=+x},
  soiph1(f){const t=f.querySelector('#phq').value.trim().replace(/^[«"“]\s*|\s*[»"”]$/g,''),o=S.so,i=+(f.querySelector(':checked')?.value||0);if(t){o.ph.push({q:t,n:o.pl[i]});o.phk=o.ph.length-1}},
  soisha(){const m=t=>{const e=$('souvm');if(e)e.textContent=t};if(!soiImg)return m('L\'image arrive, réessaie dans une seconde.');const f=new File([soiImg.b],'nuit-blanche.png',{type:'image/png'});
   if(navigator.canShare?.({files:[f]}))navigator.share({files:[f]}).catch(e=>{if(e.name!=='AbortError')m('Le partage n\'a pas marché. Appuie longtemps sur l\'image pour l\'enregistrer.')});
   else{const a=document.createElement('a');a.href=soiImg.u;a.download='nuit-blanche.png';a.click();m('Image téléchargée. Sinon, appuie longtemps dessus.')}}
 }
});
function soiSuite(o,t){o.faits.push(t);o.der=t;o.i++;S.g=null;S.v='so';o.vue='';if(o.i>=o.n){o.s='fin';o.fini=Date.now();o.t=''}else{o.s='inter';soiChoix(o)}}
