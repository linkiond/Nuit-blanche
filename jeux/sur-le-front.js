/* ==================== Sur le front ====================
   Tout le jeu est dans ce fichier : les cartes, les règles, les écrans et les actions.
   Le mode d'emploi est dans jeux/LISEZMOI.md */

/* ---------- Cartes ---------- */
/* w = les mots, r = la consigne pour ceux qui aident. Pour les chansons : "titre|artiste" */
const FR={
mix:{n:"Mélange",r:"Un peu de tout. Décrivez, mimez, imitez, tout sauf dire le mot.",w:[]},
stars:{n:"Célébrités",r:"Décrivez, imitez, mimez. Tout sauf le nom.",w:[
  "Beyoncé","Rihanna","Michael Jackson","Aya Nakamura","Zinédine Zidane","Kylian Mbappé","Leonardo DiCaprio",
  "Omar Sy","Barack Obama","Elon Musk","Lady Gaga","Céline Dion","Johnny Hallyday","Cristiano Ronaldo",
  "Lionel Messi","Shakira","Bad Bunny","Romeo Santos","Will Smith","Jamel Debbouze","Gad Elmaleh",
  "Florence Foresti","Marilyn Monroe","Charlie Chaplin","Bob Marley","Stromae","Brad Pitt","Angelina Jolie",
  "Kim Kardashian","Cyril Lignac","Philippe Etchebest","Jean Dujardin","Marion Cotillard","Léa Seydoux",
  "Serena Williams","Usain Bolt","Mike Tyson","Tony Parker","Teddy Riner","Cléopâtre","Napoléon",
  "Jeanne d'Arc","Albert Einstein","Louis XIV","Jules César","Picasso","Mozart","Dwayne Johnson","Snoop Dogg",
  "Louis de Funès"]},
films:{n:"Films et séries",r:"Racontez une scène, sortez une réplique, tout passe sauf le titre.",w:[
  "Titanic","Avatar","Inception","Matrix","Le Roi lion","La La Land","Intouchables","Le Dîner de cons",
  "Les Bronzés","Taxi","La Cité de la peur","Le Parrain","Pulp Fiction","Gladiator","Forrest Gump",
  "Shutter Island","Le Loup de Wall Street","Joker","Parasite","Interstellar","Harry Potter",
  "Le Seigneur des anneaux","Star Wars","Jurassic Park","Retour vers le futur","Dirty Dancing","Grease",
  "Scream","Shining","Les Dents de la mer","Friends","Breaking Bad","Game of Thrones","Stranger Things",
  "La Casa de papel","Squid Game","Lupin","Peaky Blinders","Kaamelott","Prison Break","Desperate Housewives",
  "Grey's Anatomy","Black Mirror","The Walking Dead","Plus belle la vie","Dix pour cent","Dexter","Lost",
  "Les Simpson","Dragon Ball","Naruto","One Piece","Death Note"]},
persos:{n:"Personnages",r:"Films, dessins animés, jeux, légendes. Tout sauf le nom.",w:[
  "Batman","Superman","Shrek","Pikachu","Mario","Link","Lara Croft","Sonic","Dark Vador","Yoda","Gollum",
  "Dracula","Frankenstein","Sherlock Holmes","James Bond","Indiana Jones","Zorro","Robin des Bois","Tarzan",
  "Peter Pan","Cendrillon","Blanche-Neige","La Petite Sirène","Aladdin","Mulan","Simba","Pinocchio","Astérix",
  "Obélix","Tintin","Lucky Luke","Titeuf","Goku","Naruto","Luffy","Homer Simpson","Bob l'éponge","Scooby-Doo",
  "Mickey","Winnie l'ourson","Barbie","Wonder Woman","Thor","Hulk","Iron Man","Le Joker","Voldemort",
  "Hermione","Le Père Noël","Le Petit Chaperon rouge","Zeus","Hercule","Méduse","Cupidon"]},
animaux:{n:"Animaux",r:"Cri, démarche, habitudes, tout est permis.",w:[
  "Girafe","Hippopotame","Paresseux","Autruche","Kangourou","Koala","Panda","Pingouin","Phoque","Requin",
  "Pieuvre","Méduse","Hérisson","Écureuil","Chauve-souris","Hibou","Perroquet","Flamant rose","Paon","Cygne",
  "Canard","Coq","Dindon","Chèvre","Âne","Zèbre","Chameau","Lama","Rhinocéros","Gorille","Ouistiti",
  "Crocodile","Caméléon","Tortue","Serpent","Grenouille","Escargot","Papillon","Coccinelle","Libellule",
  "Fourmi","Moustique","Homard","Crabe","Hamster","Furet","Raton laveur","Castor","Loutre","Ours polaire",
  "Loup","Renard","Sanglier","Cerf","Taureau","Dauphin","Baleine"]},
bouffe:{n:"À table",r:"Goût, couleur, moment où ça se mange.",w:[
  "Raclette","Couscous","Paella","Lasagnes","Sushi","Tacos","Kebab","Burger","Pizza quatre fromages",
  "Croque-monsieur","Quiche lorraine","Ratatouille","Choucroute","Cassoulet","Bokit","Accras","Colombo","Mafé",
  "Tajine","Guacamole","Houmous","Soupe à l'oignon","Œuf mayonnaise","Camembert","Roquefort","Croissant",
  "Chouquette","Éclair au chocolat","Crème brûlée","Mousse au chocolat","Île flottante","Tarte au citron",
  "Cheesecake","Crêpe Suzette","Barbe à papa","Pop-corn","Churros","Glace à la pistache","Ananas",
  "Noix de coco","Avocat","Artichaut","Aubergine","Piment","Ail","Cornichon","Moutarde","Mojito","Ti-punch",
  "Café froid","Chocolat chaud","Champagne","Huîtres","Escargots","Fondue","Nouilles instantanées"]},
metiers:{n:"Métiers",r:"Gestes, phrases typiques, clichés du métier.",w:[
  "Pompier","Boulanger","Facteur","Dentiste","Vétérinaire","Pilote de ligne","Hôtesse de l'air","Chirurgien",
  "Sage-femme","Juge","Avocat","Notaire","Policier","Détective privé","Videur","Barman","DJ","Réceptionniste",
  "Concierge","Chef cuisinier","Serveur","Livreur","Chauffeur VTC","Conducteur de métro","Agent immobilier",
  "Banquier","Comptable","Prof de sport","Prof de danse","Maître-nageur","Moniteur d'auto-école","Coiffeur",
  "Tatoueur","Maquilleur","Photographe","Cameraman","Acteur","Humoriste","Magicien","Clown","Dompteur",
  "Croque-mort","Plombier","Électricien","Couvreur","Éboueur","Fleuriste","Agriculteur","Pêcheur","Bijoutier",
  "Astronaute","Journaliste","Présentateur météo","Coach sportif","Psy","Youtubeur"]},
vrac:{n:"En vrac",r:"Décrivez comme vous voulez, sans dire le mot ni un mot de la même famille.",w:[
  "Voisin","Lendemain de soirée","Covoiturage","Contrôleur","Machine à laver","Jalousie","Code Wi-Fi",
  "Belle-mère","Bouchon","Kebab","Ascenseur en panne","Horoscope","Stagiaire","Vacances","Mot de passe",
  "Banquier","Karaoké","Coup de soleil","Dentiste","Valise perdue","Vocal","Ronfler","Heures supplémentaires",
  "Facture","Déménagement","Colis","Moustique","Permis de conduire","Rattrapage","Coiffeur","Photomaton",
  "Réveil","Brocante","Canapé-lit","Témoin de mariage","Fond d'écran","Tiramisu","Gueule de bois","Videur",
  "Chantage","Passeport","Parapluie","Trottinette","Bagarre","Prise de courant","Micro-ondes","Jet lag","Fan",
  "Pourboire","Escape game","Yaourt","Coloc","Grève","Mode avion","Rupture","Sauna","Chewing-gum",
  "Poubelle jaune","Pharmacie","Influenceur","Brunch","Chaussette seule","Camping-car","Radar","Frigo vide",
  "Fausse excuse","Arbitre","Ticket de caisse","Agenda","Cicatrice","Pirate","Jumeaux","Boîte noire",
  "Cascadeur","Loyer","Clé USB","Orage","Autographe","Bouée","Moquette","Raccourci","Spam","Casting",
  "Boussole","Tupperware","Rançon","Témoin","Avalanche","Carte bleue","Porte-bonheur","Tatoueur","Sosie",
  "Remontada","Feu d'artifice","Alibi","Volcan","Papier cadeau","Rond-point","Sieste","Quiproquo","Trombone",
  "Paparazzi","Entracte","Alarme","Aspirateur robot"]},
mime:{n:"À mimer",r:"Mimez sans un mot et sans un bruit. Vous pouvez vous y mettre à plusieurs.",w:[
  "Chercher ses clés","Rater son bus","Faire un créneau","Monter un meuble","Videur de boîte",
  "Ouvrir une bouteille de champagne","Mettre des lentilles","Changer une couette","Pêcher",
  "Prendre un selfie","Passer la sécurité à l'aéroport","Porter des courses trop lourdes",
  "Marcher sur un Lego","Attendre l'ascenseur","Boxeur","Chef d'orchestre","Arbitre","Barman",
  "Peler un oignon","Faire du ski","Escalader","Réparer un pneu","Chauffeur de taxi","Boire un café brûlant",
  "Jouer au billard","Essayer un jean trop serré","Faire la vaisselle","Se lever en retard","Voleur",
  "Chirurgien","Photographe","Faire du surf","Dormir dans le métro","Marcher sur du verglas",
  "Téléphone sans batterie","Repasser une chemise","Joueur de poker","Faire une pizza","Gardien de but",
  "Danser la bachata","Tirer un penalty","Passer l'aspirateur","Prendre une photo de groupe",
  "Porter un bébé qui dort","Se maquiller dans le train","Faire du tir à l'arc","Conduire une moto","Pompier",
  "Éplucher un œuf dur","Perdre au casino","Manger des sushis avec des baguettes","Coiffeur","Bouder",
  "Promener un chien qui tire","Ouvrir un cadeau décevant","Jouer de la batterie",
  "Écrire un message puis l'effacer","Astronaute","Serveur avec un plateau","Faire du trampoline"]},
chant:{n:"À fredonner",r:"Fredonnez l'air sans les paroles. Il faut trouver le titre.",w:[
  "Alors on danse|Stromae","Papaoutai|Stromae","Djadja|Aya Nakamura","Désenchantée|Mylène Farmer",
  "Les Lacs du Connemara|Michel Sardou","Femme Like U|K.Maro","Zouk-la sé sèl médikaman nou ni|Kassav'",
  "Laisse parler les gens|Jocelyne Labylle, Cheela, Jacob Desvarieux et Passi","Ancrée à ton port|Fanny J",
  "Suavemente|Elvis Crespo","Danza Kuduro|Don Omar et Lucenzo","Gasolina|Daddy Yankee",
  "Despacito|Luis Fonsi et Daddy Yankee","Obsesión|Aventura","Propuesta Indecente|Romeo Santos",
  "Vivir Mi Vida|Marc Anthony","La Macarena|Los del Río","Waka Waka|Shakira",
  "Hips Don't Lie|Shakira et Wyclef Jean","Billie Jean|Michael Jackson","Beat It|Michael Jackson",
  "Thriller|Michael Jackson","We Will Rock You|Queen","Bohemian Rhapsody|Queen",
  "Seven Nation Army|The White Stripes","Smells Like Teen Spirit|Nirvana","Blinding Lights|The Weeknd",
  "Rolling in the Deep|Adele","Someone Like You|Adele","Crazy in Love|Beyoncé et Jay-Z",
  "Single Ladies|Beyoncé","Umbrella|Rihanna et Jay-Z","Diamonds|Rihanna","Wake Me Up|Avicii",
  "One More Time|Daft Punk","Get Lucky|Daft Punk et Pharrell Williams","Zombie|The Cranberries",
  "Dancing Queen|ABBA","I Will Always Love You|Whitney Houston","My Heart Will Go On|Céline Dion",
  "Pour que tu m'aimes encore|Céline Dion","La Vie en rose|Édith Piaf","Non, je ne regrette rien|Édith Piaf",
  "Comme d'habitude|Claude François","Alexandrie Alexandra|Claude François","Allumer le feu|Johnny Hallyday",
  "L'Aventurier|Indochine","J'ai demandé à la lune|Indochine","Bad Romance|Lady Gaga","Poker Face|Lady Gaga",
  "Freed from Desire|Gala","What Is Love|Haddaway","Believe|Cher","Take On Me|a-ha","Sweet Dreams|Eurythmics",
  "Eye of the Tiger|Survivor","Happy|Pharrell Williams","Stand by Me|Ben E. King",
  "Hit the Road Jack|Ray Charles","What a Wonderful World|Louis Armstrong",
  "I Got You (I Feel Good)|James Brown","My Girl|The Temptations","Superstition|Stevie Wonder",
  "Shape of You|Ed Sheeran","Joyeux anniversaire|Traditionnel","Petit Papa Noël|Tino Rossi",
  "Jingle Bells|Traditionnel","La Marseillaise|Hymne français"]},
sbk:{n:"Soirée SBK",r:"Montrez le pas, imitez la scène, tout sauf dire le mot.",w:[
  "Salsa","Bachata","Kizomba","Urban kiz","Semba","Merengue","Reggaeton","Kompa","Zouk","Bachata sensuelle",
  "Rueda de casino","Cavalier","Cavalière","Guider","Se faire marcher sur les pieds","Faire un tour","Dip",
  "Body roll","Pas de base","Danser à contretemps","Festival","Workshop","Prof de danse","Démo",
  "Chaussures de danse","Talons","Éventail","T-shirt de rechange","Déodorant","Inviter quelqu'un à danser",
  "Se prendre un refus","Dernière danse","DJ","Romeo Santos","Prince Royce","Marc Anthony","Celia Cruz",
  "Kassav'","Piste bondée","Faire tapisserie","Compter les temps","Transpirer","Miroir",
  "Vidéo de fin de cours","Mal aux pieds","Parquet","Congas","Bongos","Maracas","Danser les yeux fermés",
  "Coller un peu trop","Rentrer au premier métro"]},
hot:{n:"Hot 18+",r:"Décrivez, mais gardez vos vêtements.",w:[
  "Préliminaires","Menottes","Strip-tease","Sextoy","Lingerie","String","Suçon","Lubrifiant","Préservatif",
  "Kamasutra","Plan à trois","Coup d'un soir","Sex friend","Walk of shame","Massage","Huile de massage",
  "Fessée","Bandeau sur les yeux","Jeu de rôle","Nude","Sexto","Quickie","Levrette","Missionnaire",
  "Soixante-neuf","Orgasme","Simuler","Gémir","Voisins qui entendent","Échangisme","Naturisme","Dominatrice",
  "Cuir","Latex","Porte-jarretelles","Glaçon","Chantilly","Douche à deux","Banquette arrière","Ascenseur",
  "Miroir au plafond","Capote qui craque","Panne","Réveil coquin","Strip-poker","Ex toxique","Drague lourde",
  "Faux plan","Love hotel","Aphrodisiaque","Morsure","Griffures","Date Tinder","Zone érogène","Langue"]}
};
/* le mélange reprend les thèmes sans consigne spéciale */
FR.mix.w=[...new Set(Object.entries(FR).filter(([k])=>!['mix','mime','chant','hot','sbk'].includes(k)).flatMap(([,t])=>t.w))];

