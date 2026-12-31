{
const $=i=>document.getElementById(i),KEY='609d-bedrading';
let sv={};try{sv=JSON.parse(localStorage[KEY]||'{}')}catch(e){}
const S={van:VANS.some(v=>v.id===sv.van)?sv.van:'609',sel:{t:'c',id:'kop'},w:null,view:'3d',body:sv.body||0,map:sv.map===undefined?innerWidth>680:!!sv.map,wis:0,alles:sv.alles||{},hid:sv.hid||{},ok:sv.ok||{},st:sv.st||{},nt:sv.nt||{},eig:sv.eig||{},q:'',fil:null,back:0,zone:null,p:'nav',draft:sv.draft||{}};
const save=()=>{try{localStorage[KEY]=JSON.stringify({taal,van:S.van,body:S.body,map:S.map?1:0,alles:S.alles,hid:S.hid,ok:S.ok,st:S.st,nt:S.nt,eig:S.eig,draft:S.draft})}catch(e){}};
const HEX={sw:'#141414',ws:'#ffffff',rt:'#d9211c',br:'#7a4320',ge:'#f7d117',gn:'#178a3c',bl:'#1a55c4',gr:'#8b8f92',li:'#8440a8',rs:'#f09bb5',band:'#b9b4a4',onb:'#6f7f80'};
const TALEN=['nl','en','de'];let taal=TALEN.includes(location.hash.slice(1))?location.hash.slice(1):TALEN.includes(sv.taal)?sv.taal:'nl',NL=KLEUREN[taal];
const T=(s,...a)=>{let k=s,m;if(m=/^Zekering F(\d+)$/.exec(s)){k='Zekering F{}';a=[m[1]]}const o=taal==='nl'?k:TAAL[k]?TAAL[k][taal]:(window.mist&&/[a-z]{3}/i.test(k)&&mist.add(k),k);let i=0;return o.replace(/\{\}/g,()=>a[i++])};
// «tekst|getal» in de schermcode wordt hier vertaald
const X=h=>h.replace(/«([^«»]*)»/g,(_,s)=>T(...s.split('|')));
const HOUD=[];{const h=(o,k)=>o&&o[k]&&HOUD.push([o,k,o[k]]);for(const v of VANS){for(const k of['naam','jaar','volt','data','kastTxt'])h(v,k);for(const k of['info','bron'])v[k].forEach((_,i)=>h(v[k],i));for(const k of['hide','jobs','pn','bulb','note'])for(const i in v[k])h(v[k],i);v.kast.forEach(o=>h(o,'n'));v.zones.forEach(o=>h(o,0));v.fuse.forEach(o=>h(o,1));for(const i in v.comp)h(v.comp[i],0);for(const c of v.circ){h(c,'n');h(c,'t');c.w.forEach(w=>h(w,'nt'))}}}
function zetTaal(){NL=KLEUREN[taal];for(const[o,k,t]of HOUD)o[k]=T(t);document.documentElement.lang=taal;document.title=T('Mercedes bedrading in 3D');document.querySelectorAll('[data-t]').forEach(e=>e.textContent=T(e.dataset.t));for(const[i,a,t]of[['van','aria-label','Kies je bus'],['q','aria-label','Zoeken'],['q','placeholder','Dimlicht, zekering 3, klem 15'],['map','aria-label','Kaart van bovenaf']])$(i).setAttribute(a,T(t));$('van').innerHTML=VANS.map(v=>`<option value="${v.id}">${v.naam}</option>`).join('');$('taal').value=taal}
const SOORT={fuse:'«Zekering»',bat:'«Accu»',head:'«Koplamp»',fog:'«Mistlamp»',big:'«Onderdeel»',mot:'«Motor»',gauge:'«Meter»',ind:'«Controlelampje»',gnd:'«Massapunt»',conn:'«Stekker»',sock:'«Aansluiting»',horn:'«Claxon»',turn:'«Knipperlicht»',tail:'«Achterlicht»',room:'«Binnenlicht»',lamp:'«Lamp»',rel:'«Relais»',sens:'«Schakelaar of gever»',sw:'«Schakelaar»'};
const eigenTekst=s=>esc(s).replace(/«/g,'&laquo;').replace(/»/g,'&raquo;');
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const kl=k=>k.split(' → ').map(x=>x.split('/').map(y=>NL[y]).join('/')).join(T(', daarna')+' '),cols=k=>k.split(' → ')[0].split('/');
const css=k=>{const c=cols(k).map(x=>HEX[x]);if(c.length<2)return c[0];let o=[],p=0;for(const x of c.slice(1)){o.push(`${c[0]} ${p}px ${p+9}px,${x} ${p+9}px ${p+14}px`);p+=14}return`repeating-linear-gradient(${o})`};
const mm=w=>w.mm==='0'?T('dikte niet vermeld'):(taal==='en'?w.mm.replace(/,/g,'.'):w.mm)+' mm²';

/* ---------- gegevens van de gekozen bus ---------- */
let V,EIG=[];
const code=i=>V.nr&&V.nr[i]?String(V.nr[i]):i.replace(/^G2[ab]$/,'G2').replace('XFC','XF/C').replace(/^(X[XY])r$/,'$1');
const naam=i=>V.comp[i]?V.comp[i][0]:i,zonder=()=>S.alles[V.id];
const weg=c=>!zonder()&&((S.hid[V.id]||{})[c.id]!==undefined?S.hid[V.id][c.id]:c.id in V.hide);
const circs=()=>V.circ.filter(c=>!weg(c)),verborgen=()=>V.circ.filter(weg);
const sk=w=>(V.id==='609'?'':V.id+':')+w.k;
const alleW=()=>{const s=new Set(),o=[];for(const w of[...circs().flatMap(c=>c.w),...EIG]){const k=[...w.a,...w.b,w.kl,w.mm].join();if(!s.has(k)){s.add(k);o.push(w)}}return o};
const thru=w=>w.via.split(', ').map(s=>s.split(' ')[0]).map(k=>V.nr?Object.keys(V.comp).find(i=>code(i)===k):k).filter((k,n,a)=>k&&V.comp[k]&&V.kind[k]==='conn'&&k!==w.a[0]&&k!==w.b[0]&&a.indexOf(k)===n);
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),pos=i=>V.comp[i].slice(1);
const ES='fL-kL kL-wL fR-kR kR-wR fL-fm fm-fR wL-wM wM-wR wL-dL wM-dM wR-dR dL-dM dM-dR dR-bR wR-en en-eL en-r1 r1-rc rc-sb r1-r2 r2-xh xh-r3 r3-re re-rR re-rC rC-rL bR-pR pR-oR oR-oF oF-oL oR-om om-oC oC-oB oB-oE oE-oG oG-oH rL-oH rR-oE dL-dl dl-sb bR-sd'.split(' ').map(e=>e.split('-'));
let adj,rc;
function zetVan(id){V=VANS.find(v=>v.id===id);S.van=id;const N=V.net.N;adj={};rc=new Map();for(const[a,b]of ES){const l=dist(N[a],N[b]);(adj[a]=adj[a]||[]).push([b,l]);(adj[b]=adj[b]||[]).push([a,l])}eigen()}
function eigen(){EIG=(S.eig[V.id]||[]).filter(e=>V.comp[e.a]&&V.comp[e.b]&&NL[e.kl]).map(e=>({a:[e.a,''],b:[e.b,''],mm:e.mm||'0',kl:e.kl,via:'',o:false,nt:'',k:'eigen|'+e.id,eigen:e.id,txt:e.txt||''}))}
const near=p=>{const N=V.net.N;let b,d=9e9;for(const k in N){const l=dist(N[k],p);if(l<d){d=l;b=k}}return b};
function pad(a,b){const D={[a]:0},P={},Q=new Set(Object.keys(V.net.N));while(Q.size){let u=null;for(const k of Q)if(k in D&&(u===null||D[k]<D[u]))u=k;if(u===null||u===b)break;Q.delete(u);for(const[v,l]of adj[u])if(!(v in D)||D[u]+l<D[v]){D[v]=D[u]+l;P[v]=u}}const o=[b];while(o[0]!==a)o.unshift(P[o[0]]);return o}
function route(w){if(rc.has(w))return rc.get(w);const o=[w.a[0],...thru(w),w.b[0]].map(pos),u=[o[0]],e=[];for(let i=1;i<o.length;i++){const p=o[i-1],q=o[i];if(dist(p,q)>=.3){const k=pad(near(p),near(q));for(let j=1;j<k.length;j++)e.push([k[j-1],k[j]].sort().join('-'));u.push(...k.map(x=>V.net.N[x]))}u.push(q)}const pts=u.filter((p,i)=>!i||dist(p,u[i-1])>.004);let L=0;for(let i=1;i<pts.length;i++)L+=dist(pts[i-1],pts[i]);const r={pts,e,L};rc.set(w,r);return r}
const lengte=w=>{const l=route(w).L;return l<.25?T('heel kort'):T('ongeveer {} meter',(Math.round(l*10)/10).toLocaleString({nl:'nl-NL',en:'en-GB',de:'de-DE'}[taal]))};

const KLUS={kast:'«Zekeringkast»',massa:'«Massapunten»',alles:'«Alle draden»'};
function list(){const s=S.sel;if(!s)return[];
 if(s.t==='c'){const c=V.circ.find(c=>c.id===s.id);return c?c.w.filter(w=>S.st[sk(w)]!=='weg'):[]}
 if(s.t==='p'){return alleW().filter(w=>w.a[0]===s.id||w.b[0]===s.id)}
 if(s.t==='kast')return alleW().filter(w=>V.kind[w.a[0]]==='fuse'||V.kind[w.b[0]]==='fuse');
 if(s.t==='massa')return alleW().filter(w=>V.kind[w.a[0]]==='gnd'||V.kind[w.b[0]]==='gnd');
 if(s.t==='alles')return alleW();
 if(s.t==='via')return alleW().filter(w=>w.a[0]===s.id||w.b[0]===s.id||thru(w).includes(s.id));
 if(s.t==='aan')return[...EIG,...alleW().filter(w=>S.st[sk(w)])];
 return[]}
