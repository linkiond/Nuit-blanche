/* ==================== Sans Google ====================
   Tout le jeu est dans ce fichier : les cartes, les règles, les écrans et les actions.
   Le mode d'emploi est dans jeux/LISEZMOI.md */

/* ---------- Cartes ---------- */
/* "question|bonne réponse|mauvaise|mauvaise|mauvaise", p = les points */
const CG={
f:{n:"Facile",p:1,w:[
  "Quelle est la capitale de l'Espagne ?|Madrid|Barcelone|Séville|Valence",
  "Combien de joueurs une équipe de foot a-t-elle sur le terrain ?|11|10|9|12",
  "Quel est le plus grand océan ?|Le Pacifique|L'Atlantique|L'océan Indien|L'Arctique",
  "Qui a peint La Joconde ?|Léonard de Vinci|Michel-Ange|Raphaël|Botticelli",
  "Dans quel pays se trouve Casablanca ?|Le Maroc|La Tunisie|L'Algérie|L'Égypte",
  "Quelle planète est la plus proche du Soleil ?|Mercure|Vénus|Mars|La Terre",
  "En quelle année a eu lieu la prise de la Bastille ?|1789|1792|1804|1776",
  "Combien de cases a un échiquier ?|64|49|81|100",
  "Quelle est la monnaie du Japon ?|Le yen|Le won|Le yuan|Le baht",
  "Qui a écrit Les Misérables ?|Victor Hugo|Émile Zola|Gustave Flaubert|Alexandre Dumas",
  "Quel est le plus gros animal du monde ?|La baleine bleue|L'éléphant d'Afrique|Le requin-baleine|L'hippopotame",
  "Dans quelle ville se trouve le Colisée ?|Rome|Athènes|Naples|Florence",
  "Combien de cartes dans un jeu complet, sans les jokers ?|52|54|48|32",
  "Quelle est la langue officielle du Brésil ?|Le portugais|L'espagnol|Le français|L'italien",
  "Qui est surnommé le roi de la pop ?|Michael Jackson|Prince|Elvis Presley|Stevie Wonder",
  "De quel pays vient la bachata ?|La République dominicaine|Cuba|Porto Rico|La Colombie",
  "Quel est l'ingrédient principal du guacamole ?|L'avocat|Le concombre|Le petit pois|Le poivron",
  "Quelle est la capitale de l'Allemagne ?|Berlin|Munich|Francfort|Hambourg",
  "Quel fleuve traverse Paris ?|La Seine|La Loire|Le Rhône|La Garonne",
  "Où se trouve Pointe-à-Pitre ?|En Guadeloupe|En Martinique|À La Réunion|En Guyane",
  "Quel détective habite au 221B Baker Street ?|Sherlock Holmes|Hercule Poirot|Arsène Lupin|Le commissaire Maigret",
  "Combien de temps met la Terre pour faire le tour du Soleil ?|Un an|Un mois|Un jour|Dix ans",
  "Avec quelle plante parfume-t-on la bière ?|Le houblon|Le thym|La menthe|La lavande",
  "Quel pays a offert la statue de la Liberté aux États-Unis ?|La France|Le Royaume-Uni|L'Italie|L'Espagne",
  "De quel instrument jouait Jimi Hendrix ?|La guitare|La batterie|Le piano|Le saxophone",
  "Quel sport pratique Teddy Riner ?|Le judo|La boxe|La lutte|L'escrime",
  "Quelle est la plus haute montagne du monde ?|L'Everest|Le K2|Le mont Blanc|Le Kilimandjaro",
  "Comment s'appelle le héros de The Legend of Zelda ?|Link|Zelda|Ganon|Epona",
  "Quel pays a gagné la Coupe du monde de foot 1998 ?|La France|Le Brésil|L'Italie|L'Allemagne",
  "Quelle ville est surnommée la Grosse Pomme ?|New York|Chicago|Boston|Los Angeles",
  "Quel oiseau est le symbole de la paix ?|La colombe|L'aigle|Le cygne|Le rossignol",
  "Combien de côtés a un hexagone ?|6|5|7|8"]},
m:{n:"Moyen",p:2,w:[
  "Quelle est la capitale de l'Australie ?|Canberra|Sydney|Melbourne|Perth",
  "Quelle est la capitale du Canada ?|Ottawa|Toronto|Montréal|Vancouver",
  "Qui a peint La Nuit étoilée ?|Vincent van Gogh|Claude Monet|Paul Cézanne|Paul Gauguin",
  "En quelle année a-t-on marché sur la Lune pour la première fois ?|1969|1965|1972|1959",
  "Quel est le symbole chimique de l'or ?|Au|Or|Ag|Go",
  "Quel est le plus petit pays du monde ?|Le Vatican|Monaco|Saint-Marin|Le Liechtenstein",
  "Qui a réalisé Pulp Fiction ?|Quentin Tarantino|Martin Scorsese|David Fincher|Brian De Palma",
  "De quel pays vient le kompa ?|Haïti|Cuba|La Jamaïque|Le Cap-Vert",
  "De quel pays vient la kizomba ?|L'Angola|Le Brésil|Le Sénégal|Le Mozambique",
  "Quel groupe est considéré comme le créateur du zouk ?|Kassav'|Malavoi|Tabou Combo|La Compagnie Créole",
  "Combien de symphonies Beethoven a-t-il terminées ?|9|5|7|12",
  "Quel roi de France était surnommé le Roi-Soleil ?|Louis XIV|Louis XVI|François Ier|Henri IV",
  "En quelle année le mur de Berlin est-il tombé ?|1989|1991|1987|1985",
  "Dans quel pays se trouve le Machu Picchu ?|Le Pérou|La Bolivie|Le Mexique|Le Chili",
  "Quel est l'os le plus long du corps humain ?|Le fémur|Le tibia|L'humérus|Le radius",
  "Qui a créé le personnage d'Hercule Poirot ?|Agatha Christie|Arthur Conan Doyle|Georges Simenon|Maurice Leblanc",
  "Qui a découvert la pénicilline ?|Alexander Fleming|Louis Pasteur|Marie Curie|Robert Koch",
  "Quelle est la capitale du Maroc ?|Rabat|Casablanca|Marrakech|Fès",
  "Qui chantait What's Going On en 1971 ?|Marvin Gaye|Otis Redding|Al Green|Sam Cooke",
  "Quel gaz compose la plus grande partie de l'air ?|L'azote|L'oxygène|Le gaz carbonique|L'hydrogène",
  "Qui a écrit L'Étranger ?|Albert Camus|Jean-Paul Sartre|André Malraux|Boris Vian",
  "Dans quelle ville se trouve la Sagrada Família ?|Barcelone|Madrid|Lisbonne|Séville",
  "Quelle est la vitesse de la lumière, à peu près ?|300 000 km/s|30 000 km/s|3 000 km/s|3 millions de km/s",
  "Quel est le pays le plus peuplé d'Afrique ?|Le Nigeria|L'Égypte|L'Éthiopie|L'Afrique du Sud",
  "Quel mammifère pond des œufs ?|L'ornithorynque|Le tatou|La loutre|Le pangolin",
  "Combien de cœurs a une pieuvre ?|3|1|2|8",
  "Qui a composé Les Quatre Saisons ?|Vivaldi|Mozart|Bach|Chopin",
  "Quelle est la plus grande île du monde ?|Le Groenland|Madagascar|La Nouvelle-Guinée|Bornéo",
  "Quel fleuve traverse Budapest ?|Le Danube|La Vistule|L'Elbe|Le Rhin",
  "Qui a sculpté Le Penseur ?|Auguste Rodin|Camille Claudel|Alberto Giacometti|Antoine Bourdelle",
  "Quelle ville s'est appelée Constantinople ?|Istanbul|Athènes|Alexandrie|Le Caire",
  "Quel métal est liquide à température ambiante ?|Le mercure|Le plomb|L'étain|Le zinc",
  "Combien de dents a un adulte, dents de sagesse comprises ?|32|28|30|36",
  "Quelle bataille a mis fin au retour de Napoléon en 1815 ?|Waterloo|Austerlitz|Iéna|Trafalgar"]},
d:{n:"Costaud",p:3,w:[
  "Quelle est la capitale de la Nouvelle-Zélande ?|Wellington|Auckland|Christchurch|Hamilton",
  "Quelle est la capitale de la Birmanie ?|Naypyidaw|Rangoun|Mandalay|Vientiane",
  "Quel pays a Thimphou pour capitale ?|Le Bhoutan|Le Népal|Le Laos|La Mongolie",
  "Qui a peint Les Ménines ?|Diego Vélasquez|Francisco de Goya|Le Greco|Murillo",
  "En quelle année les Ottomans ont-ils pris Constantinople ?|1453|1492|1204|1571",
  "Quel est le symbole chimique du tungstène ?|W|Tu|Tg|Tn",
  "Qui a écrit Le Maître et Marguerite ?|Mikhaïl Boulgakov|Fiodor Dostoïevski|Léon Tolstoï|Boris Pasternak",
  "Qui a réalisé Les Sept Samouraïs ?|Akira Kurosawa|Yasujiro Ozu|Kenji Mizoguchi|Takeshi Kitano",
  "Quelle est la plus grande lune du système solaire ?|Ganymède|Titan|Callisto|Europe",
  "Quels traités ont mis fin à la guerre de Trente Ans ?|Les traités de Westphalie|Les traités d'Utrecht|Les traités de Versailles|Les traités de Vienne",
  "Combien d'os compte à peu près le squelette d'un adulte ?|206|186|226|246",
  "Qui a enregistré l'album Kind of Blue ?|Miles Davis|Charlie Parker|Dizzy Gillespie|Thelonious Monk",
  "Qui a rendu célèbre la chanson Strange Fruit en 1939 ?|Billie Holiday|Nina Simone|Ella Fitzgerald|Bessie Smith",
  "Lequel de ces tueurs américains n'a jamais été officiellement identifié ?|Le tueur du Zodiaque|Ted Bundy|Jeffrey Dahmer|John Wayne Gacy",
  "Quelle reine était l'épouse d'Akhenaton ?|Néfertiti|Cléopâtre|Hatchepsout|Néfertari",
  "Quel physicien a énoncé le principe d'incertitude ?|Werner Heisenberg|Niels Bohr|Erwin Schrödinger|Max Planck",
  "Quel est le lac le plus profond du monde ?|Le Baïkal|Le Tanganyika|Le Victoria|Le lac Supérieur",
  "Dans quelle ville Mozart est-il né ?|Salzbourg|Vienne|Prague|Munich",
  "Quel pays a le plus de fuseaux horaires, outre-mer compris ?|La France|La Russie|Les États-Unis|Le Royaume-Uni",
  "Quel peuple a construit Chichén Itzá ?|Les Mayas|Les Aztèques|Les Incas|Les Olmèques",
  "Quel empereur romain a succédé à Auguste ?|Tibère|Caligula|Néron|Claude",
  "Qui a réalisé Sueurs froides ?|Alfred Hitchcock|Orson Welles|Billy Wilder|Stanley Kubrick",
  "Combien de faces a un icosaèdre ?|20|12|18|24",
  "Quel pays a accordé le vote aux femmes dès 1893 ?|La Nouvelle-Zélande|La Finlande|Le Royaume-Uni|La Norvège",
  "Quelle étoile est la plus proche du Soleil ?|Proxima du Centaure|Sirius|Bételgeuse|Véga",
  "Qui a écrit Ainsi parlait Zarathoustra ?|Friedrich Nietzsche|Arthur Schopenhauer|Emmanuel Kant|Hegel",
  "Qui a composé Le Sacre du printemps ?|Igor Stravinsky|Maurice Ravel|Claude Debussy|Sergueï Prokofiev",
  "Quel est le numéro atomique du carbone ?|6|8|12|14",
  "Dans quel pays se trouve la ville de Tombouctou ?|Le Mali|Le Niger|Le Tchad|La Mauritanie",
  "Quel navigateur a donné son nom à l'Amérique ?|Amerigo Vespucci|Christophe Colomb|Vasco de Gama|Magellan"]}
};

