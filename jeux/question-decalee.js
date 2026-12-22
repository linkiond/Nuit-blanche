/* ---------- Les cartes ----------
   Une ligne par carte : [réponse attendue, une question, sa question décalée]
   n = un nombre, t = un mot ou deux, q = un prénom du groupe, Q = un prénom, mais jamais à deux joueurs.
   Les deux questions doivent pouvoir recevoir la même réponse, c'est là que ça devient drôle. */
const DE={
l:{n:"Tranquille",w:[
  ["n","Combien de cafés ou de thés tu bois par semaine ?","Combien de fois tu commandes à manger par mois ?"],
  ["n","Combien d'heures tu dors par nuit, en vrai ?","Combien d'heures tu passes sur ton téléphone par jour ?"],
  ["n","À quel âge t'as eu ton premier téléphone ?","À quel âge t'as arrêté de croire au père Noël ?"],
  ["n","Combien de paires de chaussures t'as chez toi ?","Combien d'applis t'as ouvertes aujourd'hui ?"],
  ["n","Combien de minutes tu passes sous la douche ?","Combien de minutes il te faut pour sortir du lit ?"],
  ["n","Combien de fois par semaine tu fais du sport ?","Combien de fois par semaine tu manges du fromage ?"],
  ["n","Tu te donnes combien sur 10 en cuisine ?","Tu te donnes combien sur 10 en danse ?"],
  ["n","Combien de pays t'as visités ?","Combien de fois t'as déménagé ?"],
  ["n","Combien de réveils tu mets le matin ?","Combien de verres d'eau tu bois par jour ?"],
  ["n","Combien d'euros tu peux mettre dans un restaurant ?","Combien d'euros tu peux mettre dans un jean ?"],
  ["n","Combien d'heures tu tiendrais sans téléphone ?","Combien d'heures tu peux dormir d'affilée ?"],
  ["n","Combien de photos t'as prises cette semaine ?","Combien de vocaux t'as envoyés cette semaine ?"],
  ["q","Qui ici survivrait le plus longtemps sur une île déserte ?","Qui ici ferait le meilleur chef de bande ?"],
  ["q","Qui ici s'endormirait en premier au cinéma ?","Qui ici partirait en premier d'une soirée ?"],
  ["q","Qui ici cuisine le mieux ?","Qui ici ferait le meilleur parent ?"],
  ["q","Qui ici chante le plus faux ?","Qui ici parle le plus fort ?"],
  ["q","Qui ici pleure devant les films ?","Qui ici ferait le plus long discours à un mariage ?"],
  ["q","Qui ici ferait le pire coloc ?","Qui ici met le plus de temps à se préparer ?"],
  ["q","Qui ici pourrait partir vivre à l'étranger du jour au lendemain ?","Qui ici pourrait devenir célèbre ?"],
  ["q","Qui ici triche aux jeux ?","Qui ici déteste perdre ?"],
  ["t","Quel plat tu pourrais manger tous les jours ?","Quel plat tu sais vraiment bien faire ?"],
  ["t","Quel animal tu voudrais chez toi ?","À quel animal tu ressembles le plus ?"],
  ["t","Dans quelle ville tu voudrais vivre ?","Dans quelle ville tu ne vivrais jamais ?"],
  ["t","Quel film tu peux revoir dix fois ?","Quel film t'as fait semblant d'avoir vu ?"],
  ["t","Quelle chanson te met de bonne humeur ?","Quelle chanson tu ne supportes plus ?"],
  ["t","Quel super-pouvoir tu choisirais ?","Quel super-pouvoir serait dangereux entre tes mains ?"],
  ["t","Quel objet tu sauverais d'un incendie ?","Quel objet tu perds tout le temps ?"],
  ["t","Quel métier tu voulais faire enfant ?","Quel métier tu serais incapable de faire ?"],
  ["t","Quelle célébrité t'inviterais à dîner ?","Quelle célébrité t'énerve ?"],
  ["t","Quelle saison te ressemble le plus ?","Quelle saison tu pourrais supprimer ?"],
  ["t","Quel dessert tu ne partages jamais ?","Quel dessert tu trouves surcoté ?"],
  ["t","Quelle couleur domine dans ton armoire ?","Quelle couleur ne te va pas du tout ?"],
  ["t","Quel jour de la semaine tu préfères ?","Quel jour de la semaine t'as le moins d'énergie ?"]]},
c:{n:"Cash",w:[
  ["n","À combien de personnes t'as déjà dit « je t'aime » ?","Combien de personnes t'as déjà embrassées dans la même soirée ?"],
  ["n","Combien de minutes tu attends avant de répondre à un crush ?","Combien de minutes de retard tu pardonnes à un premier rendez-vous ?"],
  ["n","Tu te donnes combien sur 10 en drague ?","Tu te donnes combien sur 10 au lit ?"],
  ["n","Combien d'ex ont encore ton numéro ?","Combien d'ex tu pourrais recroiser sans problème ?"],
  ["n","Combien de mensonges t'as dits cette semaine ?","Combien de personnes tu évites en ce moment ?"],
  ["n","Combien d'euros il faudrait pour que t'écrives à ton ex ?","Combien d'euros il faudrait pour que tu montres ta galerie photo à tout le monde ?"],
  ["n","Combien de profils t'as stalkés ce mois-ci ?","Combien de messages t'as laissés sans réponse cette semaine ?"],
  ["n","Au bout de combien de rendez-vous tu présentes quelqu'un à tes potes ?","Au bout de combien de rendez-vous tu sais que c'est mort ?"],
  ["q","Qui ici ment le mieux ?","Qui ici garde le mieux un secret ?"],
  ["q","Qui ici pourrait retourner avec son ex ?","Qui ici s'attache trop vite ?"],
  ["q","Qui ici a le plus de succès ?","Qui ici drague sans s'en rendre compte ?"],
  ["Q","À qui ici tu confierais ton téléphone déverrouillé ?","À qui ici tu ne prêterais jamais d'argent ?"],
  ["q","Qui ici ferait la pire crise de jalousie ?","Qui ici a le plus de mal à pardonner ?"],
  ["q","Qui ici ne finirait pas la soirée en solo ?","Qui ici finirait la soirée en pleurs ?"],
  ["Q","Qui ici t'a fait la meilleure première impression ?","Qui ici t'a fait la pire première impression ?"],
  ["q","Qui ici a le plus de secrets ?","Qui ici embrasse le mieux, à ton avis ?"],
  ["t","Quel est ton plus gros défaut en couple ?","Quel défaut tu ne supportes pas chez l'autre ?"],
  ["t","Quel détail te fait craquer chez quelqu'un ?","Quel détail te fait fuir à un premier rendez-vous ?"],
  ["t","Quelle excuse t'as déjà sortie pour annuler ?","Quelle excuse tu ne crois plus ?"],
  ["t","C'est quoi le truc le plus cher que t'as acheté pour rien ?","C'est quoi le truc le plus cher que t'as perdu ?"],
  ["t","Quelle appli en dit le plus sur toi ?","Quelle appli tu cacherais à ta mère ?"],
  ["t","Quel mot tu dis trop souvent ?","Quel mot t'as du mal à dire ?"],
  ["t","Quel compliment te touche le plus ?","Quel compliment tu ne crois jamais ?"],
  ["t","Où t'as fait ta plus belle rencontre ?","Où t'as pris ton pire râteau ?"],
  ["t","Quel endroit tu choisirais pour un premier rendez-vous ?","Quel endroit tu choisirais pour une rupture ?"],
  ["t","Quel prénom te rappelle un mauvais souvenir ?","Quel prénom tu donnerais à un enfant ?"],
  ["t","C'est quoi le dernier truc que t'as caché à quelqu'un ?","C'est quoi le dernier truc que t'as acheté ?"],
  ["t","Quel emoji t'envoies quand tu dragues ?","Quel emoji te met mal à l'aise ?"],
  ["t","Qu'est-ce que tu remarques en premier chez quelqu'un ?","Qu'est-ce que tu voudrais changer chez toi ?"],
  ["t","Quel message tu redoutes de recevoir ?","Quel message t'as relu dix fois ?"]]},
p:{n:"Profond",w:[
  ["n","Combien de personnes te connaissent vraiment ?","Combien de personnes tu pourrais appeler à 3 h du matin ?"],
  ["n","Ton moral en ce moment, sur 10 ?","Ta confiance dans les gens, sur 10 ?"],
  ["n","À quel âge t'as grandi d'un coup ?","À quel âge tu voudrais revenir, juste une journée ?"],
  ["n","Combien de fois t'as pleuré cette année ?","Combien de fois t'as demandé de l'aide cette année ?"],
  ["n","Sur 10, t'aimes ta vie à combien ?","Sur 10, tu ressembles à combien à la personne que tu voulais devenir ?"],
  ["n","À combien de personnes tu devrais demander pardon ?","Combien de personnes devraient te demander pardon ?"],
  ["n","Dans combien d'années tu te vois là où tu veux être ?","Combien d'années il t'a fallu pour tourner ta page la plus dure ?"],
  ["n","Sur 10, t'as peur de la solitude à combien ?","Sur 10, t'as peur de t'engager à combien ?"],
  ["q","Qui ici cache le mieux quand ça ne va pas ?","Qui ici a le plus changé ces derniers temps ?"],
  ["q","Qui ici donne plus qu'on ne lui rend ?","Qui ici ne demande jamais d'aide ?"],
  ["Q","À qui ici tu te confierais en premier ?","Qui ici te ressemble le plus ?"],
  ["q","Qui ici a le plus besoin d'entendre « je t'aime » ?","Qui ici a le plus de mal à dire « je t'aime » ?"],
  ["q","Qui ici se met trop de pression ?","Qui ici a le plus peur de l'échec ?"],
  ["q","Qui ici aura la plus belle vie dans dix ans ?","Qui ici mérite de souffler un peu ?"],
  ["q","Qui ici pardonne trop vite ?","Qui ici s'excuse trop ?"],
  ["t","Quel mot te décrit le mieux ?","Quel mot tu voudrais qu'on utilise pour te décrire ?"],
  ["t","De quoi t'as peur, et peu de gens le savent ?","De quoi t'as honte, même si c'est bête ?"],
  ["t","Qu'est-ce qui te manque le plus en ce moment ?","Qu'est-ce que t'as le plus peur de perdre ?"],
  ["t","Quelle odeur te ramène en enfance ?","Quelle odeur te rappelle quelqu'un ?"],
  ["t","Qu'est-ce que tu tiens de ta famille ?","Qu'est-ce que tu ne veux surtout pas reproduire de ta famille ?"],
  ["t","Où est-ce que tu te sens en sécurité ?","Où est-ce que tu vas quand t'as besoin de disparaître un peu ?"],
  ["t","Qu'est-ce que tu dis quand ça ne va pas ?","Qu'est-ce que tu voudrais qu'on te dise quand ça ne va pas ?"],
  ["t","Qu'est-ce que t'as compris trop tard ?","Qu'est-ce que t'as mis longtemps à accepter ?"],
  ["t","Quel souvenir tu voudrais revivre ?","Quel souvenir tu voudrais effacer ?"],
  ["t","Qu'est-ce qui te fait du bien à coup sûr ?","Qu'est-ce que tu fais pour éviter de penser ?"],
  ["t","Qu'est-ce que tu fais quand t'as de la peine ?","Qu'est-ce que tu fais quand t'es en colère ?"],
  ["t","Quelle qualité tu cherches chez les autres ?","Quelle qualité tu voudrais avoir ?"],
  ["t","Qu'est-ce que les gens croient sur toi ?","Qu'est-ce que tu voudrais que les gens voient chez toi ?"],
  ["t","Quel rêve t'as laissé tomber ?","Quel rêve tu n'as jamais dit à voix haute ?"],
  ["t","Quelle victoire te donne encore le sourire ?","Quel échec t'a fait grandir ?"]]}
};