const veel=()=>S.sel&&/^(alles|kast|massa)$/.test(S.sel.t);
const active=()=>{const s=new Set();if(S.w){s.add(S.w.a[0]);s.add(S.w.b[0]);thru(S.w).forEach(k=>s.add(k))}else{list().forEach(w=>{s.add(w.a[0]);s.add(w.b[0]);thru(w).forEach(k=>s.add(k))});if(S.sel&&(S.sel.t==='p'||S.sel.t==='via'))s.add(S.sel.id)}return s};
const kies=()=>S.sel&&(S.sel.t==='p'||S.sel.t==='via')&&!S.w?S.sel.id:null;

/* ---------- 3D ---------- */
let R=null;
function init3d(){
 const st=$('stage');let dead=false;const r=new THREE.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio,2));st.prepend(r.domElement);
 const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(34,1,.05,60),ct=new THREE.OrbitControls(cam,r.domElement);ct.enableDamping=true;ct.minDistance=.6;ct.maxDistance=22;
 sc.add(new THREE.HemisphereLight(0xffffff,0x6d8588,1));const dl=new THREE.DirectionalLight(0xffffff,.55);dl.position.set(-4,8,5);sc.add(dl);
 const M=(c,o=1)=>new THREE.MeshStandardMaterial({color:c,roughness:.75,transparent:o<1,opacity:o,depthWrite:o>=1,side:o<1?THREE.DoubleSide:THREE.FrontSide});
 const add=(g,m,x=0,y=0,z=0,p=sc)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o},box=(a,b,c,m,x,y,z,p)=>add(new THREE.BoxGeometry(a,b,c),m,x,y,z,p);
 const edge=(g,p,c=0x23484d,o=.75)=>{const l=new THREE.LineSegments(new THREE.EdgesGeometry(g,28),new THREE.LineBasicMaterial({color:c,transparent:true,opacity:o}));p.add(l);return l},vec=a=>new THREE.Vector3(...a);
 const B=V.shape,E=B.end,xD=V.xD,dicht=S.body===1,shell=new THREE.Group(),dash=new THREE.Group(),seats=new THREE.Group();sc.add(shell,dash,seats);
 const sh=add(new THREE.PlaneGeometry(E+.8,2.7),new THREE.MeshBasicMaterial({color:0x5f8387,transparent:true,opacity:.55}),E/2,0,0);sh.rotation.x=-Math.PI/2;
 // carrosserie: doorsneden langs de gemeten boven- en onderlijn
 const lerp=(P,x)=>{for(let i=1;i<P.length;i++)if(x<=P[i][0]){const a=P[i-1],b=P[i];return a[1]+(b[1]-a[1])*Math.max(0,x-a[0])/(b[0]-a[0]||1)}return P[P.length-1][1]};
 const nx=B.top[0][0],nose=x=>x<.3?.93+.07*Math.sin(Math.max(0,Math.min(1,(x-nx)/.24))*Math.PI/2):1,wid=(x,y)=>lerp(B.wid,y)*nose(x);
 const xs=[...new Set([...B.top,...B.bot].map(p=>p[0]).concat([nx+.015,nx+.04,.2,.3,B.wf,B.wr,E/2,E]))].filter(x=>x>=nx&&x<=E).sort((a,b)=>a-b).filter((x,i,a)=>!i||x-a[i-1]>.004);
 const sec=x=>{const t=lerp(B.top,x),b=lerp(B.bot,x),h=t>2?.13:.05,ys=t-h,w=wid(x,ys),p=[];for(let i=0;i<=10;i++){const y=b+(ys-b)*i/10;p.push([y,wid(x,y)])}p.push([ys+.55*h,w-.03],[ys+.85*h,w-.1],[ys+.97*h,w*.6],[t,0]);return p.map(([y,z])=>[x>E-1e-6?RX(y)-.01:x,y,z])};
 const RX=y=>B.slope>0?E+.045-Math.max(0,y-1.48)*B.slope:E+.02-B.slope*Math.max(0,2.3-Math.max(y,.9))*1.0;
 const SC=xs.map(sec),m=SC[0].length,n=SC.length,vs=[],ix=[];
 for(const g of[1,-1])for(const q of SC)for(const[x,y,z]of q)vs.push(x,y,z*g);
 for(let g=0;g<2;g++)for(let i=0;i<n-1;i++)for(let j=0;j<m-1;j++){const a=(g*n+i)*m+j,b=a+m;g?ix.push(a,b,a+1,b,b+1,a+1):ix.push(a,a+1,b,b,a+1,b+1)}
 for(const i of[0,n-1])for(let j=0;j<m-1;j++){const a=i*m+j,b=(n+i)*m+j;i?ix.push(a,a+1,b,b,a+1,b+1):ix.push(a,b,a+1,b,b+1,a+1)}
 const bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.Float32BufferAttribute(vs,3));bg.setIndex(ix);bg.computeVertexNormals();
 shell.add(new THREE.Mesh(bg,new THREE.MeshStandardMaterial({color:dicht?V.col:0xf2eedd,roughness:.6,side:THREE.DoubleSide,transparent:!dicht,opacity:dicht?1:.18,depthWrite:dicht})));
 const LM=new THREE.MeshBasicMaterial({color:0x1e3a3f,transparent:!dicht,opacity:dicht?1:.6}),line=(P,rd=.005)=>{for(let i=1;i<P.length;i++){const a=vec(P[i-1]),b=vec(P[i]),l=a.distanceTo(b);if(l<1e-4)continue;const c=new THREE.Mesh(new THREE.CylinderGeometry(rd,rd,l,5),LM);c.position.copy(a).lerp(b,.5);c.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.clone().sub(a).normalize());shell.add(c)}};
 const GL=M(dicht?0x27414a:0x1f4a55,dicht?1:.28);GL.side=THREE.DoubleSide;
 const face=P=>{const g=new THREE.BufferGeometry(),v=[];for(let i=1;i<P.length-1;i++)v.push(...P[0],...P[i],...P[i+1]);g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.computeVertexNormals();shell.add(new THREE.Mesh(g,GL))};
 const rnd=(P,q=.05)=>{const o=[];P.forEach((p,i)=>{const f=u=>{const d=Math.hypot(...u.map((c,k)=>c-p[k])),t=Math.min(.4,q/d);return p.map((c,k)=>c+(u[k]-c)*t)},A=f(P[(i+P.length-1)%P.length]),C=f(P[(i+1)%P.length]);for(let t=0;t<=1;t+=.25)o.push(p.map((c,k)=>(1-t)*(1-t)*A[k]+2*t*(1-t)*c+t*t*C[k]))});return o},cl=P=>[...P,P[0]];
 const fine=P=>{const o=[];for(let i=1;i<P.length;i++)for(let k=0;k<6;k++)o.push(P[i-1].map((c,j)=>c+(P[i][j]-c)*k/6));o.push(P[P.length-1]);return o};
 for(const g of[1,-1]){const W=(x,y,e=.006)=>[x,y,g*(wid(x,y)+e)],L=(P,q,e)=>line(P.map(p=>W(p[0],p[1],e)),q);
  for(const q of B.win){const p=rnd(q,.06).map(p=>W(...p));face(p);line(cl(p),.006)}
  for(const q of B.pan)line(cl(rnd(q,.07).map(p=>W(...p))),.005);
  B.lin.forEach(q=>L(fine(q),.005));
  const arc=B.bot.filter(p=>p[1]>.44&&p[0]>.33);let grp=[[]];arc.forEach((p,i)=>{if(i&&p[0]-arc[i-1][0]>1)grp.push([]);grp[grp.length-1].push(p)});grp.forEach(q=>q.length>2&&L(q,.018,.04));
  const mx=B.win[0][3][0];box(.05,.3,.17,M(0x26302f,dicht?1:.5),mx+.02,1.82,g*(wid(1,1.5)+.2),shell);line([[mx,1.5,g*wid(1,1.5)],[mx+.02,1.68,g*(wid(1,1.5)+.2)]],.01)}
 const[r0,r1]=B.ruit,wp=rnd([[r0[0],r0[1],r0[2]],[r0[0],r0[1],-r0[2]],[r1[0],r1[1],-r1[2]],[r1[0],r1[1],r1[2]]],.08);face(wp);line(cl(wp),.008);
 const[gx,g1,g2,gz,gn]=B.grille;for(let i=1;i<=gn;i++){const y=g1-(g1-g2)*i/gn;line([[gx,y,gz],[gx,y,-gz]],.005)}
 const[lx,l1,l2,lz]=B.lamp;line(cl([[lx,l1,lz],[lx,l1,-lz],[lx,l2,-lz],[lx,l2,lz]]),.007);
 const BM=M(0x2b3635,dicht?1:.55),[bx,by,bh,bw]=B.bump;box(.13,bh,bw,BM,bx,by,0,shell);for(const z of[1,-1])box(.3,bh,.08,BM,bx+.18,by,z*(bw/2-.01),shell);box(.01,.11,.52,M(0xf3f3ee,dicht?1:.7),bx-.07,B.kent,0,shell);
 const RR=(y,z)=>[RX(y),y,z],[a1,a2,z1,z2]=B.ach,yo=lerp(B.bot,E)+.08;for(const g of[1,-1]){const q=rnd([RR(a1,g*z2),RR(a1,g*z1),RR(a2,g*z1),RR(a2,g*z2)],.07);face(q);line(cl(q),.006);line([RR(a1+.05,g*.86),RR(yo,g*.88)],.005);box(.08,.16,.5,BM,E+.02,.5,g*.72,shell)}
 line([RR(a1+.05,0),RR(yo,0)],.006);line([RR(a1+.05,.86),RR(a1+.05,-.86)],.006);line([RR(1.3,-.05),RR(1.3,-.2)],.014);
 // wielen, chassis, motor
 const ty=M(0x20292a),rim=M(0xc5cbc9),fr=M(0x4c5a5b),q=B.r,wheel=(x,z,w)=>{for(const[a,h,k]of[[q,w,ty],[q*.65,w+.012,rim],[q*.25,w+.05,fr]]){const t=add(new THREE.CylinderGeometry(a,a,h,32),k,x,q,z);t.rotation.x=Math.PI/2}};
 for(const g of[1,-1]){wheel(B.wf,g*B.sp,.18);wheel(B.wr,g*(B.sp-.01),.18);if(B.dub)wheel(B.wr,g*(B.sp-.23),.18);box(E-.15,.11,.07,fr,E/2+.05,.52,g*.42)}
 for(const x of[.3,1.3,2.2,3.2,E-.8,E-.15])box(.07,.09,.8,fr,x,.52,0);
 for(const x of[B.wf,B.wr]){const a=add(new THREE.CylinderGeometry(.045,.045,1.6),fr,x,q,0);a.rotation.x=Math.PI/2}{const c=add(new THREE.CylinderGeometry(.035,.035,B.wr-1.75),fr,(1.75+B.wr)/2,.45,0);c.rotation.z=Math.PI/2}add(new THREE.SphereGeometry(.15,18,12),fr,B.wr,q,0);
 box(.7,.38,.4,M(0x5f6d6e),.72,.76,0);box(.6,.12,.26,M(0x8a979a),.72,1.0,.02);box(.55,.28,.3,M(0x56656a),1.34,.6,0);box(.04,.44,.62,M(0x33403f),.22,.8,0);
 const bat=pos(Object.keys(V.kind).find(i=>V.kind[i]==='bat')),se=M(0x496268,.8),sx=bat[0];for(const z of[.52,-.5]){const w=z<0?.8:.5;box(.46,.12,w,se,sx,1.1,z,seats);const b=box(.11,.6,w,se,sx+.26,1.42,z,seats);b.rotation.z=-.14;if(z>0)edge(new THREE.BoxGeometry(.5,.34,.56),seats,0x1e3a3f,.9).position.set(sx,.86,.53)}
 const sw=add(new THREE.TorusGeometry(V.tex609?.25:.22,.016,10,40),M(0x20292a),xD+.24,1.34,V.tex609?.548:.5);sw.rotation.set(0,Math.PI/2,0);sw.rotation.order='ZYX';sw.rotation.z=.75;
 dash.userData.m=null;
 if(V.tex609){{const c=document.createElement('canvas');c.width=3786;c.height=1320;const g=c.getContext('2d');g.scale(2,2);const B=(x,y,w,h,f,s='#101817')=>{g.fillStyle=f;g.fillRect(x-62,y-190,w,h);g.strokeStyle=s;g.lineWidth=3;g.strokeRect(x-62,y-190,w,h)},C=(x,y,q,f)=>{g.beginPath();g.arc(x-62,y-190,q,0,7);g.fillStyle=f;g.fill();g.stroke()};
  const br='#6b5c4f',dk='#2a2623';B(66,205,75,270,dk);B(140,190,645,285,br);B(785,205,513,255,br);B(1880,205,75,270,dk);B(1300,228,580,240,'rgba(90,77,66,.12)');B(66,475,1888,40,dk);g.fillStyle=br;g.beginPath();g.moveTo(760,325);g.lineTo(1220,325);g.lineTo(1120,605);g.lineTo(800,605);g.fill();
  B(236,206,452,34,'#0d1211');for(let i=0;i<16;i++)B(236+i*28.2,206,28,34,'#1a2220','#46524f');C(318,346,75,'#0c100f');C(465,300,34,'#0c100f');C(465,388,27,'#3c4643');C(604,346,74,'#0c100f');
  for(const x of[148,700])for(const[y,h]of[[206,60],[266,60],[326,80],[406,64]])B(x,y,80,h,br);B(862,268,350,72,'#1a201f');for(const x of[963,1037,1110])C(x,303,26,'#39423f');B(872,350,328,48,'#141a19');g.strokeStyle='#4a5552';for(let i=1;i<5;i++){g.beginPath();g.moveTo(815,162+i*9);g.lineTo(1132,162+i*9);g.stroke()}
  
  // schakelaars op het dashboard
  const at=(x,y,f)=>{g.save();g.translate(x-62,y-190);f();g.restore()},pad=(P,w=1.3)=>{g.lineWidth=w;g.beginPath();for(const q of P){g.moveTo(...q[0]);for(const p of q.slice(1))g.lineTo(...p)}g.stroke()};
  const key=(x,y,f,col='#0b0d0d',led=1)=>at(x,y,()=>{g.fillStyle=col;g.beginPath();g.moveTo(-6,-24);g.arcTo(10,-24,10,24,5);g.arcTo(10,24,-10,24,5);g.arcTo(-10,24,-10,-24,5);g.arcTo(-10,-24,10,-24,5);g.fill();if(led){g.fillStyle='#5fc454';g.fillRect(-1.3,12,2.6,6)}g.strokeStyle=g.fillStyle='#efe9c8';f&&f()});
  key(163,236,null,'#e0321c',0);
  key(187,236,()=>{pad([[[-6,-4],[6,-4]],[[-6,-7],[-6,-1]],[[6,-7],[6,-1]],[[-8,-8],[-4,-6]],[[-8,-2],[-4,0]],[[4,-7],[8,-7]],[[4,-1],[8,-1]],[[0,-4],[0,-1]]],1);g.beginPath();g.arc(0,0,1.5,0,7);g.fill()});
  key(164,296,()=>{pad([[[-4,2],[-4,-3],[-2,-5],[2,-5],[4,-3],[4,2]],[[-5.5,2],[5.5,2]],[[-6,-2],[-9,-3]],[[-6,0],[-9,0]],[[6,-2],[9,-3]],[[6,0],[9,0]]],1)});
  key(211,296,()=>{pad([[[-7,4],[-7,-7],[7,-7],[7,4]],[[-3,-7],[-2,-5],[2,-5],[3,-7]],[[0,-3],[0,0]],[[-3,-3.5],[-5,-1]],[[3,-3.5],[5,-1]]],1)});
  key(738,236,()=>{g.beginPath();g.moveTo(-2,6);g.bezierCurveTo(-8,0,2,-3,0,-9);g.bezierCurveTo(8,-4,5,3,-2,6);g.fill()});
  key(895,303,()=>{for(let i=0;i<4;i++){g.save();g.rotate(i*Math.PI/2);g.beginPath();g.ellipse(2,-3.5,2,3,.5,0,7);g.lineWidth=1;g.stroke();g.restore()}});
  C(189,366,24,'#111');at(189,366,()=>{g.fillStyle='#050606';g.fillRect(-7,-26,14,52);g.fillStyle='#efe9c8';g.beginPath();g.moveTo(0,-22);g.lineTo(4,-10);g.lineTo(-4,-10);g.fill();g.fillStyle='#f08a1d';g.beginPath();g.arc(0,2,4,0,7);g.fill()});
  C(742,439,14,'#07090a');at(742,439,()=>{g.strokeStyle='#b9b5a8';g.lineWidth=2;g.beginPath();g.arc(0,0,11,0,7);g.stroke()});g.strokeStyle='#101817';
  B(880,488,320,54,'#1c2221');B(885,560,300,110,'#4a3f36');
  const t=new THREE.CanvasTexture(c);t.anisotropy=8;const pm=new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:.9,side:THREE.DoubleSide,depthWrite:false}),p=new THREE.Mesh(new THREE.PlaneGeometry(1.893,.66),pm);p.rotation.y=Math.PI/2;p.position.set(.995,1.19,0);dash.add(p);dash.userData.m=pm}
  box(.008,.36,.5,M(0x1b2322),.965,1.3,-.6);for(let i=0;i<2;i++)box(.012,.066,.35,M(0xb9c0a8),.978,1.27+i*.07,-.548)}
 else{const pm=M(0x6b5c4f,.75);dash.userData.m=pm;box(.02,.34,1.74,pm,xD+.005,1.34,0,dash);box(.05,.05,1.76,M(0x2a2623),xD-.01,1.53,0,dash);const f=V.fpos(1),l=V.fpos(V.fuse.length-1),y=(f[1]+l[1])/2,z=(f[2]+l[2])/2;box(.012,Math.abs(f[1]-l[1])+.09,Math.abs(f[2]-l[2])+.06,M(0x1b2322),f[0]-.015,y,z)}
 // kabelboom
 const N=V.net.N;for(const[a,b]of ES)sc.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(vec(N[a]),vec(N[b])),1,.011,6),M(0x274246,.4)));
 // onderdelen
 const PAN=V.tex609?/^(S5|S45|S41|Q2|X1|PTO|ZWL|VLAM|R1|E35|E34|H41|P4|P9|H(1|6|9|11|20|40|42|45))$/:/^$/;
 const FK={5:0xe5c02a,8:0xf4f1e6,16:0xc92a1e,25:0x2f6fc4},OFF=i=>{const k=V.kind[i];if(k==='fuse'){const f=V.fuse[+i.slice(1)];return FK[f[0]]||0xd9d6c8}return{head:0xe9efe9,fog:0xe9efe9,lamp:0xe9efe9,tail:0x9c3029,turn:0xc9781f,bat:0x26302f,gauge:0x151c1b}[k]||0x3f565a};
 const SZ={fuse:[.018,.046,.013],bat:[.42,.22,.18],conn:[.08,.07,.11],sock:[.05,.05,.05],head:[.07,.175,.23],fog:[.06,.09,.17],big:[.2,.15,.15],mot:[.12,.12,.12],gauge:[.02,.14,.14],sw:[.04,.05,.05],ind:[.02,.026,.03],turn:[.05,.1,.08],tail:[.04,.085,.085],room:[.24,.04,.12],lamp:[.05,.06,.07],rel:[.05,.06,.06],gnd:[.05,.05,.05],horn:[.08,.08,.08],sens:[.05,.05,.05]};
 const parts={},pg=new THREE.Group();sc.add(pg);
 for(const i in V.comp){const[a,b,c]=PAN.test(i)&&V.kind[i]==='sw'?[.012,.05,.024]:SZ[V.kind[i]],o=box(a,b,c,M(OFF(i)),...pos(i),pg);o.userData.id=i;parts[i]=o;const h=new THREE.Mesh(new THREE.SphereGeometry(Math.max(.045,Math.max(a,b,c)*.6),8,6),new THREE.MeshBasicMaterial({visible:false}));if(V.kind[i]==='fuse')h.scale.setScalar(.4);h.userData.id=i;o.add(h)}
 const tex=k=>{const c=document.createElement('canvas');c.width=64;c.height=4;const g=c.getContext('2d'),a=cols(k).map(x=>HEX[x]);g.fillStyle=a[0];g.fillRect(0,0,64,4);const n=a.length-1;for(let j=0;j<n;j++){g.fillStyle=a[j+1];g.fillRect(64/n*(j+.62),0,64/n*.38,4)}const t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;t.anisotropy=4;return t};
 let wg=new THREE.Group();sc.add(wg);const V3=[];
 function draw(){
  wg.traverse(o=>{if(o.geometry){o.geometry.dispose();o.material.map&&o.material.map.dispose();o.material.dispose()}});sc.remove(wg);wg=new THREE.Group();sc.add(wg);V3.length=0;
  const act=active(),ki=kies(),used=new Set();circs().forEach(c=>c.w.forEach(w=>{used.add(w.a[0]);used.add(w.b[0])}));
  for(const i in parts){const on=act.has(i),k=V.kind[i],m=parts[i].material;m.color.set(i===ki?0xff4a1a:k==='fuse'?OFF(i):on?0xfff4d0:OFF(i));m.emissive.set(on&&k!=='fuse'?0x5a4a20:0);
   if(PAN.test(i)){m.transparent=true;m.depthWrite=false;m.opacity=i===ki?.75:on?.5:0}
   parts[i].visible=on||k!=='gnd'&&(used.has(i)||k==='conn'||!!V.note[i]&&PAN.test(i)||k==='fuse'&&+i.slice(1)<25)}
  const ws=S.w&&veel()?[S.w]:list(),vl=ws.length>60;ws.forEach((w,n)=>{const pts=route(w).pts,off=.012*(1+Math.floor(n/8)%6),an=n*2.4;
   const vs=pts.map((p,i)=>i&&i<pts.length-1?new THREE.Vector3(p[0]+Math.sin(an+1)*off,p[1]+Math.sin(an)*off*1.4,p[2]+Math.cos(an)*off*1.4):vec(p));
   const cv=new THREE.CurvePath();for(let i=1;i<vs.length;i++){if(vs[i].distanceTo(vs[i-1])<1e-4)vs[i].y+=.001;const a=i>1?vs[i-1].clone().lerp(vs[i],Math.min(.4,.05/vs[i].distanceTo(vs[i-1]))):vs[0],b=i<vs.length-1?vs[i].clone().lerp(vs[i-1],Math.min(.4,.05/vs[i].distanceTo(vs[i-1]))):vs[i];cv.add(new THREE.LineCurve3(a,b));if(i<vs.length-1)cv.add(new THREE.QuadraticBezierCurve3(b,vs[i],vs[i].clone().lerp(vs[i+1],Math.min(.4,.05/Math.max(.001,vs[i+1].distanceTo(vs[i]))))))}
   if(!cv.curves.length)return;const L=cv.getLength(),sel=S.w===w,t=tex(w.kl);t.repeat.set(Math.max(1,L*9),1);
   const dk=parseFloat(w.mm.replace(',','.'))>=6?.016:vl?.006:.0095,seg=Math.min(vl?70:240,Math.ceil(L*(vl?16:45))+8),dim=S.w&&!sel;
   const me=new THREE.Mesh(new THREE.TubeGeometry(cv,seg,sel?.0095*1.9:dk,vl?4:6),new THREE.MeshBasicMaterial({map:t,transparent:!!dim,opacity:dim?.22:1}));me.userData.w=w;wg.add(me);
   if(sel)wg.add(new THREE.Mesh(new THREE.TubeGeometry(cv,seg,.028,6),new THREE.MeshBasicMaterial({color:0xff4a1a,side:THREE.BackSide,transparent:true,opacity:.9})))});
  const kort=s=>s.length>30?s.slice(0,28)+'…':s;$('labs').innerHTML=(S.sel&&S.sel.t==='alles'&&!S.w?[]:[...act].filter(i=>S.sel.t!=='massa'||S.w||V.kind[i]==='gnd')).map(i=>`<button data-comp="${i}" tabindex="-1" class="${i===ki?'on':''}">${esc(kort(naam(i)))}</button>`).join('');V3.push(...[...$('labs').children].map(e=>({e,v:vec(pos(e.dataset.comp)),b:e.dataset.comp===ki})));dirty=true}
 const fq=V.fuse.map((f,n)=>f&&n<25?pos('F'+n):null).filter(Boolean),fc=[0,1,2].map(k=>(Math.min(...fq.map(p=>p[k]))+Math.max(...fq.map(p=>p[k])))/2),mid=E/2+.05,sz=V.tex609?.56:.5;
 const views={'3d':[[-4.4,3.2,5.2],[mid*.95,1.05,0]],zek:[[fc[0]+.77,fc[1]+.17,fc[2]],fc],boven:[[mid,10.2,.5],[mid,0,0]],links:[[mid,1.4,9.8],[mid,1.2,0]],dash:[[xD+3,1.7,0],[xD,1.26,0]],stuur:[[xD+1.12,1.44,sz],[xD,1.36,sz]],voor:[[-4.6,1.7,1.2],[.6,1.1,0]],achter:[[E+4.8,1.9,2],[E-.4,1.1,0]]};
 let goal=null,dirty=true,moved=false;
 const go=(v,quick)=>{let[p,t]=views[v];if(v==='3d'){const b=new THREE.Box3();active().forEach(i=>b.expandByPoint(vec(pos(i))));if(!b.isEmpty()){const c=b.getCenter(new THREE.Vector3()),k=S.body===1?1:Math.min(1,Math.max(.36,b.getSize(new THREE.Vector3()).length()/5.2)),d=vec(p).sub(vec(t)).multiplyScalar(k);t=c.lerp(vec(t),k).toArray();p=vec(t).add(d).toArray()}}
  const inn=v==='dash'||v==='zek'||v==='stuur',f=Math.max(1,(inn?1.15:1.42)/cam.aspect),T=vec(t),P=vec(p).sub(T).multiplyScalar(f).add(T);if(quick||matchMedia('(prefers-reduced-motion:reduce)').matches){cam.position.copy(P);ct.target.copy(T);goal=null}else goal=[P,T];
  shell.visible=!inn&&S.body!==2;seats.visible=sw.visible=!inn;if(dash.userData.m)dash.userData.m.opacity=inn?.9:.35;dash.visible=S.body!==1||inn;dirty=true};
 const fit=()=>{const w=st.clientWidth,h=st.clientHeight;if(!w||h<20)return;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();dirty=true};
 fit();go(S.view,true);const ro=new ResizeObserver(()=>{fit();if(!moved)go(S.view,true)});ro.observe(st);
 ct.addEventListener('start',()=>{goal=null;moved=true});ct.addEventListener('change',()=>dirty=true);
 const ray=new THREE.Raycaster();let dn=null;r.domElement.addEventListener('pointerdown',e=>dn=[e.clientX,e.clientY]);
 r.domElement.addEventListener('pointerup',e=>{if(!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>7)return;const b=r.domElement.getBoundingClientRect();ray.setFromCamera(new THREE.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),cam);
  const act=active(),h=ray.intersectObjects(pg.children,true).filter(x=>(x.object.parent===pg?x.object:x.object.parent).visible),a=h.find(x=>act.has(x.object.userData.id)),wh=ray.intersectObjects(wg.children).find(x=>x.object.userData.w);
  if(a||h[0]&&!wh)zet({t:'p',id:(a||h[0]).object.userData.id});else if(wh)draad(wh.object.userData.w)});
 const pv=new THREE.Vector3();
 (function loop(){if(dead)return;requestAnimationFrame(loop);if(goal){cam.position.lerp(goal[0],.12);ct.target.lerp(goal[1],.12);if(cam.position.distanceTo(goal[0])<.01)goal=null;dirty=true}
  ct.update();if(!dirty)return;dirty=false;r.render(sc,cam);
  const W=st.clientWidth,H=st.clientHeight,used=[];for(const{e,v}of[...V3].sort((a,b)=>b.b-a.b)){pv.copy(v).project(cam);const x=(pv.x+1)/2*W+8,y=(1-pv.y)/2*H-28,w=e.textContent.length*6.6+14,hit=pv.z>1||x<0||x+w>W||y<52||y>H-82||used.some(u=>x<u[0]+u[2]+3&&x+w+3>u[0]&&y<u[1]+26&&y+26>u[1]);e.style.visibility=hit?'hidden':'visible';if(!hit){used.push([x,y,w]);e.style.transform=`translate(${x}px,${y}px)`}}
 })();
 return{draw,vast(){moved=true},stand:()=>goal||[cam.position.clone(),ct.target.clone()],terug(p){cam.position.copy(p[0]);ct.target.copy(p[1]);goal=null;moved=true;dirty=true},go:(v,q)=>{moved=false;go(v,q)},kill(){dead=true;ro.disconnect();ct.dispose();r.dispose();r.forceContextLoss&&r.forceContextLoss();r.domElement.remove()}}}
