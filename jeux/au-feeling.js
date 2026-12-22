/* ==================== Au feeling ====================
   Tout le jeu est dans ce fichier : les cartes, les règles, les écrans et les actions.
   Le mode d'emploi est dans jeux/LISEZMOI.md */

/* ---------- Cartes ---------- */
/* [extrême de gauche, extrême de droite] */
const AF=[
  ["Froid","Chaud"],
  ["Nul","Génial"],
  ["Sous-coté","Surcoté"],
  ["Pas cher","Hors de prix"],
  ["Ringard","Stylé"],
  ["Inutile","Indispensable"],
  ["Pas sexy","Très sexy"],
  ["Facile à faire","Impossible à faire"],
  ["Mauvaise habitude","Bonne habitude"],
  ["Un truc d'enfant","Un truc de vieux"],
  ["Ça se mange","Ça ne se mange vraiment pas"],
  ["Discret","Tape-à-l'œil"],
  ["Red flag","Green flag"],
  ["Un film à voir en solo","Un film à voir en bande"],
  ["Pardonnable","Impardonnable"],
  ["Banal","Bizarre"],
  ["Calme","Chaos total"],
  ["Mauvais premier date","Premier date parfait"],
  ["Personne ne le fait","Tout le monde le fait"],
  ["Ça sent mauvais","Ça sent bon"],
  ["Doux","Qui pique"],
  ["Un petit mensonge","Un énorme mensonge"],
  ["Son pour dormir","Son pour danser"],
  ["Métier tranquille","Métier de fou"],
  ["Petit plaisir","Grand luxe"],
  ["Romantique","Gênant"],
  ["À faire le matin","À faire la nuit"],
  ["Dangereux","Sans aucun risque"],
  ["Célébrité oubliée","Célébrité mondiale"],
  ["Pas drôle","À mourir de rire"],
  ["Cadeau raté","Cadeau parfait"],
  ["Léger","Lourd"],
  ["Triste","Joyeux"],
  ["Ça vieillit mal","Ça vieillit bien"],
  ["Moche mais pratique","Beau mais inutile"],
  ["Animal mignon","Animal flippant"],
  ["Talent naturel","Des années de travail"],
  ["À dire à ses parents","À cacher à ses parents"],
  ["Plat de cantine","Plat de grand chef"],
  ["Facile à oublier","Inoubliable"],
  ["Ça passe à 20 ans","Ça passe à 60 ans"],
  ["Truc de solitaire","Truc de groupe"],
  ["Méchant de film raté","Méchant de film culte"],
  ["Ça détend","Ça stresse"],
  ["Rapide","Interminable"],
  ["Vacances ratées","Vacances de rêve"],
  ["Ça se fait à deux","Ça ne se fait surtout pas à deux"],
  ["Petit effort","Effort de titan"],
  ["Truc de riche","Truc de fauché"],
  ["Normal au travail","Virable au travail"],
  ["Fragile","Indestructible"],
  ["Surcoté au lit","Sous-coté au lit"],
  ["Excuse pourrie","Excuse en béton"],
  ["Musique d'enterrement","Musique de mariage"],
  ["Drague lourde","Drague de légende"],
  ["Ça casse un couple","Ça sauve un couple"],
  ["Prénom démodé","Prénom à la mode"],
  ["Coloc de l'enfer","Coloc de rêve"],
  ["Insulte mignonne","Insulte qui fait mal"],
  ["Truc de débutant","Truc de pro"],
  ["Vrai sport","Pas du tout un sport"],
  ["Ça se dit","Ça ne se dit pas"],
  ["Apéro triste","Apéro de légende"],
  ["Film pour pleurer","Film pour rire"],
  ["Personnage gentil","Personnage méchant"]];

/* ---------- Mécanique ---------- */
const _r=v=>Math.round(v*10)/10;
/* cadran d'Au feeling : v = aiguille, p = cible, de 0 à 100 */
const pt=(r,v)=>{const t=(180+v*1.8)*Math.PI/180;return _r(150+Math.cos(t)*r)+' '+_r(150+Math.sin(t)*r)};
const part=(a,b,c,R=136,r=58)=>`<path d="M${pt(R,a)}A${R} ${R} 0 0 1 ${pt(R,b)}L${pt(r,b)}A${r} ${r} 0 0 0 ${pt(r,a)}z" fill="${c}" stroke="#0b0708" stroke-width="3" stroke-linejoin="round"/>`;
const cadran=(v,p)=>`<svg class="cadran" viewBox="0 0 300 176" aria-hidden="true"><path d="M4 156a146 146 0 0 1 292 0z" fill="#0b0708"/>${p==null?['#1b2f5c','#4b2f63','#7a1a30','#b0672a','#e3c27c'].map((c,i)=>part(i*20,i*20+20,c)).join(''):part(0,100,'#2a1418')+[[17,'#7a5526'],[10,'#d2a856'],[4,'#fff6dc']].map(([l,c])=>part(Math.max(0,p-l),Math.min(100,p+l),c)).join('')}${v==null?'':`<g class="aig" style="transform-origin:150px 150px;transform:rotate(${v*1.8-90}deg)"><path d="m142 146 8-122 8 122z" fill="#f4ead7" stroke="#0b0708" stroke-width="4" stroke-linejoin="round"/></g>`}<circle cx="150" cy="150" r="20" fill="#0b0708" stroke="#d2a856" stroke-width="2.5"/></svg>`;
const bouts=l=>`<div class="bouts"><span>${esc(l[0])}</span><span>${esc(l[1])}</span></div>`;
const afQ=g=>{g.q=draw('af',AF);g.p=6+rnd(89);g.v=50;g.s='afg'};

