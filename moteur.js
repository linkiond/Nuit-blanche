/* Nuit blanche, moteur commun : état, boutons, cartes, navigation, sons, règles.
   Les jeux sont dans le dossier jeux, un fichier par jeu. Les sons sont dans sons.js, la soirée dans soiree.js, les cartes maison dans mescartes.js. */
const $=i=>document.getElementById(i),KEY='nuitblanche1';
const JEUX={},ORDRE=[],NOMS={};
/* état gardé dans l'appareil : v = page, sel = jeu choisi, pl = joueurs, opt = choix, g = partie en cours */
let S={v:'home',sel:'so',pl:[],pen:'gages',opt:{},used:{},son:'on',ban:[],vu:{},g:null,so:null,mes:{},mv:{},mest:'qs'},show=false,msg='',last=0,sec=0;
const A={};
/* chaque fichier de jeu s'inscrit ici */
function ajoute(k,j){JEUX[k]=j;ORDRE.push(k);NOMS[k]=j.nom;Object.assign(A,j.actions);S.opt={...j.options,...S.opt}}
const PEN={gages:'Gages',points:'Points',gorgees:'Gorgées',aveux:'Confession'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const rnd=n=>Math.floor(Math.random()*n);
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
/* Tirage : pas de répétition, et jamais une carte virée */
function draw(k,arr,ok){const tous=arr.map((_,i)=>i),v=tous.filter(i=>!S.ban.includes(String(arr[i]))&&(!ok||ok(arr[i]))),b=v.length?v:tous,u=(S.used[k]||[]).filter(i=>i<arr.length);
 let f=b.filter(i=>!u.includes(i)),r=u;if(!f.length){const d=b.length<2?[]:u.filter(i=>b.includes(i)).slice(-Math.floor(b.length/2));f=b.filter(i=>!d.includes(i));r=[...u.filter(i=>!b.includes(i)),...d]}const i=f[rnd(f.length)];S.used[k]=[...r,i];return arr[i]}
/* À deux, on évite les cartes qui parlent du groupe */
const duo=()=>(S.g?.pl||S.g?.p||S.pl).length<3;
/* une carte ajoutée par les joueurs, de temps en temps, jamais deux fois dans la partie ; sinon null */
function mienne(m){const v=S.mv[m]=S.mv[m]||[],l=(S.mes[m]||[]).filter(x=>!S.ban.includes(x)&&!v.includes(x));if(!l.length||Math.random()>.35)return null;const x=l[rnd(l.length)];v.push(x);return x}
const pourDeux=x=>!duo()||!/(\bici\b|groupe|chacun|voisin|tout le monde pendant)/i.test(x);
const virer=()=>`<button class="virer" data-a="ban">${ico('poub')}Virer cette carte</button>`;
function penalty(n){const g=S.g;
 if(S.pen==='gages')return draw('gage',GAGES,pourDeux);
 if(S.pen==='aveux')return draw('aveu',AVEUX,pourDeux);
 if(S.pen==='gorgees')return 'Deux gorgées. Avec ou sans alcool, ça compte pareil.';
 if(g.pts&&n!=null)g.pts[n]--;return n==null?'Rien de plus, la défaite suffit.':'Un point en moins.'}

/* ---------- Briques d'écran ---------- */
const COUL=['#82192a','#1c5c48','#2b4a86','#5b3a86','#98602a','#2a6d76','#7a2f5e','#56632a','#a3452f','#3d4490','#75592a','#1f6f5e'];
const IC={joue:'M8 5l11 7-11 7z',retour:'M15 5l-7 7 7 7',suiv:'M9 5l7 7-7 7',menu:'M5 7h14M5 12h14M5 17h14',regles:'M9 9.200a3.100 3.100 0 1 1 4.600 2.700c-1.100.700-1.600 1.300-1.600 2.500M12 18.200v.1',ok:'M5 12.500l4.500 4.500L19 7.500',non:'M6 6l12 12M18 6L6 18',autre:'M4 9.500a8 8 0 0 1 14-3l2 2M20 4v4.500h-4.500M20 14.500a8 8 0 0 1-14 3l-2-2M4 20v-4.500h4.500',poub:'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13',regl:'M4 8h7M17 8h3M4 16h3M13 16h7M14 5.500v5M10 13.500v5',drap:'M6 21V4h12l-3 4 3 4H6',des:'M5 5h14v14H5zM9 9v.1M15 15v.1M15 9v.1M9 15v.1M12 12v.1',feu:'M12 21c-4 0-6-3-6-6 0-4 4-5 4-11 4 2 8 6 8 11 0 3-2 6-6 6z',main:'M12 5v14M5 12l7 7 7-7',jeux:'M5 5h6v6H5zM13 5h6v6h-6zM5 13h6v6H5zM13 13h6v6h-6z',son:'M5 10v4h3l4 4V6L8 10zM16 9q2 3 0 6',bulle:'M5 5h14v10h-8l-4 4v-4H5zM9 10h6',lune:'M14 4a8.500 8.500 0 1 0 6.500 10.500A7 7 0 0 1 14 4z',part:'M12 15V4M8 7.500L12 3.500l4 4M6 11H5v9h14v-9h-1'};
const ico=n=>IC[n]?`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"${n==='joue'?' fill="currentColor"':''}/></svg>`:'';
const btn=(t,a,x='',c='main',d='',i='')=>`<button class="${c}" data-a="${a}" data-x="${esc(x)}" ${d}>${ico(i)}<span>${t}</span></button>`;
const chip=(t,a,x,on,d='')=>`<button data-a="${a}" data-x="${x}" aria-pressed="${on}" ${d}>${t}</button>`;
/* tuiles de choix : [clé, titre, explication, bloqué] */
const choix=(l,a,v)=>`<div class="choix">${l.map(([k,t,d,no])=>`<button data-a="${a}" data-x="${k}" aria-pressed="${String(v)===String(k)}" ${no?'disabled':''}>${t}${d?`<span>${d}</span>`:''}</button>`).join('')}</div>`;
const mid=h=>`<div class="in mid">${h}</div>`;
const rang=n=>{const l=S.v==='game'&&S.g?S.g.pl||S.g.p?.map(x=>x.n)||S.pl:S.pl;return Math.max(0,l.indexOf(n))};
const ava=n=>`<i class="ava" style="--j:${COUL[rang(n)%12]}" aria-hidden="true">${esc([...n][0].toUpperCase())}</i>`;
const tete=n=>`<div class="grand">${ava(n)}</div><p class="big">${esc(n)}</p>`;
const gens=(l,a)=>`<div class="gens">${l.map(([n,i])=>`<button class="qui" data-a="${a}" data-x="${i}">${ava(n)}<span>${esc(n)}</span></button>`).join('')}</div>`;
/* jeu affiché en ce moment */
const courant=()=>S.v==='game'&&S.g?S.g.t:S.v==='so'&&S.so?.s==='inter'?S.so.t:S.v in EMB?S.v:'reg';
const carte=(h,c='')=>`<div class="paquet ${c}"><article class="carte"><i class="coin">${embleme(courant())}</i><div class="face">${h}</div><i class="coin bas">${embleme(courant())}</i></article></div>`;
/* dos de carte : l'emblème qui rayonne */
const dos=h=>`<div class="paquet"><article class="carte dos"><div class="fond">${strates(courant(),8,15)}</div><div class="face">${h}</div></article></div>`;
/* texte de carte, plus petit quand il est long */
const q=(t,x='')=>`<p class="q${t.length>88?' l':''}">${x||esc(t)}</p>`;
const gate=(n,t)=>mid(dos(`<p class="dim">${t}</p><p>Passe le téléphone à</p><p class="big">${esc(n)}</p>`)+btn("C'est moi",'gate','','main tall'));
const scores=(pl,pts,u=p=>p)=>{const m=Math.max(...pts);return `<div class="tab">${pl.map((n,i)=>[n,pts[i]]).sort((a,b)=>b[1]-a[1]).map(([n,p])=>`<div class="sc${p===m&&m>0?' un':''}">${ava(n)}<span>${esc(n)}</span><b>${u(p)}</b></div>`).join('')}</div>`};
const rejouer=()=>S.g?.so?`<div class="go">${btn('La suite de la soirée','soif','','main tall','','suiv')}</div>`:`<div class="go"><div class="row">${btn('Rejouer','start','','main','','autre')}${btn('Réglages','cfg','','alt','','regl')}</div></div>`;
const PENT={gages:'Un défi à faire',points:'On compte, rien de plus',gorgees:'Avec ou sans alcool',aveux:'Un secret à lâcher'};
const enseigne=k=>`<span class="enseigne">${NOMS[k]}</span>`;
const lisible=x=>x.replace(/^\w\|/,'').replace(/\{j\}/g,'X');
const page=(t,h)=>`<div class="in regl"><header class="titre">${embleme(t)}<h2>${NOMS[t]}</h2></header>${h}</div>`;
const pan=(t,h)=>`<section class="pan"><h3>${t}</h3>${h}</section>`;
const go=(t,d='')=>`<div class="go">${btn(t,'start','','main tall',d,d?'':'joue')}</div>`;
const perd=(g,t)=>g.pt?carte(`<p class="dim">${t}</p>${q(g.pt)}`,'court'):'';
const fin=(g,t)=>`<div class="in"><h2>Fin de partie</h2>${scores(g.pl,g.pts)}${perd(g,`Dernière place pour ${esc(g.lose)}`)}<p class="dim">${t}</p>${rejouer()}</div>`;
function lastOne(g){g.pt='';const m=Math.min(...g.pts),l=g.pl.filter((_,i)=>g.pts[i]===m);if(l.length===1){g.lose=l[0];g.pt=penalty()}g.s='end'}
const SONS={on:['Toujours',"Le son passe même si l'iPhone est en silencieux. Dans les jeux à chrono, la musique de ce téléphone peut se couper, alors mets-la sur un autre appareil."],sil:['Comme le téléphone','En silencieux, les jeux se taisent. La musique continue.'],off:['Coupé','Aucun son.']};
function setupReg(){const b=S.ban,m=Object.values(S.mes).flat().length;return `<div class="in"><h2>Réglages</h2>${pan('Mes cartes',`<p class="dim">${m?`${m} ${m>1?'cartes à toi se mélangent':'carte à toi se mélange'} aux autres pendant les parties.`:'Ajoute vos dossiers et vos délires, ils se mélangent aux autres cartes.'}</p>${btn(m?'Voir mes cartes':'Ajouter des cartes','mesv','','alt')}`)}${pan('Son des jeux',choix(Object.entries(SONS).map(([k,x])=>[k,x[0]]),'sonk',S.son)+`<p class="dim">${SONS[S.son][1]}</p>${S.son==='off'?'':btn('Tester le son','sont','','alt','','son')}`)}${pan('Cartes virées',b.length?`<p>${b.length} ${b.length>1?'cartes ne reviendront plus':'carte ne reviendra plus'}. Touche une carte pour la remettre.</p><div class="list">${b.map((x,i)=>btn(esc(lisible(x)),'ban1',i,'alt rep')).join('')}</div>${msg?`<p role="status">${msg}</p>`:''}${btn('Copier la liste','banc')}${btn('Tout remettre','bano','','alt')}`:'<p class="dim">Une carte tombe à plat ? Touche « Virer cette carte » pendant la partie et elle ne reviendra plus.</p>')}</div>`}
const quiJoue=()=>pan('Qui joue ?',`${S.pl.length?`<div class="gens">${S.pl.map((p,i)=>`<button class="qui" data-a="del" data-x="${i}" aria-label="Retirer ${esc(p)}">${ava(p)}<span>${esc(p)}</span><b class="x">${ico('non')}</b></button>`).join('')}</div>`:''}<form id="add"><input id="nom" maxlength="16" placeholder="Ajoute un prénom" aria-label="Prénom du joueur" autocomplete="off" enterkeyhint="done"><button class="main">Ajouter</button></form>${msg?`<p role="alert">${msg}</p>`:''}`);
const penalites=()=>pan('Et si tu perds ?',choix(Object.entries(PEN).map(([k,l])=>[k,l,PENT[k]]),'pen',S.pen)+(S.pen==='gorgees'?'<p class="dim">Le soft et l\'eau comptent autant que le reste. Personne ne force personne.</p>':''));
/* page d'avant partie, la même pour tous les jeux */
function setup(){const t=S.v,o=S.opt,n=S.pl.length;if(t==='reg')return setupReg();if(t==='so')return soiPage();if(t==='mes')return mesPage();const j=JEUX[t],ok=n>=j.min;let h='';
 if(j.min)h+=quiJoue();
 h+=j.reglages?.(o,n)||'';
 if(j.min)h+=penalites();
 h+=mesLien(t);
 return page(t,h+go(!j.min?'Commencer':ok?'Lancer la partie':`Il faut au moins ${j.min} joueurs`,ok?'':'disabled'))}
/* ---------- Écran allumé pendant une partie ---------- */
let verrou=null;async function eveil(on){try{if(on){if(!verrou||verrou.released)verrou=await navigator.wakeLock.request('screen')}else if(verrou){const v=verrou;verrou=null;await v.release()}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)eveil(S.v==='game'&&S.g?.s!=='end')});
/* ---------- Accueil : l'emblème se transforme quand on glisse ---------- */
const encours=k=>k==='so'?!!S.so&&S.so.s!=='fin':S.g&&!S.g.so&&S.g.t===k&&S.g.s!=='end',calme=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,large=()=>innerWidth>=innerHeight;
const voisin=d=>{const l=ORDRE.length;return ORDRE[(ORDRE.indexOf(S.sel)+d+l)%l]};
let tour=0,glisse=0;
function vers(k,sens=1){const e=Decor.e;if(k===S.sel&&!e.m)return;if(e.b!==k){if(e.m>.5)e.a=e.b;e.m=0;e.b=k}S.sel=k;majAccueil(sens);const moi=++tour;
 Decor.anime({m:1},Math.max(280,700*(1-e.m)),t=>t<.5?2*t*t:1-(2-2*t)**2/2).then(()=>{if(moi!==tour)return;e.a=k;e.m=0;Decor.charge(voisin(1));Decor.charge(voisin(-1));Decor.reveille()});garde()}
