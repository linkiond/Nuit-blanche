/* Décor de Nuit blanche : chaque emblème rayonne en couches de papier noir, or et bordeaux.
   Le contour est calculé une fois dans l'appareil, puis dessiné par la carte graphique. */
const _h=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);
/* couleurs du centre vers le bord ; un * veut dire feuille d'or */
const TON={
qs:{p:'* #6c1320 #340810 #0f080b * #16254a #0c1329 #0a0608 #4c0c17',t:0},
av:{p:'* #0a0608 #6c1320 #400a13 #0f080b * #5e1a12 #2b0a0c #0a0608',t:.34},
pf:{p:'* #0a0608 #82192a #4b0d18 #0f080b #2a1235 * #160a1c #0a0608',t:0},
um:{p:'* #4c0c17 #0f080b #33154a #1b0b29 * #0a0608 #6c1320 #340810',t:0},
tf:{p:'* #0a0608 #0e4a37 #082a20 #0f080b * #6c1320 #3b0911 #0a0608',t:0},
inf:{p:'* #2a070f #6c1320 #0f080b * #0a0608 #400a13 #240810 #0a0608',t:0},
bo:{p:'* #8c1c22 #5c0f1c #2d070c #0f080b * #7a2e14 #2e0f0a #0a0608',t:-.10},
af:{p:'* #0c3b40 #072327 #0f080b * #5c0f1c #2d070c #0a0608 #0a2d31',t:.22},
mo:{p:'* #0a0608 #1f4a30 #0e2417 #0f080b #6c1320 * #340810 #0a0608',t:-.2},
cg:{p:'* #1c2c55 #0f1833 #0a0608 * #6c1320 #3b0911 #0f080b #0a0608',t:0},
ec:{p:'* #0a0608 #e2cfa6 #0f080b #5c0f1c * #0a0608 #cdb88c #0a0608',t:0},
de:{p:'* #0a0608 #33154a #1b0b29 #0f080b * #6c1320 #340810 #0a0608',t:0},
so:{p:'* #0a0608 #7a1626 #4c0c17 #0f080b * #2f0810 #0a0608 #0a0608',t:-.06},
mes:{p:'* #340810 #0f080b #5c0f1c * #0a0608 #240810 #0f080b #0a0608',t:0},
reg:{p:'* #340810 #0f080b #5c0f1c * #0a0608 #240810 #0f080b #0a0608',t:0}};
const VS=`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
const FS=`#version 300 es
precision highp float;
uniform vec2 uR,uC,uI;uniform float uU,uT,uF,uM,uZ,uD,uTA,uTB,uE;uniform vec4 uV;
uniform sampler2D uA,uB;uniform vec4 uPA[9],uPB[9];out vec4 o;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float lit(sampler2D s,vec2 p){vec2 q=clamp(p,-2.5,2.5);return texture(s,q/5.12+.5).r+length(p-q);}
float sd(vec2 p,float w){float r=0.;
 if(uM<.999){float c=cos(uTA*w),s=sin(uTA*w);r=lit(uA,mat2(c,-s,s,c)*p);}
 if(uM>.001){float c=cos(uTB*w),s=sin(uTB*w);r=mix(r,lit(uB,mat2(c,-s,s,c)*p),uM);}
 return r;}
vec3 or_(vec2 p,float g){float a=p.x*1.1+p.y*1.9+uI.x*3.+uI.y*2.+sin(p.y*2.3+uT*.25)*.35+sin(p.x*3.1-uT*.17)*.2;float s=pow(.5+.5*sin(a*3.),2.);
 return mix(vec3(.40,.27,.10),mix(vec3(.80,.62,.30),vec3(1.,.90,.66),s),.42+.58*s)*(.93+.14*g);}