function herbouw(houd){try{const p=houd&&R&&R.stand();if(R)R.kill();R=null;R=init3d();R.draw();p?R.terug(p):R.go(S.view,true)}catch(e){console.error(e);R=null;$('now').textContent=T('3D werkt niet in deze browser. De kaart en lijsten werken wel.')}}

/* ---------- kaart van bovenaf ---------- */
const MW=1000;let MH=440,vb=null,mx,my;
function schaal(){const T=V.zones.reduce((s,z)=>s+z[3],0);let c=0;const z=V.zones.map(([n,a,b,w])=>{const o={n,a,b,l:c/T*(MW-40)+20,r:(c+w)/T*(MW-40)+20};c+=w;return o});
 mx=x=>{const q=z.find(k=>x<=k.b)||z[z.length-1];return Math.max(6,Math.min(MW-6,q.l+(x-q.a)/(q.b-q.a)*(q.r-q.l)))};my=(z,y)=>MH/2+10+z*(MH/2-46)/1.08-(y-1.1)*9;return z}
function kaart(){
 if(!S.map)return;const el=$('ms'),r=el.getBoundingClientRect();if(r.width<20)return;MH=Math.max(300,Math.min(900,MW*r.height/r.width));const Z=schaal(),N=V.net.N;
 if(!vb||vb.van!==V.id)vb={x:0,y:0,w:MW,van:V.id};const zone=S.zone!==null?Z[S.zone]:null;
 const k=vb.w/MW,fs=Math.max(4,13*k*MW/Math.max(r.width,1)*1),pt=p=>[mx(p[0]),my(p[2],p[1])];
 const cnt={};alleW().forEach(w=>route(w).e.forEach(e=>cnt[e]=(cnt[e]||0)+1));
 let h='';const X0=mx(V.shape.top[0][0]),X1=mx(V.shape.end);
 h+=`<rect x="${X0-8}" y="26" width="${X1-X0+16}" height="${MH-40}" rx="16" fill="var(--bg)" stroke="var(--mut)" stroke-width="1.5"/>`;
 for(const x of[V.shape.wf,V.shape.wr])for(const y of[26,MH-14])h+=`<rect x="${mx(x)-19}" y="${y-6}" width="38" height="12" rx="3" fill="var(--mut)"/>`;
 Z.forEach((z,i)=>{if(i)h+=`<path d="M${z.l} 12V${MH-4}" stroke="var(--line)" stroke-dasharray="4 5"/>`;h+=`<text class="z" x="${(z.l+z.r)/2}" y="15" text-anchor="middle" style="font-size:${Math.min(15,fs)}px;stroke:none">${z.n}</text>`});
 for(const[a,b]of ES){const c=cnt[[a,b].sort().join('-')]||0;if(!c)continue;const p=pt(N[a]),q=pt(N[b]);h+=`<path d="M${p}L${q}" stroke="var(--loom)" stroke-width="${(1.2+Math.sqrt(c)*.8)*Math.sqrt(k)}" stroke-linecap="round" fill="none"/>`}
 const act=active(),ws=S.w&&veel()?[S.w]:list(),hele=S.sel&&S.sel.t==='alles'&&!S.w,ln=(w,c,b)=>`<path d="M${route(w).pts.map(pt).map(p=>p.map(v=>v.toFixed(1))).join('L')}" stroke="${c}" stroke-width="${b*Math.sqrt(k)}" stroke-linejoin="round" stroke-linecap="round" fill="none"/>`;
 if(!hele)for(const w of ws)if(w!==S.w)h+=ln(w,'var(--circ)',2.6);if(S.w)h+=ln(S.w,'var(--acc)',5);
 const toon=hele?Object.keys(V.comp).filter(i=>/^(gauge|bat|big|sw|mot)$/.test(V.kind[i])):[...act],ki=kies(),lb=[];
 for(const i in V.comp){if(act.has(i)||V.kind[i]==='gnd'||V.kind[i]==='fuse')continue;const p=pt(pos(i));h+=`<circle cx="${p[0]}" cy="${p[1]}" r="${2.4*Math.sqrt(k)}" fill="var(--mut)"/>`}
 for(const i of toon){const p=pt(pos(i)),q=5*Math.sqrt(k),c=i===ki?'var(--acc)':hele?'var(--mut)':'var(--circ)',t=V.kind[i];
  h+=t==='gnd'?`<path d="M${p[0]} ${p[1]-q}v${q}m${-q*1.4} 0h${q*2.8}m${-q*2.2} ${q*.7}h${q*1.6}m${-q*1.1} ${q*.7}h${q*.6}" stroke="${c}" stroke-width="${2*Math.sqrt(k)}" fill="none"/>`:/^(conn|sw|rel|fuse|bat|big)$/.test(t)?`<rect x="${p[0]-q*1.1}" y="${p[1]-q*.8}" width="${q*2.2}" height="${q*1.6}" rx="1.5" fill="var(--bg)" stroke="${c}" stroke-width="${2*Math.sqrt(k)}"/>`:`<circle cx="${p[0]}" cy="${p[1]}" r="${q}" fill="var(--bg)" stroke="${c}" stroke-width="${2*Math.sqrt(k)}"/>`;
  h+=`<circle class="hit" data-comp="${i}" cx="${p[0]}" cy="${p[1]}" r="${Math.max(9*k,q*1.8)}"/>`;lb.push([i,p,q])}
 // zekeringen samen één label
 const fz=lb.filter(l=>V.kind[l[0]]==='fuse');let ls=lb.filter(l=>V.kind[l[0]]!=='fuse').map(l=>[naam(l[0]).replace(/ \(.*/,''),...l.slice(1),l[0]===ki]);if(fz.length)ls.push([fz.length>1?T('Zekeringkast'):naam(fz[0][0]),fz[0][1],fz[0][2],true]);
 const us=lb.map(l=>[l[1][0]-l[2],l[1][1]-l[2],l[2]*2,l[2]*2]),vis=[vb.x,vb.y,vb.w,MH*k];ls.sort((a,b)=>b[3]-a[3]);
 for(const[t0,p,q]of ls){const t=t0.length>28?t0.slice(0,26)+'…':t0,w=t.length*fs*.47,opts=[[q*1.7,fs*.35],[-w-q*1.7,fs*.35],[-w/2,-q*1.9],[-w/2,q*1.6+fs]];for(const[dx,dy]of opts){const b=[p[0]+dx,p[1]+dy-fs*.8,w,fs];if(b[0]<vis[0]||b[0]+w>vis[0]+vis[2]||b[1]<vis[1]+18*k||b[1]+fs>vis[1]+vis[3])continue;if(us.some(u=>b[0]<u[0]+u[2]&&b[0]+b[2]>u[0]&&b[1]<u[1]+u[3]&&b[1]+b[3]>u[1]))continue;us.push(b);h+=`<text x="${b[0].toFixed(1)}" y="${(p[1]+dy).toFixed(1)}" style="font-size:${fs.toFixed(1)}px;stroke-width:${(fs/3.5).toFixed(1)}px;pointer-events:none">${esc(t)}</text>`;break}}
 el.setAttribute('viewBox',[vb.x,vb.y,vb.w,MH*k].map(v=>v.toFixed(1)).join(' '));el.innerHTML=h;
 $('mh').innerHTML=X(`<b>«Kaart»</b><button data-z="-1" aria-pressed="${S.zone===null&&vb.w>=MW-1}">«Hele bus»</button>${Z.map((z,i)=>`<button data-z="${i}" aria-pressed="${S.zone===i}">${z.n}</button>`).join('')}<i></i><button id="wis">${S.wis?'«3D groot»':'«Kaart groot»'}</button><button id="dicht" aria-label="«Kaart sluiten»">✕<span> «Terug naar 3D»</span></button>`)}
const klem=()=>{vb.w=Math.max(90,Math.min(MW,vb.w));vb.x=Math.max(0,Math.min(MW-vb.w,vb.x));vb.y=Math.max(0,Math.min(MH-MH*vb.w/MW,vb.y))};
const zoomNaar=i=>{S.zone=i<0?null:i;const Z=schaal();if(i<0)vb={x:0,y:0,w:MW,van:V.id};else{const w=Math.max(260,(Z[i].r-Z[i].l)*1.08);vb={x:(Z[i].l+Z[i].r)/2-w/2,y:MH/2-MH*w/MW/2,w,van:V.id};klem()}kaart()};
{const el=$('ms'),P=new Map();let mv=0,raf=0;const later=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;kaart()})},u=()=>vb.w/el.getBoundingClientRect().width;
 const zoom=(f,cx,cy)=>{const r=el.getBoundingClientRect(),a=u(),x=vb.x+(cx-r.left)*a,y=vb.y+(cy-r.top)*a;vb.w*=f;vb.w=Math.max(90,Math.min(MW,vb.w));const b=u();vb.x=x-(cx-r.left)*b;vb.y=y-(cy-r.top)*b;klem();S.zone=null;later()};
 el.addEventListener('wheel',e=>{e.preventDefault();zoom(e.deltaY>0?1.15:.87,e.clientX,e.clientY)},{passive:false});
 el.addEventListener('pointerdown',e=>{P.set(e.pointerId,[e.clientX,e.clientY]);mv=0;el.setPointerCapture(e.pointerId)});
 el.addEventListener('pointermove',e=>{const o=P.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY];if(P.size===1){mv+=Math.hypot(n[0]-o[0],n[1]-o[1]);if(mv>5){vb.x-=(n[0]-o[0])*u();vb.y-=(n[1]-o[1])*u();klem();S.zone=null;later()}}else{const q=[...P].find(([k])=>k!==e.pointerId)[1],a=Math.hypot(o[0]-q[0],o[1]-q[1]),b=Math.hypot(n[0]-q[0],n[1]-q[1]);mv=9;if(b>5)zoom(a/b,(n[0]+q[0])/2,(n[1]+q[1])/2)}P.set(e.pointerId,n)});
 const op=e=>{const had=P.delete(e.pointerId);if(had&&mv<=5&&e.type==='pointerup'){const t=document.elementsFromPoint(e.clientX,e.clientY).find(x=>x.dataset&&x.dataset.comp);if(t)zet({t:'p',id:t.dataset.comp})}};el.addEventListener('pointerup',op);el.addEventListener('pointercancel',op);
 const mo=new ResizeObserver(later);mo.observe(el)}