function accueil(){Decor.init($('decor'));
 $('dock').innerHTML=ORDRE.filter(k=>k!=='so').map(k=>`<button data-a="sel" data-x="${k}" aria-label="${esc(NOMS[k])}">${embleme(k)}<span>${NOMS[k]}</span></button>`).join('');
 $('bso').innerHTML=embleme('so')+'<span>Soirée</span>';$('breg').innerHTML=ico('regl')+'<span>Réglages</span>';
 const h=$('home');let x0=null,y0=0,t0=0,dx=0,tire=false;
 const c=$('cartel').firstElementChild,pose=(g,o)=>{c.style.setProperty('--g',g);c.style.setProperty('--o',o)};
 h.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('#dock,#lance'))return;x0=e.clientX;y0=e.clientY;t0=performance.now();dx=0;tire=false});
 addEventListener('pointermove',e=>{if(x0==null||S.v!=='home')return;dx=e.clientX-x0;if(!tire){if(Math.abs(dx)<9)return;if(Math.abs(e.clientY-y0)>Math.abs(dx)*1.4){x0=null;return}tire=true;tour++;const d=Decor.e;if(d.m>.5)d.a=d.b;d.m=0;d.a=S.sel}
  const b=voisin(dx<0?1:-1),m=Math.min(1,Math.abs(dx)/(Math.min(innerWidth,620)*.8));Decor.e.b=b;Decor.anime({m},60);pose(dx*.55+'px',Math.max(0,1-m*1.9))});
 const lache=()=>{if(x0==null)return;x0=null;if(!tire)return;tire=false;glisse=performance.now();const v=Math.abs(dx)/(performance.now()-t0),k=voisin(dx<0?1:-1);pose('0px',1);if(Math.abs(dx)>innerWidth*.2||v>.45&&Math.abs(dx)>28)vers(k,dx<0?1:-1);else{const moi=++tour;Decor.anime({m:0},260).then(()=>{if(moi===tour)Decor.e.b=S.sel})}};
 addEventListener('pointerup',lache);addEventListener('pointercancel',lache);
 addEventListener('keydown',e=>{if($('feuille').open||e.target.closest?.('input'))return;if(S.v==='home'){if(e.key==='ArrowRight')vers(voisin(1),1);if(e.key==='ArrowLeft')vers(voisin(-1),-1)}else if(e.key==='Escape'){if(S.v==='game')montreMenu();else{A.home();render()}}});
 let r=0;addEventListener('resize',()=>{clearTimeout(r);r=setTimeout(()=>{if(S.v==='home')tailleNom();ambiance()},120)});document.fonts?.ready.then(()=>{if(S.v==='home')tailleNom()})}