/* ---------- Mécanique ---------- */
const umw=g=>{g.w.push([mienne('um')||draw('fr'+g.th,FR[g.th].w),false])};
/* Taille du mot selon sa longueur, écran tenu à l'horizontale */
function taille(w){const W=Math.max(innerWidth,innerHeight)*.84,H=Math.min(innerWidth,innerHeight),l=Math.max(...w.split(/[ -]/).map(x=>x.length),3);return Math.round(Math.min(H*.36,W/(l*.6),Math.sqrt(W*H*.55/(w.length*.7))))}
/* Inclinaison : pente vaut 1 écran vers le plafond, -1 vers le sol, 0 à la verticale */
let pente=null,pret=true,moNo=false,moMsg='';
addEventListener('deviceorientation',e=>{if(e.beta==null||e.gamma==null)return;const avant=pente,d=Math.PI/180;pente=Math.cos(e.beta*d)*Math.cos(e.gamma*d);
 if(avant==null&&S.g?.s==='pret')render();const g=S.g;if(S.v!=='game'||g?.t!=='um'||g.s!=='play')return;
 if(Math.abs(pente)<.4)pret=true;else if(pret&&!g.fl&&Math.abs(pente)>.62){pret=false;verdict(g,pente<0)}});
const attend=ms=>new Promise(r=>setTimeout(r,ms));
async function capte(){const R=window.DeviceOrientationEvent?.requestPermission;try{if(R&&await R.call(DeviceOrientationEvent)!=='granted')return false}catch(e){return false}
 for(let i=0;i<10&&pente==null;i++)await attend(120);return pente!=null}