/* ---------- linkerpaneel ---------- */
const li=(d,t,n,cur)=>`<button class="li" ${d} aria-current="${!!cur}">${esc(t)}<span>${esc(n)}</span></button>`;
let shown=[];
const FIL={c:'«Circuits»',conn:'«Stekkers»',kast:'«Zekeringen»',plek:'«Plek»',kleur:'«Kleur»',massa:'«Massa»'};
function nav(){
 $('van').value=V.id;$('vi').textContent=V.jaar+', '+V.volt;
 const s=S.sel,t=S.q.trim();let h='';
 h+=`<div class="chips" style="flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none">${s&&s.t!=='over'?`<button class="now" data-x="1" style="flex:none">${esc(titel())} ✕</button>`:''}${Object.entries(FIL).map(([k,n])=>`<button data-fil="${k}" aria-pressed="${S.fil===k}" style="flex:none">${n}</button>`).join('')}</div>`;
 if(t)h+=zoek(t);else if(S.fil)h+=filter();else{
  h+=`<h3 style="margin-top:6px">«Begin met een klus»</h3><div class="chips">${[...Object.entries(V.jobs).map(([k,n])=>[`data-c="${k}"`,n,s&&s.t==='c'&&s.id===k]),...Object.entries(KLUS).map(([k,n])=>[`data-k="${k}"`,n,s&&s.t===k])].map(([d,n,p])=>`<button ${d} aria-pressed="${!!p}">${n}</button>`).join('')}</div>
  <div class="box"><b>${esc(V.naam)}</b><ul>${V.info.map(i=>`<li>${esc(i)}</li>`).join('')}</ul><p class="m">«Gegevens:» ${esc(V.data)}</p></div>`+circuits();
  h+=`<h3>«Meer»</h3>`+li('data-k="aan"','«Mijn aanpassingen»',aantalAan()+' «in de lijst»',s&&s.t==='aan')+li('data-k="over"','«Over deze gegevens»','«bronnen»',s&&s.t==='over')}
 const y=$('nav').scrollTop;$('nb').innerHTML=X(h);$('nav').scrollTop=y}