/* le titre prend la largeur disponible, sur une ligne */
function tailleNom(){const n=$('titre'),l=$('cartel').firstElementChild.clientWidth;if(!l)return;const c=tailleNom.c=tailleNom.c||document.createElement('canvas').getContext('2d');c.font='600 100px "Bodoni Moda",Didot,Georgia,serif';const w=c.measureText(NOMS[S.sel]).width/100,rem=parseFloat(getComputedStyle(document.documentElement).fontSize);n.style.setProperty('--tn',Math.min(4.4,l*.985/w/rem).toFixed(2)+'rem')}
function majAccueil(sens){const k=S.sel,j=JEUX[k];$('titre').textContent=j.nom;$('acc').textContent=j.accroche;$('nbj').textContent=encours(k)?k==='so'?'Soirée en cours':'Partie en cours':j.joueurs;typo($('cartel'));tailleNom();
 if(sens){const c=$('cartel').firstElementChild;c.style.setProperty('--sens',sens);c.classList.remove('neuf');void c.offsetWidth;c.classList.add('neuf')}
 $('home').querySelectorAll('[data-a=sel]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.x===k));$('centre').setAttribute('aria-label',k==='so'?'Lancer une soirée':'Jouer à '+j.nom);
 if(!Decor.pret)$('centre').innerHTML=strates(k,8,15,'repli');
 $('lance').innerHTML=btn('Règles','regles','','alt','','regles')+btn(encours(k)?'Reprendre':k==='so'?'Commencer':'Jouer','joue','','main tall','','joue')}
/* ---------- Décor selon l'écran : plein cadre à l'accueil, tamisé pendant qu'on joue ---------- */
let amb='';
function ambiance(){if(!Decor.pret)return;const h=S.v==='home',g=S.g,k=h?S.sel:courant(),bombe=S.v==='game'&&g?.s==='bp',vit=S.v==='so'&&['inter','fin'].includes(S.so?.s),W=innerWidth,H=innerHeight,m=(h?'h':bombe?'b':(vit?'v':'p')+k)+W+'x'+H;if(m===amb)return;const d0=!amb;amb=m;const e=Decor.e,r=$('scene').getBoundingClientRect();
 if(vit&&!d0&&e.b!==k){tour++;const moi=tour;if(e.m>.5)e.a=e.b;e.m=0;e.b=k;Decor.anime({m:1},900,t=>t<.5?2*t*t:1-(2-2*t)**2/2).then(()=>{if(moi===tour){e.a=k;e.m=0}})}
 else if(!h&&e.b!==k||!h&&!e.m&&e.a!==k){tour++;Decor.anime({m:0},1);e.a=e.b=k;e.m=0}
 const c=h?{cx:(r.left+r.width/2)/W,cy:(r.top+r.height/2)/H,u:Math.min(r.width*.31,r.height*.385,330),z:1,d:0,v:large()?[1,.40,.62,.22]:[0,(r.bottom-r.height*.10)/H,Math.min(1,(r.bottom+H*.16)/H),.2]}
  :vit?S.so.s==='fin'?{cx:.5,cy:large()?.5:.2,u:Math.min(W,H)*.26,z:1.3,d:.62,v:[0,.3,1,.3]}:large()?{cx:.27,cy:.52,u:Math.min(W*.17,H*.27),z:1,d:0,v:[1,.42,.66,.16]}:{cx:.5,cy:.29,u:Math.min(W*.27,H*.15),z:1,d:0,v:[0,.42,.64,.14]}
  :bombe?{cx:.5,cy:large()?.42:.36,u:Math.min(W*.3,H*.24),z:1,d:0,v:[0,.5,.8,.22]}:{cx:.5,cy:.42,u:Math.min(W,H)*.3,z:2.1,d:.84,v:[0,.7,1.2,.7]};
 Decor.fige(false);if(d0){Object.assign(e,c);Decor.reveille();if(!h&&!vit)Decor.fige(true)}else Decor.anime(c,h?750:950).then(()=>{if(amb===m)Decor.fige(!h&&!bombe&&!vit)})}
/* la flamme bat au rythme de la mèche, x va de 1 à 0 */
function bat(x){if(Decor.pret)Decor.anime({z:1.16-.08*x},50).then(()=>Decor.anime({z:1},220))}
/* ---------- Feuille du bas : règles et menu ---------- */
let pause=0;
function feuille(h,c=''){const f=$('feuille');f.className=c;f.innerHTML=h;typo(f);if(!f.open){pause=Date.now();f.tabIndex=-1;f.showModal();f.focus()}f.querySelector('.rgc')?.scrollTo(0,0)}
function ferme(){const f=$('feuille');if(!f.open)return;f.close();reprend()}
const croix=`<button class="ferme" data-a="ferme" aria-label="Fermer">${ico('non')}</button>`;
function montreRegles(k,c=''){const r=JEUX[k].regles;S.vu[k]=1;feuille(`<div class="rgt">${embleme(k)}${enseigne(k)}${croix}</div><div class="rgc"><p class="but">${r.but}</p><ol>${r.etapes.map(([t,x])=>`<li><b>${t}</b><span>${x}</span></li>`).join('')}</ol><div class="ex"><b>Exemple</b>${r.exemple}</div><div class="ex fin"><b>Qui gagne ?</b>${r.fin}</div></div><div class="rgb ${k}">${btn("C'est compris",'ferme','','main','','ok')}</div>`,k+' '+c)}
function montreMenu(){const t=S.g.t,f=S.g.s==='end';if(S.g.so)return soiMenu(t,f);feuille(`<div class="rgt">${embleme(t)}${enseigne(t)}${croix}</div><div class="rgb" style="padding-top:22px">${btn(f?'Revenir aux scores':'Reprendre','ferme','','main','','joue')}${btn('Règles du jeu','regles','','alt','','regles')}${f||JEUX[t].sansscore?'':btn('Terminer et voir les scores','stop','','alt','','drap')}${btn('Arrêter et changer les réglages','cfg','','alt','','regl')}${btn('Choisir un autre jeu','home','','alt','','jeux')}<small>Ta partie reste en mémoire tant que tu n'en lances pas une autre.</small></div>`,t)}
/* ---------- Effets ---------- */
/* la carte jouée part sur le côté */
function vole(sens){const c=document.querySelector('#app .carte');if(!c||calme())return;const r=c.getBoundingClientRect(),k=c.cloneNode(true),b=document.createElement('div');k.className+=' vol';Object.assign(k.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});b.className=courant();b.append(k);document.body.append(b);
 k.animate([{transform:'none',opacity:1},{transform:`perspective(1200px) translateX(${sens*-62}vw) rotateY(${sens*38}deg) rotate(${sens*-5}deg)`,opacity:0}],{duration:460,easing:'cubic-bezier(.45,0,.75,.5)',fill:'forwards'});setTimeout(()=>b.remove(),470)}