ajoute('cg',{
 nom:"Sans Google", min:2, son:true,
 joueurs:"2 à 12 joueurs",
 accroche:"Culture G, à toi de choisir le niveau.",
 regles:{
  but:"Marquer le plus de points, sans aide.",
  etapes:[
   ["Choisis ton niveau", "Facile vaut 1 point, moyen 2, costaud 3."],
   ["20 secondes", "Touche la bonne réponse parmi quatre avant la fin du temps."],
   ["Personne ne souffle", "Et aucun autre téléphone sur la table."]],
  exemple:"T'as 3 points de retard au dernier tour ? Prends costaud, c'est ta seule chance.",
  fin:"De 3 à 5 tours selon le nombre de joueurs. Le plus de points gagne."},
 options:{},
 /* début de partie : pl = les prénoms, o = les choix */
 depart(pl,o){return {s:'cgi',i:rnd(pl.length),n:0,t2:o.cgt||(pl.length<5?5:pl.length<8?4:3),pl,bon:pl.map(()=>0),pts:pl.map(()=>0)}},
 /* écran à afficher selon l'étape g.s */
 ecran(g){const n=g.pl[g.i];
 if(g.s==='cgi')return mid(`${carte(`<p class="dim">Tour ${Math.floor(g.n/g.pl.length)+1} sur ${g.t2}</p>${tete(n)}<p>Quel niveau ?</p>`)}<div class="list">${Object.entries(CG).map(([k,l])=>btn(`${l.n}, ${l.p} ${l.p>1?'points':'point'}`,'cgq',k,k==='f'?'main':'alt')).join('')}</div>`);
 if(g.s==='cgq'||g.s==='cgr'){const f=g.s==='cgr',ok=g.ch===g.c;return `<div class="in">${carte(`${f?`<p class="big">${ok?'Bien joué !':g.ch==null?'Trop tard':'Raté'}</p>`:`<div class="meche"><i style="animation-delay:-${Math.max(0,20-(g.end-Date.now())/1000).toFixed(2)}s"></i></div><p id="chr3" role="timer" aria-live="off" ></p>`}${q(g.q)}`,'court')}<div class="list">${g.o.map((x,i)=>f&&i!==g.c&&i!==g.ch?'':btn(esc(x),f?'':'cga',i,`alt rep${f?i===g.c?' bon':' non':''}`,f?'disabled':'',f?i===g.c?'ok':'non':'')).join('')}</div>${f?`<p style="text-align:center">${ok?`${CG[g.l].p} ${CG[g.l].p>1?'points':'point'} pour ${esc(n)}`:'Zéro point'}</p>${btn('Joueur suivant','cgn','','main tall','','suiv')}`:''}</div>`}
 return fin(g,'1, 2 ou 3 points selon le niveau.')},
 actions:{
  cgq(x,g){const [q,v,...f]=draw('cg'+x,CG[x].w).split('|');g.l=x;g.q=q;g.o=mix([v,...f]);g.c=g.o.indexOf(v);g.ch=null;g.end=Date.now()+20000;g.s='cgq'},
  cga(x,g){g.ch=+x;const ok=g.ch===g.c;if(ok){g.pts[g.i]+=CG[g.l].p;joueSon('bon');if(g.bon)g.bon[g.i]++}else joueSon('rate');g.s='cgr'},
  cgn(_,g){g.i=(g.i+1)%g.pl.length;if(++g.n>=g.t2*g.pl.length)lastOne(g);else g.s='cgi'}
 },
 tic(g,now){if(g.s!=='cgq')return;const l=Math.ceil((g.end-now)/1000);
  if(l<=0){g.ch=null;g.s='cgr';joueSon('rate');last=performance.now()+400;render()}
  else if($('chr3')){$('chr3').textContent=l;if(l!==sec){sec=l;if(l<=5)joueSon('compte')}}},
 traits:g=>({culture:g.bon||[]})
});