function circuits(){const v=verborgen();return`<h3>«Alle circuits»</h3>`+circs().map(c=>li(`data-c="${c.id}"`,c.n,c.w.length+' «draden»',S.sel&&S.sel.t==='c'&&S.sel.id===c.id)).join('')+(v.length?`<p class="m" style="margin-top:10px">${v.length} ${v.length===1?'«circuit verborgen (niet in jouw bus).»':'«circuits verborgen (niet in jouw bus).»'} <button class="lnk" data-alles="1" style="min-height:28px">«Toon alles»</button></p>`:zonder()?`<p class="m" style="margin-top:10px">«Alles is zichtbaar.» <button class="lnk" data-alles="0" style="min-height:28px">«Verberg wat niet in jouw bus zit»</button></p>`:'')}
const gebr=()=>{const m={};alleW().forEach(w=>[w.a[0],w.b[0],...thru(w)].forEach(i=>m[i]=(m[i]||0)+1));return m};
function filter(){const m=gebr(),f=S.fil;
 if(f==='c')return circuits();
 if(f==='kast')return`<h3>«Zekeringen»</h3>`+li('data-k="kast"','«Hele zekeringkast»','«voor- en achterkant»')+V.fuse.map((x,n)=>x?li(`data-comp="F${n}"`,`F${n} ${x[1]}`,x[0]?x[0]+' A':''):'').join('');
 if(f==='massa')return`<h3>«Massapunten»</h3>`+li('data-k="massa"','«Alle massapunten samen»','')+Object.keys(V.comp).filter(i=>V.kind[i]==='gnd'&&m[i]).map(i=>li(`data-comp="${i}"`,naam(i),m[i]+' «draden»')).join('');
 if(f==='conn')return`<h3>«Stekkers en verdeeldozen»</h3>`+Object.keys(V.comp).filter(i=>V.kind[i]==='conn'&&m[i]).map(i=>li(`data-via="${i}"`,naam(i),m[i]+' «draden»')).join('')||'<p>«Geen stekkers in het schema.»</p>';
 if(f==='kleur')return`<h3>«Hoofdkleur van de draad»</h3>`+Object.keys(NL).map(k=>{const n=alleW().filter(w=>cols(w.kl)[0]===k).length;return n?`<button class="li" data-q="${k==='band'||k==='onb'?NL[k]:KLEURDRAAD[taal][k]+' '+T('draad').toLowerCase()}"><b style="display:flex;gap:10px;align-items:center;font-weight:500"><i class="sw" style="background:${HEX[k]};width:26px;min-height:20px"></i>${NL[k]}</b><span>${n} «draden»</span></button>`:''}).join('');
 return V.zones.map(([n,a,b],z)=>`<h3>${n}</h3>`+Object.keys(V.comp).filter(i=>V.kind[i]!=='fuse'&&m[i]&&pos(i)[0]>(z?a:-1)&&(pos(i)[0]<=b||z===V.zones.length-1)).map(i=>li(`data-comp="${i}"`,naam(i),V.sure.has(i)?'«uit het boek»':'«geschat»')).join('')).join('')}