async function active(){moMsg='Un instant...';render();if(!await capte()){let p=null;try{p=await Promise.race([window.claude?.use?.('permissions'),attend(6000)]);if(p)await p.request(['motion'])}catch(e){}
 if(!await capte())moNo=true}moMsg='';if(S.g?.s==='pret')render()}
const capteur=()=>pente!=null?'<p class="dim">Inclinaison active. Vers le sol, trouvé. Vers le plafond, tu passes.</p>':moMsg?`<p class="dim">${moMsg}</p>`:moNo?'<p class="dim">L\'inclinaison ne marche pas ici. La personne en face touche l\'écran, à droite pour trouvé, à gauche pour passer.</p>':btn("Activer l'inclinaison",'ummo','','alt');
function verdict(g,ok){if(g.fl||g.s!=='play')return;g.w[g.w.length-1][1]=ok;g.fl=ok?1:2;g.flt=Date.now()+650;joueSon(ok?'bon':'rate');render()}
function fini(g){if(g.w.length&&g.w[g.w.length-1][1]===false&&g.w.length>1&&!g.fl)g.w[g.w.length-1].push('fin');g.fl=0;g.s='sum';joueSon('fini');last=performance.now()+500}
addEventListener('resize',()=>{if(S.g?.s==='play'&&S.v==='game')render()});

