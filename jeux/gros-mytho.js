/* ==================== Gros mytho ====================
   Tout le jeu est dans ce fichier : les cartes, les règles, les écrans et les actions.
   Le mode d'emploi est dans jeux/LISEZMOI.md */

/* ---------- Cartes ---------- */
/* [question, vraie réponse, source] */
const MO=[
  ["Quelle forme ont les crottes du wombat ?","Des cubes","Wikipédia, Wombat"],
  ["Quel est l'animal national de l'Écosse ?","La licorne","Wikipédia, List of national animals"],
  ["Quel animal porte un grade dans la garde royale de Norvège ?","Un manchot","Wikipédia, Nils Olav"],
  ["Sur quoi tirait-on aux Jeux olympiques de Paris en 1900 ?","Des pigeons vivants","Wikipédia, Shooting at the Summer Olympics"],
  ["Que vendait le premier distributeur automatique connu, dans l'Antiquité ?","De l'eau bénite","Wikipédia, Vending machine"],
  ["Qu'est-ce qu'un astronaute a emporté en cachette dans l'espace en 1965 ?","Un sandwich au corned-beef","Wikipédia, Gemini 3"],
  ["Qu'est-ce qui a inondé un quartier de Londres en 1814 ?","De la bière","Wikipédia, London Beer Flood"],
  ["Qu'est-ce qui a dévasté un quartier de Boston en 1919 ?","Une vague de mélasse","Wikipédia, Great Molasses Flood"],
  ["Qui a été maire d'honneur de Talkeetna, en Alaska, pendant vingt ans ?","Un chat","Wikipédia, Stubbs (cat)"],
  ["Combien de temps a duré la guerre entre le Royaume-Uni et Zanzibar, en 1896 ?","Environ 40 minutes","Wikipédia, Anglo-Zanzibar War"],
  ["Quel est le nom complet de Barbie ?","Barbara Millicent Roberts","Wikipédia, Barbie"],
  ["Que vendait Samsung à ses débuts, en 1938 ?","Du poisson séché","SlashGear, ITPro"],
  ["Que fabriquait Nokia à sa création, en 1865 ?","De la pâte à papier","SlashGear"],
  ["Que fabriquait Nintendo à sa création, en 1889 ?","Des cartes à jouer","SlashGear"],
  ["Que fabriquait Lamborghini avant les voitures de sport ?","Des tracteurs","Zee News"],
  ["Qu'est-ce qui a fondu dans la poche de l'inventeur du micro-ondes ?","Une barre chocolatée","Wikipédia, Microwave popcorn"],
  ["Que font parfois les loutres de mer en dormant ?","Elles se tiennent la patte","Wikipédia, Sea otter"],
  ["Comment appelle-t-on un groupe de flamants roses en anglais ?","Une flamboyance","Wikipédia, Flamingo"],
  ["Qu'est-ce que des voleurs ont dérobé pendant des mois dans un entrepôt du Québec ?","Du sirop d'érable","Wikipédia, Great Canadian Maple Syrup Heist"],
  ["Qui a été jugé et pendu pour meurtre à Falaise, en Normandie, vers 1386 ?","Une truie","HAL, A. Dubois, et RTBF"],
  ["Quel est le premier jeu vidéo à avoir été joué dans l'espace ?","Tetris","Guinness World Records"],
  ["Qu'est-ce que l'URSS a donné à Pepsi en échange de soda ?","Des sous-marins","Wikipédia, PepsiCo"],
  ["Combien de temps dure le vol de ligne le plus court du monde, en Écosse ?","Une minute et demie","Wikipédia, Westray to Papa Westray flight"],
  ["Que lance-t-on au championnat du monde de Savonlinna, en Finlande ?","Des téléphones portables","Wikipédia, Mobile phone throwing"],
  ["Quel animal des soldats polonais ont-ils adopté pendant la Seconde Guerre mondiale ?","Un ours","Wikipédia, Wojtek"],
  ["Qu'est-ce qui s'échoue sur les plages de Cornouailles depuis un accident de cargo en 1997 ?","Des pièces de Lego","Wikipédia, Tokio Express"],
  ["Qu'a-t-on parachuté dans l'Idaho en 1948 ?","Des castors","Wikipédia, Beaver drop"],
  ["À quoi devait servir le papier bulle au départ ?","À décorer les murs","Smithsonian Magazine"],
  ["À quoi servait la pâte Play-Doh à l'origine ?","À nettoyer le papier peint","Wikipédia, Toy"],
  ["Où repose une partie des cendres de l'inventeur du tube Pringles ?","Dans un tube Pringles","NPR"],
  ["Qui a récolté une montagne de voix aux élections municipales de São Paulo en 1959 ?","Un rhinocéros","Wikipédia, Cacareco"],
  ["Quel a été le score du match Adema contre l'Emyrne, à Madagascar, en 2002 ?","149 à 0","Wikipédia, AS Adema"],
  ["Qu'a-t-on fait sauter à la dynamite sur une plage de l'Oregon en 1970 ?","Une baleine échouée","Wikipédia, Exploding whale"],
  ["Avec quoi Larry Walters s'est-il envolé en 1982 ?","Une chaise de jardin et des ballons","Wikipédia, Lawnchair Larry flight"],
  ["Qu'arrive-t-il souvent à la chèvre de paille géante de Gävle, en Suède ?","Quelqu'un y met le feu","Wikipédia, Yule goat"],
  ["Quel ennemi l'armée australienne a-t-elle affronté en 1932 ?","Des émeus","Wikipédia, Emu War"],
  ["Comment s'appelait Google à ses tout débuts ?","BackRub","Wikipédia, History of Google"],
  ["Qui l'empereur Caligula voulait-il nommer consul, selon la légende ?","Son cheval","Wikipédia, Incitatus"],
  ["Qu'ont fait des dizaines d'habitants de Strasbourg pendant l'été 1518 ?","Danser sans pouvoir s'arrêter","Wikipédia, Dancing plague of 1518"],
  ["Après quoi court-on chaque année sur Cooper's Hill, en Angleterre ?","Un fromage","Wikipédia, Cooper's Hill Cheese-Rolling"],
  ["Que gagne le champion du monde de porter d'épouse, en Finlande ?","Le poids de sa femme en bière","Wikipédia, Wife carrying"],
  ["Que font les chèvres myotoniques quand elles ont peur ?","Elles tombent, toutes raides","Wikipédia, Fainting goat"],
  ["Comment s'appelait le Pepsi à sa création, en 1893 ?","Brad's Drink","Wikipédia, Pepsi"],
  ["Quelle gaffe Pepsi a-t-il faite aux Philippines lors d'un concours ?","Annoncer le mauvais numéro gagnant","Wikipédia, List of Ig Nobel Prize winners"],
  ["Qu'est-ce qu'un vétérinaire s'est mis dans l'oreille pour une expérience ?","Des acariens de chat","Wikipédia, List of Ig Nobel Prize winners"],
  ["Pour quoi donnait-on des médailles olympiques de 1912 à 1948, en plus du sport ?","Des œuvres d'art","olympics.com"],
  ["Avec quoi Mary Smith réveillait-elle les ouvriers de Londres avant les réveils ?","Une sarbacane et des pois secs","BBC, Atlas Obscura"]];

