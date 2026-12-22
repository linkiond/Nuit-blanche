/* ==================== La bombe ====================
   Tout le jeu est dans ce fichier : les cartes, les règles, les écrans et les actions.
   Le mode d'emploi est dans jeux/LISEZMOI.md */

/* ---------- Cartes ---------- */
const BO={
t:{n:"Thèmes",w:[
  "Un truc qu'on oublie en partant en vacances",
  "Une excuse pour ne pas venir ce soir",
  "Un truc qu'on trouve au fond d'un sac",
  "Une marque de chips ou de gâteaux apéro",
  "Un aliment qui pue",
  "Un film qu'on a tous vu au moins deux fois",
  "Un prénom de chat",
  "Une chanson sur laquelle tout le monde danse",
  "Un truc qu'on fait en cachette au travail",
  "Un objet qu'on ne prête jamais",
  "Une série qu'on a abandonnée",
  "Un cadeau nul",
  "Une ville où il fait trop chaud",
  "Un truc qu'on dit à un bébé",
  "Un sport où on transpire à peine",
  "Un plat qu'on ne sait pas vraiment cuisiner",
  "Une phobie",
  "Un truc qui coûte beaucoup trop cher",
  "Un métier que tu ne pourrais jamais faire",
  "Un truc qu'on achète et qu'on n'utilise jamais",
  "Un bruit insupportable",
  "Un truc qu'on trouve chez les grands-parents",
  "Une appli qu'on ouvre sans réfléchir",
  "Un truc rond",
  "Un truc qui se casse toujours au mauvais moment",
  "Un personnage de dessin animé",
  "Une danse",
  "Un pays qui commence par une voyelle",
  "Un truc qu'on met sur une pizza",
  "Un animal qui te ferait courir",
  "Un truc qu'on dit au téléphone",
  "Un mensonge de parent",
  "Un truc qu'on perd tout le temps",
  "Une boisson sans alcool",
  "Un truc qu'on trouve dans une boîte de nuit",
  "Un duo célèbre",
  "Une insulte de cour d'école",
  "Un truc interdit dans l'avion",
  "Une bonne raison de quitter une soirée",
  "Un truc qu'on fait quand on s'ennuie en réunion",
  "Un parfum de glace",
  "Un truc qu'on ne dit jamais au premier date",
  "Un superpouvoir inutile",
  "Un truc qui fait peur la nuit",
  "Une ligne de métro ou de RER",
  "Un truc que tout le monde fait sous la douche",
  "Un héros ou une héroïne de jeu vidéo",
  "Un truc qu'on trouve dans un hôtel",
  "Un truc qu'on fait le 1er janvier",
  "Un mot anglais qu'on utilise tout le temps"]},
e:{n:"Expressions",w:[
  "Une expression avec un animal",
  "Une expression avec une partie du corps",
  "Une expression sur l'argent",
  "Une expression avec de la nourriture",
  "Une expression avec une couleur",
  "Une expression avec un chiffre",
  "Une expression sur la pluie ou le beau temps",
  "Une façon de dire qu'on est crevé",
  "Une façon de dire que quelqu'un ment",
  "Une façon de dire qu'il fait froid",
  "Une façon de dire qu'on a faim",
  "Une façon de dire que c'est nul",
  "Une façon de dire que c'est génial",
  "Une façon de dire qu'on s'en va",
  "Une façon de dire que quelqu'un a trop bu",
  "Une façon de dire non sans dire non",
  "Une façon de dire qu'on est amoureux",
  "Une façon de dire que quelqu'un est radin",
  "Un truc que disent toujours les mères",
  "Un truc que disent toujours les profs",
  "Un truc que disent toujours les vendeurs",
  "Un truc que disent toujours les coachs sportifs",
  "Un truc qu'on dit quand on arrive en retard",
  "Un truc qu'on dit pour rompre",
  "Un truc qu'on dit quand on n'a rien écouté",
  "Un truc qu'on dit pour consoler quelqu'un",
  "Un truc qu'on dit quand le plat est raté",
  "Un truc qu'on dit pour draguer, et qui ne marche pas",
  "Un proverbe, même déformé",
  "Un mot d'argot pour dire argent",
  "Un mot d'argot pour dire ami",
  "Un mot d'argot pour dire manger"]},
h:{n:"Hot 18+",w:[
  "Un endroit où on l'a tous imaginé",
  "Un truc qui casse l'ambiance direct",
  "Un surnom à donner au lit",
  "Un truc qu'on trouve dans une table de nuit",
  "Une partie du corps sous-cotée",
  "Une excuse pour rester dormir",
  "Une excuse pour ne pas rester dormir",
  "Un truc à ne surtout pas dire pendant",
  "Un truc à ne surtout pas dire juste après",
  "Un son pour mettre l'ambiance",
  "Une position, même inventée",
  "Un métier qui fait fantasmer",
  "Un accessoire",
  "Un message à envoyer après minuit",
  "Un truc sexy qui ne devrait pas l'être",
  "Un mot qui veut dire la même chose que coucher",
  "Un endroit où il ne faut jamais essayer",
  "Un film pas du tout romantique à mettre pour un date",
  "Un red flag au lit",
  "Un truc qu'on fait semblant d'aimer",
  "Une célébrité à qui personne ne dirait non",
  "Un aliment qui n'est plus innocent"]}
};