/* pluie de feuilles d'or */
function fete(n=90){if(calme())return;$('fete')?.remove();const c=document.createElement('canvas');c.id='fete';const d=Math.min(devicePixelRatio||1,2),W=innerWidth,H=innerHeight;c.width=W*d;c.height=H*d;document.body.append(c);const x=c.getContext('2d');x.scale(d,d);const T=['#f3dda6','#d2a856','#b98a3a','#fff3d0','#82192a'],P=Array.from({length:n},(_,i)=>({x:Math.random()*W,y:-20-Math.random()*H*.5,v:1.6+Math.random()*2.6,a:Math.random()*6,r:.03+Math.random()*.07,s:3+Math.random()*6,b:Math.random()*6,c:T[i%5]}));let t0=0;
 const f=t=>{if(!c.isConnected)return;t0=t0||t;if(t-t0>3600)return c.remove();x.clearRect(0,0,W,H);x.globalAlpha=Math.min(1,(3600-(t-t0))/900);for(const p of P){p.y+=p.v*1.4;p.b+=.03;p.x+=Math.sin(p.b)*1.1;p.a+=p.r;x.save();x.translate(p.x,p.y);x.rotate(p.b);x.scale(1,Math.cos(p.a*2));x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/2,p.s,p.s*1.5);x.restore()}requestAnimationFrame(f)};requestAnimationFrame(f)}
