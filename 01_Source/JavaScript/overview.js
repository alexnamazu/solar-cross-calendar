// Foundations · Part 1 · Overview: 13 steps from 365¼ days to the 364 tetrahedron.
// Steps 1–7 draw on the Overview's own canvas; at step 7 the 364 days land exactly on the
// 4 triangles of the 364 renderer (foundations.js, make364), which then plays steps 8–13.
// Built from prototype Intro_Draft03 (2026-12-07).
(()=>{
const SC=[[71,165,174],[225,193,86],[177,110,67],[99,94,141]];
const COP=[177,110,67],COPL=[184,115,51],TEALC=[71,165,174],YEL=[225,193,86],MOON=[217,225,234],NAVY=[21,30,41];
const shade=(c,f)=>f>0?c.map(v=>v+(255-v)*f):c.map(v=>v*(1+f));
const sCol=d=>{const s=Math.floor(d/91),w=Math.floor((d%91)/7);let c=SC[s];if(s===3)c=shade(c,.18);if(w===0)c=shade(c,.38);else if(w===12)c=shade(c,-.38);return c;};
const P=(a,r)=>[Math.sin(a*Math.PI/180)*r,-Math.cos(a*Math.PI/180)*r];
const R0=92,RS=5.4,DS=1.9,DOTR=140,N=365;
const dotOut=a=>[0,-DOTR,4,YEL,a];
// Metatron diagram geometry (same proportions as page 2), in local units
const MK=0.56,MD=118*MK,MR=(59-2.5)*MK,XR=15*MK;
const mpt=(a,dist)=>[dist*Math.cos(a*Math.PI/180),-dist*Math.sin(a*Math.PI/180)];
const MA=[90,150,210,270,330,30];
const MPOS=[[0,0]].concat(MA.map(a=>mpt(a,MD)),MA.map(a=>mpt(a,2*MD)));
const ROLE=['364','×','28','×','91','×','52','4','×','7','×','13','×'];
const roleCol=t=>t==='364'?YEL:t==='×'?NAVY:(t==='4'||t==='7'||t==='13')?COP:TEALC;
const NODE={4:MPOS[7],7:MPOS[9],13:MPOS[11]};
const starMap=[0,1,2,3,4,5,6,7,8,9,10,11,12];
// triangle targets taken from the live renderer, so the hand-over is seamless
let TRI=null;
function triT(W,H,sc){if(!window.__N)return null;const sh=__N.shapes[2],S=__scaleFor(2,W,H),lists=[[],[],[],[]];sh.pts.forEach((p,i)=>lists[sh.se[i]].push(i));
const out=[];for(let d=0;d<364;d++){const s=Math.floor(d/91),j=d%91,p=sh.pts[lists[s][j]];out.push([p[0]*S/sc,-p[1]*S/sc,.5*sh.g*S/sc*.93,SC[s],1]);}return out;}
const T=[
i=>{if(i===364){const p=P(364/365.2422*360,138);return[p[0],p[1],2.6,YEL,1];}const p=P(i/365.2422*360,138);return[p[0],p[1],1.15,MOON,.85];},
i=>{if(i===364)return dotOut(1);const c=Math.floor(i/7),k=i%7,p=P((c+.5)/52*360,R0+k*RS);return[p[0],p[1],DS,MOON,.85];},
i=>{if(i===364)return dotOut(.9);const s=Math.floor(i/91),j=i%91,k=i%7;let c;if(j<7)c=48+s;else{const m=s*3+Math.floor((j-7)/28);c=m*4+Math.floor(((j-7)%28)/7);}const g=Math.floor(c/4),a=(c+g*1.3+.5+.65)/(52+13*1.3)*360,p=P(a,R0+k*RS);return[p[0],p[1],DS,c>=48?MOON:COPL,1];},
i=>{if(i===364)return dotOut(.9);const s=Math.floor(i/91),w=Math.floor((i%91)/7),k=i%7,u=s*18.2+1.1+w+(w>=1)+(w>=5)+(w>=9),p=P((u+.5)/72.8*360,R0+k*RS);return[p[0],p[1],DS,sCol(i),1];},
i=>{const gx=[-112,0,112],gy=-8,sp=19;let o=null,g=0;const hx=j=>[Math.cos((-90+60*j)*Math.PI/180)*sp,Math.sin((-90+60*j)*Math.PI/180)*sp];
if(i<4){g=0;o=[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]][i].map(v=>v*sp);}
else if(i<11){g=1;const j=i-4;o=j===0?[0,0]:hx(j-1);}
else if(i<24){g=2;const j=i-11;if(j===0)o=[0,0];else if(j<7)o=hx(j-1);else o=[Math.cos((-60+60*(j-7))*Math.PI/180)*sp*Math.sqrt(3),Math.sin((-60+60*(j-7))*Math.PI/180)*sp*Math.sqrt(3)];}
if(!o)return[0,gy,0,COPL,0];return[gx[g]+o[0],gy+o[1],9,COPL,1];},
i=>{if(i<4)return[NODE[4][0],NODE[4][1],4,COP,0];if(i<11)return[NODE[7][0],NODE[7][1],4,COP,0];
if(i<24){const q=starMap[i-11],t=ROLE[q],p=MPOS[q];return[p[0],p[1],t==='×'?XR:MR,roleCol(t),1];}return[0,0,0,YEL,0];},
i=>TRI?TRI[i]||[0,0,0,YEL,0]:[0,0,0,YEL,0]];
const PT=['Part 2 · Fundamental choices','Part 3 · Structural numbers','Part 4 · Geometric arrangements'],PH=['choices','numbers','arrangements'];
const TABLE=`<table><tr><td><span class="chip" style="background:#B16E43">4</span> <span class="chip" style="background:#B16E43">7</span> <span class="chip" style="background:#B16E43">13</span></td><td>primary numbers</td></tr>
<tr><td><span class="chip" style="background:#47A5AE">28</span></td><td>4 × 7 · days in a month</td></tr>
<tr><td><span class="chip" style="background:#47A5AE">52</span></td><td>4 × 13 · weeks in a year</td></tr>
<tr><td><span class="chip" style="background:#47A5AE">91</span></td><td>7 × 13 · days in a season</td></tr>
<tr><td><span class="chip" style="background:#E1C156">364</span></td><td>4 × 91 = 7 × 52 = 13 × 28</td></tr></table>`;
const STEPS=[
{L:'A',s:0,ch:0,tt:'365¼ days in a year',cap:'1 orbit of the Sun: about 365¼ days.',tx:['A solar year lasts about 365.2422 days. No whole number divides it evenly, so every calendar has to decide what to do with the remainder.'],d:5000},
{L:'A',s:1,ch:0,tt:'52 equal weeks',cap:'364 days = 52 weeks of 7, plus 1¼ days.',tx:['Setting the remainder aside leaves 364 days: exactly 52 weeks of 7 days.','The extra 1¼ days are placed outside the weeks and months as the "Day Out of Time".'],d:6600},
{L:'A',s:2,ch:0,tt:'Choice 1 · 13 equal months',cap:'52 weeks = 13 months of 4 weeks.',tx:['The first choice is the number 13: 13 equal months of 28 days, each exactly 4 weeks.','Every month has the same shape, so every date falls on the same weekday, every year. The 13th month is shown in silver.'],d:6000},
{L:'A',s:3,ch:0,tt:'Choice 2 · Seasonal symmetry',cap:'Each gateway week opens a season.',tx:['The second choice gives the calendar its symmetry: the 4 weeks of the 13th month become 4 gateway weeks, placed at the 2 equinoxes and the 2 solstices.','Each gateway week opens a season, followed by 3 months. Every season is the same: 13 weeks, 91 days.'],d:6400},
{L:'A',s:4,ch:1,tt:'3 primary numbers',cap:'4, 7 and 13: a square, a hexagon and a star.',tx:['Everything in the calendar is built from 3 primary numbers: 4 (seasons, and weeks in a month), 7 (days in a week) and 13 (months).','Each one has a natural arrangement of touching circles.'],d:5600},
{L:'A',s:5,ch:1,tt:'Product numbers and the total',cap:'On Metatron\'s Cube, the primaries build 28, 52, 91 and 364.',tx:['The 13 circles of the star open out into Metatron\'s Cube. The primary numbers sit at the outer corners, the products at the inner corners, and 364 at the centre.'],tb:1,d:8000},
{L:'A',s:6,ch:2,tt:'4 triangles',cap:'4 seasons of 91 days on the solar cross.',tx:['91 = 1 + 2 + … + 13, so each season forms a perfect triangle of 13 rows.','The 4 seasons meet at the centre of the solar cross.'],d:6000,toC:2},
{L:'C',c:0,ch:2,tt:'52 weeks of 7 days',cap:'The same 364 days as a grid.',tx:['52 columns of 7 days: the weeks of the year side by side, coloured by season.'],d:4800},
{L:'C',c:5,ch:2,tt:"4 Metatron's Cubes",cap:'Each season: 13 hexagons of 7 days.',tx:["Each season's 13 weeks become 13 hexagons of 7 days, arranged as a Metatron's Cube. 4 seasons, 4 cubes."],d:5600},
{L:'C',c:6,ch:2,tt:"13 months on Metatron's Cube",cap:'1 year: 13 triangles of 28 days.',tx:['28 = 1 + 2 + … + 7, so each month forms a triangle.',"The 13 months together form 1 large Metatron's Cube."],d:5600},
{L:'C',c:7,ch:2,tt:'4 square pyramids',cap:'Each season: a pyramid of 91 spheres.',tx:['In 3 dimensions, 91 = 1 + 4 + 9 + 16 + 25 + 36: 6 square layers stack into a pyramid, 1 for each season.'],d:5600},
{L:'C',c:8,ch:2,tt:'8 seasonal tetrahedra',cap:'Each season: 56 + 35 days.',tx:['Each season splits into 2 tetrahedra of spheres: 1 of 56 days and 1 of 35 days.'],d:5200},
{L:'C',c:9,ch:2,tt:'1 tetrahedron of 364 days',cap:'1 year, 1 shape.',tx:['The 8 tetrahedra lock together into 1 tetrahedron of 12 layers.','Space arranges itself in 4, 7 and 13. The calendar uses the same numbers to divide time.'],d:9500}];
const RG={td:1300,stg:420,ov:1100,m0:2000,m1:1500,m2:3300,l0:1000,l1:900,t0:1500,hand:1900};
const CH=['Fundamental choices','Structural numbers','Geometric arrangements'];
// The Overview's own 364 box (Part 4 keeps its own), starting on the 4 triangles for the hand-over.
const lyC=document.getElementById('lyC'),box=window.__make364(lyC,2);
const goC=k=>box.go(k);
const cv=document.getElementById('cvA'),ctx=cv.getContext('2d');let W=0,H=0,dpr=1,SCa=1;
function size(){W=cv.clientWidth;H=cv.clientHeight;dpr=window.devicePixelRatio||1;cv.width=W*dpr;cv.height=H*dpr;SCa=Math.min(W,H)/360;TRI=triT(W,H,SCa);}
const X=new Float32Array(N),Y=new Float32Array(N),R=new Float32Array(N),Cr=new Float32Array(N),Cg=new Float32Array(N),Cb=new Float32Array(N),Al=new Float32Array(N);
const F={x:new Float32Array(N),y:new Float32Array(N),r:new Float32Array(N),cr:new Float32Array(N),cg:new Float32Array(N),cb:new Float32Array(N),a:new Float32Array(N)};
const setNow=s=>{for(let i=0;i<N;i++){const v=T[s](i);X[i]=v[0];Y[i]=v[1];R[i]=v[2];Cr[i]=v[3][0];Cg[i]=v[3][1];Cb[i]=v[3][2];Al[i]=v[4];}};
const snap=()=>{for(let i=0;i<N;i++){F.x[i]=X[i];F.y[i]=Y[i];F.r[i]=R[i];F.cr[i]=Cr[i];F.cg[i]=Cg[i];F.cb[i]=Cb[i];F.a[i]=Al[i];}};
setNow(0);snap();
let si=0,ts=performance.now(),playing=true,aS=0,aTs=performance.now(),handed=false;
const LA=document.getElementById('lyA');
const dw=document.getElementById('dots');STEPS.forEach((s,k)=>{const b=document.createElement('button');b.setAttribute('aria-label','Step '+(k+1)+': '+s.tt);b.onclick=()=>goTo(k);dw.appendChild(b);});
const $=id=>document.getElementById(id);
function setInfo(){const s=STEPS[si],inn=$('infoIn'),cs=$('capS');inn.style.opacity=0;cs.style.opacity=0;
setTimeout(()=>{$('iTg').textContent=CH[s.ch];$('iNo').textContent='Step '+(si+1)+' of 13';$('iTt').textContent=s.tt;
$('iTx').innerHTML=s.tx.map(p=>'<p>'+p+'</p>').join('')+(s.tb?TABLE:'');const mo=$('iMore');mo.textContent='More on '+PT[s.ch]+' →';mo.href='#'+PH[s.ch];mo.dataset.p=s.ch+2;cs.textContent=s.cap;inn.style.opacity=1;cs.style.opacity=1;},250);
[...dw.children].forEach((b,k)=>b.classList.toggle('on',k===si));}
let vis='A';
function show(layer){vis=layer;LA.classList.toggle('on',layer==='A');lyC.classList.toggle('on',layer==='C');}
// Leaving the 364 box for steps 1–6: start from the spheres exactly where the box shows them
// (e.g. the 364 tetrahedron at the end of the loop flows straight into the circle of step 1).
function fromBox(){const L=box.spheres();if(!L||!L.q||L.q.length<364||Math.abs(L.W-W)>1||Math.abs(L.H-H)>1)return false;
const se=__N.shapes[L.cur].se,lists=[[],[],[],[]];L.q.forEach(p=>lists[se[p.i]].push(p));
for(let d=0;d<364;d++){const s=Math.floor(d/91),p=lists[s][d%91],c=L.col[p.i];X[d]=(p.X-W/2)/SCa;Y[d]=(p.Y-H/2)/SCa;R[d]=L.rr/SCa;Cr[d]=c[0];Cg[d]=c[1];Cb[d]=c[2];Al[d]=1;}
X[364]=0;Y[364]=0;R[364]=0;Al[364]=0;return true;}
function goTo(k){k=(k+STEPS.length)%STEPS.length;const prevK=si,s=STEPS[k],prev=STEPS[si];
if(s.L==='A'){if(k===6&&prev.L==='C'){handed=true;show('C');goC(2);}
else{if(vis==='C'&&!fromBox())setNow(6);snap();aS=s.s;aTs=performance.now();handed=false;show('A');
if(k!==6)setTimeout(()=>{if(STEPS[si].L==='A'&&si!==6)goC(2);},800);}}
else{show('C');goC(s.c);}
si=k;ts=performance.now();setInfo();chordFor(k,prevK);}
$('bp').onclick=()=>goTo(si-1);$('bn').onclick=()=>goTo(si+1);
const bpl=$('bpl');function setPlay(p){playing=p;if(!p)cancelChord();bpl.textContent=p?'❚❚':'▶';bpl.setAttribute('aria-label',p?'Pause':'Play');if(p)ts=performance.now()-Math.min(performance.now()-ts,STEPS[si].d-900);}
bpl.onclick=()=>setPlay(!playing);cv.onclick=()=>setPlay(!playing);
$('iMore').onclick=e=>{e.preventDefault();window.__showPart(e.currentTarget.dataset.p);};
const FONT='Avenir,"Avenir Next","Nunito Sans",system-ui,sans-serif';
function txt(s,x,y,sz,col,al,wt){if(al<=0)return;ctx.globalAlpha=al;ctx.fillStyle=col;ctx.font=(wt||600)+' '+sz+'px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s,x,y);ctx.globalAlpha=1;}
function axes(al){ctx.globalAlpha=al*.85;ctx.strokeStyle='#A9BCD0';ctx.lineWidth=1.2/SCa;for(let a=0;a<4;a++){const p1=P(a*90,40),p2=P(a*90,128);ctx.beginPath();ctx.moveTo(p1[0],p1[1]);ctx.lineTo(p2[0],p2[1]);ctx.stroke();}ctx.beginPath();ctx.arc(0,0,40,0,7);ctx.stroke();ctx.globalAlpha=1;}
const clamp=v=>Math.max(0,Math.min(1,v)),ease=u=>u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;
function metLines(al){if(al<=0)return;const lw=1/SCa;ctx.lineCap='round';
ctx.globalAlpha=al*.22;ctx.strokeStyle='#C9CED6';ctx.lineWidth=.8*lw;ctx.setLineDash([3*lw,3*lw]);for(let i=0;i<13;i++)for(let j=i+1;j<13;j++){ctx.beginPath();ctx.moveTo(MPOS[i][0],MPOS[i][1]);ctx.lineTo(MPOS[j][0],MPOS[j][1]);ctx.stroke();}ctx.setLineDash([]);
ctx.globalAlpha=al*.5;ctx.lineWidth=1.1*lw;MPOS.forEach(p=>{ctx.beginPath();ctx.arc(p[0],p[1],MD/2,0,7);ctx.stroke();});
ctx.globalAlpha=al*.85;ctx.strokeStyle='#D9E1EA';ctx.lineWidth=1.5*lw;const O=MPOS.slice(7);ctx.beginPath();O.forEach((p,k)=>k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.stroke();
[0,2,4].forEach(k=>{ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(O[k][0],O[k][1]);ctx.stroke();});[1,3,5].forEach(k=>{ctx.beginPath();ctx.moveTo(O[k][0],O[k][1]);ctx.lineTo(MPOS[1+k][0],MPOS[1+k][1]);ctx.stroke();});
const tri=(a,c,w)=>{ctx.globalAlpha=al;ctx.strokeStyle=c;ctx.lineWidth=w*lw;ctx.beginPath();a.forEach((p,k)=>k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.stroke();};
tri([MPOS[7],MPOS[9],MPOS[11]],'#E1C156',3);tri([MPOS[2],MPOS[4],MPOS[6]],'#8A84C2',2.4);ctx.globalAlpha=1;}
function metText(al){if(al<=0)return;ROLE.forEach((t,q)=>{const p=MPOS[q];if(t==='×'){ctx.globalAlpha=al*.85;ctx.strokeStyle='#D9E1EA';ctx.lineWidth=1.3/SCa;ctx.beginPath();ctx.arc(p[0],p[1],XR,0,7);ctx.stroke();txt('×',p[0],p[1]+.5,11,'#D9E1EA',al,400);}
else{ctx.globalAlpha=al;const c=t==='364'?'#A9891E':(t==='4'||t==='7'||t==='13')?'#603B24':'#265A5E';ctx.strokeStyle=c;ctx.lineWidth=2.2/SCa;ctx.beginPath();ctx.arc(p[0],p[1],MR,0,7);ctx.stroke();txt(t,p[0],p[1]+1,t.length>2?18:21,'#000',al,600);}});ctx.globalAlpha=1;}
function crossRing(al){if(al<=0||!window.__N)return;const S=__scaleFor(2,W,H)/SCa,Rr=__N.shapes[2].crossR*S;ctx.globalAlpha=al*.6;ctx.strokeStyle='#A9BCD0';ctx.lineWidth=1.2/SCa;ctx.setLineDash([5/SCa,5/SCa]);ctx.beginPath();ctx.arc(0,0,Rr,0,7);ctx.stroke();ctx.setLineDash([]);const e=Rr+12/SCa;ctx.beginPath();ctx.moveTo(0,-e);ctx.lineTo(0,e);ctx.moveTo(-e,0);ctx.lineTo(e,0);ctx.stroke();ctx.globalAlpha=1;}
const OV=[
(el,al)=>{txt('365¼',0,-8,36,'#EDEFF3',al);txt('days in a year',0,22,14,'#AEB6C4',al,400);},
(el,al)=>{txt('364',0,-8,36,'#EDEFF3',al);txt('days',0,20,13,'#AEB6C4',al,400);const m=ease(clamp((el-RG.m0)/RG.m1));txt('+ 1¼',0,40+(-DOTR-16-40)*m,14,'#E1C156',al);txt('"Day Out of Time"',0,-DOTR-31,11,'#E1C156',clamp((el-RG.m2)/500),400);},
(el,al)=>{txt('13',0,-14,34,'#EDEFF3',al);txt('equal months',0,12,13,'#AEB6C4',al,400);txt('of 28 days',0,28,13,'#AEB6C4',al,400);txt('"Day Out of Time"',0,-DOTR-17,10,'#E1C156',al*.8,400);},
(el,al)=>{axes(al);txt('"Day Out of Time"',0,-DOTR-17,10,'#E1C156',al*.8,400);},
(el,al)=>{[['4','square',-112],['7','hexagon',0],['13','star',112]].forEach(([n,w,x])=>{txt(n,x,62,22,'#C98A55',al);txt(w,x,84,12,'#AEB6C4',al,400);});},
(el,al)=>{metLines(clamp((el-RG.l0)/RG.l1));},
(el,al)=>{crossRing(clamp((el-RG.l0)/RG.l1));}];
const OV2=[,,,,,(el,al)=>{metText(clamp((el-RG.t0)/600));},];
let last=performance.now();
function frame(now){const dt=now-last;last=now;
if(cv.clientWidth<20){ts+=dt;aTs+=dt;requestAnimationFrame(frame);return;}
if(cv.clientWidth!==W||cv.clientHeight!==H)size();if(!TRI&&window.__N)TRI=triT(W,H,SCa);
const el=now-aTs,tf=T[aS];
for(let i=0;i<N;i++){const v=tf(i);const e=ease(clamp((el-(i/N)*RG.stg)/RG.td));X[i]=F.x[i]+(v[0]-F.x[i])*e;Y[i]=F.y[i]+(v[1]-F.y[i])*e;R[i]=F.r[i]+(v[2]-F.r[i])*e;Cr[i]=F.cr[i]+(v[3][0]-F.cr[i])*e;Cg[i]=F.cg[i]+(v[3][1]-F.cg[i])*e;Cb[i]=F.cb[i]+(v[3][2]-F.cb[i])*e;Al[i]=F.a[i]+(v[4]-F.a[i])*e;}
ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);ctx.setTransform(dpr*SCa,0,0,dpr*SCa,dpr*W/2,dpr*H/2);
const oa=clamp((el-RG.ov)/500);OV[aS](el,oa);
for(let i=0;i<N;i++){if(Al[i]<.01||R[i]<.05)continue;ctx.globalAlpha=Al[i];ctx.fillStyle='rgb('+(Cr[i]|0)+','+(Cg[i]|0)+','+(Cb[i]|0)+')';ctx.beginPath();ctx.arc(X[i],Y[i],R[i],0,6.2832);ctx.fill();}
ctx.globalAlpha=1;if(OV2[aS])OV2[aS](el,oa);
const s=STEPS[si];if(s.toC!==undefined&&!handed&&LA.classList.contains('on')&&el>RG.hand){handed=true;show('C');}
if(playing&&now-ts>s.d)goTo(si+1);
requestAnimationFrame(frame);}

// ---- Sound: off by default; when on, each step plays its chord as its shape settles.
const CHORDS=['01_A','02_Fsharp','03_Bm','04_C','05_Csharpm7','06_D6','07_B7','08_E6','09_Csharp7','10_Fsharpm9','11_Gmaj9','12_E13','13_A69'],VOL=.45;
let soundOn=false,AUD=null,chordT=null;
const bsn=$('bsn'),vol=SCVolume.slider();bsn.after(vol);
SCVolume.onChange(v=>{if(AUD)AUD.forEach(a=>{if(!a.paused&&!a._f)a.volume=VOL*v;});});
function loadChords(){if(AUD)return;AUD=CHORDS.map(n=>{const a=new Audio('/assets/sounds/chord_'+n+'.mp3');a.preload='auto';a.volume=VOL;return a;});}
function fade(a){if(a.paused)return;a._f=1;const st=a.volume/8;const t=setInterval(()=>{a.volume=Math.max(0,a.volume-st);if(a.volume<=0){clearInterval(t);a.pause();a._f=0;}},40);}
function cancelChord(){clearTimeout(chordT);chordT=null;}
function fadeAll(){cancelChord();if(AUD)AUD.forEach(fade);}
function play(k){if(!soundOn||!AUD)return;AUD.forEach((a,j)=>{if(j!==k)fade(a);});const a=AUD[k];a._f=0;a.volume=VOL*SCVolume.get();try{a.currentTime=0;}catch(e){}const p=a.play();if(p&&p.catch)p.catch(()=>{});}
// When the shape of step k settles after coming from step p (ms).
function settle(k,p){const s=STEPS[k];if(s.L==='A')return RG.td+RG.stg;if(k===12)return p===11?4400:1500+250+4400;return 1500;}
function chordFor(k,p){cancelChord();if(!soundOn)return;chordT=setTimeout(()=>play(k),settle(k,p));}
bsn.onclick=()=>{soundOn=!soundOn;bsn.setAttribute('aria-pressed',soundOn);bsn.textContent=soundOn?'Sound off':'Sound on';vol.hidden=!soundOn;
if(soundOn){loadChords();play(si);}else fadeAll();};
window.__ov={goTo,setPlay,steps:STEPS,step:()=>si,playing:()=>playing,sound:()=>soundOn};
// Reduced motion: start paused; the visitor steps through by hand.
if(matchMedia('(prefers-reduced-motion: reduce)').matches)setPlay(false);
// While another part is open the Overview is frozen (see frame); leaving it also fades out any chord.
document.addEventListener('partshown',e=>{if(e.detail!=='1')fadeAll();});
setInfo();requestAnimationFrame(frame);
})();
