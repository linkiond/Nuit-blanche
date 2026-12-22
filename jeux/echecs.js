/* ==================== Échecs ====================
   Tout le jeu est dans ce fichier : les cartes, les règles, les écrans et les actions.
   Le mode d'emploi est dans jeux/LISEZMOI.md */

/* ---------- Cartes ---------- */
/* Pas de cartes ici. Les règles viennent de chess.js, les dessins des pièces sont à nous. */

/* ---------- Mécanique ---------- */
const PIECES={p:'Pion',n:'Cavalier',b:'Fou',r:'Tour',q:'Dame',k:'Roi'};
const SOCLE='<path d="M11 39h23v-5H11z"/>';
const DESSIN={p:'<circle cx="22.5" cy="14.500" r="5.500"/><path d="M18.500 20h8l3.500 14H15z"/>',r:'<path d="M12.500 8h5v4h2.500V8h5v4h2.500V8h5v10h-20z"/><path d="M15.500 18h14l1.500 16H14z"/>',b:'<circle cx="22.500" cy="7" r="2.500"/><path d="M22.500 10q9 7 7 14-1 3-3 5h-8q-2-2-3-5-2-7 7-14z"/><path d="M18 29h9l2.500 5h-14zM22.500 15v7M19 18.500h7"/>',n:'<path d="M13.500 34q0-9 9-15l-6 2-4.500 4-4-4.500L15 10l4-2 1-4 5 3.500q9 3.500 8.500 26.500z"/><path d="M19 12.500v.5"/>',q:'<path d="m9 13 6 13h15l6-13-8 7-1.500-11-4 10-4-10L17 20z"/><circle cx="9" cy="11.500" r="2"/><circle cx="18.500" cy="7.500" r="2"/><circle cx="26.500" cy="7.500" r="2"/><circle cx="36" cy="11.500" r="2"/><path d="M15 26h15l1.500 8h-18z"/>',k:'<path d="M22.500 3v9M18.500 6.500h8" fill="none"/><path d="M22.500 12q-3 3-2 8-9-6-11 0-1 5 5 8h16q6-3 5-8-2-6-11 0 1-5-2-8z"/><path d="M14.500 28h16l1.500 6H13z"/>'};
const piece=(t,c,px,tete)=>`<svg viewBox="0 0 45 45" class="${c==='w'?'pb':'pn'}${tete?' tete':''}"${px?` style="width:${px}px;height:${px}px"`:''} aria-hidden="true">${DESSIN[t]}${SOCLE}</svg>`;
let ecC=null,ecK='';
function echiquier(g){const k=g.mv.join(' ');if(!ecC||ecK!==k){ecC=new Chess();g.mv.forEach(m=>ecC.move(m));ecK=k}return ecC}
function ecJoue(g,m){const c=echiquier(g),x=c.move(m);if(!x)return;g.mv.push(x.san);ecK=g.mv.join(' ');g.sel=null;g.pr=null;joueSon(x.captured?'prise':'pose');
 const q=x.color==='w'?'Les blancs gagnent':'Les noirs gagnent';
 if(c.in_checkmate())g.res=`Échec et mat. ${q}`;else if(c.in_stalemate())g.res='Pat. Match nul';else if(c.insufficient_material())g.res='Plus assez de pièces. Match nul';else if(c.in_threefold_repetition())g.res='Trois fois la même position. Match nul';else if(c.in_draw())g.res='Cinquante coups sans prise. Match nul';else return;g.s='end'}