void main(){vec2 f=gl_FragCoord.xy;vec2 p=(f-uC)/uU;p.y=-p.y;float px=1./uU,g=h(floor(f)+fract(uE)*7.);
 float pas=.30,ph=fract(uF),cy=floor(uF);p/=uZ;px/=uZ;vec3 c=vec3(.02,.012,.016);
 for(int i=12;i>=0;i--){float fi=float(i),d=i==0?0.:(fi-1.+ph)*pas*(1.+fi*.035);
  vec2 q=p+uI*(.16*(1.-fi*.10));float s=sd(q,d*1.6)-d;float n=i==0?0.:mod(fi-1.-cy,8.);int k=i==0?0:1+int(n);
  vec4 t=mix(uPA[k],uPB[k],uM);float loin=clamp(1.-d*.17,0.,1.);
  /* ombre granuleuse portée sur la couche du dessous */
  if(s>0.){float m=exp(-s*(i==0?7.:9.));c*=1.-.86*m*(.62+.62*g);}
  float in_=smoothstep(px,-px,s);if(in_>0.){vec3 b=mix(t.rgb,or_(q,g),t.a);b*=(.86+.24*g)*(1.+.22*exp(s*14.)*(1.-t.a));if(i>0)b*=mix(.42,1.,loin*loin);if(i==0&&t.a<.5)b=or_(q,g);c=mix(c,b,in_);}
  /* tranche dorée */
  float l=smoothstep(px*1.6,px*.3,abs(s));c=mix(c,or_(q*1.7,g)*(i==0?1.15:.85*loin),l*(i==0?.9:.55));}
 /* poussière d'or */
 for(int j=0;j<2;j++){float e=j==0?2.6:4.3;vec2 q=p*e+vec2(float(j)*3.7+uI.x*(2.+float(j)),uT*(.05+.03*float(j)))+uI*.6;vec2 w=floor(q),r=vec2(h(w+.5),h(w+9.1));vec2 z=fract(q)-(.25+.5*r);float y=.5+.5*sin(uT*(.6+r.x)+r.y*40.);float k=smoothstep(.020+.016*r.x,.004,length(z));c+=vec3(1.,.86,.58)*k*y*step(.45,r.y)*.85;}
 vec2 u=f/uR;u.y=1.-u.y;float v=mix(1.,uV.w,smoothstep(uV.y,uV.z,uV.x>.5?u.x:u.y));c*=v;
 c*=1.-uD;c+=(g-.5)*.018;o=vec4(c,1.);}`;
const Decor=(()=>{let cv,gl,pr,U={},tex={},pret=false,W=0,H=0,ech=1,raf=0,av=0,lent=0,fige=false;
 const e={a:'qs',b:'qs',m:0,z:1,d:0,ix:0,iy:0,tx:0,ty:0,f:0,t:0,cx:.5,cy:.36,u:.2,v:[0,.42,.72,.16]},anims=[];
 const calme=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
 /* distance au contour, précise sous le pixel grâce au lissage du tracé */
 function edt1(f,o,st,n,v,z,g){v[0]=0;z[0]=-1e20;z[1]=1e20;for(let q=0;q<n;q++)g[q]=f[o+q*st];for(let q=1,k=0,s;q<n;q++){do{const r=v[k];s=(g[q]-g[r]+q*q-r*r)/(q-r)/2}while(s<=z[k]&&--k>-1);k++;v[k]=q;z[k]=s;z[k+1]=1e20}for(let q=0,k=0;q<n;q++){while(z[k+1]<q)k++;const r=v[k];f[o+q*st]=g[r]+(q-r)*(q-r)}}
 function champ(k){const n=512,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d',{willReadFrequently:true});x.setTransform(1,0,0,1,156,156);x.fill(new Path2D(EMB[k]),'evenodd');const d=x.getImageData(0,0,n,n).data,A=new Float64Array(n*n),B=new Float64Array(n*n),v=new Uint16Array(n),z=new Float64Array(n+1),g=new Float64Array(n);
  for(let i=0;i<n*n;i++){const a=d[i*4+3]/255;if(a===0){A[i]=1e20;B[i]=0}else if(a===1){A[i]=0;B[i]=1e20}else{const t=.5-a;A[i]=t>0?t*t:0;B[i]=t<0?t*t:0}}
  for(const F of [A,B]){for(let i=0;i<n;i++)edt1(F,i,n,n,v,z,g);for(let i=0;i<n;i++)edt1(F,i*n,1,n,v,z,g)}
  const o=new Float32Array(n*n);for(let i=0;i<n*n;i++)o[i]=(Math.sqrt(A[i])-Math.sqrt(B[i]))/100;return [o,n]}
 function texture(k){if(tex[k])return tex[k];const [o,n]=champ(k),t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.R16F,n,n,0,gl.RED,gl.FLOAT,o);for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);return tex[k]=t}
 const pal=k=>TON[k].v||(TON[k].v=new Float32Array(TON[k].p.split(' ').flatMap(c=>c==='*'?[.78,.6,.3,1]:[..._h(c),0])));
 function prog(){const s=(t,c)=>{const x=gl.createShader(t);gl.shaderSource(x,c);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x};pr=gl.createProgram();gl.attachShader(pr,s(gl.VERTEX_SHADER,VS));gl.attachShader(pr,s(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error('lien');gl.useProgram(pr);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);for(const n of ['uR','uC','uI','uU','uT','uF','uM','uZ','uD','uTA','uTB','uE','uV','uA','uB','uPA','uPB'])U[n]=gl.getUniformLocation(pr,n);tex={}}
 function init(c){cv=c;try{gl=cv.getContext('webgl2',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'low-power'});if(!gl)throw 0;prog();pret=true}catch(x){pret=false;document.documentElement.classList.add('sansgl');return false}
  cv.addEventListener('webglcontextlost',x=>{x.preventDefault();pret=false});cv.addEventListener('webglcontextrestored',()=>{try{prog();pret=true;reveille()}catch(x){}});
  addEventListener('resize',taille);document.addEventListener('visibilitychange',()=>{if(!document.hidden)reveille()});
  /* léger relief qui suit la souris ou l'inclinaison du téléphone */
  addEventListener('pointermove',x=>{if(x.pointerType==='mouse'){e.tx=(x.clientX/innerWidth-.5)*.5;e.ty=(x.clientY/innerHeight-.5)*.4}},{passive:true});
  addEventListener('deviceorientation',x=>{if(x.gamma==null)return;e.tx=Math.max(-.3,Math.min(.3,x.gamma/90));e.ty=Math.max(-.25,Math.min(.25,(x.beta-45)/140))});
  taille();return true}
 /* la finesse s'adapte à l'écran, puis à la puissance réelle de l'appareil */
 function taille(){if(!cv)return;W=innerWidth;H=innerHeight;const d=Math.min(devicePixelRatio||1,2),max=1.5e6,s=Math.min(d,Math.sqrt(max/(W*H)))*ech;const w=Math.round(W*s),h=Math.round(H*s);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}reveille()}
 function anime(o,ms,ease=t=>1-(1-t)**3){return new Promise(r=>{for(const k in o)for(const a of anims)delete a.o[k];if(calme()||!pret){Object.assign(e,o);reveille();return r()}anims.push({o:{...o},de:{...e},t0:performance.now(),ms,ease,r});reveille()})}
 function dessine(){const s=cv.width/W;gl.viewport(0,0,cv.width,cv.height);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texture(e.a));gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,texture(e.b));gl.uniform1i(U.uA,0);gl.uniform1i(U.uB,1);gl.uniform2f(U.uR,cv.width,cv.height);gl.uniform2f(U.uC,e.cx*cv.width,(1-e.cy)*cv.height);gl.uniform2f(U.uI,e.ix,e.iy);gl.uniform1f(U.uU,e.u*s);gl.uniform1f(U.uT,e.t);gl.uniform1f(U.uF,e.f);gl.uniform1f(U.uM,e.m);gl.uniform1f(U.uZ,e.z);gl.uniform1f(U.uD,e.d);gl.uniform1f(U.uTA,TON[e.a].t);gl.uniform1f(U.uTB,TON[e.b].t);gl.uniform1f(U.uE,0);gl.uniform4f(U.uV,...e.v);gl.uniform4fv(U.uPA,pal(e.a));gl.uniform4fv(U.uPB,pal(e.b));gl.drawArrays(gl.TRIANGLES,0,3)}
 function boucle(n){raf=0;if(!pret||document.hidden)return;const act=anims.length>0||e.m>0&&e.m<1;if(!act&&!fige&&n-av<31){raf=requestAnimationFrame(boucle);return}
  const dt=Math.min(.1,(n-av)/1000);if(av&&act&&dt<.09){lent=lent*.9+dt*.1;if(lent>.042&&ech>.5){ech=Math.max(.5,ech*.8);lent=0;taille()}}av=n;
  if(!calme()){e.t+=dt;e.f+=dt*.055;const o=e.t*.35;e.ix+=(e.tx+Math.sin(o)*.07-e.ix)*Math.min(1,dt*4);e.iy+=(e.ty+Math.cos(o*.8)*.05-e.iy)*Math.min(1,dt*4)}
  for(let i=anims.length;i--;){const a=anims[i],k=Math.min(1,(n-a.t0)/a.ms),q=a.ease(Math.max(0,k));for(const x in a.o)e[x]=Array.isArray(a.o[x])?a.o[x].map((y,j)=>a.de[x][j]+(y-a.de[x][j])*q):a.de[x]+(a.o[x]-a.de[x])*q;if(k>=1){anims.splice(i,1);a.r()}}
  dessine();if(anims.length||!fige&&!calme())raf=requestAnimationFrame(boucle)}
 function reveille(){if(pret&&!raf)raf=requestAnimationFrame(boucle)}
 return {e,init,anime,reveille,charge:k=>{if(pret)texture(k)},fige(v){fige=v;reveille()},get pret(){return pret},set ech(v){ech=v;taille()},dessine:()=>{taille();dessine()}}})();
/* version fixe, pour les petites surfaces et les appareils sans WebGL */
const strates=(k,n=6,pas=17,cls='')=>{const c=TON[k].p.split(' ');return `<svg class="${cls}" viewBox="0 0 200 200" aria-hidden="true">${Array.from({length:n},(_,i)=>n-i).map(i=>{const x=c[1+(i-1)%8];return `<path d="${EMB[k]}" fill="${x==='*'?'#b98f45':x}" stroke="#d2a856" stroke-width="${2*pas*i+1.5}" stroke-linejoin="round"/><path d="${EMB[k]}" fill="${x==='*'?'#b98f45':x}" stroke="${x==='*'?'#b98f45':x}" stroke-width="${2*pas*i}" stroke-linejoin="round"/>`}).join('')}<path d="${EMB[k]}" fill="#e3c27c" fill-rule="evenodd"/></svg>`};
const embleme=k=>`<svg class="emb" viewBox="-6 -6 212 212" aria-hidden="true"><path d="${EMB[k]}" fill="currentColor" fill-rule="evenodd"/></svg>`;