const KLEURWOORD=t=>{const w=t.replace(/ (draad|draden|wires?|cables?|leitung(en)?|kabel|draht|drähte)$/,'').replace(/e[rsn]$/,'e');for(const l in KLEUREN)for(const k in KLEUREN[l])if(KLEUREN[l][k].toLowerCase()===w||KLEURDRAAD[l][k]===w)return k;return null};
function zoek(t0){const t=t0.toLowerCase(),m=gebr();let o='',z=/^(?:zekering|zek|fuse|sicherung|f|e)\s*\.?(\d+)$/.exec(t),k=/^(?:klem|klemme|kl\.?|terminal)\s+(\S+)$/.exec(t);const kn=KLEURWOORD(t);
 if(z&&V.fuse[+z[1]])o+=`<h3>«Zekeringen»</h3>`+li(`data-comp="F${+z[1]}"`,`F${+z[1]} ${V.fuse[+z[1]][1]}`,V.fuse[+z[1]][0]?V.fuse[+z[1]][0]+' A':'');
 const kleurzoek=kn&&(/ (draad|draden|wires?|cables?|leitung(en)?|kabel|draht|drähte)$/.test(t)||kn==='band'||kn==='onb');
 if(!k&&!kleurzoek){const c=circs().filter(c=>(c.n+' '+c.t).toLowerCase().includes(t)),p=Object.keys(V.comp).filter(i=>(m[i]||V.note[i])&&V.kind[i]!=='fuse'&&(naam(i)+' '+code(i)+' '+X(SOORT[V.kind[i]])).toLowerCase().includes(t)).sort((a,b)=>(code(b).toLowerCase()===t)-(code(a).toLowerCase()===t)),f=z?[]:V.fuse.map((x,n)=>[x,n]).filter(([x])=>x&&x[1].toLowerCase().includes(t));
  if(c.length)o+=`<h3>«Circuits»</h3>`+c.map(c=>li(`data-c="${c.id}"`,c.n,c.w.length+' «draden»')).join('');if(p.length)o+=`<h3>«Onderdelen»</h3>`+p.slice(0,30).map(i=>li(`data-comp="${i}"`,naam(i),code(i))).join('');if(f.length)o+=`<h3>«Zekeringen»</h3>`+f.map(([x,n])=>li(`data-comp="F${n}"`,`F${n} ${x[1]}`,x[0]?x[0]+' A':'')).join('')}
 const ws=z?[]:alleW().filter(w=>k?[w.a[1],w.b[1]].some(x=>x.toLowerCase()===k[1]):kleurzoek?cols(w.kl)[0]===kn:(kl(w.kl)+' '+w.kl+' '+w.via).toLowerCase().includes(t));
 shown=ws.slice(0,60);if(ws.length)o+=`<h3>«Draden» (${ws.length})</h3>`+shown.map((w,n)=>rij(w,'n'+n)).join('');
 return o||'<p>«Niets gevonden. Probeer een kortere zoekterm, zoals "dimlicht", "zekering 3", "klem 15" of "gele draad".»</p>'}