/* ---------- Mécanique ---------- */
/* g.x = numéro de la personne décalée, ou -1 si tout le monde a la même question (à deux seulement) */
function deQ(g){const d=g.pl.length<3,c=draw('de'+g.p,DE[g.p].w,l=>!d||l[0]!=='Q');g.c=c;g.q=mix(c.slice(1));g.x=d&&Math.random()<.45?-1:rnd(g.pl.length);g.r=[];g.k=0;g.s='dep'}
const deMa=(g,i)=>g.q[+(i===g.x)];
const deSuite=(x,g)=>{g.r[g.k]=x;if(++g.k>=g.pl.length)g.s='der'};
const deTab=(g,quoi)=>`<div class="tab">${g.pl.map((n,i)=>`<div class="sc rep2${quoi&&i===g.x?' un':''}">${ava(n)}<span>${esc(n)}</span><b>${esc(g.r[i])}</b></div>`).join('')}</div>`;

ajoute('de',{
 nom:"Question décalée", min:2,
 joueurs:"2 à 12 joueurs",
 accroche:"Vous répondez tous à la même question. Ou presque.",
 regles:{
  but:"Trouver qui n'a pas reçu la même question que les autres.",
  etapes:[
   ["Réponds en secret", "Le téléphone passe de main en main. Tu lis ta question, tu réponds, tu passes."],
   ["Les réponses s'affichent", "Avec la question que presque tout le monde a eue. Une personne en avait une autre, et elle vient de le comprendre."],
   ["Justifiez-vous", "Chacun défend sa réponse. La personne décalée fait comme si de rien n'était."],
   ["3, 2, 1, pointez", "Vous touchez le nom le plus visé, et l'appli dit si vous aviez raison."],
   ["À deux, ça change", "Vous voyez vos deux réponses, mais pas les questions. À vous de sentir si c'était la même."]],
  exemple:"La question, c'était « Combien d'heures tu dors par nuit ? » Léo a mis 11. Gros dormeur, ou une autre question ?",
  fin:"Démasquée, tous les autres marquent 1 point. Pas démasquée, la personne décalée en marque 2. À deux, 1 point pour qui a vu juste."},
 options:{dep:'l'},
 /* choix proposés avant de jouer */
 reglages:o=>pan('Quel paquet ?',choix([['l','Tranquille','Pour se mettre dedans'],['c','Cash','Drague, ex et mauvaise foi'],['p','Profond','On se dévoile pour de vrai']],'dek',o.dep)),
 /* début de partie : pl = les prénoms, o = les choix */
 depart(pl,o){const g={pl,p:o.dep in DE?o.dep:'l',n:0,nb:o.den||(pl.length<3?8:Math.max(5,Math.min(8,pl.length))),pts:pl.map(()=>0),fl:pl.map(()=>0),bl:pl.map(()=>0)};deQ(g);return g},
 /* écran à afficher selon l'étape g.s */
 ecran(g){const n=g.pl[g.k],d=g.pl.length<3;
 if(g.s==='dep'){if(!show)return gate(n,`Manche ${g.n+1} sur ${g.nb}, réponds en secret`);const t=g.c[0].toLowerCase();
  return `<div class="in">${carte(`<p class="dim">Pour ${esc(n)}, et personne d'autre</p>${q(deMa(g,g.k))}`,'court')}${t==='q'?`<p class="dim" style="text-align:center">Touche un prénom, le tien compte aussi.</p>${gens(g.pl.map((p,i)=>[p,i]),'deq')}`:`<form data-f="der" class="colonne"><input id="der" maxlength="${t==='n'?7:32}" ${t==='n'?'inputmode="numeric" placeholder="Un nombre"':'placeholder="Un mot ou deux"'} aria-label="Ta réponse" autocomplete="off" enterkeyhint="done">${msg?`<p role="alert">${msg}</p>`:''}<button class="main tall"><span>Je valide et je cache</span></button></form>`}${g.k?'':btn('Autre question pour tout le monde','dec','','alt','','autre')}</div>`}
 if(g.s==='der')return d?`<div class="in">${carte(`<p class="dim">Vos réponses</p>${q('Même question, ou pas ?')}`,'court')}${deTab(g)}<p class="dim" style="text-align:center">Parlez de vos réponses, mais ne dites jamais votre question. Ensuite, à trois : pouce en l'air si c'est la même, pouce en bas si elle est décalée.</p><div class="go">${btn('On a voté, on regarde','dev','','main tall','','ok')}</div></div>`
  :`<div class="in">${carte(`<p class="dim">La question était</p>${q(g.q[0])}`,'court')}${deTab(g)}<p class="dim" style="text-align:center">Une personne en avait une autre. Justifiez vos réponses, puis pointez tous en même temps.</p><div class="go">${btn('3, 2, 1, on pointe','dep2','','main tall','','main')}</div></div>`;
 if(g.s==='dev')return `<div class="in"><h2>Qui a le plus de doigts sur soi ?</h2>${gens(g.pl.map((p,i)=>[p,i]),'dev')}${btn('Égalité, on ne sait pas','dev','-1','alt')}</div>`;
 if(g.s==='dee'){const x=g.pl[g.x],deux=`<p class="dim">${d?esc(g.pl[0]):'La question de tout le monde'}</p><p class="q">${esc(d?deMa(g,0):g.q[0])}</p><p class="dim">${d?esc(g.pl[1]):'Celle de '+esc(x)}</p><p class="q">${esc(d?deMa(g,1):g.q[1])}</p>`;
  if(d)return `<div class="in mid">${carte(g.x<0?`<p class="big">Même question</p>${q(g.q[0])}`:`<p class="big">Questions décalées</p>${deux}`,'court petit')}${g.x<0?'':'<p class="dim">Et maintenant, chacun répond à la question de l\'autre.</p>'}<h3 style="margin-top:auto">Qui avait vu juste ?</h3>${gens([[g.pl[0],0],[g.pl[1],1]],'ded')}<div class="row">${btn('Les deux','ded','2','alt')}${btn('Personne','ded','3','alt')}</div></div>`;
  return mid(`${carte(`<p class="big">${g.ok?'Bien vu':'Raté, c\'était '+esc(x)}</p>${deux}`,'petit')}<p>${g.ok?`${esc(x)} avait l'autre question. 1 point pour tous les autres.`:`${esc(x)} s'en sort et marque 2 points.`}</p>${btn('Continuer','den','','main tall','','suiv')}`)}
 return fin(g,d?'Un point à chaque fois que t\'as vu juste.':'Un point pour un bon vote, deux pour qui s\'en sort.')},
 actions:{
  dek(x){S.opt.dep=x},
  der(f,g){const x=$('der').value.trim().replace(/\s+/g,' ');if(!x){msg='Écris quelque chose, même au hasard.';show=true;return}if(g.c[0]==='n'&&!/\d/.test(x)){msg='Ici, il faut un nombre.';show=true;return}deSuite(x.charAt(0).toUpperCase()+x.slice(1),g)},
  deq(x,g){deSuite(g.pl[+x],g)},
  dec(_,g){deQ(g)},
  dep2(_,g){g.s='dev'},
  dev(x,g){if(g.pl.length<3){g.s='dee';joueSon('revele');return}g.ok=+x===g.x;g.pl.forEach((_,i)=>{if(g.ok&&i!==g.x){g.pts[i]++;g.fl[i]++}});if(!g.ok){g.pts[g.x]+=2;g.bl[g.x]++}g.s='dee';joueSon(g.ok?'gagne':'rate')},
  ded(x,g){for(const i of {0:[0],1:[1],2:[0,1],3:[]}[x]){g.pts[i]++;g.fl[i]++}A.den(_=>0,g)},
  den(_,g){if(++g.n>=g.nb)lastOne(g);else deQ(g)}
 },
 vire(g){S.ban.push(String(g.c));deQ(g)},
 traits:g=>({flair:g.fl,bluff:g.bl})
});
