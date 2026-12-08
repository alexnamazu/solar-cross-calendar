// Foundations pages — split from mock-up Draft08 (2026-12-06); Part 1 · Overview added 2026-12-07 (overview.js).
{
var BOXRM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
// Description box above each Part 4 shape. Its height stays fixed (the tallest description of
// that number at the current width), so nothing below it moves. On a change: the text fades out,
// then the box changes only its width, then the new text fades in.
function descMeasure(box,html){const m=box.cloneNode(true);m.removeAttribute('aria-live');
m.style.cssText='position:absolute;visibility:hidden;left:-9999px;top:0;width:auto;height:auto;min-height:0;transition:none';
const ps=getComputedStyle(box.parentNode),cw=box.parentNode.clientWidth-parseFloat(ps.paddingLeft)-parseFloat(ps.paddingRight);
m.style.maxWidth=Math.floor(cw*.92)+'px';m.firstElementChild.className='gdi';m.firstElementChild.innerHTML=html;
document.body.appendChild(m);const R=m.getBoundingClientRect();m.remove();return[Math.ceil(R.width)+2,Math.ceil(R.height)];}
function descFit(box){const pw=box.parentNode&&box.parentNode.clientWidth;if(!pw||box._n==null)return false;
if(box._pw!==pw){box._pw=pw;box._h=Math.max(...(GDESC[box._n]||[]).map((d,i)=>descMeasure(box,gdescHTML(box._n,i))[1]));}
box.style.height=box._h+'px';return true;}
function descSet(box,html,anim){const inner=box.firstElementChild;if(!inner)return;clearTimeout(box._t);clearTimeout(box._t2);
if(!descFit(box)){inner.innerHTML=html;inner.classList.remove('out');box.style.width='';return;}
const W=descMeasure(box,html)[0];
if(!anim||!inner.innerHTML||BOXRM){inner.innerHTML=html;inner.classList.remove('out');box.classList.add('still');box.style.width=W+'px';void box.offsetWidth;box.classList.remove('still');return;}
box.style.width=box.offsetWidth+'px';inner.classList.add('out');
box._t=setTimeout(()=>{box.style.width=W+'px';box._t2=setTimeout(()=>{inner.innerHTML=html;inner.classList.remove('out');},400);},330);}
const descFor=(box,n,i,anim)=>{box._n=n;box._i=i;descSet(box,gdescHTML(n,i),anim);};
const descRefit=()=>document.querySelectorAll('.gdesc').forEach(b=>{if(b._n==null)return;b._pw=null;descSet(b,gdescHTML(b._n,b._i),0);});
window.addEventListener('resize',descRefit);document.addEventListener('partshown',()=>requestAnimationFrame(descRefit));
const GDESC={
4:[['4 weeks arranged in a line'],['4 weeks arranged in a square pattern'],['4 weeks arranged in a diamond pattern'],['4 weeks arranged in a triangle pattern'],['4 weeks arranged in a 3D tetrahedron pattern']],
7:[['7 days arranged in a line'],['7 days arranged in a hexagon pattern'],['7 days arranged in a Seed of Life pattern'],['7 days arranged in a pattern of 3 spokes','1 + 3 × 2'],['7 days arranged in a 3D octahedron pattern']],
13:[['13 months arranged in a line'],['13 months arranged in a diamond pattern'],['13 months arranged in a star pattern'],["13 months arranged in a Metatron's Cube pattern"],['13 months arranged in a 3D cuboctahedron pattern']],
28:[['28 days arranged in a 4 × 7 grid','4 weeks of 7 days'],['28 days arranged in a triangle pattern','7 rows'],['28 days arranged in 4 patterns of 3 spokes','4 weeks of 7 days'],['28 days arranged in 4 hexagon patterns','4 weeks of 7 days'],['28 days arranged in 4 octahedron patterns','3D · 4 weeks of 7 days']],
52:[['52 weeks arranged in a 4 × 13 grid','4 seasons of 13 weeks'],['52 weeks arranged in 4 diamond patterns','13 weeks each'],['52 weeks arranged in 4 star patterns','13 weeks each'],["52 weeks arranged in 4 Metatron's Cube patterns",'13 weeks each'],['52 weeks arranged in 4 cuboctahedron patterns','3D · 13 weeks each']],
91:[['91 days arranged in a 7 × 13 grid','13 weeks of 7 days'],['91 days arranged in a triangle pattern','13 rows'],['91 days arranged in a star pattern of 13 hexagons','13 weeks of 7 days'],['91 days arranged in a hexagon pattern','6 rings around the centre'],['91 days arranged in a Flower of Life pattern'],["91 days arranged in a Metatron's Cube pattern of 13 hexagons",'13 weeks of 7 days'],['91 days arranged in a 3D square pyramid pattern','6 layers']],
364:[['364 days arranged in a 52 × 7 grid','52 weeks of 7 days'],['364 days arranged in a 13 × 28 grid','13 months of 28 days · the 13th month split into 4 gateway weeks'],['364 days arranged in 4 triangle patterns','91 days per season'],['364 days arranged in 4 hexagon patterns','91 days per season'],['364 days arranged in 4 Flower of Life patterns','91 days per season'],["364 days arranged in 4 Metatron's Cube patterns",'each season 13 hexagons of 7 days'],["364 days arranged in a Metatron's Cube pattern of 13 months",'28 days each'],['364 days arranged in 4 square pyramid patterns','3D · 91 days per season'],['364 days arranged in 8 tetrahedron patterns','3D · each season 56 + 35 days'],['364 days arranged in a 3D tetrahedron pattern','12 layers']]};
const gdescHTML=(n,i)=>{const d=(GDESC[n]||[])[i];if(!d)return'';return `<span class="gdt">${d[0]}</span>`+(d[1]?` <span class="gdn">(${d[1]})</span>`:'');};

// ---- Part 4 boxes: each loops through its arrangements (from the line) while it is on screen,
// with play/pause and "Sound on". Each arrangement plays its chord as it settles (a chord ladder:
// 5 arrangements = A pentatonic, 7 = A major, 10 = 2 octaves of pentatonic; 03_Assets/Sounds/arr*).
const LADDERS={5:['01_A','02_E','03_Fsharpm7','04_Dadd9','05_A69'].map(n=>'arr5_'+n),
7:['01_A','02_E','03_Fsharpm','04_Bm7','05_Csharpm7','06_D6','07_Amaj13'].map(n=>'arr7_'+n),
10:['01_A','02_E','03_Fsharpm7','04_Dadd9','05_Bm11','06_AonCsharp','07_E','08_Fsharpm9','09_Dmaj9','10_A69'].map(n=>'arr10_'+n)};
const BOXES=[];
function boxPlayer(card,hdr,count,go,isD3){
const files=LADDERS[count]||[],ctl=document.createElement('span');ctl.className='gctl';
ctl.innerHTML='<button class="gpp" aria-label="Pause">❚❚</button><button class="gsn" aria-pressed="false">Sound on</button>';hdr.appendChild(ctl);
const pp=ctl.querySelector('.gpp'),sn=ctl.querySelector('.gsn'),vol=SCVolume.slider(),me={};sn.after(vol);BOXES.push(me);
let playing=!BOXRM,want=0,held=0,settled=true,visible=false,sound=false,aud=null,last=performance.now();
const setPlay=p=>{playing=p;pp.textContent=p?'❚❚':'▶';pp.setAttribute('aria-label',p?'Pause':'Play');held=0;};setPlay(playing);
const fade=a=>{if(a.paused)return;a._f=1;const st=a.volume/8;const t=setInterval(()=>{a.volume=Math.max(0,a.volume-st);if(a.volume<=0){clearInterval(t);a.pause();a._f=0;}},40);};
SCVolume.onChange(v=>{if(aud)aud.forEach(a=>{if(!a.paused&&!a._f)a.volume=.45*v;});});
const play=k=>{if(!sound||!aud||!aud[k])return;aud.forEach((a,j)=>{if(j!==k)fade(a);});const a=aud[k];a._f=0;a.volume=.45*SCVolume.get();try{a.currentTime=0;}catch(e){}const r=a.play();if(r&&r.catch)r.catch(()=>{});};
me.mute=()=>{if(!sound)return;sound=false;vol.hidden=true;sn.setAttribute('aria-pressed','false');sn.textContent='Sound on';if(aud)aud.forEach(fade);};
sn.onclick=()=>{if(sound){me.mute();return;}BOXES.forEach(b=>b!==me&&b.mute());sound=true;vol.hidden=false;sn.setAttribute('aria-pressed','true');sn.textContent='Sound off';
if(!aud)aud=files.map(f=>{const a=new Audio('/assets/sounds/'+f+'.m4a');a.preload='auto';return a;});if(settled)play(want);};
pp.onclick=()=>setPlay(!playing);
card.addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(b){want=+b.dataset.i;settled=false;held=0;}});
card.addEventListener('settle',e=>{if(e.detail!==want)return;settled=true;held=0;play(want);});
card.querySelector('canvas').addEventListener('pointerdown',()=>{held=0;});
if('IntersectionObserver' in window)new IntersectionObserver(es=>es.forEach(en=>{visible=en.isIntersecting;if(!visible&&sound&&aud)aud.forEach(fade);}),{threshold:.35}).observe(card);else visible=true;
setInterval(()=>{const now=performance.now(),dt=now-last;last=now;if(!playing||!visible||!settled)return;held+=dt;
if(held>=(isD3(want)?6500:3400)){want=(want+1)%count;settled=false;held=0;go(want);}},200);}
const POLY={
lw(wa,wb,d,da,db,e,t){const nA=wa>.02&&Math.abs(d-da)<=.03*da+.005,nB=wb>.02&&Math.abs(d-db)<=.03*db+.005,s=(x,a,b)=>Math.max(0,Math.min(1,(x-a)/(b-a)));if(nA&&nB)return wa*(1-e)+wb*e;if(nA)return wa*(1-s(t,0,.25));if(nB)return wb*s(t,.8,1);return 0;},
offPoly(V,F,dl){const c=[0,0,0];V.forEach(v=>{c[0]+=v[0];c[1]+=v[1];c[2]+=v[2];});c[0]/=V.length;c[1]/=V.length;c[2]/=V.length;
const pl=F.map(f=>{const a=V[f[0]],b=V[f[1]],d=V[f[2]];const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];const L=Math.hypot(n[0],n[1],n[2]);if(L<1e-9)return null;n=n.map(x=>x/L);if(n[0]*(a[0]-c[0])+n[1]*(a[1]-c[1])+n[2]*(a[2]-c[2])<0)n=n.map(x=>-x);return{n,d:n[0]*a[0]+n[1]*a[1]+n[2]*a[2]+dl};});
const det=m=>m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]);
return V.map((v,k)=>{const M=[[0,0,0],[0,0,0],[0,0,0]],r=[0,0,0];let cnt=0;F.forEach((f,fi)=>{const p=pl[fi];if(!p||f.indexOf(k)<0)return;cnt++;for(let i=0;i<3;i++){r[i]+=p.n[i]*p.d;for(let j=0;j<3;j++)M[i][j]+=p.n[i]*p.n[j];}});
const D=det(M),rad=()=>{const d=[v[0]-c[0],v[1]-c[1],v[2]-c[2]],L=Math.hypot(d[0],d[1],d[2])||1;return[v[0]+d[0]/L*dl,v[1]+d[1]/L*dl,v[2]+d[2]/L*dl];};
if(cnt<3||Math.abs(D)<1e-6)return rad();const col=i=>M.map((row,ri)=>row.map((x,ci)=>ci==i?r[ri]:x)),o=[det(col(0))/D,det(col(1))/D,det(col(2))/D];
return Math.hypot(o[0]-v[0],o[1]-v[1],o[2]-v[2])>3.2*dl?rad():o;});},
geo(P,pl){return POLY.offPoly(pl.c.map(i=>P[i]),pl.faces.map(f=>f.v),.48);},
off(P,pl){let c=[0,0,0];pl.ids.forEach(i=>{c[0]+=P[i][0];c[1]+=P[i][1];c[2]+=P[i][2];});c=c.map(v=>v/pl.ids.length);return pl.c.map(i=>{const p=P[i],d=[p[0]-c[0],p[1]-c[1],p[2]-c[2]],L=Math.hypot(d[0],d[1],d[2])||1;return[p[0]+d[0]/L*.62,p[1]+d[1]/L*.62,p[2]+d[2]/L*.62];});},
cen(pts,ids){let c=[0,0,0];ids.forEach(i=>{c[0]+=pts[i][0];c[1]+=pts[i][1];c[2]+=pts[i][2];});return c.map(v=>v/ids.length);},
tet(ids,c){return{ids,c,faces:[[0,1,2],[0,1,3],[0,2,3],[1,2,3]].map(v=>({v,k:'a'}))};},
octa(pts,ids,outer){const C=POLY.cen(pts,ids),rel=i=>pts[i].map((v,j)=>v-C[j]);const ax=[0,1,2].map(a=>[outer.find(i=>rel(i)[a]>.5),outer.find(i=>rel(i)[a]<-.5)]);const c=[...ax[0],...ax[1],...ax[2]];const faces=[];
[0,1].forEach(x=>[2,3].forEach(y=>[4,5].forEach(z=>faces.push({v:[x,y,z],k:'tri'}))));return{ids,c,faces};},
cubo(pts,ids,outer){const C=POLY.cen(pts,ids),rel=i=>pts[i].map((v,j)=>v-C[j]);const c=outer.slice(),R=c.map(rel),faces=[];
for(let a=0;a<3;a++)for(const s of[1,-1]){const sq=[];R.forEach((r,k)=>{if(r[a]*s>.5)sq.push(k);});const b=(a+1)%3,d=(a+2)%3;sq.sort((p,q)=>Math.atan2(R[p][d],R[p][b])-Math.atan2(R[q][d],R[q][b]));if(sq.length==4)faces.push({v:sq,k:'sq'});}
for(const sx of[1,-1])for(const sy of[1,-1])for(const sz of[1,-1]){const tri=[];R.forEach((r,k)=>{const sg=[sx,sy,sz];let ok=true,nz=0;for(let a=0;a<3;a++){if(Math.abs(r[a])>.3){nz++;if(Math.sign(r[a])!=sg[a])ok=false;}}if(ok&&nz==2)tri.push(k);});if(tri.length==3)faces.push({v:tri,k:'tri'});}
return{ids,c,faces};},
prism(pts,ids){let ymax=-1e9,ymin=1e9;ids.forEach(i=>{ymax=Math.max(ymax,pts[i][1]);ymin=Math.min(ymin,pts[i][1]);});const C=POLY.cen(pts,ids);
const ring=y=>ids.filter(i=>Math.abs(pts[i][1]-y)<1e-6&&Math.hypot(pts[i][0]-C[0],pts[i][2]-C[2])>.5).sort((a,b)=>Math.atan2(pts[a][2]-C[2],pts[a][0]-C[0])-Math.atan2(pts[b][2]-C[2],pts[b][0]-C[0]));
const T=ring(ymax),Bt=ring(ymin),c=T.concat(Bt),faces=[{v:[0,1,2,3,4,5],k:'hex'},{v:[6,7,8,9,10,11],k:'hex'}];for(let k=0;k<6;k++)faces.push({v:[k,(k+1)%6,6+(k+1)%6,6+k],k:'sq'});return{ids,c,faces};},
pyr(pts,ids){let apex=ids[0];ids.forEach(i=>{if(pts[i][1]>pts[apex][1])apex=i;});let ymin=1e9;ids.forEach(i=>ymin=Math.min(ymin,pts[i][1]));const low=ids.filter(i=>pts[i][1]<ymin+1e-6);const C=POLY.cen(pts,low);
const base=low.map(i=>[i,Math.hypot(pts[i][0]-C[0],pts[i][2]-C[2])]).sort((a,b)=>b[1]-a[1]).slice(0,4).map(x=>x[0]).sort((a,b)=>Math.atan2(pts[a][2]-C[2],pts[a][0]-C[0])-Math.atan2(pts[b][2]-C[2],pts[b][0]-C[0]));
return{ids,c:[apex].concat(base),faces:[{v:[1,2,3,4],k:'sq'},{v:[0,1,2],k:'tri'},{v:[0,2,3],k:'tri'},{v:[0,3,4],k:'tri'},{v:[0,4,1],k:'tri'}]};},
draw(ctx,polys,P,pr,al,front,col){if(al<.02)return;polys.forEach(pl=>{const S=POLY.geo(P,pl).map(pr);let cd=0;S.forEach(s=>cd+=s[2]);cd/=S.length;
pl.faces.forEach(f=>{let d=0;f.v.forEach(k=>d+=S[k][2]);d/=f.v.length;if((d>cd-1e-6)!==front)return;ctx.beginPath();f.v.forEach((k,j)=>{j?ctx.lineTo(S[k][0],S[k][1]):ctx.moveTo(S[k][0],S[k][1]);});ctx.closePath();ctx.fillStyle=`rgba(${col[f.k]||col.a},${((front?.22:.3)*al).toFixed(3)})`;ctx.fill();});
if(front){const E=new Set();pl.faces.forEach(f=>f.v.forEach((k,j)=>{const a=k,b=f.v[(j+1)%f.v.length];E.add(Math.min(a,b)+'_'+Math.max(a,b));}));ctx.setLineDash([]);ctx.lineWidth=1.4;ctx.strokeStyle=`rgba(217,225,234,${(.85*al).toFixed(3)})`;E.forEach(k=>{const [a,b]=k.split('_').map(Number);ctx.beginPath();ctx.moveTo(S[a][0],S[a][1]);ctx.lineTo(S[b][0],S[b][1]);ctx.stroke();});}});}};
const SC=['#47A5AE','#E1C156','#B16E43','#635E8D'],NM=['Spring','Summer','Autumn','Winter'],SB='#A9BCD0';
const F="Avenir,'Avenir Next','Nunito Sans',sans-serif";
const mix=(a,b,t)=>{const h=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16));const A=h(a),B=h(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('');};
const T=(x,y,t,a,c,sz,w)=>`<text x="${x}" y="${y}" text-anchor="${a||'middle'}" style="font-family:${F};font-size:${sz||12}px;font-weight:${w||400};fill:${c||'#C9CED6'}">${t}</text>`;
function bars(ph){const W=ph?343:640,x0=ph?2:4,dp=ph?.72:1.3,wg=ph?.5:1.2,mg=ph?2:4.2,lw=ph?.5:.9;
const XS=d=>x0+d*dp+Math.floor(d/7)*wg+Math.floor(d/28)*mg,xEnd=XS(363)+dp;let s='',y=ph?16:24;
s+=T(x0,y,'Solar year · 365.2422 days','start','#EDEFF3',ph?13:15,600);
const ML=[31,28,31,30,31,30,31,31,30,31,30,31],gg=(xEnd-x0-365.2422*dp)/11,st=[];let ac=0;ML.forEach(m=>{st.push(ac);ac+=m});
const XG=d=>{let mi=0;for(let i=0;i<12;i++)if(d>=st[i])mi=i;return x0+d*dp+mi*gg;};const gy=ph?36:50,gh=ph?16:26;
for(let d=0;d<365;d++)s+=`<rect x="${XG(d).toFixed(2)}" y="${gy}" width="${lw}" height="${gh}" fill="#8C96A6"/>`;
for(let d=0;d<365;d+=7)s+=`<rect x="${XG(d).toFixed(2)}" y="${gy-(ph?4:6)}" width="${lw}" height="${ph?3:5}" fill="#C9CED6"/>`;
if(ph)s+=T(x0,gy+gh+14,'Gregorian calendar','start','#AEB6C4',10)+T(x0,gy+gh+27,'12 unequal months · weeks run across them','start','#7F8899',9.5);
else s+=T(x0,gy+gh+18,'Gregorian calendar · 12 unequal months of 28–31 days · weeks run across the months','start','#AEB6C4',11);
const sy=ph?112:128,sh=ph?44:72;
for(let m=0;m<13;m++){const xa=XS(m*28),xb=XS(m*28+27)+1;s+=T(((xa+xb)/2).toFixed(1),sy-(ph?5:8),m+1,'middle','#AEB6C4',ph?8:11);}
for(let d=0;d<364;d++){const m=Math.floor(d/28),c=m<12?SC[Math.floor(m/3)]:SC[Math.floor((d%28)/7)];s+=`<rect x="${XS(d).toFixed(2)}" y="${sy}" width="${ph?.55:.95}" height="${sh}" fill="${c}"/>`;}
const xs=xEnd+(ph?5:9);s+=`<rect x="${xs.toFixed(1)}" y="${sy}" width="${ph?1:1.45}" height="${sh}" fill="#EDEFF3"/>`;
s+=`<path d="M${x0} ${sy+sh+(ph?7:10)} v${ph?4:6} H${xEnd.toFixed(1)} v-${ph?4:6}" fill="none" stroke="#C9CED6"/>`;
if(ph){s+=T(xs+1,sy+sh+14,'+1.2422','end','#EDEFF3',9)+T(x0,sy+sh+28,'Solar Cross Calendar · 364 days','start','#EDEFF3',11,600)+T(x0,sy+sh+42,'13 months × 28 days · 52 weeks × 7 days','start','#AEB6C4',10);const yb=sy+sh+60;
NM.forEach((n,i)=>{const lx=x0+(i%2)*150,ly=yb+Math.floor(i/2)*16;s+=`<rect x="${lx}" y="${ly}" width="10" height="10" rx="2" fill="${SC[i]}"/>`+T(lx+16,ly+9,n,'start','#C9CED6',10.5);});
s+=T(x0,yb+44,'Month 13 · one week per season','start','#AEB6C4',10);return `<svg viewBox="0 0 ${W} ${yb+52}" role="img" aria-label="Gregorian year with unequal months compared with the Solar Cross year of 13 equal months">${s}</svg>`;}
s+=T(xs+1,sy+sh+22,'+1.2422','middle','#EDEFF3',11)+T(((x0+xEnd)/2).toFixed(1),sy+sh+34,'Solar Cross Calendar · 364 days · 13 months × 28 days · 52 weeks × 7 days','middle','#EDEFF3',12.5,600);
const H=314;NM.forEach((n,i)=>{const lx=x0+i*104;s+=`<rect x="${lx}" y="${H-28}" width="12" height="12" rx="2" fill="${SC[i]}"/>`+T(lx+18,H-18,n,'start','#C9CED6',12);});
s+=T(x0+420,H-18,'Month 13 · one week per season','start','#AEB6C4',11);return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Gregorian year with unequal months compared with the Solar Cross year of 13 equal months">${s}</svg>`;}
function wheel(ph){const W=ph?343:640,H=ph?360:520,cx=W/2,cy=H/2,r1=ph?104:160,r2=ph?122:188,GL=ph?5:7,LL=ph?2.5:3.5,RC=r2+GL,sw=ph?1.2:1.75;
const pol=(r,a)=>[cx+r*Math.sin(a*Math.PI/180),cy-r*Math.cos(a*Math.PI/180)];let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The year as a circle with 4 gateway weeks on the equinox and solstice axes">`;
const ext=ph?18:30;s+=`<line x1="${cx}" y1="${cy-RC-ext}" x2="${cx}" y2="${cy+RC+ext}" stroke="${SB}" stroke-width="1.5"/><line x1="${cx-RC-ext}" y1="${cy}" x2="${cx+RC+ext}" y2="${cy}" stroke="${SB}" stroke-width="1.5"/>`;
s+=`<circle cx="${cx}" cy="${cy}" r="${ph?14:21}" fill="none" stroke="${SB}" stroke-width="1.5"/>`;
const wg=.6,mg=1.8,ag=3.2,U=91+9*wg+3*mg+ag,k=90/U;
for(let q=0;q<4;q++){let u=ag/2;const days=[];for(let i=0;i<7;i++)days.push([u+i+.5,'g']);u+=7+mg;
for(let m=0;m<3;m++){for(let w=0;w<4;w++){for(let i=0;i<7;i++)days.push([u+i+.5,(m==2&&w==3)?'l':'n']);u+=7;if(w<3)u+=wg;}if(m<2)u+=mg;}
days.forEach(d=>{const a=q*90+d[0]*k;let ra=r1,rb=r2,c=SC[q];if(d[1]=='g'){ra=r1-GL;rb=r2+GL;c=mix(SC[q],'#ffffff',.4);}else if(d[1]=='l'){ra=r1-LL;rb=r2+LL;c=mix(SC[q],'#000000',.3);}
const p=pol(ra,a),p2=pol(rb,a);s+=`<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}" stroke="${c}" stroke-width="${sw}"/>`;});
const pm=pol(ph?72:112,q*90+45);s+=T(pm[0].toFixed(1),(pm[1]+5).toFixed(1),NM[q],'middle',SC[q],ph?12:15,600);}
s+=`<circle cx="${cx}" cy="${cy}" r="${RC}" fill="none" stroke="${SB}" stroke-width="1.1" stroke-dasharray="${ph?'4 4':'5 5'}"/>`;
if(ph)s+=T(cx+8,cy-RC-ext+10,'13.1','start','#EDEFF3',11,600)+T(cx+RC+ext-2,cy-6,'13.2','end','#EDEFF3',11,600)+T(cx-8,cy+RC+ext-2,'13.3','end','#EDEFF3',11,600)+T(cx-RC-ext+2,cy+14,'13.4','start','#EDEFF3',11,600);
else s+=T(cx+14,cy-RC-18,'Gateway 13.1 · Spring equinox','start','#EDEFF3',13,600)+T(cx+RC+34,cy-24,'Gateway 13.2','start','#EDEFF3',13,600)+T(cx+RC+34,cy-8,'Summer','start','#AEB6C4',12)+T(cx+RC+34,cy+8,'solstice','start','#AEB6C4',12)+T(cx-14,cy+RC+30,'Gateway 13.3 · Autumn equinox','end','#EDEFF3',13,600)+T(cx-RC-34,cy+22,'Gateway 13.4','end','#EDEFF3',13,600)+T(cx-RC-34,cy+38,'Winter','end','#AEB6C4',12)+T(cx-RC-34,cy+54,'solstice','end','#AEB6C4',12);
const dt=pol(RC+(ph?4:5.5),-6);s+=`<circle cx="${dt[0].toFixed(1)}" cy="${dt[1].toFixed(1)}" r="${ph?3.5:4.5}" fill="#EDEFF3"/>`;if(!ph)s+=T((dt[0]-12).toFixed(1),(dt[1]-8).toFixed(1),'“Day Out of Time”','end','#AEB6C4',11);
return s+'</svg>';}
function table(){const P='#B16E43',Q='#47A5AE',G='#E1C156';
const big=(n,c)=>`<b class="nb" style="background:${c}">${n}</b>`,mini=(n,c)=>`<span class="mini" style="background:${c}">${n}</span>`;
const rows=[['4','seasons in a year','weeks in a month','91','7','13','days in a season','4 seasons of 91 days'],
['7','days in a week','','52','4','13','weeks in a year','52 weeks of 7 days'],
['13','months in a year','weeks in a season','28','4','7','days in a month','13 months of 28 days']];
let h='<div class="hd">Primary numbers</div><div class="hd"></div><div class="hd">Product numbers</div><div class="hd"></div><div class="hd">Total days</div>';
rows.forEach(r=>{h+=`<div class="cell">${big(r[0],P)}<span>${r[1]}${r[2]?`<small>${r[2]}</small>`:''}</span></div><div class="lk"><b>×</b></div><div class="cell">${big(r[3],Q)}<span><span class="eq">= ${mini(r[4],P)} × ${mini(r[5],P)}</span><small>${r[6]}</small></span></div><div class="lk"><b>=</b></div><div class="cell">${big('364',G)}<span><span class="eq">${mini(r[0],P)} × ${mini(r[3],Q)}</span><small>${r[7]}</small></span></div>`;});
const it=(c,b)=>`<div class="it">${c}<span>${b}</span></div>`;
const cats=`<div class="cat"><h3>Primary numbers</h3>${it(big('4',P),'seasons in a year<small>weeks in a month</small>')}${it(big('7',P),'days in a week')}${it(big('13',P),'months in a year<small>weeks in a season</small>')}</div>
<div class="cat"><h3>Product numbers</h3>${it(big('28',Q),`<span class="eq">= ${mini(4,P)} × ${mini(7,P)}</span><small>days in a month</small>`)}${it(big('52',Q),`<span class="eq">= ${mini(4,P)} × ${mini(13,P)}</span><small>weeks in a year</small>`)}${it(big('91',Q),`<span class="eq">= ${mini(7,P)} × ${mini(13,P)}</span><small>days in a season</small>`)}</div>
<div class="cat"><h3>Total days</h3>${it(big('364',G),`<span class="eq">${mini(4,P)} × ${mini(91,Q)}</span><small>4 seasons of 91 days</small>`)}${it(big('364',G),`<span class="eq">${mini(7,P)} × ${mini(52,Q)}</span><small>52 weeks of 7 days</small>`)}${it(big('364',G),`<span class="eq">${mini(13,P)} × ${mini(28,Q)}</span><small>13 months of 28 days</small>`)}</div>`;
return [h,cats];}
const tbl=table();document.getElementById('tb').innerHTML=tbl[0];document.getElementById('cat').innerHTML=tbl[1];
function metatron(){const W=640,H=600,cx=320,cy=300,d=118,r=d/2-2.5;
const pt=(a,dist)=>[cx+dist*Math.cos(a*Math.PI/180),cy-dist*Math.sin(a*Math.PI/180)];
const A=[90,150,210,270,330,30],all=[[cx,cy]].concat(A.map(a=>pt(a,d)),A.map(a=>pt(a,2*d)));
let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Primary numbers 4, 7 and 13 and product numbers 28, 52 and 91 around 364 on Metatron's Cube">`;
for(let i=0;i<13;i++)for(let j=i+1;j<13;j++)s+=`<line x1="${all[i][0].toFixed(1)}" y1="${all[i][1].toFixed(1)}" x2="${all[j][0].toFixed(1)}" y2="${all[j][1].toFixed(1)}" stroke="#C9CED6" stroke-opacity=".22" stroke-width=".8" stroke-dasharray="3 3"/>`;
all.forEach(p=>{s+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${d/2}" fill="none" stroke="#C9CED6" stroke-opacity=".55" stroke-width="1.2"/>`;});
const O=A.map(a=>pt(a,2*d)),ln=(a,b)=>`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="#D9E1EA" stroke-opacity=".85" stroke-width="1.6" stroke-linecap="round"/>`;
for(let k=0;k<6;k++)s+=ln(O[k],O[(k+1)%6]);[0,2,4].forEach(k=>s+=ln([cx,cy],O[k]));[1,3,5].forEach(k=>s+=ln(O[k],pt(A[k],d)));
const prim={4:pt(90,2*d),7:pt(210,2*d),13:pt(330,2*d)},prod={28:pt(150,d),52:pt(30,d),91:pt(270,d)};
const poly=(o,c,w)=>`<polygon points="${Object.values(o).map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
s+=poly(prim,'#E1C156',3.2)+poly(prod,'#635E8D',2.5);
[pt(90,d),pt(210,d),pt(330,d),pt(150,2*d),pt(270,2*d),pt(30,2*d)].forEach(p=>{s+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="15" fill="#151E29" stroke="#D9E1EA" stroke-opacity=".85" stroke-width="1.4"/><text x="${p[0].toFixed(1)}" y="${(p[1]+.5).toFixed(1)}" text-anchor="middle" dominant-baseline="central" style="font-family:${F};font-size:20px;fill:#D9E1EA">×</text>`;});
const node=(p,t,f,o)=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r}" fill="${f}" stroke="${o}" stroke-width="2.5"/><text x="${p[0].toFixed(1)}" y="${p[1].toFixed(1)}" text-anchor="middle" dominant-baseline="central" style="font-family:${F};font-weight:600;font-size:${t.length>2?32:38}px;fill:#000">${t}</text>`;
Object.entries(prim).forEach(([t,p])=>s+=node(p,t,'#B16E43','#603B24'));
Object.entries(prod).forEach(([t,p])=>s+=node(p,t,'#47A5AE','#265A5E'));
s+=node([cx,cy],'364','#E1C156','#A9891E');return s+'</svg>';}
document.getElementById('metatron').innerHTML=metatron();
document.getElementById('barsD').innerHTML=bars(false);
document.getElementById('barsP').innerHTML=bars(true);
document.getElementById('wheelD').innerHTML=wheel(false);
document.getElementById('wheelP').innerHTML=wheel(true);
(function(){
const C='#B16E43',CD='#603B24',DOT='#47A5AE',MOON='217,225,234';const S3=Math.sqrt(3),R2=Math.SQRT1_2;
const ang=(deg,d)=>[d*Math.cos(deg*Math.PI/180),d*Math.sin(deg*Math.PI/180),0];
const flat=a=>a.map(p=>[p[0],p[1],0]);const hexAng=[90,150,210,270,330,30];
const lineN=n=>{const o=[[0,0,0]];for(let k=1;o.length<n;k++){o.push([k,0,0]);if(o.length<n)o.push([-k,0,0]);}return o;};
const tetH=Math.sqrt(2/3),tcr=1/S3,h2=S3/2;
const NUMS=[
{n:4,sub:'weeks in a month · seasons in a year',shapes:[
{k:'Line',pts:flat([[-1.5,0],[-.5,0],[.5,0],[1.5,0]]),e:[1]},
{k:'Square',pts:flat([[.5,.5],[.5,-.5],[-.5,-.5],[-.5,.5]]),e:[1]},
{k:'Diamond',pts:flat([[0,h2],[.5,0],[0,-h2],[-.5,0]]),e:[1]},
{k:'Triangle',pts:[ang(90,1),ang(330,1),ang(210,1),[0,0,0]],e:[1,S3]},
{k:'Tetrahedron',d3:1,zoom:1.45,pts:[[0,tetH*.75,0],[tcr,-tetH*.25,0],[-tcr/2,-tetH*.25,.5],[-tcr/2,-tetH*.25,-.5]],e:[1]}]},
{n:7,sub:'days in a week',shapes:[
{k:'Line',pts:lineN(7),e:[1]},
{k:'Hexagon',pts:[[0,0,0]].concat(hexAng.map(a=>ang(a,1))),e:[1]},
{k:'Seed of Life',ol:1,pts:[[0,0,0]].concat(hexAng.map(a=>ang(a,1))),e:[1]},
{k:'3 spokes',pts:[[0,0,0]].concat([90,210,330].flatMap(a=>[ang(a,1),ang(a,2)])),e:[1]},
{k:'Octahedron',d3:1,pts:[[0,0,0],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],e:[1,Math.SQRT2]}]},
{n:13,sub:'months in a year · weeks in a season',shapes:[
{k:'Line',pts:lineN(13),e:[1]},
{k:'Diamond',pts:flat([[0,0],[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[-1,-1],[1,-1],[2,0],[0,2],[-2,0],[0,-2]]),e:[1]},
{k:'Star',pts:[[0,0,0]].concat(hexAng.map(a=>ang(a,1)),[0,60,120,180,240,300].map(a=>ang(a,S3))),e:[1]},
{k:"Metatron's Cube",pts:[[0,0,0]].concat(hexAng.map(a=>ang(a,1)),hexAng.map(a=>ang(a,2))),all:1},
{k:'Cuboctahedron',d3:1,pts:[[0,0,0]].concat([[1,1,0],[1,-1,0],[-1,1,0],[-1,-1,0],[1,0,1],[1,0,-1],[-1,0,1],[-1,0,-1],[0,1,1],[0,1,-1],[0,-1,1],[0,-1,-1]].map(v=>v.map(c=>c*R2))),e:[1]}]}];
NUMS.forEach(N=>N.shapes.forEach(sh=>{const n=sh.pts.length,m=[];for(let i=0;i<n;i++){m.push([]);for(let j=0;j<n;j++){const p=sh.pts[i],q=sh.pts[j],d=Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]);m[i].push(i<j&&(sh.all||(sh.e||[]).some(x=>Math.abs(d-x)<.04))?1:0);}}sh.E=m;}));
const style=sh=>({r:sh.ol?1:.5,fill:sh.ol?0:1,sph:sh.d3?1:0,all:sh.all?1:0});
const PCOL={a:'177,110,67',tri:'177,110,67',sq:'177,110,67'},PCOLC={a:'177,110,67',tri:'71,165,174',sq:'177,110,67'};
NUMS.forEach(N=>N.shapes.forEach(sh=>{sh.polys=[];if(!sh.d3)return;const ids=sh.pts.map((p,i)=>i);
if(sh.k=='Tetrahedron')sh.polys=[POLY.tet(ids,[0,1,2,3])];else if(sh.k=='Octahedron')sh.polys=[POLY.octa(sh.pts,ids,ids.slice(1))];else if(sh.k=='Cuboctahedron'){sh.polys=[POLY.cubo(sh.pts,ids,ids.slice(1))];sh.pcol=1;}}));
function fitOne(sh,W,H){let mx=0,my=0;sh.pts.forEach(p=>{if(sh.d3){const h=Math.hypot(p[0],p[1],p[2]);mx=Math.max(mx,h);my=Math.max(my,h);}else{mx=Math.max(mx,Math.abs(p[0]));my=Math.max(my,Math.abs(p[1]));}});const r=sh.ol?1:.5;if(sh.polys&&sh.polys.length)sh.polys.forEach(pl=>POLY.geo(sh.pts,pl).forEach(v=>{const h=Math.hypot(v[0],v[1],v[2])-r;mx=Math.max(mx,h);my=Math.max(my,h);}));return Math.min((W/2-14)/(mx+r),(H/2-14)/(my+r));}
const base=(N,W,H)=>Math.min(70,...N.shapes.filter(s=>!s.d3).map(sh=>fitOne(sh,W,H)));
const scaleFor=(N,i,W,H)=>{const b=base(N,W,H),sh=N.shapes[i];return sh.d3?Math.min(fitOne(sh,W,H)*.95,b*(sh.zoom||1.8)):b;};
function icon(sh){let m=0;sh.pts.forEach(p=>m=Math.max(m,Math.abs(p[0]),Math.abs(p[1])));const r=sh.ol?1:.5,sc=Math.min(13/(m+r),20);let s='<svg viewBox="-22 -15 44 30" aria-hidden="true">';
const pts=sh.d3?sh.pts.map(p=>[p[0]*.9+p[2]*.45,p[1]*.9+p[2]*.2,p[2]]).sort((a,b)=>a[2]-b[2]):sh.pts;
pts.forEach(p=>{s+=sh.ol?`<circle cx="${(p[0]*sc).toFixed(1)}" cy="${(-p[1]*sc).toFixed(1)}" r="${sc.toFixed(1)}" fill="none" stroke="${C}" stroke-width=".8"/>`:`<circle cx="${(p[0]*sc).toFixed(1)}" cy="${(-p[1]*sc).toFixed(1)}" r="${(sc*.46).toFixed(1)}" fill="${C}"/>`;});return s+'</svg>';}
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const host=document.getElementById('gcards');
NUMS.forEach(N=>{
const card=document.createElement('div');card.className='gcard';
card.innerHTML=`<div class="ghdr"><b class="gov">${N.n}</b><span>${N.sub}</span></div><div class="gdesc" aria-live="polite"><div class="gdi"></div></div><canvas class="gcv" aria-label="Arrangements of ${N.n} circles"></canvas><div class="ghint"></div><div class="gbts">${N.shapes.map((s,i)=>`<button data-i="${i}" class="${i==(N.start||0)?'on':''}">${icon(s)}${s.k}</button>`).join('')}</div>`;
host.appendChild(card);
const cv=card.querySelector('canvas'),ctx=cv.getContext('2d'),hint=card.querySelector('.ghint'),n=N.n,gd=card.querySelector('.gdesc');descFor(gd,N.n,N.start||0,0);
const S1=N.start||0;let FROM=S1,cur=S1,t0=0,dur=reduce?1:900,P=N.shapes[S1].pts.map(p=>p.slice()),ST=style(N.shapes[S1]),SC=0,yaw=0,pitch=0,auto=!reduce,drag=false,lx=0,ly=0,EW=N.shapes[S1].E.map(r=>r.slice()),A=null,B=null;
const target=i=>{const sh=N.shapes[i];return{pts:sh.pts,st:style(sh),sc:scaleFor(N,i,cv.clientWidth,cv.clientHeight),yaw:sh.d3?.6:0,pitch:sh.d3?.42:0,E:sh.E,d3:!!sh.d3};};
function go(i){FROM=cur;A={pts:P.map(p=>p.slice()),st:{...ST},sc:SC,yaw,pitch,E:EW.map(r=>r.slice())};B=target(i);cur=i;t0=performance.now();auto=!reduce;
card.querySelectorAll('.gbts button').forEach(b=>b.classList.toggle('on',+b.dataset.i==i));descFor(gd,N.n,i,1);hint.textContent=B.d3?'Drag to rotate':'';cv.classList.toggle('rot',B.d3);}
card.querySelector('.gbts').addEventListener('click',e=>{const b=e.target.closest('button');if(b)go(+b.dataset.i);});
boxPlayer(card,card.querySelector('.ghdr'),N.shapes.length,go,i=>!!N.shapes[i].d3);
cv.addEventListener('pointerdown',e=>{if(!N.shapes[cur].d3)return;drag=true;auto=false;lx=e.clientX;ly=e.clientY;cv.setPointerCapture(e.pointerId);});
cv.addEventListener('pointermove',e=>{if(!drag)return;yaw+=(e.clientX-lx)*.012;pitch=Math.max(-1.3,Math.min(1.3,pitch+(e.clientY-ly)*.012));lx=e.clientX;ly=e.clientY;});
cv.addEventListener('pointerup',()=>drag=false);cv.addEventListener('pointercancel',()=>drag=false);
function frame(now){const dpr=window.devicePixelRatio||1,W=cv.clientWidth,H=cv.clientHeight;
if(W<20||H<20){requestAnimationFrame(frame);return;}
if(cv.width!=Math.round(W*dpr)||cv.height!=Math.round(H*dpr)||!SC){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);if(!B)SC=scaleFor(N,cur,W,H);}
let TR=null;if(B){const t=Math.min(1,(now-t0)/dur),e=ease(t);TR={t,e,pts:B.pts,E:B.E};
P=A.pts.map((p,i)=>p.map((c,j)=>c+(B.pts[i][j]-c)*e));
ST={r:A.st.r+(B.st.r-A.st.r)*e,fill:A.st.fill+(B.st.fill-A.st.fill)*e,sph:A.st.sph+(B.st.sph-A.st.sph)*e,all:A.st.all+(B.st.all-A.st.all)*e};
EW=A.E.map((r,i)=>r.map((v,j)=>v+(B.E[i][j]-v)*e));SC=A.sc+(B.sc-A.sc)*e;yaw=A.yaw+(B.yaw-A.yaw)*e;pitch=A.pitch+(B.pitch-A.pitch)*e;if(t>=1){B=null;card.dispatchEvent(new CustomEvent('settle',{detail:cur}));}}
else if(N.shapes[cur].d3&&auto&&!drag)yaw+=.005;
ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
const PR=p=>{const x1=p[0]*cy+p[2]*sy,z1=-p[0]*sy+p[2]*cy,y2=p[1]*cp-z1*sp,z2=p[1]*sp+z1*cp;return[W/2+x1*SC,H/2-y2*SC,z2];};
const sb=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))),PAL=si=>TR?(si==cur?sb(TR.t,.8,1):si==FROM?1-sb(TR.t,0,.25):0):(si==cur?1:0),PPT=si=>TR?(si==cur?TR.pts:A.pts):P;
const polyPass=front=>[FROM,cur].filter((v,i,a)=>a.indexOf(v)==i).forEach(si=>{const sh=N.shapes[si];if(sh.polys&&sh.polys.length)POLY.draw(ctx,sh.polys,PPT(si),PR,PAL(si),front,sh.pcol?PCOLC:PCOL);});
polyPass(false);
const q=P.map(p=>{const x1=p[0]*cy+p[2]*sy,z1=-p[0]*sy+p[2]*cy,y2=p[1]*cp-z1*sp,z2=p[1]*sp+z1*cp;return{X:W/2+x1*SC,Y:H/2-y2*SC,d:z2}});
const rr=SC*ST.r*.96;
q.slice().sort((a,b)=>a.d-b.d).forEach(p=>{ctx.beginPath();ctx.arc(p.X,p.Y,rr,0,Math.PI*2);
if(ST.fill>.01){ctx.globalAlpha=ST.fill;ctx.fillStyle=C;ctx.fill();ctx.globalAlpha=1;}
if(ST.sph>.01){const g=ctx.createRadialGradient(p.X-rr*.3,p.Y-rr*.35,0,p.X,p.Y,rr*1.04);g.addColorStop(0,'rgba(255,255,255,.08)');g.addColorStop(.45,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.55)');ctx.globalAlpha=ST.sph*ST.fill;ctx.fillStyle=g;ctx.fill();ctx.globalAlpha=1;}
ctx.lineWidth=ST.fill<.5?1.6:1.3;ctx.strokeStyle=ST.fill<.5?C:(ST.sph>.5?'rgba(13,18,24,.5)':CD);ctx.stroke();});
let dmin=1e9,dmax=-1e9;q.forEach(p=>{dmin=Math.min(dmin,p.d);dmax=Math.max(dmax,p.d);});const span=dmax-dmin,s3=ST.sph;
ctx.setLineDash([4,3]);ctx.lineCap='round';
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let w=EW[i][j];if(TR){const dd=(X,a,b)=>Math.hypot(X[a][0]-X[b][0],X[a][1]-X[b][1],X[a][2]-X[b][2]),d=dd(P,i,j);w=POLY.lw(A.E[i][j],TR.E[i][j],d,dd(A.pts,i,j),dd(TR.pts,i,j),TR.e,TR.t);}if(w<.02)continue;const dn=span>.05?(((q[i].d+q[j].d)/2)-dmin)/span:1;
const a=w*((ST.all>.5?.45:.6)*(1-s3)+(.3+.6*dn)*s3),lw=(ST.all>.5?.8:1)*(1-s3)+1.6*s3;
ctx.strokeStyle=`rgba(${MOON},${Math.min(1,a).toFixed(3)})`;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(q[i].X,q[i].Y);ctx.lineTo(q[j].X,q[j].Y);ctx.stroke();}
polyPass(true);
ctx.setLineDash([]);ctx.fillStyle=DOT;q.forEach(p=>{ctx.beginPath();ctx.arc(p.X,p.Y,Math.max(2,SC*.05),0,Math.PI*2);ctx.fill();});
requestAnimationFrame(frame);}
requestAnimationFrame(frame);
});
})();
(function(){
const TE=[71,165,174],CO=[177,110,67],TEd=[38,90,94],COd=[96,59,36],MOON='217,225,234';
const mixc=(a,b,t)=>`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join(',')})`;
const S3=Math.sqrt(3),SH=S3/2,R2=Math.SQRT1_2;
const P=(a,b)=>[a+b/2,b*SH],Pv=(a,b)=>{const p=P(a,b);return[-p[1],p[0]];};
const hd=(a,b)=>Math.max(Math.abs(a),Math.abs(b),Math.abs(a+b));
const hexAB=n=>{const o=[];for(let a=-n;a<=n;a++)for(let b=-n;b<=n;b++)if(hd(a,b)<=n)o.push([a,b]);return o;};
const triAB=k=>{const o=[];for(let b=0;b<k;b++)for(let a=0;a<k-b;a++)o.push([a,b]);return o;};
const ctr=pts=>{let x=0,y=0;pts.forEach(p=>{x+=p[0];y+=p[1]});x/=pts.length;y/=pts.length;return pts.map(p=>[p[0]-x,p[1]-y,p[2]||0]);};
function gridS(r,c){const pts=[],acc=[];for(let i=0;i<r;i++)for(let j=0;j<c;j++){pts.push([j-(c-1)/2,(r-1)/2-i,0]);acc.push(i%2);}return{pts,acc};}
function tri28(){const ab=triAB(7);return{pts:ctr(ab.map(p=>P(p[0],p[1]))),acc:ab.map(p=>hd(p[0]-2,p[1]-2)<=1?1:0)};}
function tri91(){const ab=triAB(13);return{pts:ctr(ab.map(p=>P(p[0],p[1]))),acc:ab.map(p=>(p[0]>=2&&p[1]>=2&&p[0]+p[1]<=10)?1:0)};}
function hex91(){const ab=hexAB(5);return{pts:ab.map(p=>{const v=Pv(p[0],p[1]);return[v[0],v[1],0];}),acc:ab.map(p=>hd(p[0],p[1])<=2?1:0)};}
const H1=[[0,0],[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]],TIPS=[[1,1],[2,-1],[1,-2],[-1,-1],[-2,1],[-1,2]];
const Q4=[[-1,1],[1,1],[1,-1],[-1,-1]],SQ=[[0,1],[1,2],[2,3],[3,0]];
function quadS(unit,d,ci){const pts=[],acc=[],L=unit.pts.length;Q4.forEach(q=>unit.pts.forEach((p,i)=>{pts.push([p[0]+q[0]*d/2,p[1]+q[1]*d/2,0]);acc.push(unit.acc[i]);}));return{pts,acc,xe:SQ.map(s=>[s[0]*L+ci,s[1]*L+ci])};}
const hex7={pts:H1.map(p=>Pv(p[0],p[1])),acc:H1.map((p,i)=>i==0?1:0)};
// 3 spokes: 1 centre + 3 spokes of 2 (up, lower left, lower right), copper centre
const spoke7={pts:[[0,0]].concat([90,210,330].flatMap(a=>[1,2].map(k=>[k*Math.cos(a*Math.PI/180),k*Math.sin(a*Math.PI/180)]))),acc:[1,0,0,0,0,0,0]};
const star13={pts:H1.concat(TIPS).map(p=>Pv(p[0],p[1])),acc:H1.concat(TIPS).map((p,i)=>i==0?1:0)};
const met13={pts:[[0,0]].concat(H1.slice(1),H1.slice(1).map(d=>[2*d[0],2*d[1]])).map(p=>Pv(p[0],p[1])),acc:Array.from({length:13},(_,i)=>i==0?1:0)};
const dia13=(()=>{const pts=[],acc=[];for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)if(Math.abs(x)+Math.abs(y)<=2){pts.push([x,y]);acc.push(Math.abs(x)<=1&&Math.abs(y)<=1?1:0);}return{pts,acc};})();
function diaS(){const pts=[],acc=[];[[.5,2.5],[2.5,-.5],[-.5,-2.5],[-2.5,.5]].forEach(o=>dia13.pts.forEach((p,i)=>{pts.push([p[0]+o[0],p[1]+o[1],0]);acc.push(dia13.acc[i]);}));return{pts,acc};}
const CUB=[[0,0,0]].concat([[1,1,0],[1,-1,0],[-1,1,0],[-1,-1,0],[1,0,1],[1,0,-1],[-1,0,1],[-1,0,-1],[0,1,1],[0,1,-1],[0,-1,1],[0,-1,-1]].map(v=>v.map(c=>c*R2)));
function cuboS(){const pts=[],acc=[];Q4.forEach(o=>CUB.forEach((p,i)=>{pts.push([p[0]+o[0]*1.6,p[1],p[2]-o[1]*1.6]);acc.push(i==0?1:0);}));return{pts,acc,xe:SQ.map(s=>[s[0]*13,s[1]*13])};}
function octS(){const O=[[0,0,0],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],pts=[],acc=[];Q4.forEach(o=>O.forEach((p,i)=>{pts.push([p[0]+o[0]*2.2,p[1],p[2]-o[1]*2.2]);acc.push(i==0?1:0);}));return{pts,acc,xe:SQ.map(s=>[s[0]*7,s[1]*7])};}
function prismS(){const pts=[],acc=[];[1.5,.5,-.5,-1.5].forEach((y,L)=>H1.forEach(h=>{const p=Pv(h[0],h[1]);pts.push([p[0],y,p[1]]);acc.push(L%2);}));return{pts,acc};}
function pyrS(){const pts=[],acc=[];for(let L=0;L<6;L++)for(let i=0;i<=L;i++)for(let j=0;j<=L;j++){pts.push([i-L/2,(2.5-L)*R2,j-L/2]);acc.push(L%2);}return{pts,acc};}
function sohS(){const sup=(u,v)=>[2*u-v,u+3*v],raw=[],acc=[];H1.concat(TIPS).forEach(c=>{const s=sup(c[0],c[1]);H1.forEach((h,i)=>{raw.push(Pv(s[0]+h[0],s[1]+h[1]));acc.push(i==0?1:0);});});return{pts:ctr(raw),acc};}
function flowerS(){const pts=hexAB(5).map(p=>Pv(p[0],p[1]));return{pts:pts.map(p=>[p[0],p[1],0]),acc:pts.map(p=>Math.round(p[1]*2)%2!==0?1:0)};}
function metHexS(){const D=3.2,dirs=[90,150,210,270,330,30].map(a=>[Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180)]),pos=[[0,0]].concat(dirs.map(d=>[D*d[0],D*d[1]]),dirs.map(d=>[2*D*d[0],2*D*d[1]]));
const pts=[],acc=[],cen=[],xe=[];pos.forEach(p=>{cen.push(pts.length);H1.forEach((h,i)=>{const v=Pv(h[0],h[1]);pts.push([p[0]+v[0],p[1]+v[1],0]);acc.push(i==0?1:0);});});
for(let i=0;i<13;i++)for(let j=i+1;j<13;j++)xe.push([cen[i],cen[j],1.5]);return{pts,acc,xe,metC:pos,metR:D/2,own:1};}
const NUMS=[
{n:28,sub:'4 × 7 · days in a month',start:0,shapes:[{k:'4 × 7 grid',...gridS(4,7)},{k:'Triangle',...tri28()},{k:'4 × 3 spokes',own:1,...quadS(spoke7,4.8,0)},{k:'4 hexagons',...quadS(hex7,3.4,0)},{k:'4 octahedra',d3:1,...octS()}]},
{n:52,sub:'4 × 13 · weeks in a year',start:0,shapes:[{k:'4 × 13 grid',...gridS(4,13)},{k:'4 diamonds',...diaS()},{k:'4 stars',...quadS(star13,4.8,0)},{k:"4 Metatron's Cubes",grp:1,...quadS(met13,5.4,0)},{k:'4 cuboctahedra',d3:1,...cuboS()}]},
{n:91,sub:'7 × 13 · days in a season',start:0,shapes:[{k:'7 × 13 grid',...gridS(7,13)},{k:'Triangle',...tri91()},{k:'Star of hexagons',...sohS()},{k:'Hexagon',...hex91()},{k:'Flower of Life',ol:1,...flowerS()},{k:'Metatron of 13 hexagons',...metHexS()},{k:'Square pyramid',d3:1,zoom:2.7,...pyrS()}]}];
NUMS.forEach(N=>N.shapes.forEach(sh=>{sh.pts=sh.pts.map(p=>[p[0],p[1],p[2]||0]);const g0=sh.grp?sh.pts.map((p,i)=>Math.floor(i/13)):null;
const idx=sh.pts.map((p,i)=>i).sort((a,b)=>(Math.round(sh.pts[b][1]*100)-Math.round(sh.pts[a][1]*100))||(sh.pts[a][0]-sh.pts[b][0])||(sh.pts[a][2]-sh.pts[b][2]));
const inv=[];idx.forEach((o,k)=>inv[o]=k);sh.pts=idx.map(i=>sh.pts[i]);sh.acc=idx.map(i=>sh.acc[i]);const g=g0?idx.map(i=>g0[i]):null;
const n=sh.pts.length,m=[];for(let i=0;i<n;i++){m.push(new Float32Array(n));for(let j=i+1;j<n;j++){const p=sh.pts[i],q=sh.pts[j];m[i][j]=g?(g[i]==g[j]?1:0):(Math.abs(Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])-1)<.04?1:0);}}
(sh.xe||[]).forEach(e=>{let a=inv[e[0]],b=inv[e[1]];if(a>b)[a,b]=[b,a];m[a][b]=e[2]||2;});sh.E=m;
sh.polys=[];if(sh.d3){const ids=sh.pts.map((p,i)=>i);
if(sh.k=='4 octahedra'){sh.ocol=1;[[-2.2,-2.2],[2.2,-2.2],[2.2,2.2],[-2.2,2.2]].forEach(cc=>{const g=ids.filter(i=>Math.hypot(sh.pts[i][0]-cc[0],sh.pts[i][2]-cc[1])<1.3);let ci=g[0],bd=1e9;g.forEach(i=>{const d=Math.hypot(sh.pts[i][0]-cc[0],sh.pts[i][1],sh.pts[i][2]-cc[1]);if(d<bd){bd=d;ci=i;}});sh.polys.push(POLY.octa(sh.pts,g,g.filter(i=>i!=ci)));});}
else if(sh.k=='Square pyramid')sh.polys=[POLY.pyr(sh.pts,ids)];
else if(sh.k=='4 cuboctahedra'){[[-1.6,-1.6],[1.6,-1.6],[1.6,1.6],[-1.6,1.6]].forEach(cc=>{const g=ids.filter(i=>Math.hypot(sh.pts[i][0]-cc[0],sh.pts[i][2]-cc[1])<1.5);let ci=g[0],bd=1e9;g.forEach(i=>{const d=Math.hypot(sh.pts[i][0]-cc[0],sh.pts[i][1],sh.pts[i][2]-cc[1]);if(d<bd){bd=d;ci=i;}});sh.polys.push(POLY.cubo(sh.pts,g,g.filter(i=>i!=ci)));});}}}));
const style=sh=>({r:sh.ol?1:.5,fill:sh.ol?0:1,sph:sh.d3?1:0,all:sh.grp?1:0});
const QCOL={a:'71,165,174',tri:'71,165,174',sq:'177,110,67',hex:'71,165,174'},QCOLO={a:'177,110,67',tri:'177,110,67'};
function fitOne(sh,W,H){let mx=0,my=0;sh.pts.forEach(p=>{if(sh.d3){const h=Math.hypot(p[0],p[1],p[2]);mx=Math.max(mx,h);my=Math.max(my,h);}else{mx=Math.max(mx,Math.abs(p[0]));my=Math.max(my,Math.abs(p[1]));}});const r=sh.ol?1:.5;if(sh.polys&&sh.polys.length)sh.polys.forEach(pl=>POLY.geo(sh.pts,pl).forEach(v=>{const h=Math.hypot(v[0],v[1],v[2])-r;mx=Math.max(mx,h);my=Math.max(my,h);}));return Math.min((W/2-12)/(mx+r),(H/2-12)/(my+r));}
const base=(N,W,H)=>Math.min(60,...N.shapes.filter(s=>!s.d3&&!s.own).map(sh=>fitOne(sh,W,H)));
const scaleFor=(N,i,W,H)=>{const b=base(N,W,H),sh=N.shapes[i];return sh.d3?Math.min(fitOne(sh,W,H)*.95,b*(sh.zoom||1.8)):(sh.own?Math.min(b,fitOne(sh,W,H)):b);};
function icon(sh){const order=sh.pts.map((p,i)=>i);let pts=sh.pts;if(sh.d3){pts=sh.pts.map(p=>[p[0]*.85+p[2]*.45,p[1]*.9+p[2]*.25,p[2]]);order.sort((a,b)=>pts[a][2]-pts[b][2]);}
let mx=0,my=0;pts.forEach(p=>{mx=Math.max(mx,Math.abs(p[0]));my=Math.max(my,Math.abs(p[1]));});const r=sh.ol?1:.5,sc=Math.min(20/(mx+r),13/(my+r));let s='<svg viewBox="-22 -15 44 30" aria-hidden="true">';
order.forEach(i=>{const p=pts[i],c=mixc(TE,CO,sh.acc[i]);s+=sh.ol?`<circle cx="${(p[0]*sc).toFixed(1)}" cy="${(-p[1]*sc).toFixed(1)}" r="${sc.toFixed(1)}" fill="none" stroke="${c}" stroke-width=".5"/>`:`<circle cx="${(p[0]*sc).toFixed(1)}" cy="${(-p[1]*sc).toFixed(1)}" r="${(sc*.46).toFixed(2)}" fill="${c}"/>`;});return s+'</svg>';}
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const host=document.getElementById('gcards2');
NUMS.forEach(N=>{const start=N.start;
const card=document.createElement('div');card.className='gcard prod';
card.innerHTML=`<div class="ghdr"><b class="gov">${N.n}</b><span>${N.sub}</span></div><div class="gdesc" aria-live="polite"><div class="gdi"></div></div><canvas class="gcv" aria-label="Arrangements of ${N.n} circles"></canvas><div class="ghint"></div><div class="gbts">${N.shapes.map((s,i)=>`<button data-i="${i}" class="${i==start?'on':''}">${icon(s)}${s.k}</button>`).join('')}</div>`;
host.appendChild(card);
const cv=card.querySelector('canvas'),ctx=cv.getContext('2d'),hint=card.querySelector('.ghint'),n=N.n,gd=card.querySelector('.gdesc');descFor(gd,N.n,start,0);
let FROM=start,cur=start,t0=0,dur=reduce?1:1100,P0=N.shapes[start].pts.map(p=>p.slice()),AC=Float32Array.from(N.shapes[start].acc),ST=style(N.shapes[start]),SC=0,yaw=0,pitch=0,auto=!reduce,drag=false,lx=0,ly=0,EW=N.shapes[start].E.map(r=>Float32Array.from(r)),A=null,B=null;
const target=i=>{const sh=N.shapes[i];return{pts:sh.pts,acc:sh.acc,st:style(sh),sc:scaleFor(N,i,cv.clientWidth,cv.clientHeight),yaw:sh.d3?.6:0,pitch:sh.d3?.42:0,E:sh.E,d3:!!sh.d3};};
function go(i){FROM=cur;A={pts:P0.map(p=>p.slice()),acc:Float32Array.from(AC),st:{...ST},sc:SC,yaw,pitch,E:EW.map(r=>Float32Array.from(r))};B=target(i);cur=i;t0=performance.now();auto=!reduce;
card.querySelectorAll('.gbts button').forEach(b=>b.classList.toggle('on',+b.dataset.i==i));descFor(gd,N.n,i,1);hint.textContent=B.d3?'Drag to rotate':'';cv.classList.toggle('rot',B.d3);}
card.querySelector('.gbts').addEventListener('click',e=>{const b=e.target.closest('button');if(b)go(+b.dataset.i);});
boxPlayer(card,card.querySelector('.ghdr'),N.shapes.length,go,i=>!!N.shapes[i].d3);
cv.addEventListener('pointerdown',e=>{if(!N.shapes[cur].d3)return;drag=true;auto=false;lx=e.clientX;ly=e.clientY;cv.setPointerCapture(e.pointerId);});
cv.addEventListener('pointermove',e=>{if(!drag)return;yaw+=(e.clientX-lx)*.012;pitch=Math.max(-1.3,Math.min(1.3,pitch+(e.clientY-ly)*.012));lx=e.clientX;ly=e.clientY;});
cv.addEventListener('pointerup',()=>drag=false);cv.addEventListener('pointercancel',()=>drag=false);
function frame(now){const dpr=window.devicePixelRatio||1,W=cv.clientWidth,H=cv.clientHeight;
if(W<20||H<20){requestAnimationFrame(frame);return;}
if(cv.width!=Math.round(W*dpr)||cv.height!=Math.round(H*dpr)||!SC){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);if(!B)SC=scaleFor(N,cur,W,H);}
let TR=null;if(B){const t=Math.min(1,(now-t0)/dur),e=ease(t);TR={t,e,pts:B.pts,E:B.E};
P0=A.pts.map((p,i)=>p.map((c,j)=>c+(B.pts[i][j]-c)*e));for(let i=0;i<n;i++)AC[i]=A.acc[i]+(B.acc[i]-A.acc[i])*e;
ST={r:A.st.r+(B.st.r-A.st.r)*e,fill:A.st.fill+(B.st.fill-A.st.fill)*e,sph:A.st.sph+(B.st.sph-A.st.sph)*e,all:A.st.all+(B.st.all-A.st.all)*e};
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)EW[i][j]=A.E[i][j]+(B.E[i][j]-A.E[i][j])*e;
SC=A.sc+(B.sc-A.sc)*e;yaw=A.yaw+(B.yaw-A.yaw)*e;pitch=A.pitch+(B.pitch-A.pitch)*e;if(t>=1){B=null;card.dispatchEvent(new CustomEvent('settle',{detail:cur}));}}
else if(N.shapes[cur].d3&&auto&&!drag)yaw+=.005;
ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
const PR=p=>{const x1=p[0]*cy+p[2]*sy,z1=-p[0]*sy+p[2]*cy,y2=p[1]*cp-z1*sp,z2=p[1]*sp+z1*cp;return[W/2+x1*SC,H/2-y2*SC,z2];};
const sb=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))),pe=TR?TR.e:1,PAL=si=>TR?(si==cur?pe:si==FROM?1-pe:0):(si==cur?1:0),PAL2=si=>TR?(si==cur?sb(TR.t,.8,1):si==FROM?1-sb(TR.t,0,.25):0):(si==cur?1:0),PPT=si=>TR?(si==cur?TR.pts:A.pts):P0,LIVE=[FROM,cur].filter((v,i,a)=>a.indexOf(v)==i);
LIVE.forEach(si=>{const sh=N.shapes[si];if(!sh.metC)return;const al=PAL(si);if(al<.01)return;ctx.strokeStyle=`rgba(${MOON},${(.55*al).toFixed(3)})`;ctx.lineWidth=1.2;ctx.setLineDash([]);sh.metC.forEach(c=>{const s=PR([c[0],c[1],0]);ctx.beginPath();ctx.arc(s[0],s[1],sh.metR*SC,0,Math.PI*2);ctx.stroke();});});
const polyPass=front=>LIVE.forEach(si=>{const sh=N.shapes[si];if(sh.polys&&sh.polys.length)POLY.draw(ctx,sh.polys,PPT(si),PR,PAL2(si),front,sh.ocol?QCOLO:QCOL);});
polyPass(false);
const q=P0.map((p,i)=>{const x1=p[0]*cy+p[2]*sy,z1=-p[0]*sy+p[2]*cy,y2=p[1]*cp-z1*sp,z2=p[1]*sp+z1*cp;return{X:W/2+x1*SC,Y:H/2-y2*SC,d:z2,a:AC[i]}});
const rr=SC*ST.r*.96;
q.slice().sort((a,b)=>a.d-b.d).forEach(p=>{const col=mixc(TE,CO,p.a);ctx.beginPath();ctx.arc(p.X,p.Y,rr,0,Math.PI*2);
if(ST.fill>.01){ctx.globalAlpha=ST.fill;ctx.fillStyle=col;ctx.fill();ctx.globalAlpha=1;}
if(ST.sph>.01){const g=ctx.createRadialGradient(p.X-rr*.3,p.Y-rr*.35,0,p.X,p.Y,rr*1.04);g.addColorStop(0,'rgba(255,255,255,.08)');g.addColorStop(.45,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.55)');ctx.globalAlpha=ST.sph*ST.fill;ctx.fillStyle=g;ctx.fill();ctx.globalAlpha=1;}
ctx.lineWidth=ST.fill<.5?1.2:1;ctx.strokeStyle=ST.fill<.5?col:(ST.sph>.5?'rgba(13,18,24,.5)':mixc(TEd,COd,p.a));ctx.stroke();});
let dmin=1e9,dmax=-1e9;q.forEach(p=>{dmin=Math.min(dmin,p.d);dmax=Math.max(dmax,p.d);});const span=dmax-dmin,s3=ST.sph;
ctx.lineCap='round';
if(TR){const spx=(X,E,al)=>{if(al<.02)return;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const w=E[i][j];if(w<=1.2)continue;const a=PR(X[i]),b=PR(X[j]);if(w>1.7){ctx.strokeStyle=`rgba(${MOON},${(.85*al).toFixed(3)})`;ctx.lineWidth=1.6;ctx.setLineDash([6,4]);}else{ctx.strokeStyle=`rgba(${MOON},${(.42*al).toFixed(3)})`;ctx.lineWidth=.8;ctx.setLineDash([]);}ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();}};spx(A.pts,A.E,1-sb(TR.t,0,.25));spx(TR.pts,TR.E,sb(TR.t,.8,1));}
const dd=(X,a,b)=>Math.hypot(X[a][0]-X[b][0],X[a][1]-X[b][1],X[a][2]-X[b][2]);
for(let i=0;i<n;i++){const row=EW[i];for(let j=i+1;j<n;j++){let w=row[j];if(TR){const wa=A.E[i][j],wb=TR.E[i][j];if(wa>1.2||wb>1.2||(wa<.02&&wb<.02))continue;const d=dd(P0,i,j);w=POLY.lw(wa,wb,d,dd(A.pts,i,j),dd(TR.pts,i,j),TR.e,TR.t);}if(w<.02)continue;let a,lw;
if(w>1.7){a=.85*Math.min(1,w/2);lw=1.6+.4*s3;ctx.setLineDash([6,4]);}else if(w>1.2){a=.42;lw=.8;ctx.setLineDash([]);}
else{const dn=span>.05?(((q[i].d+q[j].d)/2)-dmin)/span:1;a=w*((ST.all>.5?.4:.55)*(1-s3)+(.25+.6*dn)*s3);lw=(ST.all>.5?.6:.8)*(1-s3)+1.3*s3;ctx.setLineDash([3,3]);}
ctx.strokeStyle=`rgba(${MOON},${Math.min(1,a).toFixed(3)})`;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(q[i].X,q[i].Y);ctx.lineTo(q[j].X,q[j].Y);ctx.stroke();}}
polyPass(true);
ctx.setLineDash([]);q.forEach(p=>{ctx.fillStyle=mixc(CO,TE,p.a);ctx.beginPath();ctx.arc(p.X,p.Y,Math.max(1.5,SC*.05),0,Math.PI*2);ctx.fill();});
requestAnimationFrame(frame);}
requestAnimationFrame(frame);});
})();
(function(){
const SC4=[[71,165,174],[225,193,86],[177,110,67],[99,94,141]],DK4=[[38,90,94],[169,137,30],[96,59,36],[51,49,73]],OPP=[2,3,0,1],MOON='217,225,234',XB='169,188,208';
const darker=c=>c.map(v=>v*.55+18*.45);
const rgb=c=>`rgb(${c.map(v=>Math.round(v)).join(',')})`;
const S3=Math.sqrt(3),SH=S3/2,R2=Math.SQRT1_2,R23=Math.sqrt(2/3),D2R=Math.PI/180;
const P=(a,b)=>[a+b/2,b*SH],Pv=(a,b)=>{const p=P(a,b);return[-p[1],p[0]];};
const hd=(a,b)=>Math.max(Math.abs(a),Math.abs(b),Math.abs(a+b));
const hexAB=n=>{const o=[];for(let a=-n;a<=n;a++)for(let b=-n;b<=n;b++)if(hd(a,b)<=n)o.push([a,b]);return o;};
const triAB=k=>{const o=[];for(let b=0;b<k;b++)for(let a=0;a<k-b;a++)o.push([a,b]);return o;};
const rot=(pts,deg)=>{const t=deg*D2R,c=Math.cos(t),s=Math.sin(t);return pts.map(p=>[p[0]*c-p[1]*s,p[0]*s+p[1]*c]);};
const QS=[[-1,1,3],[1,1,0],[1,-1,1],[-1,-1,2]],SQ=[[0,1],[1,2],[2,3],[3,0]];
function grid1328(){const pts=[],se=[];for(let i=0;i<13;i++)for(let j=0;j<28;j++){pts.push([j-13.5,6-i,0]);se.push(i<12?Math.floor(i/3):Math.floor(j/7));}return{pts,se,g:1};}
function grid527(){const pts=[],se=[];for(let i=0;i<7;i++)for(let j=0;j<52;j++){pts.push([j-25.5,3-i,0]);se.push(Math.floor(j/13));}return{pts,se,g:1};}
function radTri(){const ab=triAB(13),raw=ab.map(p=>P(p[0],p[1]-12)),ci=ab.findIndex(p=>p[0]==4&&p[1]==4);const pts=[],se=[];
[[45,0],[315,1],[225,2],[135,3]].forEach(([q,s])=>{const r=rot(raw,q+90),ax=R2*Math.cos(q*D2R),ay=R2*Math.sin(q*D2R);r.forEach(p=>{pts.push([p[0]+ax,p[1]+ay,0]);se.push(s);});});
const order=[3,0,1,2];let R=0;pts.forEach(p=>R=Math.max(R,Math.hypot(p[0],p[1])));return{pts,se,g:1,xe:SQ.map(s=>[order[s[0]]*91+ci,order[s[1]]*91+ci,2]),crossR:R+.5};}
const TRI=radTri(),RC=TRI.crossR;
function quadHex(ol){const ab=hexAB(5),h=ab.map(p=>Pv(p[0],p[1])),ci=ab.findIndex(p=>p[0]==0&&p[1]==0),r=ol?1:.5;let mx=0,my=0;h.forEach(p=>{mx=Math.max(mx,p[0]);my=Math.max(my,p[1]);});const ox=Math.max(mx,my)+r,oy=ox;
const pts=[],se=[];QS.forEach(([qx,qy,s])=>h.forEach(p=>{pts.push([p[0]+qx*ox,p[1]+qy*oy,0]);se.push(s);}));let R=0;pts.forEach(p=>R=Math.max(R,Math.hypot(p[0],p[1])+r));const g=RC/R;
return{pts:pts.map(p=>[p[0]*g,p[1]*g,0]),se,g,xe:SQ.map(s=>[s[0]*91+ci,s[1]*91+ci,2]),crossR:RC};}
function metMonths(){const D=8.4,ab=triAB(7),cIdx=ab.findIndex(p=>p[0]==2&&p[1]==2),cx=P(2,2),t0=ab.map(p=>{const q=P(p[0],p[1]);return[q[0]-cx[0],q[1]-cx[1]];});
const gw=ab.map(p=>{if(hd(p[0]-2,p[1]-2)<=1)return 3;const ties={'3,0':1,'3,3':0,'0,3':2},k=p.join(',');if(ties[k]!==undefined)return ties[k];const C=[[0,0,2],[6,0,1],[0,6,0]];let best=0,bd=1e9;C.forEach(c=>{const A=P(p[0],p[1]),B=P(c[0],c[1]),d=Math.hypot(A[0]-B[0],A[1]-B[1]);if(d<bd){bd=d;best=c[2];}});return best;});
const ring=[[90,2,0],[150,1,0],[210,0,0],[270,0,0],[330,3,0],[30,2,0],[90,1,1],[150,3,1],[210,2,1],[270,3,1],[330,1,1],[30,0,1]];
const pts=[],se=[],cen=[cIdx],circ=[[0,0]];t0.forEach((p,i)=>{pts.push([p[0],p[1],0]);se.push(gw[i]);});
ring.forEach(([a,s,o],k)=>{const d=o?2*D:D,px=d*Math.cos(a*D2R),py=d*Math.sin(a*D2R);circ.push([px,py]);rot(t0,a+90).forEach(p=>{pts.push([p[0]+px,p[1]+py,0]);se.push(s);});cen.push((k+1)*28+cIdx);});
const g=RC/(2.5*D),xe=[];for(let i=0;i<13;i++)for(let j=i+1;j<13;j++)xe.push([cen[i],cen[j],1.5]);
return{pts:pts.map(p=>[p[0]*g,p[1]*g,0]),se,g,xe,crossR:RC,metC:circ.map(c=>[c[0]*g,c[1]*g]),metR:D/2*g,metW:1.8};}

function metSeasons(){const D=3.2,h7=hexAB(1).map(p=>Pv(p[0],p[1])),ci7=hexAB(1).findIndex(p=>p[0]==0&&p[1]==0);
const pos=[[0,0]].concat([90,150,210,270,330,30].map(a=>[D*Math.cos(a*D2R),D*Math.sin(a*D2R)]),[90,150,210,270,330,30].map(a=>[2*D*Math.cos(a*D2R),2*D*Math.sin(a*D2R)]));
const oy=2*D+D/2,ox=oy;const pts=[],se=[],xe=[],circ=[];let k=0;
const mids=[];QS.forEach(([qx,qy,s])=>{const cx=qx*ox,cy=qy*oy,base=k,cen=[];pos.forEach(p=>{const px=cx+p[0],py=cy+p[1];circ.push([px,py]);cen.push(k+ci7);h7.forEach(h=>{pts.push([px+h[0],py+h[1],0]);se.push(s);k++;});});
mids.push(cen[0]);for(let i=0;i<13;i++)for(let j=i+1;j<13;j++)xe.push([cen[i],cen[j],1.5]);});SQ.forEach(q=>xe.push([mids[q[0]],mids[q[1]],2]));
let R=0;circ.forEach(c=>R=Math.max(R,Math.hypot(c[0],c[1])+D/2));const g=RC/R;
return{pts:pts.map(p=>[p[0]*g,p[1]*g,0]),se,g,xe,crossR:RC,metC:circ.map(c=>[c[0]*g,c[1]*g]),metR:D/2*g*.98,metW:1.1};}
const GY=-2.5*R2,RG=13;
function quadPyr(){const pts=[],se=[],o=3;QS.forEach(([qx,qy,s])=>{for(let L=0;L<6;L++)for(let i=0;i<=L;i++)for(let j=0;j<=L;j++){pts.push([i-L/2+qx*o,(2.5-L)*R2,j-L/2-qy*o]);se.push(s);}});return{pts,se,g:1,ground:1};}
function tetLocal(k){const o=[];for(let L=0;L<k;L++)for(let b=0;b<=L;b++)for(let a=0;a<=L-b;a++)o.push([a+b/2-L/2,(k-1-L)*R23,b*SH-L*SH/3]);return o;}
const T56=tetLocal(6),T35=tetLocal(5);
const rotY=(p,t)=>[p[0]*Math.cos(t)+p[2]*Math.sin(t),p[1],-p[0]*Math.sin(t)+p[2]*Math.cos(t)];
function eightTet(){const pts=[],se=[],key=[],rth=[],roff=[],li=[],part=[];const qd=[[1,-1,0],[1,1,1],[-1,1,2],[-1,-1,3]];
qd.forEach(([qx,qz,s])=>{const ux=qx*R2,uz=qz*R2,th=Math.atan2(-ux,-uz),rb=4.4,rs=10.4;
T56.forEach((p,i)=>{const r=rotY(p,th),o=[ux*rb,GY,uz*rb];pts.push([r[0]+o[0],r[1]+o[1],r[2]+o[2]]);se.push(s);key.push(s*1e6+i);part.push(0);rth.push(th);roff.push(o);li.push(i);});
T35.forEach((p,i)=>{const r=rotY(p,th);pts.push([r[0]+ux*rs,r[1]+GY,r[2]+uz*rs]);se.push(s);key.push(s*1e6+5e5+i);part.push(1);rth.push(0);roff.push([0,0,0]);li.push(-1);});});
return{pts,se,key,rth,roff,li,part,g:1,ground:1};}
const VT=[[0,11*R23+GY,0],[-5.5,GY,-11*SH/3],[5.5,GY,-11*SH/3],[0,GY,22*SH/3]];
function bigTet(){const raw=[];for(let L=0;L<12;L++)for(let b=0;b<=L;b++)for(let a=0;a<=L-b;a++)raw.push({L,a,b,p:[a+b/2-L/2,(11-L)*R23+GY,b*SH-L*SH/3]});
const loc6=[];for(let L=0;L<6;L++)for(let b=0;b<=L;b++)for(let a=0;a<=L-b;a++)loc6.push(L+'_'+a+'_'+b);
const SEQ=[0,3,1,2];const pts=[],se=[],key=[],dark=[],rth=[],roff=[],li=[],part=[],core=[];
raw.forEach(r=>{const w=[11-r.L,r.L-r.a-r.b,r.a,r.b];let c=-1,lk=null;
if(w[0]>=6){c=0;lk=r.L+'_'+r.a+'_'+r.b;}else if(w[2]>=6){c=2;lk=(r.L-6)+'_'+(r.a-6)+'_'+r.b;}else if(w[3]>=6){c=3;lk=(r.L-6)+'_'+r.a+'_'+(r.b-6);}else if(w[1]>=6){c=1;lk=(r.L-6)+'_'+r.a+'_'+r.b;}
if(c>=0){const s=SEQ[c],l=loc6.indexOf(lk);pts.push(r.p);se.push(s);key.push(s*1e6+l);part.push(0);dark.push(0);rth.push(0);roff.push([r.p[0]-T56[l][0],r.p[1]-T56[l][1],r.p[2]-T56[l][2]]);li.push(l);}else core.push({r,w});});
const cap=[35,35,35,35];core.map(o=>{const s=[...o.w].sort((a,b)=>b-a);return{...o,m:s[0]-s[1]};}).sort((a,b)=>b.m-a.m).forEach(o=>{const order=[0,1,2,3].sort((a,b)=>o.w[b]-o.w[a]);for(const c of order){if(cap[c]>0){cap[c]--;o.c=c;break;}}
const s=SEQ[o.c];pts.push(o.r.p);se.push(s);key.push(s*1e6+5e5+Math.round((20-o.r.p[1])*100)*100+(o.r.p[0]+20));part.push(1);dark.push(1);rth.push(0);roff.push([0,0,0]);li.push(-1);});
const mid=(a,b)=>[(VT[a][0]+VT[b][0])/2,(VT[a][1]+VT[b][1])/2,(VT[a][2]+VT[b][2])/2];const E6=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],M=E6.map(e=>mid(e[0],e[1]));
const oct=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){const a=E6[i],b=E6[j];if(a[0]==b[0]||a[0]==b[1]||a[1]==b[0]||a[1]==b[1])oct.push([M[i],M[j]]);}
return{pts,se,key,dark,rth,roff,li,part,g:1,ground:1,oct};}
const N={sub:'7 × 52 · 13 × 28 · 4 × 91 · numbered days',shapes:[
{k:'52 × 7 grid',...grid527()},{k:'13 × 28 grid',...grid1328()},{k:'4 triangles',...TRI},{k:'4 hexagons',...quadHex(false)},{k:'4 Flowers of Life',ol:1,...quadHex(true)},{k:'4 seasons · Metatron',...metSeasons()},{k:'13 months · Metatron',...metMonths()},{k:'4 square pyramids',d3:1,...quadPyr()},{k:'8 seasonal tetrahedra',d3:1,...eightTet()},{k:'364 day tetrahedron',d3:1,...bigTet()}]};
const n=364,I8=8,IT=9;
N.shapes.forEach(sh=>{sh.pts=sh.pts.map(p=>[p[0],p[1],p[2]||0]);['dark','part','rth','li'].forEach(f=>{if(!sh[f])sh[f]=sh.pts.map(()=>0);});if(!sh.roff)sh.roff=sh.pts.map(()=>[0,0,0]);
const idx=sh.pts.map((p,i)=>i).sort(sh.key?((a,b)=>sh.key[a]-sh.key[b]):((a,b)=>(sh.se[a]-sh.se[b])||(Math.round(sh.pts[b][1]*100)-Math.round(sh.pts[a][1]*100))||(sh.pts[a][0]-sh.pts[b][0])||(sh.pts[a][2]-sh.pts[b][2])));
const inv=[];idx.forEach((o,k)=>inv[o]=k);['pts','se','dark','part','rth','roff','li'].forEach(f=>sh[f]=idx.map(i=>sh[f][i]));
const E=new Map(),g=sh.g;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const p=sh.pts[i],q=sh.pts[j],dx=p[0]-q[0];if(dx>g*1.05||dx<-g*1.05)continue;const d=Math.hypot(dx,p[1]-q[1],p[2]-q[2]);if(Math.abs(d-g)<.04*g)E.set(i*n+j,1);}
(sh.xe||[]).forEach(e=>{let a=inv[e[0]],b=inv[e[1]];if(a>b)[a,b]=[b,a];E.set(a*n+b,e[2]);});sh.E=E;});