ajoute('ec',{
 nom:"Échecs", min:0, son:true,
 joueurs:"2 joueurs",
 accroche:"À deux sur le même téléphone.",
 regles:{
  but:"Mettre le roi d'en face échec et mat.",
  etapes:[
   ["Touche une pièce", "Les cases où elle peut aller s'allument."],
   ["Touche la case", "La pièce s'y pose. Les coups interdits sont impossibles."],
   ["Posé ou passé", "Le téléphone reste à plat entre vous, ou le plateau pivote et vous vous le passez."]],
  exemple:"Pour roquer, touche ton roi, puis la case deux cases plus loin. La tour suit toute seule.",
  fin:"Échec et mat, abandon, ou nulle d'un commun accord."},
 options:{ec:'t'},
 /* choix proposés avant de jouer */
 reglages:o=>pan('Vous jouez comment ?',choix([['t','Téléphone posé','À plat entre vous, les pièces noires sont retournées'],['p','On se le passe','Le plateau pivote à chaque coup']],'ecm',o.ec)),
 /* début de partie : pl = les prénoms, o = les choix */
 depart(pl,o){return {s:'ecj',or:o.ec,mv:[],sel:null,pr:null,cf:null,res:''}},
 /* écran à afficher selon l'étape g.s */
 ecran(g){const c=echiquier(g),tour=c.turn(),pose=g.or==='t',inv=!pose&&tour==='b',co=inv?'hgfedcba':'abcdefgh',ra=inv?'12345678':'87654321',v=g.sel?c.moves({square:g.sel,verbose:true}).map(m=>m.to):[],h=c.history({verbose:true}),d=h[h.length-1];
 const nom=x=>x==='w'?'Blancs':'Noirs',pris=x=>{const l=h.filter(m=>m.captured&&m.color===x).map(m=>m.captured).sort((a,b)=>'qrbnp'.indexOf(a)-'qrbnp'.indexOf(b));return `<span style="display:flex">${l.map(p=>piece(p,x==='w'?'b':'w',18)).join('')}</span>`};
 const jo=(x,t)=>`<div class="jo${tour===x&&g.s!=='end'?' on':''}${t?' tete':''}"><b>${nom(x)}${tour===x&&g.s!=='end'?c.in_check()?', échec':', à toi':''}</b>${pris(x)}</div>`;
 const pl=`<div id="ch">${[...ra].map(r=>[...co].map(f=>{const q=f+r,p=c.get(q),n=('abcdefgh'.indexOf(f)+ +r)%2===1;return `<button data-a="ecs" data-x="${q}" aria-label="${q}${p?', '+PIECES[p.type]+(p.color==='w'?' blanc':' noir'):''}" class="${n?'n':''}${d&&(d.from===q||d.to===q)?' d':''}${g.sel===q?' s':''}${p&&p.type==='k'&&p.color===tour&&c.in_check()?' e':''}${v.includes(q)?' v'+(p?' p':''):''}">${p?piece(p.type,p.color,0,pose&&p.color==='b'):''}</button>`}).join('')).join('')}</div>`;
 const haut=inv?'w':'b',bas=inv?'b':'w';
 let bas2;if(g.s==='end')bas2=`<p class="big" style="text-align:center">${g.res}</p>${btn('Revanche','start','','main','','autre')}${btn('Changer les réglages','cfg','','alt','','regl')}`;
 else if(g.pr)bas2=`<p style="text-align:center">Ton pion devient</p><div class="chips" style="justify-content:center">${['q','r','b','n'].map(p=>chip(PIECES[p],'ecp',p,false)).join('')}</div>`;
 else if(g.cf)bas2=`<p style="text-align:center">${g.cf==='r'?`${nom(tour)}, tu abandonnes ?`:'Vous êtes d\'accord tous les deux pour une nulle ?'}</p><div class="row">${btn('Oui','ecy')}${btn('Non','ecn','','alt')}</div>`;
 else bas2=`<div class="chips" style="justify-content:center">${chip('Annuler le coup','ecu','',false,h.length?'':'disabled')}${chip('Nulle','ecc','d',false)}${chip('Abandonner','ecc','r',false)}</div>`;
 return `<div class="in">${jo(haut,pose)}${pl}${jo(bas)}${bas2}</div>`},
 actions:{
  ecm(x){S.opt.ec=x},
  ecs(q,g){if(g.s==='end'||g.pr)return;const c=echiquier(g),p=c.get(q);g.cf=null;if(g.sel){const m=c.moves({square:g.sel,verbose:true}).filter(m=>m.to===q);if(m.length){if(m[0].promotion){g.pr={from:g.sel,to:q};return}return ecJoue(g,{from:g.sel,to:q})}}g.sel=p&&p.color===c.turn()&&g.sel!==q?q:null},
  ecp(x,g){ecJoue(g,{...g.pr,promotion:x})},
  ecu(_,g){g.mv.pop();g.sel=null},
  ecc(x,g){g.cf=x;g.sel=null},
  ecn(_,g){g.cf=null},
  ecy(_,g){const c=echiquier(g);g.res=g.cf==='d'?'Match nul, d\'un commun accord':c.turn()==='w'?'Les noirs gagnent par abandon':'Les blancs gagnent par abandon';g.cf=null;g.s='end'}
 },
 sansscore:true
});
