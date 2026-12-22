/* ==================== Tout faux ====================
   Tout le jeu est dans ce fichier : les cartes, les règles, les écrans et les actions.
   Le mode d'emploi est dans jeux/LISEZMOI.md */

/* ---------- Cartes ---------- */
const CRI="C'est pas faux !";
const TF={
/* [question, bonne réponse] */
q:[
  ["Paris est en France ?","Oui"],
  ["Un poisson, ça nage ?","Oui"],
  ["La glace, c'est froid ?","Oui"],
  ["Un éléphant, c'est petit ?","Non"],
  ["Le feu, ça brûle ?","Oui"],
  ["Les vaches volent ?","Non"],
  ["Le citron, c'est sucré ?","Non"],
  ["Il y a de l'eau dans la mer ?","Oui"],
  ["Une tortue, c'est rapide ?","Non"],
  ["Noël, c'est en été en France ?","Non"],
  ["Combien de pattes a un chien ?","4"],
  ["Quelle est la couleur d'une banane mûre ?","Jaune"],
  ["Quel jour vient après lundi ?","Mardi"],
  ["Combien font 2 et 2 ?","4"],
  ["Quelle est la capitale de la France ?","Paris"],
  ["Quel animal fait miaou ?","Le chat"],
  ["Combien de doigts sur une main ?","5"],
  ["Quel est le contraire de chaud ?","Froid"],
  ["Quel mois vient après décembre ?","Janvier"],
  ["De quelle couleur est le ciel sans nuages ?","Bleu"],
  ["Combien de roues a un vélo ?","2"],
  ["Quel animal fait meuh ?","La vache"],
  ["Avec quoi on se brosse les dents ?","Une brosse à dents"],
  ["Quelle est la couleur du sang ?","Rouge"],
  ["Combien de jours dans une semaine ?","7"],
  ["Combien de mois dans une année ?","12"],
  ["Quel est le contraire de grand ?","Petit"],
  ["Quel animal donne la laine ?","Le mouton"],
  ["Dans quel pays se trouve Rome ?","L'Italie"],
  ["Quelle est la couleur de la neige ?","Blanc"],
  ["Quelle saison vient après l'hiver ?","Le printemps"],
  ["Combien de minutes dans une heure ?","60"],
  ["Qu'est-ce qu'on souffle sur un gâteau d'anniversaire ?","Des bougies"],
  ["Quel fruit donne du cidre ?","La pomme"],
  ["Combien de pattes a une poule ?","2"],
  ["Quel est le contraire de jour ?","Nuit"],
  ["Quel animal a une trompe ?","L'éléphant"],
  ["Où dort-on à l'hôtel ?","Dans un lit"],
  ["De quelle couleur est un feu vert ?","Vert"],
  ["Quel est le contraire de monter ?","Descendre"],
  ["Combien de secondes dans une minute ?","60"],
  ["Avec quoi on ouvre une porte fermée à clé ?","Une clé"],
  ["De quelle couleur est une fraise ?","Rouge"],
  ["Quel objet donne l'heure au poignet ?","Une montre"],
  ["Quel animal vit dans une ruche ?","L'abeille"],
  ["Quel est le premier repas de la journée ?","Le petit déjeuner"],
  ["Dans quelle ville est la tour Eiffel ?","Paris"],
  ["Quel jour vient avant dimanche ?","Samedi"],
  ["Combien de joueurs dans un duo ?","2"],
  ["Quel fromage met-on dans une raclette ?","De la raclette"],
  ["Quel liquide met-on dans une piscine ?","De l'eau"],
  ["Combien de zéros dans 100 ?","2"],
  ["Quel est le féminin de roi ?","Reine"],
  ["Quel animal aboie ?","Le chien"],
  ["De quelle couleur est l'herbe ?","Vert"],
  ["Avec quoi on mange une soupe ?","Une cuillère"],
  ["Quel est le contraire de vide ?","Plein"],
  ["Quelle est la première lettre de l'alphabet ?","A"],
  ["Quelle boisson fait-on avec du raisin fermenté ?","Du vin"],
  ["Quel jour fête-t-on Noël ?","Le 25 décembre"],
  ["Combien d'ailes a un oiseau ?","2"],
  ["Quel organe bat dans la poitrine ?","Le cœur"],
  ["Quel astre voit-on en plein jour ?","Le soleil"],
  ["Quel animal est le roi de la savane ?","Le lion"],
  ["Quel véhicule roule sur des rails ?","Le train"],
  ["Quel est le contraire de vrai ?","Faux"],
  ["Combien de côtés a un triangle ?","3"],
  ["Dans quoi boit-on du champagne ?","Une flûte ou une coupe"],
  ["Quelle langue parle-t-on en Espagne ?","L'espagnol"],
  ["Quel légume orange aiment les lapins ?","La carotte"],
  ["Avec quoi on coupe du papier ?","Des ciseaux"],
  ["Quel est le contraire de riche ?","Pauvre"],
  ["Où range-t-on les glaçons ?","Au congélateur"],
  ["Combien de places sur un tandem ?","2"],
  ["Quel instrument a des touches noires et blanches ?","Le piano"],
  ["Que met-on aux pieds avant les chaussures ?","Des chaussettes"],
  ["Quel est le petit de la vache ?","Le veau"],
  ["Quelle est la couleur d'un corbeau ?","Noir"],
  ["Combien font 10 fois 10 ?","100"]],
/* questions absurdes, il faut crier « C'est pas faux ! » */
x:[
  "Quel est le cri de la table ?",
  "Quel jour vient après janvier ?",
  "Combien de jours dans un kilo ?",
  "De quelle couleur est le mois de mars ?",
  "Quel est le petit du parapluie ?",
  "Combien de pattes a un mercredi ?",
  "Quel est le féminin de fourchette ?",
  "Dans quel pays se trouve la semaine ?",
  "Quelle est la capitale du fromage ?",
  "Quel est le contraire de 7 ?",
  "Quelle saison vient après midi ?",
  "Combien de côtés a la musique ?",
  "Quel est le pluriel de jamais ?",
  "Combien de minutes dans un mètre ?",
  "De quelle couleur est l'addition ?",
  "Combien de doigts a une montre ?",
  "Quel est le petit de la chaise ?",
  "Sur quel continent se trouve hier ?",
  "Quelle monnaie utilise-t-on sous l'eau ?",
  "Quel est le contraire de lundi ?",
  "Combien pèse la couleur bleue ?",
  "Quel numéro vient après Z ?",
  "Quelle est la capitale de la mer ?",
  "Combien de joueurs dans une équipe de sieste ?",
  "De quelle couleur est le prénom Julie ?",
  "Quel mois vient après jeudi ?",
  "Quel est le cri de l'ascenseur ?",
  "Quelle langue parle-t-on en hiver ?",
  "Combien de roues a un dimanche ?",
  "Quel est le féminin de 12 ?"]};