/* ---------- Actions communes ---------- */
Object.assign(A,{
home(){if(S.v==='mes'&&mesDe!=='home'){S.v=mesDe;return}if(S.v==='game'&&S.g)S.sel=S.g.so?'so':S.g.t;else if(JEUX[S.v])S.sel=S.v;S.v='home'},
open(x){if(x!=='reg')S.sel=x;S.v=x;msg='';if(x!=='so'&&JEUX[x]&&!S.vu[x])setTimeout(()=>{if(S.v===x)montreRegles(x)},calme()?0:650)},
sel(x){vers(x,ORDRE.indexOf(x)<ORDRE.indexOf(S.sel)?-1:1)},tourne(x){vers(voisin(+x),+x)},
fiche(){if(performance.now()-glisse>120)A.joue()},joue(){if(S.sel==='so')A.soire();else if(encours(S.sel))S.v='game';else A.open(S.sel)},
cfg(){S.v=S.g.t;S.g=null},del(x){S.pl.splice(+x,1)},pen(x){S.pen=x},gate(){show=true},
sonk(x){S.son=x;silence();if(x!=='off'){audio();joueSon('tinte')}},
sont(){audio();joueSon('gagne')},
bano(){S.ban=[]},
ban1(x){S.ban.splice(+x,1)},
banc(){const t=S.ban.map(lisible).join('\n');try{navigator.clipboard.writeText(t).then(()=>{msg='Liste copiée.';render()},()=>{msg='Copie refusée. Sélectionne le texte à la main.';render()})}catch(e){msg='Copie impossible ici.'}},
ban(_,g){JEUX[g.t].vire?.(g)},
start(){const t=S.v==='game'?S.g.t:S.v,j=JEUX[t];S.vu[t]=1;S.mv={};j.reglages?.(S.opt,S.pl.length);S.g={t,pl:[...S.pl]};S.g=Object.assign({t},j.depart([...S.pl],S.opt));S.v='game'},
stop(_,g){(JEUX[g.t].fin||lastOne)(g)}});
/* ---------- Rendu ---------- */
function typo(r){const w=document.createTreeWalker(r,4);let n;while(n=w.nextNode()){const u=n.data.replace(/ ([?!:;»%€])/g,'\u00a0$1').replace(/« /g,'«\u00a0').replace(/(\d) (?=\d{3}|km|h\b)/g,'$1\u00a0').replace(/([a-zà-ÿ])-(?=(moi|toi|les?|la|lui|leur|nous|vous|en|y|ils?|elles?|on|tu|t)(?![a-zà-ÿ]))/gi,'$1-\u2060');if(u!==n.data)n.data=u}}
const garde=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
let cle='';
/* résumé de l'écran : les mouvements ne se jouent que s'il change */
const ecran=()=>{const g=S.g,o=S.so;return S.v==='so'&&o?['so',o.s,o.i,o.t,o.vue||''].join('|'):S.v!=='game'||!g?S.v:[g.t,g.s,+show,g.k??'',g.n??'',g.i??'',g.t==='ec'||g.t==='tf'?'':g.h?g.h[g.i][0]:g.raw||g.q||'',g.pt||''].join('|')};
function render(sens=1){if(S.v==='game'&&!S.g)S.v='home';const home=S.v==='home',c=ecran(),neuf=c!==cle,avant=cle;cle=c;histoire();$('home').hidden=!home;$('app').hidden=home;
 if(home)majAccueil();
 else{const g=S.g,play=S.v==='game',t=play?g.t:S.v,av=avant.split('|'),flip=neuf&&play&&show,pioche=neuf&&play&&!flip&&g.s!=='tfs',meme=pioche&&av[0]===t&&av[2]!=='1';
  const h=play?JEUX[t].ecran(g):setup();if(meme&&h.includes('class="carte"')&&'qs av pf bo cg'.includes(t)&&g.s!=='pfc')vole(sens);
  if(neuf&&play&&!['bp','bx','pfc','pfv','tfq','tfs','tfn','play','pose','cgr','ecj'].includes(g.s)&&g.s!=='end')joueSon(flip?'retourne':'carte');
  $('app').className=[t,flip?'flip':pioche?'pioche':'',avant==='home'?'entree':'',t==='tf'&&play&&g.s==='tfs'?g.f?'faux':'vrai':'',neuf&&play&&g.s==='bx'?'secoue':''].filter(Boolean).join(' ');
  $('app').innerHTML=`<div class="top">${play?`<button class="rond" data-a="menu">${ico('menu')}Menu</button>`:`<button class="rond" data-a="home">${ico('retour')}${t==='mes'&&mesDe!=='home'?'Retour':'Jeux'}</button>`}${play?enseigne(t):t==='so'&&S.so?enseigne('so'):'<i></i>'}${JEUX[t]?`<button class="rond" data-a="regles">${ico('regles')}Règles</button>`:'<i></i>'}</div>`+h;typo($('app'));
  /* écran large : la carte à gauche, le reste à droite */
  const z=$('app').querySelector('.in'),p=z?.firstElementChild;if(p?.classList.contains('paquet')&&p.nextSibling){const d=document.createElement('div');d.className='suite';while(p.nextSibling)d.append(p.nextSibling);z.append(d);z.classList.add('cote')}
  if(neuf)$('fete')?.remove();
  if(neuf&&play&&avant.startsWith(t+'|')&&g.s==='end'&&!'av qs'.includes(t)&&!/nul/i.test(g.res||'')){fete();joueSon('gagne')}if(neuf&&play&&g.s==='cgr'&&g.ch===g.c)fete(36);
  if(neuf&&t==='so'&&S.so?.s==='fin'&&!S.so.vue&&!avant.startsWith('so|fin')){fete(150);joueSon('gagne')}soiApres?.()}
 ambiance();tick();eveil(S.v==='game'&&S.g.s!=='end');if(!['game','reg','so'].includes(S.v))silence();garde()}