ajoute('af',{
 nom:"Au feeling", min:2,
 joueurs:"2 à 12 joueurs",
 accroche:"Un indice, un curseur, et vous visez.",
 regles:{
  but:"Faire trouver un endroit précis entre deux extrêmes, avec un seul indice.",
  etapes:[
   ["Le guide regarde la cible", "Elle se cache quelque part entre deux extrêmes, comme Froid et Chaud."],
   ["Un seul indice", "À voix haute. Pas de chiffre, et pas les mots de la carte."],
   ["Les autres règlent l'aiguille", "Ils en débattent, puis la placent là où ils pensent que la cible se trouve."],
   ["On découvre", "Plus c'est près, plus le guide marque, jusqu'à 4 points."]],
  exemple:"Entre Froid et Chaud, la cible est presque tout à droite. « Un café qu'on vient de servir » marche. « Un volcan », c'est déjà trop loin.",
  fin:"Complètement à côté, le guide prend la pénalité. À la fin, le meilleur guide gagne."},
 options:{},
 /* début de partie : pl = les prénoms, o = les choix */
 depart(pl,o){const g={i:rnd(pl.length),n:0,t2:pl.length*(o.aft||(pl.length<4?3:pl.length<6?2:1)),pl,pts:pl.map(()=>0)};afQ(g);return g},
 /* écran à afficher selon l'étape g.s */
 ecran(g){const n=g.pl[g.i];
 if(g.s==='afg')return show?mid(`${carte(`<p class="dim">${esc(n)}, vise le blanc</p>${cadran(null,g.p)}${bouts(g.q)}<p class="dim">Un seul indice à voix haute, qui tombe pile à cet endroit. Pas de chiffre, pas les mots de la carte.</p>`)}${btn("C'est dit, je cache",'afh','','main tall')}${btn('Autre carte','afc','','alt','','autre')}`):gate(n,`Manche ${g.n+1} sur ${g.t2}, c'est toi le guide`);
 if(g.s==='afv')return mid(`${carte(`<p class="dim">${esc(n)} se tait, les autres débattent</p><div class="vif" style="width:100%">${cadran(g.v)}</div>${bouts(g.q)}`)}<input type="range" id="curs" min="0" max="100" value="${g.v}" aria-label="Position entre ${esc(g.q[0])} et ${esc(g.q[1])}">${btn('On valide','afr','','main tall','','ok')}`);
 if(g.s==='afr')return mid(`${carte(`<p class="dim">${['Complètement à côté','','Pas loin','Très bien','En plein dans le mille'][g.r]}</p>${cadran(g.v,g.p)}${bouts(g.q)}<p class="q">${g.r?`${g.r} points pour ${esc(n)}`:`Zéro pour ${esc(n)}`}</p>`)}${g.r?'':`<div class="box"><p><b>${esc(n)} prend la pénalité</b></p><p>${g.pt}</p></div>`}${btn('Continuer','afn','','main tall','','suiv')}`);
 return fin(g,'Les points récompensent les meilleurs guides.')},
 actions:{
  afc(_,g){afQ(g);show=true},
  afh(_,g){g.s='afv'},
  afr(_,g){const d=Math.abs(g.v-g.p);g.r=d<=4?4:d<=10?3:d<=17?2:0;g.pts[g.i]+=g.r;g.pt=g.r?'':S.pen==='points'?'Un point en moins.':penalty();if(!g.r&&S.pen==='points')g.pts[g.i]--;g.s='afr';joueSon(g.r>2?'gagne':g.r?'revele':'rate')},
  afn(_,g){g.i=(g.i+1)%g.pl.length;if(++g.n>=g.t2)lastOne(g);else afQ(g)}
 },
 traits:g=>({feeling:g.pts.map(x=>Math.max(0,x))})
});
