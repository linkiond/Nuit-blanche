/* ==================== Pris sur le fait ====================
   Tout le jeu est dans ce fichier : les cartes, les règles, les écrans et les actions.
   Le mode d'emploi est dans jeux/LISEZMOI.md */

/* ---------- Cartes ---------- */
/* Chaque carte commence par une lettre de catégorie. À la fin, la catégorie que tu as le plus donne ton portrait. */
const PF_TITRES={
 r:"Toujours en retard",
 s:"Des oursins dans les poches",
 t:"Téléphone greffé à la main",
 d:"Cœur d'artichaut",
 f:"Moteur de soirée",
 b:"Un estomac sur pattes",
 m:"Mytho de compétition",
 x:"Drama sur commande",
 g:"Flemme olympique",
 c:"Un avis sur tout",
 j:"Radar à jalousie",
 k:"Pot de colle",
 z:"Cas à part"};
const PF={
l:{n:"Léger",w:[
  "r|Dire « j'arrive » en sortant à peine de la douche",
  "r|Arriver avec 40 minutes de retard et un café à la main",
  "r|Demander l'heure du rendez-vous dix minutes avant",
  "r|Rater son train et dire que c'est la faute de l'appli",
  "s|Proposer de payer, puis chercher sa carte très longtemps",
  "s|Réclamer 1,80 € par virement",
  "s|Avoir huit abonnements sans savoir lesquels",
  "s|Acheter un truc inutile parce qu'il était en promo",
  "t|Répondre « mdr » sans avoir souri",
  "t|Envoyer un vocal de quatre minutes pour dire oui",
  "t|Avoir 3 % de batterie en permanence",
  "t|Filmer tout le concert et ne jamais regarder les vidéos",
  "t|Refaire la même photo douze fois et poster la première",
  "f|Dire « ce soir je reste tranquille » et rentrer à 6h",
  "f|Monopoliser l'enceinte avec sa playlist",
  "f|Danser avant même que la musique commence",
  "f|Partir d'une soirée sans dire au revoir",
  "f|Se faire un nouveau pote dans la queue des toilettes",
  "b|Dire « je n'ai pas faim » et finir l'assiette des autres",
  "b|Lire toute la carte et commander comme d'habitude",
  "b|Parler du repas de ce soir pendant celui de midi",
  "b|Cacher la dernière part pour plus tard",
  "b|Jurer que ça ne pique pas, les larmes aux yeux",
  "m|Raconter une histoire qui grossit à chaque fois",
  "m|Dire « je n'ai pas vu ton message » en étant en ligne",
  "m|Hocher la tête sans avoir rien écouté",
  "m|Avoir « presque » rencontré une célébrité",
  "x|Dire « non mais ça va » avec un ton qui dit l'inverse",
  "x|Poster une story triste sans expliquer",
  "x|Se vexer pour un jeu de société",
  "x|Raconter sa journée comme un épisode final",
  "g|Mettre huit réveils et n'en entendre aucun",
  "g|Laisser la vaisselle « tremper » trois jours",
  "g|Se faire livrer un resto à 200 mètres de chez soi",
  "g|S'inscrire à la salle et y aller deux fois",
  "g|Dire « on fait ça demain » depuis un mois",
  "c|Donner des conseils de conduite depuis le siège passager",
  "c|Commencer ses phrases par « moi à ta place »",
  "c|Corriger les fautes des autres dans la conversation",
  "c|Spoiler une série en jurant que ce n'est pas un spoiler",
  "d|Avoir trois crushs dans la même soirée",
  "d|Analyser un « ok » pendant deux heures"]},
p:{n:"Piquant",w:[
  "r|Faire attendre tout le monde, puis dire « vous avez commencé sans moi ? »",
  "s|Oublier son portefeuille pile au bon moment",
  "s|Se souvenir au centime près de ce qu'on lui doit",
  "s|Disparaître quand l'addition arrive",
  "s|Devoir de l'argent à quelqu'un ici",
  "t|Stalker un ex jusqu'en 2017",
  "t|Lire le message, ne pas répondre et poster une story",
  "t|Avoir un compte secret",
  "t|Capturer une conversation pour l'envoyer au groupe",
  "f|Vomir, puis demander où est l'after",
  "f|Pleurer en soirée sans raison claire",
  "f|Oublier la moitié de la soirée",
  "f|Embrasser quelqu'un et demander son prénom après",
  "b|Finir un kebab à 5h en jurant que c'est le dernier",
  "m|Inventer une urgence pour quitter un date",
  "m|Mentir sur son âge, sa taille ou son métier",
  "m|Dire « je ne juge pas » juste avant de juger",
  "m|Jurer sur quelqu'un pour couvrir un mensonge",
  "x|Créer un groupe pour parler d'un autre groupe",
  "x|Dire « je ne veux pas en parler » et en parler deux heures",
  "x|Lancer une embrouille et partir chercher à boire",
  "x|Bloquer, débloquer, rebloquer",
  "x|Ramener une histoire de 2019 en pleine dispute",
  "g|Faire semblant de dormir pour ne pas aider",
  "g|Laisser les autres organiser, puis critiquer",
  "g|Tomber malade pile un lendemain de soirée",
  "c|Donner des conseils de couple sans jamais en garder un",
  "c|Avoir toujours raison, même avec la preuve du contraire",
  "c|Dire « je l'avais dit » dans les dix secondes",
  "d|Retourner avec son ex en jurant que cette fois c'est différent",
  "d|Avoir un plan de secours dans ses messages",
  "d|Dire « c'est juste un pote » un peu trop vite",
  "d|Envoyer « tu dors ? » après minuit",
  "d|Ghoster, puis revenir six mois après avec un « coucou »",
  "d|Draguer juste pour vérifier que ça marche encore",
  "d|Choisir toujours le même genre de personne et s'étonner du résultat",
  "d|Avoir eu un crush sur quelqu'un de la pièce"]},
c:{n:"Couple",w:[
  "r|Dire « cinq minutes » et en prendre quarante",
  "r|Faire rater le début du film",
  "s|Offrir un cadeau qui sert surtout à soi",
  "s|Dire « c'était en solde » avant qu'on demande le prix",
  "t|Scroller au lit pendant que l'autre parle",
  "t|Lire les messages par-dessus l'épaule de l'autre",
  "t|Envoyer dix vidéos au lieu de dire bonjour",
  "f|Vouloir rentrer à 23h",
  "f|Vouloir rester jusqu'à la fermeture",
  "b|Dire « je ne veux rien » et piquer les frites de l'autre",
  "b|Ne jamais savoir ce qu'on mange ce soir",
  "b|Finir ce que l'autre gardait pour demain",
  "m|Dire « je n'ai rien » en ayant clairement quelque chose",
  "m|Regarder l'épisode suivant en cachette",
  "m|Dire que le plat est bon avec une tête bizarre",
  "x|Bouder sans dire pourquoi",
  "x|Gagner la dispute sous la douche, trois jours plus tard",
  "x|Ressortir un dossier d'il y a deux ans",
  "x|Claquer la porte, puis revenir chercher son chargeur",
  "g|Voir la poubelle pleine et tasser",
  "g|Empiler ses affaires sur LA chaise",
  "g|S'endormir au bout de dix minutes de film",
  "g|Éteindre le réveil de l'autre « par erreur »",
  "c|Donner l'itinéraire alors que le GPS parle",
  "c|Repasser derrière l'autre parce que c'est mal fait",
  "c|Choisir le film, puis critiquer le film",
  "j|Demander « c'est qui ? » l'air de rien",
  "j|Connaître le prénom de tous les ex",
  "j|Remarquer un like avant tout le monde",
  "j|Faire la tête et jurer que ce n'est pas de la jalousie",
  "k|Prendre toute la couette",
  "k|Se coller à l'autre en pleine canicule",
  "k|Mettre ses pieds froids sur l'autre",
  "k|Réclamer un bisou avant chaque départ",
  "k|Faire une voix ridicule que personne d'autre ne connaît",
  "d|Raconter la rencontre en se donnant le beau rôle",
  "d|Craquer en premier et ne jamais vouloir l'admettre",
  "d|Garder tous les petits mots",
  "d|Parler de la suite alors que le dessert n'est pas arrivé"]}
};