/* ---------- Mécanique ---------- */
const eq=(g,t)=>g.tm[t].length===1?esc(g.tm[t][0]):`Équipe ${t+1}`;
const jet=n=>`${n} ${n>1?'jetons':'jeton'}`;
const jetons=g=>`<div class="tab">${[0,1].map(i=>`<div class="sc">${ava(g.tm[i][0])}<span>${eq(g,i)}</span><b>${g.pts[i]}</b></div>`).join('')}</div>`;
const moQ=g=>{g.q=draw('mo',MO);g.f=['',''];g.m=1;g.s='mow'};
function moFin(g){g.s='end';g.pt=g.pts[0]===g.pts[1]?'':penalty()}
const norme=x=>x.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
const propre=x=>{x=x.trim().replace(/[.\s]+$/,'');return x.charAt(0).toUpperCase()+x.slice(1)};

ajoute('mo',{
 nom:"Gros mytho", min:2,
 joueurs:"2 à 12 joueurs, en 2 équipes",
 accroche:"Une vraie réponse, deux inventées.",
 regles:{
  but:"Faire avaler un mensonge à l'équipe d'en face.",
  etapes:[
   ["Deux équipes", "L'appli les fait pour vous, avec 10 jetons chacune."],
   ["Inventez", "Vous découvrez une question bizarre et sa vraie réponse. À vous d'écrire deux fausses réponses crédibles."],
   ["Les autres misent", "Ils lisent les trois réponses, misent de 1 à 3 jetons et choisissent celle qu'ils croient vraie."],
   ["La vérité", "Bien vu, ils gagnent leur mise. Raté, leurs jetons passent chez vous."]],
  exemple:"« De quelle couleur est la langue d'une girafe ? » Violet foncé, verte ou orange. La vraie, c'est violet foncé.",
  fin:"Après 8 manches, ou dès qu'une équipe n'a plus de jetons. La plus riche gagne."},
 options:{},
 /* début de partie : pl = les prénoms, o = les choix */
 depart(pl,o){const g={s:'mot',n:0,nb:o.mon||8,vol:[0,0],pl,tm:[pl,[]],pts:[10,10]};A.mox('',g);return g},
 /* écran à afficher selon l'étape g.s */
 ecran(g){const a=g.n%2,b=1-a;
 if(g.s==='mop')return mid(dos(`<p>Passez le téléphone à</p><p class="big">${eq(g,b)}</p><p class="dim">Trois réponses, une seule est vraie. Vous avez ${jet(g.pts[b])}.</p>`)+btn('Voir les réponses','mop','','main tall'));
 if(g.s==='mot')return page('mo',`${g.tm.map((l,i)=>pan(`Équipe ${i+1}`,`<div class="gens">${l.map(n=>`<div class="qui">${ava(n)}<span>${esc(n)}</span></div>`).join('')}</div>`)).join('')}<p class="dim">Chaque équipe démarre avec 10 jetons.</p>${btn('Mélanger','mox','','alt','','autre')}${btn("C'est bon",'mog','','main tall','','ok')}`);
 if(g.s==='mow')return show?`<div class="in">${carte(`<p class="dim">${eq(g,a)}, l'autre équipe ne regarde pas</p>${q(g.q[0])}<p class="vraie">${esc(g.q[1])}</p>`,'court')}<form id="faux"><p class="dim">Écrivez dans le même style que la vraie réponse, sinon ça se voit.</p><label>Premier mensonge<input id="f1" maxlength="45" autocomplete="off" value="${esc(g.f[0])}"></label><label>Deuxième mensonge<input id="f2" maxlength="45" autocomplete="off" value="${esc(g.f[1])}"></label>${msg?`<p role="alert">${msg}</p>`:''}<button class="main tall">Mélanger les réponses</button></form>${btn('Autre question','moc','','alt','','autre')}</div>`
  :mid(`${dos(`<p class="dim">Manche ${g.n+1} sur ${g.nb||8}, à vous de mentir</p><p class="big">${eq(g,a)}</p><p>Prenez le téléphone sans montrer l'écran.</p>`)}${jetons(g)}${btn('On est prêts','gate','','main tall')}`);
 if(g.s==='mov'){const m=Math.min(3,g.pts[b]);return `<div class="in">${carte(`<p class="dim">${eq(g,b)}, laquelle est vraie ?</p>${q(g.q[0])}`,'court')}<div class="list">${g.o.map((x,i)=>`<button class="alt rep" data-a="moa" data-x="${i}" aria-pressed="${g.ch===i}">${esc(x)}</button>`).join('')}</div><h3>Votre mise, en jetons</h3><div class="chips">${[1,2,3].slice(0,m).map(k=>chip(k,'mom',k,g.m===k)).join('')}</div>${btn(g.ch==null?'Choisissez une réponse':'On valide','mor','','main tall',g.ch==null?'disabled':'')}</div>`}
 if(g.s==='mor'){const ok=g.o[g.ch]===g.q[1];return mid(`${carte(`<p class="big">${ok?'Bien vu !':'Vous avez mordu !'}</p><p>${ok?`${eq(g,b)} gagne ${jet(g.m)}.`:`${eq(g,a)} récupère ${jet(g.m)}.`}</p><p class="dim">${esc(g.q[0])}</p><p class="vraie">${esc(g.q[1])}</p><p class="dim">Source, ${esc(g.q[2])}</p>`)}${jetons(g)}${btn('Continuer','mon','','main tall','','suiv')}`)}
 const d=g.pts[0]-g.pts[1];return `<div class="in"><h2>${d?`Victoire, ${eq(g,d>0?0:1)}`:'Égalité'}</h2>${jetons(g)}${d?perd(g,`Pour ${eq(g,d>0?1:0).replace('Équipe',"l'équipe")}${S.pen==='points'||g.pl.length<3?'':', chacun le sien'}`):''}${rejouer()}</div>`},
 actions:{
  mox(_,g){const a=mix(g.tm.flat()),h=Math.ceil(a.length/2);g.tm=[a.slice(0,h),a.slice(h)]},
  mog(_,g){moQ(g)},
  moc(_,g){moQ(g);show=true},
  mof(_,g){const a=g.f.map(propre),v=g.q[1];if(a.some(x=>!norme(x)))msg='Il faut deux mensonges.';else if(norme(a[0])===norme(a[1]))msg='Vos deux mensonges sont identiques.';else if(a.some(x=>norme(x)===norme(v)))msg="Ça, c'est la vraie réponse.";else{g.o=mix([v,...a]);g.s='mop';return}show=true},
  mop(_,g){g.ch=null;g.s='mov'},
  moa(x,g){g.ch=+x},
  mom(x,g){g.m=+x},
  mor(_,g){const b=1-g.n%2,ok=g.o[g.ch]===g.q[1];g.pts[b]+=ok?g.m:-g.m;if(!ok){g.pts[1-b]+=g.m;(g.vol=g.vol||[0,0])[1-b]++}g.s='mor';joueSon(ok?'bon':'rate')},
  mon(_,g){if(++g.n>=(g.nb||8)||g.pts.some(x=>x<=0))moFin(g);else moQ(g)}
 },
 fin:moFin,
 bilan:g=>g.pl.map(n=>g.pts[g.tm[0].includes(n)?0:1]), traits:g=>({mytho:g.pl.map(n=>(g.vol||[0,0])[g.tm[0].includes(n)?0:1])})
});