/* ---------- Mécanique ---------- */
/* La couleur arrive toute seule, une fois que tout le monde a eu le temps de lire */
function newTf(g){g.f=rnd(2)===1;g.q=Math.random()<.22?[draw('tfa',TF.x),null]:draw('tf',TF.q);g.go=Date.now()+700+g.q[0].length*38+rnd(900);g.s='tfq'}

ajoute('tf',{
 nom:"Tout faux", min:2,
 joueurs:"2 à 12 joueurs",
 accroche:"Vert, réponds juste. Rouge, réponds faux.",
 regles:{
  but:"Être la première personne à répondre, juste sur le vert, faux sur le rouge.",
  etapes:[
   ["Posez le téléphone au milieu", "À plat, tout le monde voit l'écran. La question s'affiche dans les deux sens."],
   ["Attendez la couleur", "Vert, il faut la bonne réponse. Rouge, il faut une mauvaise réponse, mais dans le thème."],
   ["Touchez un nom", "Seule la première personne qui parle compte. Son nom si c'est bon, la croix si c'est raté. Ça enchaîne tout seul."],
   ["Question absurde", "Elle n'a aucun sens ? Il faut crier « C'est pas faux ! », peu importe la couleur."]],
  exemple:"« Quelle est la couleur d'une banane mûre ? » Vert, tu cries jaune. Rouge, tu cries bleu.",
  fin:"Bien vu, +1. Raté ou parti avant la couleur, -1. Le plus de points après 20 questions."},
 options:{},
 /* début de partie : pl = les prénoms, o = les choix */
 depart(pl,o){return {v:4,nq:20,s:'tfi',pl,pts:pl.map(()=>0),k:1}},
 /* écran à afficher selon l'étape g.s */
 ecran(g){
 if(g.s==='tfi')return mid(`${carte(`<p class="q">Posez le téléphone au milieu, à plat</p><p>Lisez la question, attendez la couleur, criez. La première personne qui parle joue.</p><div class="duo2" style="width:100%"><div class="v">Vert<small>Réponds juste</small></div><div class="r">Rouge<small>Réponds faux</small></div></div><p class="dim">Question absurde ? Criez « ${CRI} »</p>`)}${btn("C'est parti",'tfgo','','main tall','','joue')}`);
 if(g.s==='tfq'||g.s==='tfs'){const s=g.s==='tfs',m=`<p class="cons">${s?g.f?'Réponds faux':'Réponds juste':`Question ${g.k} sur ${g.nq}`}</p>${q(g.q[0])}`;
  return `<div class="in tfz"><div class="moitie haut" aria-hidden="true">${m}</div><div class="moitie">${m}</div><div class="tuiles${s?'':' cache'}">${g.pl.map((p,i)=>`<div class="tuile"><button data-a="tfv" data-x="${i}|1" aria-label="${esc(p)}, bien vu">${ava(p)}<span>${esc(p)}</span></button><button data-a="tfv" data-x="${i}|-1" aria-label="${esc(p)}, raté">${ico('non')}</button></div>`).join('')}</div>${btn("Personne n'a parlé",'tfv','-1|0',`alt${s?'':' cache'}`)}</div>`}
 if(g.s==='tfn'){const [i,p]=g.der,n=g.pl[i],r=g.q[1];return `<div class="in tfz"><button id="suite" data-a="tfsuite">${n?`${`<div class="grand">${ava(n)}</div>`}<span class="score">${p>0?'+1':'-1'}</span><span class="q">${esc(n)}</span>`:'<span class="q">Personne</span>'}<span>${r==null?`Absurde, il fallait crier « ${CRI} »`:g.f?`Tout, sauf « ${esc(r)} »`:`C'était « ${esc(r)} »`}</span></button></div>`}
 return fin(g,'Un point par bonne réaction, un en moins par erreur.')},
 actions:{
  tfgo(_,g){g.k=1;newTf(g)},
  tfsuite(_,g){if(++g.k>g.nq)lastOne(g);else newTf(g)},
  tfv(x,g){const [i,p]=x.split('|').map(Number);if(i>=0){g.pts[i]+=p;if(p>0){son(660,.1);son(990,.16,.08)}else son(200,.25)}g.der=[i,p];g.go=Date.now()+1150;g.s='tfn'}
 },
 valide:g=>g.v===4,
 tic(g,now){if(g.s==='tfq'&&now>=g.go){g.s='tfs';if(g.f){son(190,.3);son(150,.3,.06)}else{son(880,.12);son(1175,.2,.08)}render()}
  else if(g.s==='tfn'&&now>=g.go){A.tfsuite('',g);render()}}
});