/* ---------- Mécanique ---------- */
/* durée de la mèche, en secondes */
const BT={c:['Courte',10,20],n:['Normale',20,45],l:['Longue',45,90],h:['Surprise',10,90]};
const boQ=g=>{g.q=draw('bo'+g.k,BO[g.k].w);g.s='bq'};
function boFin(g){g.pt='';const m=Math.max(...g.x),l=g.pl.filter((_,i)=>g.x[i]===m);if(m&&l.length===1){g.lose=l[0];g.pt=penalty()}g.s='end'}
function boum(){if(S.son!=='off')try{const n=ac.sampleRate*.9,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*((1-i/n)**3);const o=ac.createBufferSource(),f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=700;o.buffer=b;o.connect(f).connect(ac.destination);o.start()}catch(e){}try{navigator.vibrate?.(600)}catch(e){}}
let tac=0;

ajoute('bo',{
 nom:"La bombe", min:2,
 joueurs:"2 à 12 joueurs",
 accroche:"Réponds, passe le téléphone, prie.",
 regles:{
  but:"Ne pas avoir le téléphone dans les mains quand ça explose.",
  etapes:[
   ["Un thème s'affiche", "Tout le monde le lit, puis tu allumes la mèche."],
   ["Réponds et passe", "Une réponse à voix haute, et le téléphone part à gauche."],
   ["Jamais deux fois la même", "Si ta réponse a déjà été dite, tu gardes la bombe et tu en trouves une autre."],
   ["Boum", "Si ça explose dans tes mains, tu prends la pénalité."]],
  exemple:"« Un prénom de chat. » Caramel. Simba. Euh... Boum.",
  fin:"À trois explosions pour la même personne, c'est fini et elle a perdu. La durée de la mèche se règle avant de jouer."},
 options:{bo:'t',bt:'n'},
 /* choix proposés avant de jouer */
 reglages:o=>pan('Quel paquet ?',choix(Object.entries(BO).map(([k,l])=>[k,l.n]),'bok',o.bo))+pan('Durée de la mèche',choix(Object.entries(BT).map(([k,[t,a,b]])=>[k,t,`${a} à ${b} secondes`]),'bot',o.bt)+'<p class="dim">Le moment exact reste secret, évidemment.</p>'),
 /* début de partie : pl = les prénoms, o = les choix */
 depart(pl,o){const g={k:o.bo in BO?o.bo:'t',i:rnd(pl.length),pl,x:pl.map(()=>0)};boQ(g);return g},
 /* écran à afficher selon l'étape g.s */
 ecran(g){
 if(g.s==='bq')return mid(`${carte(`<p class="dim">Le thème</p>${q(g.q)}<p class="dim">Une réponse, puis tu passes à gauche.</p>`)}<p>${esc(g.pl[g.i])} commence avec le téléphone</p>${btn('Allumer la mèche','boa','','main tall','','feu')}${btn('Autre thème','boc','','alt','','autre')}`);
 if(g.s==='bp')return mid(`<p class="big nu" style="margin-top:auto">${esc(g.q)}</p><p class="nu">Réponds et passe</p>`);
 if(g.s==='bx')return `<i id="flash"></i>`+mid(`<p class="boum nu">Boum</p><p class="q nu">Qui avait le téléphone ?</p>${gens(g.pl.map((p,i)=>[p,i]),'box')}`);
 if(g.s==='bg')return mid(`${carte(`<p class="dim">${esc(g.pl[g.i])}, ${g.x[g.i]} ${g.x[g.i]>1?'explosions':'explosion'} sur 3</p>${q(g.pt)}`)}${btn('Manche suivante','bon','','main tall','','suiv')}`);
 const x=[...g.x];return `<div class="in"><h2>Fin de partie</h2><div class="tab">${g.pl.map((n,i)=>[n,x[i]]).sort((a,b)=>a[1]-b[1]).map(([n,x],i,l)=>`<div class="sc${x===l[0][1]?' un':''}">${ava(n)}<span>${esc(n)}</span><b>${x} boum</b></div>`).join('')}</div>${perd(g,`${esc(g.lose)} a tout fait sauter`)}${rejouer()}</div>`},
 actions:{
  bok(x){S.opt.bo=x},
  bot(x){S.opt.bt=x},
  boc(_,g){boQ(g)},
  boa(_,g){audio();{const [,a,b]=BT[S.opt.bt]||BT.n;g.du=1000*a+rnd(1000*(b-a))}g.go=Date.now()+g.du;tac=0;g.s='bp'},
  box(x,g){g.i=+x;g.x[g.i]++;g.pt=S.pen==='points'?'L\'explosion suffit comme punition.':penalty();if(g.x[g.i]>=3){g.lose=g.pl[g.i];g.s='end'}else g.s='bg'},
  bon(_,g){boQ(g)}
 },
 fin:boFin,
 tic(g,now){if(g.s!=='bp')return;
  if(now>=g.go){g.s='bx';boum();last=performance.now()+800;render()}
  else if(now>=tac){const x=(g.go-now)/g.du;son(x<.25?940:720,.05);bat(x);tac=now+Math.max(230,300+600*x)}}
});