/* Le bouton retour du téléphone ferme la feuille, puis ramène aux jeux */
let hist=false;
function histoire(){try{if(S.v!=='home'&&!hist){history.pushState({jeu:1},'');hist=true}else if(S.v==='home'&&hist){hist=false;history.back()}}catch(e){}}
addEventListener('popstate',()=>{if(!hist)return;hist=false;if($('feuille').open)ferme();else A.home();render()});
/* Pendant que la feuille est ouverte, les chronos attendent */
function reprend(){if(!pause)return;const d=Date.now()-pause,g=S.g;pause=0;if(S.v==='game'&&g)for(const k of ['go','end','flt'])if(typeof g[k]==='number'&&g[k]>0)g[k]+=d;if(S.v==='game'&&g?.s==='cgq')render()}
$('feuille').addEventListener('close',reprend);$('feuille').addEventListener('click',e=>{if(e.target===$('feuille'))ferme()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const a=b.dataset.a,f=$('feuille').open;
 if(a==='ferme')return ferme();if(a==='menu')return montreMenu();
 if(a==='regles')return montreRegles(S.v==='home'?S.sel:courant());
 if(f)ferme();if(a==='sel'||a==='tourne')return A[a](b.dataset.x);
 const now=performance.now();if(S.v==='game'&&!f&&now-last<(S.g?.t==='ec'?90:350))return;last=now;
 if(a!=='gate')show=false;if(S.v==='game')audio(calmeSon(S.g?.t));else if(S.v==='so')audio(true);msg='';A[a](b.dataset.x,S.g);render(a==='qb'?-1:1);if(!['umt','umth','mom','moa','ecs','ecp','ecu','ecc','ecn','qp','qd','pen','lvl','bok','bot','pfk','ninf','ghost','ecm','del','sonk','mest','mesd','soid','soia','soil','soiph'].includes(a))scrollTo(0,0)});
