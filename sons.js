/* Sons de Nuit blanche, fabriqués par l'appareil : aucun fichier à télécharger.
   Dans un jeu, écris simplement joueSon('tinte'). La liste est plus bas, dans SON. */
let ac=null,muet=null,bus=null;
const calmeSon=k=>!JEUX[k]?.son;
/* iPhone : par défaut le bouton silencieux coupe le son des pages. Le type « playback » passe outre (Safari 16.4 et plus), sinon une piste muette en boucle fait la même chose.
   Dans les jeux calmes on reste en « ambient » : la musique du téléphone continue. */
function piste(){const n=4000,b=new DataView(new ArrayBuffer(44+n)),w=(o,t)=>[...t].forEach((c,i)=>b.setUint8(o+i,c.charCodeAt(0)));w(0,'RIFF');b.setUint32(4,36+n,true);w(8,'WAVEfmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,8000,true);b.setUint32(28,8000,true);b.setUint16(32,1,true);b.setUint16(34,8,true);w(36,'data');b.setUint32(40,n,true);for(let i=0;i<n;i++)b.setUint8(44+i,128);const a=new Audio(URL.createObjectURL(new Blob([b],{type:'audio/wav'})));a.loop=true;a.setAttribute('playsinline','');return a}
function audio(doux=false){if(S.son==='off')return;const iP=/iP(hone|ad|od)/.test(navigator.userAgent);
 try{if(navigator.audioSession)navigator.audioSession.type=S.son==='on'&&!doux?'playback':'ambient';else if(iP&&doux)return;else if(S.son==='on'&&iP){muet=muet||piste();muet.play().catch(()=>{})}}catch(e){}
 try{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();bus=null}if(ac.state!=='running')ac.resume();if(!bus)table()}catch(e){}}
function silence(){try{muet?.pause();if(ac?.state==='running')ac.suspend()}catch(e){}}
/* ---------- la table de mixage : un son sec, et une grande salle derrière ---------- */
function table(){const r=ac.sampleRate,c=ac.createDynamicsCompressor(),sec=ac.createGain(),salle=ac.createConvolver(),g=ac.createGain(),n=Math.round(r*1.9),ir=ac.createBuffer(2,n,r);
 for(let k=0;k<2;k++){const d=ir.getChannelData(k);let y=0;for(let i=0;i<n;i++){const t=i/n;y+=((Math.random()*2-1)-y)*(.75-.6*t);d[i]=y*(1-t)**3.2}}
 salle.buffer=ir;g.gain.value=.34;c.threshold.value=-14;c.ratio.value=5;c.attack.value=.002;c.release.value=.18;sec.connect(c);salle.connect(g).connect(c);
 const fin=ac.createWaveShaper(),lim=new Float32Array(2049);for(let i=0;i<2049;i++)lim[i]=.96*Math.tanh((i/1024-1)*1.75);fin.curve=lim;c.connect(fin).connect(ac.destination);
 const b=ac.createBuffer(1,r*2,r),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const w=new Float32Array(1025);for(let i=0;i<1025;i++)w[i]=Math.tanh((i/512-1)*3.2);bus={sec,salle,bruit:b,sat:w}}
const versSortie=(n,mouille)=>{n.connect(bus.sec);if(mouille){const g=ac.createGain();g.gain.value=mouille;n.connect(g).connect(bus.salle)}};
/* cloche dorée : quelques partiels qui s'éteignent chacun à leur vitesse */
function cloche(f,q=0,v=.2,d=1.4,mouille=.7){const t=ac.currentTime+q,m=ac.createGain();versSortie(m,mouille);
 for(const [r,a,l] of [[1,1,1],[2.003,.34,.7],[2.76,.24,.5],[5.41,.12,.28],[8.94,.05,.16]]){if(f*r>16000)continue;const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f*r;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*a,t+.003);g.gain.exponentialRampToValueAtTime(.0004,t+d*l);o.connect(g).connect(m);o.start(t);o.stop(t+d*l+.02)}}