/* ---------- rechterpaneel ---------- */
const STAT={gewijzigd:'«gewijzigd»',weg:'«weggehaald»'};
const aantalAan=()=>EIG.length+alleW().filter(w=>S.st[sk(w)]).length+circs().flatMap(c=>c.w).filter(w=>S.st[sk(w)]==='weg').filter((w,i,a)=>!alleW().includes(w)&&a.indexOf(w)===i).length;
const end=([i,k])=>`${code(i)}${k?' «klem» '+esc(k):''}`;
const rij=(w,n)=>`<div class="w ${S.w===w?'on':''}"><button data-w="${n}" aria-pressed="${S.w===w}"><i class="sw" style="background:${css(w.kl)}"></i><span><strong>${esc(naam(w.a[0]))} → ${esc(naam(w.b[0]))}</strong><small>${end(w.a)} → ${end(w.b)}</small><small>${kl(w.kl)}, ${eigenTekst(mm(w))}${w.o?' <em>«extra optie»</em>':''}${w.eigen?' <em>«toegevoegd»</em>':''}${S.st[sk(w)]?` <em>${STAT[S.st[sk(w)]]}</em>`:''}${w.nt?' <em>«let op»</em>':''}</small></span></button>${w.eigen?'':`<label title="«Nagekeken in mijn bus»"><input type="checkbox" id="ok-${n}" data-ok="${n}" aria-label="«Nagekeken in mijn bus»" ${S.ok[sk(w)]?'checked':''}></label>`}</div>`;
let rijen=[];const rijn=ws=>{rijen=ws;return ws.map((w,n)=>rij(w,'d'+n)).join('')};
const titel=()=>{const s=S.sel;return s.t==='c'?(V.circ.find(c=>c.id===s.id)||{n:''}).n:s.t==='p'||s.t==='via'?naam(s.id):s.t==='aan'?'«Mijn aanpassingen»':KLUS[s.t]||''};
const kop=(t,g)=>`<div class="top"><div>${g||''}<h2>${esc(t)}</h2></div><button class="x" data-x="1" aria-label="«Sluiten»">✕</button></div>`;
function det(){const s=S.sel;let h='';
 if(S.w)h=draadDet();
 else if(!s)h=`<h2>«Tik op een onderdeel»</h2><p style="margin-top:10px">«Of begin met een klus, of zoek. Probeer: dimlicht, zekering 3, klem 15 of gele draad.»</p><p class="m">«Toetsen: / zoeken, Esc sluiten, ← → vorige en volgende draad.»</p>`;
 else if(s.t==='over')h=kop('«Over deze gegevens»')+`<div class="box"><p><b>«Eerste versie, nog niet in een echte bus nagekeken.»</b> «Ik heb de schema's van scans overgenomen. Controleer een draad altijd in de bus zelf.»</p></div>`+V.bron.map(b=>`<p>${b}</p>`).join('')+`<p><b>«Lengtes:»</b> «geschat langs de kabelboom. Meet altijd zelf voordat je een draad knipt.»</p><p>«Vinkjes, notities en aanpassingen blijven alleen in deze browser bewaard.»</p><p>«Maak de accu los (min eerst) voordat je aan draden werkt.»</p><p class="m">«3D: three.js (MIT-licentie).»</p>`;
 else if(s.t==='c'){const c=V.circ.find(c=>c.id===s.id),ws=c.w,ok=ws.filter(w=>S.ok[sk(w)]).length;h=kop(c.n,'<span class="tag">«Circuit»</span>')+(c.t?`<p>${esc(c.t)}</p>`:'')+(weg(c)||c.id in V.hide?`<p class="m">${esc(V.hide[c.id]||'')}</p>`:'')+`<p class="m">«Boek blz. {}. {} van {} draden nagekeken.|${esc(c.p)}|${ok}|${ws.length}»</p>`+rijn(ws)+`<p style="margin-top:12px"><button class="sec" data-hid="${c.id}">${weg(c)||(S.hid[V.id]||{})[c.id]===true?'«Zit wel in mijn bus»':'«Zit niet in mijn bus»'}</button></p>`}
 else if(s.t==='kast')h=kastDet();
 else if(s.t==='p'&&V.kind[s.id]==='fuse')h=kastDet(+s.id.slice(1));
 else if(s.t==='p'||s.t==='via'){const ws=s.t==='via'||V.kind[s.id]==='conn'?alleW().filter(w=>w.a[0]===s.id||w.b[0]===s.id||thru(w).includes(s.id)):list(),z=V.zones.find(z=>pos(s.id)[0]<=z[2])||V.zones[V.zones.length-1];
  h=kop(naam(s.id),`<span class="tag">${SOORT[V.kind[s.id]]}</span><span class="tag g">${esc(code(s.id))}</span>`)+`<p>${z[0]}, ${Math.abs(pos(s.id)[2])<.2?'«midden»':pos(s.id)[2]>0?'«links»':'«rechts»'} <span class="tag g" style="margin-left:6px">${V.sure.has(s.id)?'«plek zeker»':'«plek geschat»'}</span></p>`+(V.note[s.id]?`<p>${esc(V.note[s.id])}</p>`:'')+((V.bulb[s.id]||V.pn[s.id])?`<dl>${V.bulb[s.id]?`<dt>«Lamp»</dt><dd>${esc(V.bulb[s.id])}</dd>`:''}${V.pn[s.id]?`<dt>«Onderdeelnummer»</dt><dd>${esc(V.pn[s.id])}</dd>`:''}</dl>`:'')+`<h3>${ws.length} ${ws.length===1?'«draad»':'«draden»'}</h3>`+rijn(ws)}
 else if(s.t==='massa'){const g=Object.keys(V.comp).filter(i=>V.kind[i]==='gnd').map(i=>[i,alleW().filter(w=>w.a[0]===i||w.b[0]===i).length]).filter(x=>x[1]);h=kop('«Massapunten»','<span class="tag">«Klus»</span>')+`<p>«Doen meerdere onderdelen tegelijk raar, kijk dan of ze hetzelfde massapunt delen. Maak het schoon tot blank metaal.»</p>`+g.map(([i,n])=>li(`data-comp="${i}"`,naam(i),n+' «draden»')).join('')}
 else if(s.t==='alles'){const ws=alleW();h=kop('«Alle draden»')+`<p>«{} circuits, {} draden, {} onderdelen. Tik op een draad of onderdeel in de bus.|${circs().length}|${ws.length}|${Object.keys(gebr()).length}»</p>`+rijn(ws)}
 else if(s.t==='aan')h=aanDet();
 const d=$('det'),y=d.dataset.k===JSON.stringify(s)+!!S.w?d.scrollTop:0;d.dataset.k=JSON.stringify(s)+!!S.w;d.innerHTML=X(h);d.scrollTop=y;
 $('ptab').innerHTML=[['nav','«Kiezen»'],['det',S.w?'«Draad»':s?titel()||'«Uitleg»':'«Uitleg»']].map(([k,n])=>[k,X(n)]).map(([k,n])=>`<button role="tab" data-p="${k}" aria-selected="${S.p===k}">${esc(n.length>22?n.slice(0,20)+'…':n)}</button>`).join('');document.body.dataset.p=S.p}
function draadDet(){const w=S.w,n=rijen.indexOf(w),c=V.circ.find(c=>c.w.includes(w)),st=S.st[sk(w)]||'';
 return`<div class="top"><button class="lnk" data-terug="1">← ${esc(titel()||'«Terug»')}</button><button class="x" data-x="1" aria-label="«Sluiten»">✕</button></div><span class="tag">«Draad»</span>${w.o?'<span class="tag g">«extra optie»</span>':''}<h2>${esc(naam(w.a[0]))} → ${esc(naam(w.b[0]))}</h2>
 <div class="sw" style="background:${css(w.kl).replace('gradient(','gradient(90deg,')};min-height:18px;margin:12px 0"></div>
 <dl><dt>«Kleur»</dt><dd>${kl(w.kl)}</dd><dt>«Dikte»</dt><dd>${eigenTekst(mm(w))}</dd><dt>«Van»</dt><dd><button class="lnk" data-comp="${w.a[0]}" style="min-height:28px">${esc(naam(w.a[0]))}</button><br>${end(w.a)}</dd><dt>«Naar»</dt><dd><button class="lnk" data-comp="${w.b[0]}" style="min-height:28px">${esc(naam(w.b[0]))}</button><br>${end(w.b)}</dd>${w.via?`<dt>«Stekker»</dt><dd>${esc(w.via)}</dd>`:''}<dt>«Lengte»</dt><dd>${lengte(w)} <span class="m">(«geschat»)</span></dd>${c?`<dt>«Circuit»</dt><dd><button class="lnk" data-c="${c.id}" style="min-height:28px">${esc(c.n)}</button><br><span class="m">«boek blz.» ${esc(c.p)}</span></dd>`:''}</dl>${w.nt?`<div class="box"><b>«Let op:»</b> ${esc(w.nt)}</div>`:''}${w.txt?`<div class="box">${eigenTekst(w.txt)}</div>`:''}
 ${n>=0&&rijen.length>1?`<div class="pn"><button data-stap="-1">← «Vorige»</button><button data-stap="1">«Volgende» →</button></div><p class="m">«Draad {} van {}|${n+1}|${rijen.length}»</p>`:''}
 ${w.eigen?`<button class="sec" data-del="${esc(w.eigen)}">«Verwijder deze draad»</button>`:`<h3>«In mijn bus»</h3><div class="seg">${[['','«Hetzelfde»'],['gewijzigd','«Gewijzigd»'],['weg','«Weggehaald»']].map(([k,t])=>`<button data-st="${k}" aria-pressed="${st===k}">${t}</button>`).join('')}</div><label class="li" style="font-size:15px">«Nagekeken in de bus»<input type="checkbox" id="ok-w" data-ok="w" ${S.ok[sk(w)]?'checked':''}></label><label class="m" for="nt">«Notitie»</label><input id="nt" value="${eigenTekst(S.nt[sk(w)]||'')}" placeholder="«Bijv. draad vervangen»">`}`}