/* ---------- Mécanique ---------- */
/* La catégorie la plus fréquente gagne, la plus récente en cas d'égalité */
function portrait(l){if(!l.length)return 'Casier vierge. Louche.';const n={};l.forEach(c=>n[c]=(n[c]||0)+1);const m=Math.max(...Object.values(n));return PF_TITRES[[...l].reverse().find(c=>n[c]===m)]}
function pfNext(g){if(++g.n>=(g.nb||12))return pfEnd(g);const x=mienne('pf');g.q=x?['z',x]:draw('pf'+g.p,PF[g.p].w).split('|');g.s='pfq'}
function pfEnd(g){g.pt='';const m=Math.max(...g.cl.map(l=>l.length)),t=g.pl.filter((_,i)=>g.cl[i].length===m);if(m&&t.length===1){g.lose=t[0];g.pt=penalty()}g.s='end'}

ajoute('pf',{
 nom:"Pris sur le fait", min:2, son:true,
 joueurs:"2 à 12 joueurs",
 accroche:"Une sale habitude, et tout le monde pointe.",
 regles:{
  but:"Trouver qui, dans le groupe, a la sale habitude affichée.",
  etapes:[
   ["Lis l'habitude", "À voix haute, pour tout le monde."],
   ["3, 2, 1, pointez", "À zéro, chacun pointe quelqu'un en même temps."],
   ["Assumer ou nier", "La personne la plus pointée assume, ou elle nie."],
   ["Sortez les preuves", "Si elle nie et que quelqu'un donne un exemple précis, avec un lieu ou une date, elle prend la pénalité."]],
  exemple:"« Dire j'arrive en sortant à peine de la douche. » Tout le monde pointe Inès, elle nie, Tom ressort ses messages de samedi. Pénalité.",
  fin:"Après 12 cartes, chacun découvre son portrait. Le plus gros casier perd."},
 options:{pf:'l'},
 /* choix proposés avant de jouer */
 reglages:o=>pan('Quel paquet ?',choix(Object.entries(PF).map(([k,l])=>[k,l.n]),'pfk',o.pf)),
 /* début de partie : pl = les prénoms, o = les choix */
 depart(pl,o){const g={s:'pfq',p:o.pf in PF?o.pf:'l',nb:o.pfn||12,n:-1,k:0,pl,cl:pl.map(()=>[])};pfNext(g);return g},
 /* écran à afficher selon l'étape g.s */
 ecran(g){const n=g.pl[g.k],h=g.q?.[1],duo=g.pl.length===2;
 if(g.s==='pfq')return mid(`${carte(`<p class="dim">${g.q[0]==='z'?'Une carte à vous':PF[g.p].n}, ${g.n+1} sur ${g.nb||12}</p>${q(h)}<p class="dim">Qui fait ça ?</p>`)}${btn('3, 2, 1, pointez','pf3','','main tall','','main')}${btn('Passer la carte','pfs','','alt','','suiv')}${virer()}`);
 if(g.s==='pfc')return mid(`${carte(`${q(h)}<p id="pfc" class="big" style="font-size:7rem;line-height:1">3</p><p class="dim">Prépare ton doigt</p>`)}`);
 if(g.s==='pfv')return `<i id="flash"></i>`+mid(`<p class="dim">${esc(h)}</p><p class="q">${duo?'Vous avez pointé qui ?':'Qui a le plus de doigts sur soi ?'}</p><p class="dim">${duo?"Pas d'accord ? Chacun donne un exemple, et vous tranchez.":'Égalité ? Un exemple chacun, et vous tranchez.'}</p>${gens(g.pl.map((p,i)=>[p,i]),'pfe')}${btn('Personne, carte suivante','pfn','','alt','','suiv')}`);
 if(g.s==='pfe')return mid(`${carte(`<p class="dim">${esc(h)}</p>${tete(n)}<p>Tu assumes ou tu nies ?</p>`)}<div class="row">${btn("J'assume",'pfa','','main','','ok')}${btn('Je nie','pfd','','alt','','non')}</div>`);
 if(g.s==='pfd')return mid(`${carte(`<p class="dim">${esc(h)}</p>${q(n+' nie tout en bloc')}<p>Quelqu'un a une preuve ? Il faut un exemple précis, avec un lieu ou une date.</p>`)}<div class="row">${btn('Preuve donnée','pfp')}${btn('Aucune preuve','pfn','','alt')}</div>`);
 if(g.s==='pfp')return mid(`${carte(`<p class="dim">Le dossier était solide, ${esc(n)}</p>${q(g.pt)}`)}${btn('Carte suivante','pfn','','main tall','','suiv')}`);
 return `<div class="in"><h2>Les portraits</h2><div class="tab">${g.pl.map((p,i)=>[p,g.cl[i]]).sort((a,b)=>b[1].length-a[1].length).map(([p,l])=>`<div class="sc" style="align-items:center">${ava(p)}<div style="line-height:1.25"><div style="font-size:1.18rem;font-weight:500;color:var(--or2)">${portrait(l)}</div><div class="dim">${esc(p)}, ${l.length} ${l.length>1?'dossiers':'dossier'}</div></div></div>`).join('')}</div>${perd(g,`${esc(g.lose)} a le plus gros casier`)}${rejouer()}</div>`},
 actions:{
  pfk(x){S.opt.pf=x},
  pf3(_,g){g.go=Date.now()+2700;g.s='pfc'},
  pfe(x,g){g.k=+x;g.s='pfe'},
  pfa(_,g){g.cl[g.k].push(g.q[0]);pfNext(g)},
  pfd(_,g){g.s='pfd'},
  pfn(_,g){pfNext(g)},
  pfs(_,g){g.n--;pfNext(g)},
  pfp(_,g){g.cl[g.k].push(g.q[0]);if(S.pen==='points'){g.cl[g.k].push(g.q[0]);g.pt='Le dossier compte double.'}else g.pt=penalty();g.s='pfp'}
 },
 vire(g){S.ban.push(g.q[0]==='z'?g.q[1]:g.q.join('|'));g.n--;pfNext(g)},
 fin:pfEnd,
 bilan:g=>g.cl.map(l=>-l.length), traits:g=>({casier:g.cl.map(l=>l.length)}),
 /* appelé dix fois par seconde, pour le 3, 2, 1 */
 tic(g,now){if(g.s!=='pfc')return;const n=Math.ceil((g.go-now)/900);
  if(n<=0){g.s='pfv';joueSon('top');last=performance.now()+350;render()}
  else{if($('pfc'))$('pfc').textContent=n;if(n!==sec){sec=n;joueSon('compte')}}}
});
