/* Mes cartes : les cartes ajoutées par les joueurs. Elles restent dans ce téléphone et se mélangent aux autres. */
const MES={
 qs:['Questions',"C'était quoi ta première impression de moi ?"],
 avv:['Vérité',"Raconte ce qui s'est vraiment passé à Lisbonne."],
 ava:['Action','Imite X pendant une minute.'],
 pf:['Pris sur le fait','Répondre « mdr » sans avoir ri'],
 bo:['La bombe','Un truc que Tom dit tout le temps'],
 um:['Sur le front','Le chien de Léa']};
NOMS.mes='Mes cartes';
let mesDe='reg',brouillon='';
const mesNb=k=>(S.mes[k]||[]).length;
/* petit lien dans les réglages des jeux concernés */
const mesLien=t=>{const k=t==='av'?'avv':t;if(!MES[k])return '';const n=t==='av'?mesNb('avv')+mesNb('ava'):mesNb(k);return btn(n?`Vos cartes à vous, ${n}`:'Ajouter vos propres cartes','mesv',k,'alt')};
function mesPage(){const k=S.mest in MES?S.mest:'qs',l=S.mes[k]||[];
 return page('mes',`${pan('Dans quel jeu ?',choix(Object.entries(MES).map(([i,[n]])=>[i,n,mesNb(i)?`${mesNb(i)} ${mesNb(i)>1?'cartes':'carte'}`:'Rien encore']),'mest',k))}${pan('Nouvelle carte',`<form data-f="mesa" class="colonne"><textarea id="mesx" rows="3" maxlength="6000" placeholder="${esc(MES[k][1])}" aria-label="Texte de la carte">${esc(brouillon)}</textarea><p class="dim">${k==='ava'||k==='avv'?'Écris X à la place d\'un prénom, l\'appli choisira quelqu\'un au hasard. ':''}Une carte par ligne, tu peux coller toute une liste.</p>${msg?`<p role="status">${msg}</p>`:''}<button class="main"><span>Ajouter</span></button></form>`)}${l.length?pan(`${MES[k][0]}, ${l.length} ${l.length>1?'cartes':'carte'}`,`<div class="list">${l.map((x,i)=>`<button class="alt rep mesc" data-a="mesd" data-x="${i}" aria-label="Enlever ${esc(mesLis(x))}"><span>${esc(mesLis(x))}</span>${ico('non')}</button>`).join('')}</div>${mesOt?btn('Remettre la carte enlevée','mesr','','alt','','retour'):''}${btn('Copier la liste','mesc','','alt')}`):mesOt?btn('Remettre la carte enlevée','mesr','','alt','','retour'):''}<p class="dim" style="text-align:center">Tes cartes restent sur ce téléphone. Garde une copie de ta liste si tu y tiens.</p>`)}
const mesLis=x=>x.replace(/\{j\}/g,'X');
let mesOt=null;
Object.assign(A,{
 mesv(x){mesDe=S.v;if(MES[x])S.mest=x;brouillon='';mesOt=null;S.v='mes'},
 mest(x){S.mest=x;mesOt=null},
 mesa(){const k=S.mest in MES?S.mest:'qs',l=S.mes[k]=S.mes[k]||[],deja=new Set(l.map(x=>x.toLowerCase()));let n=0,longues=0;
  for(let x of $('mesx').value.split('\n')){x=x.trim().replace(/^([-*•–]|\d+[.)])\s+/,'').replace(/^["“](.+)["”],?$/,'$1').trim();if(!x)continue;if(x.length>160){longues++;continue}if(k==='ava'||k==='avv')x=x.replace(/(^|[^\p{L}\d])X(?![\p{L}\d])/gu,'$1{j}');if(deja.has(x.toLowerCase())||l.length>=300)continue;deja.add(x.toLowerCase());l.unshift(x);n++}
  mesOt=null;if(n)brouillon='';msg=(n?n>1?`${n} cartes ajoutées.`:'Carte ajoutée.':longues?'':'Rien de nouveau à ajouter.')+(longues?` ${longues>1?`${longues} cartes trop longues`:'Une carte trop longue'}, 160 caractères maximum.`:'')},
 mesd(x){const l=S.mes[S.mest];mesOt=[S.mest,+x,l.splice(+x,1)[0]]},
 mesr(){if(mesOt){const [k,i,x]=mesOt;(S.mes[k]=S.mes[k]||[]).splice(i,0,x);mesOt=null}},
 mesc(){const t=(S.mes[S.mest]||[]).map(mesLis).join('\n');try{navigator.clipboard.writeText(t).then(()=>{msg='Liste copiée.';render()},()=>{msg='Copie refusée par le téléphone.';render()})}catch(e){msg='Copie impossible ici.'}}
});
document.addEventListener('input',e=>{if(e.target.id==='mesx')brouillon=e.target.value});