function farthest(sh,ids,k){let c=[0,0,0];ids.forEach(i=>{c[0]+=sh.pts[i][0];c[1]+=sh.pts[i][1];c[2]+=sh.pts[i][2];});c=c.map(v=>v/ids.length);return ids.map(i=>[i,Math.hypot(sh.pts[i][0]-c[0],sh.pts[i][1]-c[1],sh.pts[i][2]-c[2])]).sort((a,b)=>b[1]-a[1]).slice(0,k).map(x=>x[0]);}
function tetPoly(sh,ids,col,tag){const c=farthest(sh,ids,4);return{ids,c,faces:[[0,1,2],[0,1,3],[0,2,3],[1,2,3]],col,tag};}
function pyrPoly(sh,ids,col){let apex=ids[0];ids.forEach(i=>{if(sh.pts[i][1]>sh.pts[apex][1])apex=i;});let ymin=1e9;ids.forEach(i=>ymin=Math.min(ymin,sh.pts[i][1]));const low=ids.filter(i=>sh.pts[i][1]<ymin+1e-6);let cx=0,cz=0;low.forEach(i=>{cx+=sh.pts[i][0];cz+=sh.pts[i][2];});cx/=low.length;cz/=low.length;const base=low.map(i=>[i,Math.hypot(sh.pts[i][0]-cx,sh.pts[i][2]-cz)]).sort((a,b)=>b[1]-a[1]).slice(0,4).map(x=>x[0]);base.sort((a,b)=>Math.atan2(sh.pts[a][2]-cz,sh.pts[a][0]-cx)-Math.atan2(sh.pts[b][2]-cz,sh.pts[b][0]-cx));
const c=[apex].concat(base);return{ids,c,faces:[[1,2,3,4],[0,1,2],[0,2,3],[0,3,4],[0,4,1]],col,tag:'pyr'};}
N.shapes.forEach((sh,si)=>{sh.polys=[];if(!sh.d3)return;const groups={};sh.pts.forEach((p,i)=>{const k=sh.se[i]+'_'+sh.part[i];(groups[k]=groups[k]||[]).push(i);});
if(si==I8-1)Object.keys(groups).forEach(k=>sh.polys.push(pyrPoly(sh,groups[k],SC4[+k.split('_')[0]])));
else if(si==I8)Object.keys(groups).forEach(k=>{const [s,pt]=k.split('_').map(Number);sh.polys.push(tetPoly(sh,groups[k],SC4[s],pt?'35':'56'));});
else if(si==IT)sh.polys.push(tetPoly(sh,sh.pts.map((p,i)=>i),[217,225,234],'big'));});
const style=sh=>({r:(sh.ol?1:.5)*sh.g,g:sh.g,fill:sh.ol?0:1,sph:sh.d3?1:0,cross:sh.crossR?1:0,ground:sh.ground?1:0,met:sh.metC?1:0,oct:sh.oct?1:0});
function ext(sh){let mx=0,my=0;const r=(sh.ol?1:.5)*sh.g;sh.pts.forEach(p=>{mx=Math.max(mx,Math.abs(p[0]));my=Math.max(my,Math.abs(p[1]));});return[mx+r,my+r];}
const crossScale=(W,H)=>Math.min(W/2-10,H/2-10)/(RC+1.1);
const groundScale=(W,H)=>Math.min((W/2-14)/(RG+.6),(H-30)/(2*RG*Math.sin(.55)+11*Math.cos(.55)+1));
function scaleFor(i,W,H){const sh=N.shapes[i];if(sh.crossR)return crossScale(W,H);if(sh.d3)return groundScale(W,H);const [ex,ey]=ext(sh);return Math.min((W/2-10)/ex,(H/2-10)/ey,crossScale(W,H)*1.4);}
const colAt=(sh,i)=>sh.dark[i]?darker(SC4[sh.se[i]]):SC4[sh.se[i]];
function icon(sh){const order=sh.pts.map((p,i)=>i);let pts=sh.pts;if(sh.d3){pts=sh.pts.map(p=>[p[0]*.85+p[2]*.45,p[1]*.9+p[2]*.25,p[2]]);order.sort((a,b)=>pts[a][2]-pts[b][2]);}
let mx=0,my=0;pts.forEach(p=>{mx=Math.max(mx,Math.abs(p[0]));my=Math.max(my,Math.abs(p[1]));});const r=(sh.ol?1:.5)*sh.g,sc=Math.min(20/(mx+r),13/(my+r));let s='<svg viewBox="-22 -15 44 30" aria-hidden="true">';
order.forEach(i=>{const p=pts[i],c=rgb(colAt(sh,i));s+=sh.ol?`<circle cx="${(p[0]*sc).toFixed(1)}" cy="${(-p[1]*sc).toFixed(1)}" r="${(r*sc).toFixed(2)}" fill="none" stroke="${c}" stroke-width=".3"/>`:`<circle cx="${(p[0]*sc).toFixed(1)}" cy="${(-p[1]*sc).toFixed(1)}" r="${(sc*r*.92).toFixed(2)}" fill="${c}"/>`;});return s+'</svg>';}
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
window.__N=N;window.__scaleFor=scaleFor;
// make364(host, start): 1 interactive 364 box. Part 4 has one; the Overview (Part 1) mounts its own.
function make364(host,start){let LASTQ=null;const card=document.createElement('div');card.className='card';
card.innerHTML=`<div class="hdr"><b class="ov">364</b><span>${N.sub}</span></div><div class="gdesc" aria-live="polite"><div class="gdi"></div></div><canvas class="cv" aria-label="Arrangements of 364 circles"></canvas><div class="key">${['Spring','Summer','Autumn','Winter'].map((s,i)=>`<span><i style="background:${rgb(SC4[i])}"></i>${s}</span>`).join('')}</div><div class="hint">Drag to rotate</div><div class="bts">${N.shapes.map((s,i)=>`<button data-i="${i}" class="${i==start?'on':''}">${icon(s)}${s.k}</button>`).join('')}</div>`;
host.appendChild(card);
const cv=card.querySelector('canvas'),ctx=cv.getContext('2d'),hint=card.querySelector('.hint');cv.classList.add('rot');
const colOf=sh=>sh.pts.map((p,i)=>colAt(sh,i)),dkOf=sh=>sh.se.map(s=>DK4[s]),dotOf=sh=>sh.se.map(s=>SC4[OPP[s]]);
const S0=N.shapes[start];setButtons(start);
let cur=start,t0=0,dur=1500,P0=S0.pts.map(p=>p.slice()),COL=colOf(S0),DKC=dkOf(S0).map(c=>c.slice()),DOTC=dotOf(S0).map(c=>c.slice()),ST=style(S0),SCL=0,yaw=S0.d3?.5:0,pitch=S0.d3?.55:0,auto=true,drag=false,lx=0,ly=0,EW=new Map(S0.E),OCT=N.shapes[IT].oct,A=null,B=null,WIN=null,OCTW=[0,1],RIG=null,queued=null,FROM=start;
const target=i=>{const sh=N.shapes[i];return{pts:sh.pts,col:colOf(sh),dk:dkOf(sh),dot:dotOf(sh),st:style(sh),sc:scaleFor(i,cv.clientWidth,cv.clientHeight),yaw:sh.d3?.5:0,pitch:sh.d3?.55:0,E:sh.E,d3:!!sh.d3};};
function setButtons(i){{const el=card.querySelector('.gdesc');if(el)descFor(el,364,i,1);}card.querySelectorAll('.bts button').forEach(b=>b.classList.toggle('on',+b.dataset.i==i));const d=!!N.shapes[i].d3;hint.textContent=d?'Drag to rotate':'';cv.classList.toggle('rot',d);}
function go(i,fromQueue){if(!fromQueue)queued=null;
if(i==cur&&!B)return;
if(i==IT&&cur!=I8){queued=IT;i=I8;}
const from=cur;FROM=from;A={pts:P0.map(p=>p.slice()),col:COL.map(c=>c.slice()),dk:DKC.map(c=>c.slice()),dot:DOTC.map(c=>c.slice()),st:{...ST},sc:SCL,yaw,pitch,E:new Map(EW)};B=target(i);B.keys=new Set([...A.E.keys(),...B.E.keys()]);
if(N.shapes[from].d3&&N.shapes[i].d3){B.yaw=yaw;B.pitch=pitch;}
RIG=null;WIN=null;OCTW=[0,1];dur=1500;
const clean=(B&&A)&&P0.every((p,k)=>{const s=N.shapes[from].pts[k];return Math.abs(p[0]-s[0])+Math.abs(p[1]-s[1])+Math.abs(p[2]-s[2])<1e-6;});
if(clean&&from==I8&&i==IT){dur=4400;WIN=N.shapes[IT].part.map(p=>p?[.58,1]:[0,.36]);OCTW=[.4,.52];RIG={a:N.shapes[I8],b:N.shapes[IT]};}
else if(clean&&from==IT&&i==I8){dur=3600;WIN=N.shapes[IT].part.map(p=>p?[0,.42]:[.5,1]);OCTW=[0,.3];RIG={a:N.shapes[IT],b:N.shapes[I8]};}
cur=i;t0=performance.now();auto=true;setButtons(queued!=null?queued:i);}
card.querySelector('.bts').addEventListener('click',e=>{const b=e.target.closest('button');if(b)go(+b.dataset.i);});
cv.addEventListener('pointerdown',e=>{if(!N.shapes[cur].d3)return;drag=true;auto=false;lx=e.clientX;ly=e.clientY;try{cv.setPointerCapture(e.pointerId);}catch(_){}});
cv.addEventListener('pointermove',e=>{if(!drag)return;yaw+=(e.clientX-lx)*.012;pitch=Math.max(-1.5,Math.min(1.5,pitch+(e.clientY-ly)*.012));lx=e.clientX;ly=e.clientY;});
['pointerup','pointercancel','pointerleave'].forEach(ev=>cv.addEventListener(ev,()=>drag=false));
const L3=(a,b,e)=>[a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e,a[2]+(b[2]-a[2])*e];
const sub=(t,w)=>Math.max(0,Math.min(1,(t-w[0])/(w[1]-w[0])));

function touchW(wa,wb,d,da,db,e,t){const nA=wa>.02&&Math.abs(d-da)<=.03*da+.005,nB=wb>.02&&Math.abs(d-db)<=.03*db+.005,s=(x,a,b)=>Math.max(0,Math.min(1,(x-a)/(b-a)));if(nA&&nB)return wa*(1-e)+wb*e;if(nA)return wa*(1-s(t,0,.25));if(nB)return wb*s(t,.8,1);return 0;}
function offPoly(V,F,dl){const c=[0,0,0];V.forEach(v=>{c[0]+=v[0];c[1]+=v[1];c[2]+=v[2];});c[0]/=V.length;c[1]/=V.length;c[2]/=V.length;
const pl=F.map(f=>{const a=V[f[0]],b=V[f[1]],d=V[f[2]];const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];const L=Math.hypot(n[0],n[1],n[2]);if(L<1e-9)return null;n=n.map(x=>x/L);if(n[0]*(a[0]-c[0])+n[1]*(a[1]-c[1])+n[2]*(a[2]-c[2])<0)n=n.map(x=>-x);return{n,d:n[0]*a[0]+n[1]*a[1]+n[2]*a[2]+dl};});
const det=m=>m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]);
return V.map((v,k)=>{const M=[[0,0,0],[0,0,0],[0,0,0]],r=[0,0,0];let cnt=0;F.forEach((f,fi)=>{const p=pl[fi];if(!p||f.indexOf(k)<0)return;cnt++;for(let i=0;i<3;i++){r[i]+=p.n[i]*p.d;for(let j=0;j<3;j++)M[i][j]+=p.n[i]*p.n[j];}});
const D=det(M),rad=()=>{const d=[v[0]-c[0],v[1]-c[1],v[2]-c[2]],L=Math.hypot(d[0],d[1],d[2])||1;return[v[0]+d[0]/L*dl,v[1]+d[1]/L*dl,v[2]+d[2]/L*dl];};
if(cnt<3||Math.abs(D)<1e-6)return rad();const col=i=>M.map((row,ri)=>row.map((x,ci)=>ci==i?r[ri]:x)),o=[det(col(0))/D,det(col(1))/D,det(col(2))/D];
return Math.hypot(o[0]-v[0],o[1]-v[1],o[2]-v[2])>3.2*dl?rad():o;});}
function polyGeom(pl,X){if(pl.tag!='pyr')return offPoly(pl.c.map(i=>X[i]),pl.faces,.48);let c=[0,0,0];pl.ids.forEach(i=>{c[0]+=X[i][0];c[1]+=X[i][1];c[2]+=X[i][2];});c=c.map(v=>v/pl.ids.length);
return pl.c.map(i=>{const p=X[i],d=[p[0]-c[0],p[1]-c[1],p[2]-c[2]],L=Math.hypot(...d)||1;return[p[0]+d[0]/L*.62,p[1]+d[1]/L*.62,p[2]+d[2]/L*.62];});}
function polyAlpha(si,pl,t){if(!B)return si==cur?1:0;const e=ease(t);
if(RIG){if(si==I8){if(pl.tag=='56')return cur==IT?1-sub(t,[.5,.62]):sub(t,[.42,.52]);return cur==IT?1-sub(t,[.56,.62]):sub(t,[.9,1]);}if(si==IT)return cur==IT?sub(t,[.86,1]):1-sub(t,[0,.12]);}
return si==cur?sub(t,[.8,1]):si==FROM?1-sub(t,[0,.25]):0;}
function drawPolys(pr,front){const list=[];const t=B?Math.min(1,(performance.now()-t0)/dur):1;
[FROM,cur].filter((v,i,a)=>a.indexOf(v)==i).forEach(si=>N.shapes[si].polys.forEach(pl=>{const al=polyAlpha(si,pl,t);if(al<.02)return;const X=(B&&!RIG)?(si==cur?B.pts:A.pts):P0,V=polyGeom(pl,X),S=V.map(pr);
let cx=0,cy=0;S.forEach(s=>{cx+=s[0];cy+=s[1];});cx/=S.length;cy/=S.length;
pl.faces.forEach(f=>{const a=S[f[0]],b=S[f[1]],c=S[f[2]];const cross=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
let fx=0,fy=0;f.forEach(k=>{fx+=S[k][0];fy+=S[k][1];});fx/=f.length;fy/=f.length;
const out=(fx-cx)*(a[1]-b[1])+0;let depth=0;f.forEach(k=>depth+=S[k][2]);depth/=f.length;let cdep=0;S.forEach(s=>cdep+=s[2]);cdep/=S.length;const isFront=depth>cdep-1e-6;
if(isFront!==front)return;ctx.beginPath();f.forEach((k,j)=>{j?ctx.lineTo(S[k][0],S[k][1]):ctx.moveTo(S[k][0],S[k][1]);});ctx.closePath();
const fa=(pl.tag=='big'?.12:(front?.22:.3))*al;ctx.fillStyle=`rgba(${pl.col.map(Math.round).join(',')},${fa.toFixed(3)})`;ctx.fill();});
if(front){const E=new Set();pl.faces.forEach(f=>f.forEach((k,j)=>{const a=k,b=f[(j+1)%f.length];E.add(Math.min(a,b)+'_'+Math.max(a,b));}));
ctx.setLineDash([]);ctx.lineWidth=pl.tag=='big'?1.8:1.4;ctx.strokeStyle=`rgba(${MOON},${(.85*al).toFixed(3)})`;E.forEach(k=>{const [a,b]=k.split('_').map(Number);ctx.beginPath();ctx.moveTo(S[a][0],S[a][1]);ctx.lineTo(S[b][0],S[b][1]);ctx.stroke();});}}));}
function step(now){const dpr=window.devicePixelRatio||1,W=cv.clientWidth,H=cv.clientHeight;
if(W<20||H<20)return;
if(cv.width!=Math.round(W*dpr)||cv.height!=Math.round(H*dpr)||!SCL){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);if(!B)SCL=scaleFor(cur,W,H);}
let TR=null;if(B){const t=Math.min(1,(now-t0)/dur),e=ease(t);TR={t,e,B,WIN};
for(let i=0;i<n;i++){const ei=WIN?ease(sub(t,WIN[i])):e;
if(RIG&&RIG.a.part[i]==0){const a=RIG.a,b=RIG.b,l=a.li[i],th=a.rth[i]+(b.rth[i]-a.rth[i])*ei,r=rotY(T56[l],th),o=L3(a.roff[i],b.roff[i],ei);P0[i]=[r[0]+o[0],r[1]+o[1],r[2]+o[2]];}
else P0[i]=L3(A.pts[i],B.pts[i],ei);
COL[i]=L3(A.col[i],B.col[i],ei);DKC[i]=L3(A.dk[i],B.dk[i],ei);DOTC[i]=L3(A.dot[i],B.dot[i],ei);}
const ks=['r','g','fill','sph','cross','ground','met'],s={};ks.forEach(x=>s[x]=A.st[x]+(B.st[x]-A.st[x])*e);const eo=ease(sub(t,OCTW));s.oct=A.st.oct+(B.st.oct-A.st.oct)*eo;ST=s;
EW=new Map();B.keys.forEach(kk=>{const a=A.E.get(kk)||0,b=B.E.get(kk)||0;let ee=e;if(WIN){const i=Math.floor(kk/n),j=kk%n;ee=Math.min(ease(sub(t,WIN[i])),ease(sub(t,WIN[j])));}const v=a*(1-ee)+b*ee;if(v>.02)EW.set(kk,v);});
SCL=A.sc+(B.sc-A.sc)*e;if(!drag){yaw=A.yaw+(B.yaw-A.yaw)*e;pitch=A.pitch+(B.pitch-A.pitch)*e;}
if(t>=1){B=null;RIG=null;WIN=null;card.dispatchEvent(new CustomEvent('settle',{detail:cur}));const sh=N.shapes[cur];EW=new Map(sh.E);P0=sh.pts.map(p=>p.slice());COL=colOf(sh);DKC=dkOf(sh).map(c=>c.slice());DOTC=dotOf(sh).map(c=>c.slice());ST=style(sh);
if(queued!=null){const q=queued;queued=null;setTimeout(()=>go(q,true),250);}}}
if(N.shapes[cur].d3&&auto&&!drag)yaw+=.003;
ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),lift=2.2*ST.sph;
const pr=p=>{const x1=p[0]*cy+p[2]*sy,z1=-p[0]*sy+p[2]*cy,y2=p[1]*cp-z1*sp,z2=p[1]*sp+z1*cp;return[W/2+x1*SCL,H/2-(y2-lift)*SCL,z2];};
if(ST.cross>.01){const R=RC*SCL;ctx.strokeStyle=`rgba(${XB},${.6*ST.cross})`;ctx.lineWidth=1.2;ctx.setLineDash([5,5]);ctx.beginPath();ctx.arc(W/2,H/2,R,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);ctx.beginPath();ctx.moveTo(W/2,H/2-R-12);ctx.lineTo(W/2,H/2+R+12);ctx.moveTo(W/2-R-12,H/2);ctx.lineTo(W/2+R+12,H/2);ctx.stroke();}
{const drawMet=(sh,al)=>{if(!sh.metC||al<.01)return;ctx.strokeStyle=`rgba(${MOON},${(.6*al).toFixed(3)})`;ctx.lineWidth=sh.metW||1.4;sh.metC.forEach(c=>{ctx.beginPath();ctx.arc(W/2+c[0]*SCL,H/2-c[1]*SCL,sh.metR*SCL,0,Math.PI*2);ctx.stroke();});};
if(B){const t=Math.min(1,(now-t0)/dur),e=ease(t);drawMet(N.shapes[FROM],1-e);drawMet(N.shapes[cur],e);}else drawMet(N.shapes[cur],1);}
if(ST.ground>.01){const gy=GY-.5,R=RG;ctx.strokeStyle=`rgba(${XB},${.6*ST.ground})`;ctx.lineWidth=1.2;ctx.setLineDash([5,5]);ctx.beginPath();for(let k=0;k<=96;k++){const a=k/96*Math.PI*2,p=pr([R*Math.cos(a),gy,R*Math.sin(a)]);k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);}ctx.stroke();ctx.setLineDash([]);
[[[-R-1,gy,0],[R+1,gy,0]],[[0,gy,-R-1],[0,gy,R+1]]].forEach(l=>{const a=pr(l[0]),b=pr(l[1]);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();});}
drawPolys(pr,false);
const q=P0.map((p,i)=>{const r=pr(p);return{X:r[0],Y:r[1],d:r[2],i}});
const rr=Math.max(.5,SCL*ST.r*.95);LASTQ={q,rr,col:COL,W,H,cur};
q.slice().sort((a,b)=>a.d-b.d).forEach(p=>{const col=rgb(COL[p.i]);ctx.beginPath();ctx.arc(p.X,p.Y,rr,0,Math.PI*2);
if(ST.fill>.01){ctx.globalAlpha=ST.fill;ctx.fillStyle=col;ctx.fill();ctx.globalAlpha=1;}
if(ST.sph>.01){const g=ctx.createRadialGradient(p.X-rr*.3,p.Y-rr*.35,0,p.X,p.Y,rr*1.04);g.addColorStop(0,'rgba(255,255,255,.08)');g.addColorStop(.45,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.55)');ctx.globalAlpha=ST.sph*ST.fill;ctx.fillStyle=g;ctx.fill();ctx.globalAlpha=1;}
if(rr>3||ST.fill<.5){ctx.lineWidth=ST.fill<.5?.9:.7;ctx.strokeStyle=ST.fill<.5?col:(ST.sph>.5?'rgba(13,18,24,.5)':rgb(DKC[p.i]));ctx.stroke();}});
let dmin=1e9,dmax=-1e9;q.forEach(p=>{dmin=Math.min(dmin,p.d);dmax=Math.max(dmax,p.d);});const span=dmax-dmin,s3=ST.sph,lim=ST.g*1.3;ctx.lineCap='round';
const dd=(X,a,b)=>Math.hypot(X[a][0]-X[b][0],X[a][1]-X[b][1],X[a][2]-X[b][2]);
if(TR&&TR.t<1){const spx=(X,E,al)=>{if(al<.02)return;E.forEach((w,k)=>{if(w<=1.2)return;const i=Math.floor(k/n),j=k%n,a=pr(X[i]),b=pr(X[j]);if(w>1.7){ctx.strokeStyle=`rgba(${MOON},${(.45*al).toFixed(3)})`;ctx.setLineDash([5,4]);}else{ctx.strokeStyle=`rgba(${MOON},${(.5*al).toFixed(3)})`;ctx.setLineDash([4,4]);}ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();});};spx(A.pts,A.E,1-sub(TR.t,[0,.25]));spx(TR.B.pts,TR.B.E,sub(TR.t,[.8,1]));}
EW.forEach((w,k)=>{const i=Math.floor(k/n),j=k%n;let a,lw;
if(TR&&TR.t<1){const wa=A.E.get(k)||0,wb=TR.B.E.get(k)||0;if(wa>1.2||wb>1.2)return;let ee=TR.e,tt=TR.t;if(TR.WIN){tt=Math.min(sub(TR.t,TR.WIN[i]),sub(TR.t,TR.WIN[j]));ee=ease(tt);}const d=dd(P0,i,j);w=touchW(wa,wb,d,dd(A.pts,i,j),dd(TR.B.pts,i,j),ee,tt);if(w<.02)return;}
if(w<=1.2){const pi=P0[i],pj=P0[j];if(Math.hypot(pi[0]-pj[0],pi[1]-pj[1],pi[2]-pj[2])>lim)return;}
if(w>1.7){a=.45*Math.min(1,w/2);lw=.9;ctx.setLineDash([5,4]);}else if(w>1.2){a=.5*Math.min(1,w/1.5);lw=.9;ctx.setLineDash([4,4]);}else{const dn=span>.05?(((q[i].d+q[j].d)/2)-dmin)/span:1;a=w*(.35*(1-s3)+(.15+.5*dn)*s3);lw=.6*(1-s3)+.9*s3;ctx.setLineDash([2,3]);}
ctx.strokeStyle=`rgba(${MOON},${a.toFixed(3)})`;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(q[i].X,q[i].Y);ctx.lineTo(q[j].X,q[j].Y);ctx.stroke();});
drawPolys(pr,true);
if(ST.oct>.01){ctx.strokeStyle=`rgba(${MOON},${(.9*ST.oct).toFixed(3)})`;ctx.lineWidth=1.8;ctx.setLineDash([7,4]);OCT.forEach(l=>{const a=pr(l[0]),b=pr(l[1]);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();});}
ctx.setLineDash([]);const dr=Math.max(1.1,SCL*ST.r*.12);q.forEach(p=>{ctx.fillStyle=rgb(DOTC[p.i]);ctx.beginPath();ctx.arc(p.X,p.Y,dr,0,Math.PI*2);ctx.fill();});}
function frame(now){try{step(now);}catch(err){console.error(err);B=null;RIG=null;WIN=null;}requestAnimationFrame(frame);}
requestAnimationFrame(frame);
return{card,go:i=>go(i),spheres:()=>LASTQ};}
window.__make364=make364;
{const b=make364(document.getElementById('cards364'),0);boxPlayer(b.card,b.card.querySelector('.hdr'),N.shapes.length,b.go,i=>!!N.shapes[i].d3);}
})();

const tabs=[...document.querySelectorAll('.tabs button')];
// Part anchors: #overview, #choices, #numbers, #arrangements. The older #part-1…3 (before the Overview existed) keep their old meaning.
const HASH={overview:'1',choices:'2',numbers:'3',arrangements:'4','part-1':'2','part-2':'3','part-3':'4','part-4':'4'},NAME=['','overview','choices','numbers','arrangements'];
const show=n=>{n=String(n);tabs.forEach(b=>b.setAttribute('aria-selected',b.dataset.p==n));['1','2','3','4'].forEach(i=>document.getElementById('p'+i).hidden=i!=n);window.scrollTo(0,0);try{history.replaceState(null,'','#'+NAME[n])}catch(e){}document.dispatchEvent(new CustomEvent('partshown',{detail:n}));};
window.__showPart=show;
const fromHash=()=>HASH[location.hash.slice(1)];
addEventListener('hashchange',()=>{const n=fromHash();if(n)show(n);});
tabs.forEach(b=>b.addEventListener('click',()=>show(b.dataset.p)));
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.go)));
const h=fromHash();if(h)show(h);
}