ajoute('um',{
 nom:"Sur le front", min:2, son:true,
 joueurs:"2 à 12 joueurs",
 accroche:"Les autres voient le mot, pas toi.",
 regles:{
  but:"Deviner un maximum de mots en une minute.",
  etapes:[
   ["Choisis un thème", "Célébrités, films, mimes, chansons, soirée SBK."],
   ["Téléphone sur le front", "À l'horizontale, écran vers les autres. Le décompte part quand il est bien droit."],
   ["Les autres t'aident", "Ils décrivent, imitent ou miment. Tout, sauf dire le mot."],
   ["Penche la tête", "Vers le sol, c'est trouvé. Vers le plafond, tu passes."]],
  exemple:"Le mot est « Pingouin ». Quelqu'un marche les bras collés au corps, tu cries pingouin, tu penches vers le sol. Mot suivant.",
  fin:"Un point par mot trouvé. Deux tours chacun, un seul à partir de 7 joueurs."},
 options:{th:'mix'},
 /* début de partie : pl = les prénoms, o = les choix */
 depart(pl,o){return {s:'pret',n:0,t2:o.umt2||(pl.length>6?1:2),i:rnd(pl.length),pl,pts:pl.map(()=>0),th:o.th in FR?o.th:'mix',w:[]}},
 /* écran à afficher selon l'étape g.s */
 ecran(g){const n=g.pl[g.i],th=FR[g.th];
 if(g.s==='pret')return `<div class="in">${carte(`<p class="dim">Tour ${Math.floor(g.n/g.pl.length)+1} sur ${g.t2}</p>${tete(n)}`,'court')}${pan('Choisis ton thème',`<div class="chips">${Object.entries(FR).map(([k,x])=>chip(x.n,'umth',k,g.th===k)).join('')}</div><p class="dim"><b>Pour les autres.</b> ${th.r}</p>`)}${capteur()}<div class="go">${btn("C'est parti",'umpose','','main tall','','joue')}</div></div>`;
 if(g.s==='pose')return `<div id="front"><div id="mot" style="font-size:1.9rem"><p>Pose le téléphone sur ton front</p><p id="compte" style="font-size:5.6rem;color:var(--or2)">&nbsp;</p></div><button class="s" data-a="umback">Retour</button></div>`;
 if(g.s==='play'){const [w,by]=g.w[g.w.length-1][0].split('|'),f=g.fl;return `<div id="front" class="${f===1?'ok':f===2?'no':''}"><button class="z" data-a="ump" aria-label="Passer"><span>Passer</span></button><button class="z d" data-a="umf" aria-label="Trouvé"><span>Trouvé</span></button><button class="s" data-a="umstop">Stop</button><div id="chrono" role="timer" aria-live="off"></div><div id="mot" style="pointer-events:none;font-size:${taille(f?'Trouvé':w)}px">${f===1?'Trouvé':f===2?'Passé':esc(w)+(by?`<small>${esc(by)}</small>`:'')}</div></div>`}
 if(g.s==='sum'){const k=g.w.filter(x=>x[1]).length;return mid(`${carte(`<p class="dim">${esc(n)}, ${th.n.toLowerCase()}</p><p class="big" style="font-size:5.4rem;line-height:1">${k}</p><p class="q">${k>1?'mots trouvés':'mot trouvé'}</p>`)}<p class="dim">Une erreur ? Touche un mot pour corriger.</p><div class="chips">${g.w.map((x,i)=>chip(esc(x[0].split('|')[0]),'umt',i,x[1])).join('')}</div>${btn('Valider','umok','','main tall','','ok')}`)}
 return fin(g,'Un point par mot trouvé.')},
 actions:{
  umth(x,g){g.th=S.opt.th=x},
  ummo(){active()},
  umback(_,g){g.s='pret'},
  umpose(_,g){g.s='pose';g.go=0},
  umf(_,g){verdict(g,true)},
  ump(_,g){verdict(g,false)},
  umstop(_,g){fini(g)},
  umt(x,g){g.w[x][1]=!g.w[x][1]},
  umok(_,g){g.pts[g.i]+=g.w.filter(x=>x[1]).length;g.i=(g.i+1)%g.pl.length;if(++g.n>=g.pl.length*g.t2)lastOne(g);else g.s='pret'}
 },
 valide:g=>FR[g.th]&&g.t2,
 traits:g=>({mots:g.pts}),
 tic(g,now){const droit=pente==null||Math.abs(pente)<.4;
  if(g.s==='pose'){if(!droit)g.go=0;else if(!g.go)g.go=now+3600;const n=g.go?Math.ceil((g.go-now)/1000):0;
   if(g.go&&now>=g.go){g.w=[];g.fl=0;umw(g);g.end=now+60000;g.s='play';pret=true;joueSon('top');render();return}
   if($('compte'))$('compte').textContent=n&&n<4?n:'\u00a0';if(n!==sec){sec=n;if(n&&n<4)joueSon('compte')}return}
  if(g.s!=='play')return;const l=Math.ceil((g.end-now)/1000);
  if(l<=0){fini(g);render();return}
  if(g.fl&&now>g.flt&&droit){g.fl=0;umw(g);render();return}
  if($('chrono'))$('chrono').textContent=l;if(l!==sec){sec=l;if(l<=5)joueSon('compte')}}
});