/* souffle : du papier, du feutre, de l'air */
function souffle(q,d,f0,f1,v,Q=.8,mouille=.25,pic=.35){const t=ac.currentTime+q,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=bus.bruit;f.type='bandpass';f.Q.value=Q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*pic);g.gain.exponentialRampToValueAtTime(.0005,t+d);s.connect(f).connect(g);versSortie(g,mouille);s.start(t,Math.random());s.stop(t+d+.02)}
/* coup : une peau qu'on frappe. La saturation le rend audible sur un petit haut-parleur */
function coup(q,f0,f1,d,v,coupe=1100,mouille=.2){const t=ac.currentTime+q,o=ac.createOscillator(),p=ac.createGain(),w=ac.createWaveShaper(),f=ac.createBiquadFilter(),g=ac.createGain();o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d*.55);p.gain.setValueAtTime(1,t);p.gain.exponentialRampToValueAtTime(.05,t+d);w.curve=bus.sat;f.type='lowpass';f.frequency.value=coupe;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(p).connect(w).connect(f).connect(g);versSortie(g,mouille);o.start(t);o.stop(t+d+.02)}
/* nappe grave et sourde */
function sourd(fs,q,d,v,coupe){const t=ac.currentTime+q,f=ac.createBiquadFilter(),g=ac.createGain();f.type='lowpass';f.Q.value=2;f.frequency.setValueAtTime(coupe,t);f.frequency.exponentialRampToValueAtTime(coupe*.25,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0005,t+d);f.connect(g);versSortie(g,.4);for(const x of fs){const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=x;o.connect(f);o.start(t);o.stop(t+d+.02)}}
const SON={
 carte(){souffle(0,.2,1500,5200,.36);coup(.13,300,150,.05,.1,900,.1)},
 retourne(){souffle(0,.11,2600,1200,.3);souffle(.12,.13,1400,4600,.34);coup(.22,340,160,.05,.14,1000,.2)},
 tinte(){cloche(1318.5,0,.16,1.3);cloche(1975.5,.085,.13,1.7)},
 bon(){cloche(880,0,.2,.9);cloche(1318.5,.08,.2,1.3)},
 rate(){sourd([155.6,164.8,311.1],0,.6,.42,2400);coup(0,300,110,.26,.4,1300)},
 compte(){cloche(1046.5,0,.22,.3,.35);coup(0,900,500,.05,.3,2600,.3)},
 top(){cloche(1046.5,0,.2,1.2);cloche(1568,0,.17,1.5);cloche(2093,.05,.1,1.6)},
 coeur(x=1){const v=.5+.3*(1-x),e=x<.3?.13:.19;for(const [q,a] of [[0,1],[e,.6]]){coup(q,210,72,.2,v*a,900+900*(1-x),.12);coup(q,520,230,.085,v*a*.62,2600,.12)}},
 boum(){souffle(0,1.5,1900,70,1.5,.4,.8,.01);coup(0,240,34,1.1,.8,2200,.5);coup(.03,130,42,.8,.5,900,.4);for(let i=0;i<12;i++)cloche(1500+Math.random()*2600,.35+Math.random()*1.3,.035,.7,1)},
 vrai(){cloche(1318.5,0,.4,.6,.4);cloche(1975.5,.045,.36,.8,.4)},
 faux(){sourd([110,116.5,220,233],0,.45,.6,3600);coup(0,420,130,.16,.6,2400)},
 jeton(){cloche(2093,0,.14,.3,.4);cloche(2637,.06,.16,.45,.5)},
 pose(){coup(0,480,210,.07,.7,2200,.15);souffle(0,.035,2600,900,.8,.6,.1,.05)},
 prise(){SON.pose();coup(.05,300,120,.1,.4,1500,.2)},
 revele(){[523.3,659.3,784,987.8,1318.5,1568].forEach((f,i)=>cloche(f,i*.05,.075+.012*i,1.2))},
 fini(){cloche(659.3,0,.18,1.1);cloche(523.3,.2,.18,1.2);cloche(392,.4,.2,1.8)},
 gagne(){[523.3,659.3,784,987.8,1318.5].forEach((f,i)=>cloche(f,i*.09,.16,2.2,.9));cloche(1975.5,.5,.12,2.6,1);for(let i=0;i<10;i++)cloche(2093*[1,1.26,1.5,1.888,2][i%5],.7+Math.random()*1.4,.022,.9,1)}
};
function joueSon(n,...x){if(S.son==='off'||!ac||!bus||ac.state==='closed')return;try{SON[n](...x)}catch(e){}}
/* une note seule : fréquence, durée, attente */
const son=(f,d=.16,q=0)=>{if(S.son!=='off'&&ac&&bus)try{cloche(f,q,.2,Math.max(.25,d*4))}catch(e){}};