function kastDet(n){const f=n&&V.fuse[n],id='F'+n,m=alleW(),aan=i=>m.filter(w=>w.a[0]==='F'+i||w.b[0]==='F'+i),dr=w=>`<span class="dr"><i style="background:${css(w.kl).replace('gradient(','gradient(90deg,')}"></i>${esc(naam(w.a[0].match(/^F\d+$/)&&V.kind[w.a[0]]==='fuse'?w.b[0]:w.a[0]))}</span>`;
 let h=kop(f?`F${n}${f[0]?', '+f[0]+' «ampère»':''}`:'«Zekeringkast»',f?'<span class="tag">«Zekering»</span>':'<span class="tag">«Zekeringen»</span>');
 if(f){h+=`<p>${esc(f[1])}.</p>${f[0]?'':'<p class="m">«De ampèrewaarde staat niet in het boek.»</p>'}${V.fpn[f[0]]?`<dl><dt>«Onderdeelnummer»</dt><dd>${V.fpn[f[0]]}</dd></dl>`:''}${f[2]?`<button class="go" data-c="${f[2]}">«Toon circuit»</button>`:''}`}
 else h+=`<p>${esc(V.kastTxt)}</p>`;
 h+=`<div class="seg" style="margin-top:12px"><button data-kant="0" aria-pressed="${!S.back}">«Voorkant, zekeringen»</button><button data-kant="1" aria-pressed="${!!S.back}">«Achterkant, klemmen»</button></div>`;
 for(const k of V.kast){const nr=[];for(let i=k.a;i<=k.b;i++)nr.push(i);if(k.rev)nr.reverse();
  if(!S.back)h+=`<div class="fb"><b>${esc(k.n)}</b>${k.pn?` <small style="display:inline">«onderdeel» ${k.pn}</small>`:''}<div${k.rev?' style="grid-template-columns:repeat(5,1fr)"':''}>${nr.map(i=>{const x=V.fuse[i];return`<button class="a${x[0]}" data-comp="F${i}" aria-pressed="${n===i}">${i}<small>${x[0]?x[0]+' A':'?'}</small></button>`}).join('')}</div></div>`;
  else{h+=`<h3>${esc(k.n)}</h3>`;let last=null;for(const i of nr){const b=k.br.find(b=>i>=b[0]&&i<=b[1]);if(b&&b!==last)h+=`<div class="brug">${b[1]>b[0]?`«Brug klem {}: F{} t/m F{}|${b[2]}|${b[0]}|${b[1]}»`:`«Brug klem {}: F{} (los)|${b[2]}|${b[0]}»`}</div>`;last=b;h+=`<div class="br"><button data-comp="F${i}">F${i}</button><div>${aan(i).map(dr).join('')||'<span class="m">«Geen draden in het schema»</span>'}</div></div>`}}}
 if(!S.back){}else h+='<p class="m">«Een brug verbindt de voedingskant van meerdere zekeringen. Vallen ze samen uit, kijk dan naar de voeding van die brug.»</p>';
 h+='<p class="m">«Zet nooit een zwaardere zekering terug: dan kan de kabel gaan branden.»</p>';
 if(f){const ws=aan(n);h+=`<h3>${ws.length} ${ws.length===1?'«draad»':'«draden»'}</h3>`+rijn(ws)}else rijen=m.filter(w=>V.kind[w.a[0]]==='fuse'||V.kind[w.b[0]]==='fuse');return h}
function aanDet(){const all=[...new Set(V.circ.flatMap(c=>c.w))],g=all.filter(w=>S.st[sk(w)]==='gewijzigd'),x=all.filter(w=>S.st[sk(w)]==='weg'),tot=alleW().length,ws=[...EIG,...g,...x],d=S.draft,op=Object.keys(V.comp).sort((a,b)=>naam(a).localeCompare(naam(b),taal,{numeric:true})).map(i=>[i,naam(i)]);rijen=ws;let n=0;const deel=(t,l,leeg)=>`<h3>${t} (${l.length})</h3>`+(l.map(w=>rij(w,'d'+n++)+(S.nt[sk(w)]?`<p class="m">${eigenTekst(S.nt[sk(w)])}</p>`:'')).join('')||`<p class="m">${leeg}</p>`);
 return kop('«Mijn aanpassingen»')+`<p>«Wat er in jouw bus anders is dan in het boek.»</p>`+deel('«Toegevoegd»',EIG,'«Nog geen eigen draden.»')+deel('«Gewijzigd»',g,'«Open een draad en kies Gewijzigd.»')+deel('«Weggehaald»',x,'«Open een draad en kies Weggehaald.»')+`<h3>«Hetzelfde»</h3><p>«{} draden zoals in het boek.|${tot-EIG.length-g.length}»</p>
 <h3>«Eigen draad toevoegen»</h3><form id="ef">${[['ea','«Van»','a'],['eb','«Naar»','b']].map(([i,t,k])=>`<label>${t}<select id="${i}" data-dr="${k}">${op.map(([v,t])=>`<option value="${v}" ${d[k]===v?'selected':''}>${esc(t)}</option>`).join('')}</select></label>`).join('')}<label>«Kleur»<select id="ek" data-dr="kl">${Object.entries(NL).map(([v,t])=>`<option value="${v}" ${d.kl===v?'selected':''}>${t}</option>`).join('')}</select></label><label>«Dikte in mm²»<input id="em" data-dr="mm" inputmode="decimal" value="${eigenTekst(d.mm||'')}" placeholder="1,5"></label><label>«Waarvoor»<input id="et" data-dr="txt" value="${eigenTekst(d.txt||'')}" placeholder="«Bijv. extra claxon»"></label><button class="go">«Voeg toe»</button></form>`}

/* ---------- bediening ---------- */
function mid(){const m=$('mid');m.className=(S.map?'kaart':'')+(S.wis?' wissel':'');const w=S.w;$('now').textContent=X(w?naam(w.a[0])+' → '+naam(w.b[0]):S.sel?titel():V.naam);
 $('bus').textContent=T('Bus: '+['doorzichtig','dicht','weg'][S.body]);
 $('views').innerHTML=X([['3d','3D'],['boven','«Boven»'],['links','«Zijkant»'],['voor','«Voor»'],['achter','«Achter»'],['dash','«Dash»'],['stuur','«Stuur»'],['zek','«Kast»']].map(([k,n])=>`<button data-v="${k}" aria-pressed="${S.view===k}">${n}</button>`).join('')+`<button id="kk" aria-pressed="${S.map}">«Kaart»</button>`)}
function render(){nav();det();mid();save();if(R)R.draw();kaart()}
// kiezen verandert nooit het standpunt; alleen de knoppen onder het 3D-beeld doen dat
function zet(s){S.sel=s;S.w=null;S.p=s?'det':'nav';if(R)R.vast();render()}
function draad(w){S.w=S.w===w?null:w;S.p='det';if(R)R.vast();render()}
const vind=n=>n==='w'?S.w:n[0]==='n'?shown[+n.slice(1)]:rijen[+n.slice(1)];
const stap=d=>{if(!rijen.length)return;const i=rijen.indexOf(S.w);S.w=rijen[(i<0?(d>0?0:rijen.length-1):(i+d+rijen.length)%rijen.length)];S.p='det';render()};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(b.id==='bus'){S.body=(S.body+1)%3;const binnen=S.body===1&&/dash|stuur|zek/.test(S.view);if(binnen)S.view='3d';herbouw(!binnen);mid();save()}
 else if(b.id==='kk'||b.id==='dicht'){S.map=!S.map;mid();save();kaart()}
 else if(b.id==='wis'){S.wis=!S.wis;mid();kaart()}
 else if('x'in d){if(S.w&&S.sel){S.w=null;zet(S.sel,1)}else zet(null)}
 else if('terug'in d){S.w=null;render()}
 else if('p'in d&&b.closest('#ptab')){S.p=d.p;det()}
 else if('v'in d){S.view=d.v;if(S.body===1&&/dash|stuur|zek/.test(d.v)){S.body=0;herbouw()}if(R)R.go(d.v);mid()}
 else if('z'in d)zoomNaar(+d.z);
 else if('fil'in d){S.fil=S.fil===d.fil?null:d.fil;S.q=$('q').value='';nav()}
 else if('q'in d){S.q=$('q').value=d.q;nav()}
 else if('alles'in d){S.alles[V.id]=d.alles==='1';render()}
 else if('hid'in d){const h=S.hid[V.id]=S.hid[V.id]||{},c=V.circ.find(c=>c.id===d.hid);const nu=weg(c)||h[c.id]===true;h[c.id]=!nu;render()}
 else if('st'in d){const k=sk(S.w);d.st?S.st[k]=d.st:delete S.st[k];render()}
 else if('del'in d){S.eig[V.id]=(S.eig[V.id]||[]).filter(x=>x.id!==d.del);eigen();zet({t:'aan'},1)}
 else if('kant'in d){S.back=+d.kant;det()}
 else if('stap'in d)stap(+d.stap);
 else if('w'in d)draad(vind(d.w));
 else if('via'in d)zet({t:'via',id:d.via});
 else if('comp'in d)zet({t:'p',id:d.comp});
 else if('c'in d)zet({t:'c',id:d.c});
 else if('k'in d)zet({t:d.k},d.k==='over'||d.k==='aan')});
function kiesBus(id){S.sel={t:'c',id:'kop'};S.w=null;S.fil=null;S.q=$('q').value='';S.view='3d';S.zone=null;vb=null;S.draft={};zetVan(id);S.p='nav';herbouw();render()}
function kiesTaal(l){taal=l;zetTaal();try{if(location.hash)history.replaceState(null,'',location.pathname+location.search)}catch(e){}S.q=$('q').value='';render();mid()}
document.addEventListener('change',e=>{const t=e.target;if(t.id==='van')return kiesBus(t.value);if(t.id==='taal')return kiesTaal(t.value);if('ok'in t.dataset){const k=sk(vind(t.dataset.ok));if(t.checked)S.ok[k]=1;else delete S.ok[k];save();if(t.dataset.ok!=='w')det()}});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='q'){S.q=t.value;S.fil=null;nav()}else if(t.id==='nt'&&S.w){const k=sk(S.w);t.value?S.nt[k]=t.value:delete S.nt[k];save()}else if('dr'in t.dataset){S.draft[t.dataset.dr]=t.value;save()}});
document.addEventListener('submit',e=>{e.preventDefault();const g=i=>$(i).value;if(g('ea')===g('eb'))return;(S.eig[V.id]=S.eig[V.id]||[]).push({id:Date.now().toString(36),a:g('ea'),b:g('eb'),kl:g('ek'),mm:g('em').trim(),txt:g('et').trim()});S.draft={};eigen();const n=EIG[EIG.length-1];zet({t:'aan'},1);S.w=n;render()});
document.addEventListener('keydown',e=>{const inv=/INPUT|SELECT|TEXTAREA/.test(e.target.tagName);if(e.key==='/'&&!inv){e.preventDefault();S.p='nav';det();$('q').focus()}else if(e.key==='Escape'){if(e.target.id==='q'){S.q=e.target.value='';e.target.blur();nav()}else if(S.w){S.w=null;render()}else zet(null)}else if(!inv&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();stap(e.key==='ArrowRight'?1:-1)}});
zetTaal();zetVan(S.van);render();herbouw();mid();if(R)R.go('3d')
}