document.addEventListener('input',e=>{const g=S.g,i=e.target.id;if(i==='curs'){g.v=+e.target.value;const a=document.querySelector('.vif .aig');if(a)a.style.transform=`rotate(${g.v*1.8-90}deg)`}if(i==='f1')g.f[0]=e.target.value;if(i==='f2')g.f[1]=e.target.value});
document.addEventListener('submit',e=>{e.preventDefault();const fa=e.target.dataset.f;if(fa){if(e.target.closest('dialog'))ferme();else{msg='';show=false}A[fa](e.target,S.g);render();if(S.v==='game')scrollTo(0,0);return}if(e.target.id==='faux'){msg='';show=false;A.mof('',S.g);render();scrollTo(0,0);return}const n=$('nom').value.trim();msg='';
 if(!n)return;if(S.pl.some(p=>p.toLowerCase()===n.toLowerCase()))msg='Ce prénom est déjà pris.';else if(S.pl.length>=12)msg='12 joueurs maximum.';else S.pl.push(n);
 render();$('nom').focus()});

/* chaque jeu a son horloge, en pause quand la feuille est ouverte */
function tick(){const g=S.g;if(S.v==='game'&&g&&!$('feuille').open)JEUX[g.t].tic?.(g,Date.now())}
setInterval(tick,100);
function start(d){let o=d&&d.pl?d:null;if(!o)try{o=JSON.parse(localStorage.getItem(KEY))}catch(e){}
 if(o&&Array.isArray(o.pl)){const opt={...S.opt,...o.opt},neuf=!('so' in o);Object.assign(S,o);S.opt=opt;if(neuf)S.sel='so';if(!JEUX[S.sel])S.sel=ORDRE[0];const j=S.g&&JEUX[S.g.t];if(S.g&&(!j||j.valide&&!j.valide(S.g)))S.g=null;if(S.g&&S.g.s!=='end')S.sel=S.g.so?'so':S.g.t;if(S.v!=='home'&&!d?.pl)S.v='home'}
 Decor.e.a=Decor.e.b=S.sel;accueil();render()}
function demarre(){const hot=window.claude?.hot;hot?.snapshot?.(()=>S);hot?.ready?hot.ready(start):start(hot?.data)}
