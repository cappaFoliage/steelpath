// ===== DOBRODZIEŃ 3: reszta miejsc ze zdjęć (2.24.1) =====
// Dębowa przy wiadukcie i Zielona: półtorej szerokości auta, bez linii i bez ruchu
function r10Pre(E){for(let r of E.rr)if(r.n==='Dębowa'&&r.p.some(p=>hypot(p[0]-1474,p[1]+938)<900)||r.n==='Zielona'&&r.p.some(p=>hypot(p[0]-1166,p[1]+727)<9)){r.w=1.5;r.nl=r.nt=r.nw=1}
// górna droga na wiadukcie nad Wojska Polskiego: od zachodu ma w danych nazwę Opolska, więc nie łączyła się z pomostem i auta z niej spadały
E.rr=E.rr.flatMap(r=>{if(r.n!=='Opolska'||r.w<5.5||!r.p.some(p=>hypot(p[0]+1539,p[1]+614)<60))return [r];let o=[],c=null;r.p.forEach((p,i)=>{let g=hypot(p[0]+1539,p[1]+614)<260;if(!c||c.g!==g){let n={...r,p:[],wk:[],g,n:g?'46;901':r.n};if(c&&i){n.p.push([...r.p[i-1]]);n.wk.push([0,0])}o.push(c=n)}c.p.push(p);c.wk.push(g?[0,0]:r.wk[i])});return o.filter(q=>q.p.length>1).map(({g,...q})=>q)})}
// osie dróg wokół trójkąta na Wojska Polskiego i wokół wysepki na Oleskiej
const R10P=[[-880.5,-423.5],[-914.9,-431.5],[-913.3,-437.4],[-906.4,-448],[-901.5,-455.1],[-895.8,-449.1],[-884.3,-437.1],[-878.6,-431.1]],R10O=[[-201.1,-1264.3],[-189.3,-1229.9],[-186.7,-1265.3]]
const R10J=[[1500.4,-956.1,1.35],[631,-1300,1.35],[634,-1112,1.35],[36.5,-1209.8,1],[-880.5,-423.5,1],[-914.9,-431.5,1],[-901.5,-455.1,1]]
const r10J=n=>GEO?.big&&level===9?R10J.find(j=>hypot(j[0]-n.x,j[1]-n.z)<5):null
// trawnik przed pomarańczową tablicą: bez żywopłotu i drzew
const r10Bare=(x,z)=>level===9&&GEO?.big&&hypot(x+883.5,z+446)<9.5
const r10No=(x,z)=>level===9&&x>-206&&x<-180&&z>-1264&&z<-1226
// bariera także tam, gdzie skarpa jest łagodna: zakręty przy wiadukcie środkowym i droga do Dębowej od strony obwodnicy
const r10Rl=(x,z,nz)=>level===9&&(x>560&&x<712&&z>-1320&&z<-1262||nz>0&&(x>=712&&x<800&&z<-1215||x>1285&&x<1480&&z<-962))
// trójkąt: wewnętrzny obrys jezdni, ostre rogi zaokrąglone krawężnikiem
function r10Tri(o=3){if(r10Tri.c)return r10Tri.c;let P=R10P,n=P.length,a=0;for(let i=0;i<n;i++){let p=P[i],q=P[(i+1)%n];a+=p[0]*q[1]-q[0]*p[1]}let k=a>0?1:-1,L=P.map((p,i)=>{let q=P[(i+1)%n],l=hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/l,(q[1]-p[1])/l];return {p:[p[0]-u[1]*o*k,p[1]+u[0]*o*k],u}})
let S=L.map((B,i)=>{let A=L[(i+n-1)%n],d=A.u[0]*B.u[1]-A.u[1]*B.u[0];if(abs(d)<.02)return B.p;let t=((B.p[0]-A.p[0])*B.u[1]-(B.p[1]-A.p[1])*B.u[0])/d;return [A.p[0]+A.u[0]*t,A.p[1]+A.u[1]*t]}),R=[]
S.forEach((p,i)=>{let a=S[(i+n-1)%n],b=S[(i+1)%n],la=hypot(a[0]-p[0],a[1]-p[1]),lb=hypot(b[0]-p[0],b[1]-p[1]),ua=[(a[0]-p[0])/la,(a[1]-p[1])/la],ub=[(b[0]-p[0])/lb,(b[1]-p[1])/lb],c=ua[0]*ub[0]+ua[1]*ub[1],r=min(c>-.5?4.2:1,la*.45,lb*.45);for(let k=0;k<=6;k++){let h=k/6,f=(j)=>(p[j]+ua[j]*r)*(1-h)**2+2*p[j]*h*(1-h)+(p[j]+ub[j]*r)*h*h;R.push([f(0),f(1)])}})
return r10Tri.c={S,R,c:[R.reduce((s,p)=>s+p[0],0)/R.length,R.reduce((s,p)=>s+p[1],0)/R.length]}}
function r10Parse(E){let ins=(P,x,z)=>gInside(P,x,z)
// chodnik ani płot nie wchodzą na wysepki
for(let r of E.rr)if(r.wk&&!r.vd)r.wk=r.wk.map((w,i)=>{let p=r.p[i];if(hypot(p[0]+896,p[1]+437)>60&&hypot(p[0]+190,p[1]+1248)>45)return w;let a=r.p[max(0,i-1)],b=r.p[min(r.p.length-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1;return w.map((v,q)=>{let s=q?1:-1,o=r.w+1.6,x=p[0]-(b[1]-a[1])/l*s*o,z=p[1]+(b[0]-a[0])/l*s*o;return ins(R10P,x,z)||ins(R10O,x,z)?0:v})})
let bad=(x,z)=>ins(R10P,x,z);E.tr=E.tr.filter(q=>!bad(q[0],q[1]));E.fen=E.fen.filter(f=>!f.p.some(p=>bad(...p)));E.land=E.land.filter(q=>!(q.k>9&&(q.b[1]-q.b[0])*(q.b[3]-q.b[2])<1500&&bad((q.b[0]+q.b[1])/2,(q.b[2]+q.b[3])/2)))
// boczny wjazd obok pomarańczowej tablicy, słupy z przewodami nad skrzyżowaniem i jasny dom za nią
E.ex.push({k:3,w:1.9,p:[[-883.5,-436.4],[-876,-443.5],[-869,-451]]});let t=r10Pole();E.obj.push(['line',0,[[-856,-425],t,[-913,-462]]],['line',0,[[-866.5,-411.6],t,[-923.8,-438.8]]]);let h=E.bld.find(b=>b.id===13646);if(h)h.lm={...h.lm,c:0xe9e8e4,rc:0x55585b}
// szpalery przy wiadukcie środkowym, przeniesione ze zdjęcia satelitarnego
let N=tcIdx(E),s0=7,rn=()=>(s0=(s0*16807)%2147483647)/2147483647,T_=(px,py,n=7,R=9,k=5,h=12)=>{let cx=634+(px-858)*.2517,cz=-1112+(py-895)*.2517;for(let i=0;i<n;i++){let a=rn()*6.28,d=Math.sqrt(rn())*R,x=cx+cos(a)*d,z=cz+sin(a)*d;if((N(x,z)?.[0]??9)>2)E.tr.push([x,z,h*(.75+rn()*.5),rn()<.75?k:2])}}
for(let q of [[748,700],[800,690],[745,790],[835,790],[845,850],[945,650],[915,730],[935,800],[890,770],[900,900],[955,870],[750,580],[780,470]])T_(...q);for(let q of [[960,120],[1040,180],[1107,235],[1160,290],[1240,330],[1370,385],[765,95],[645,95],[480,270],[90,215],[245,225],[570,295],[650,335],[1010,430],[1230,500],[1325,535]])T_(...q,3,5,2,9)
E.tr=E.tr.filter(q=>{let n=N(q[0],q[1]);return !n||!(n[3].loop||n[3].nw)||n[0]>2.4});
// iglaki i krzewy przy drodze do Dębowej
for(let [x,z,n,k,h] of [[1237,-1057,5,7,2.4],[1304,-1021,2,0,6],[1323.5,-1015.5,1,0,7],[1429,-974,1,0,4]])for(let i=0;i<n;i++)if((N(x+i*2.4,z+i)?.[0]??9)>.8)E.tr.push([x+i*2.4,z+i,h,k])}
const r10Pole=()=>{let {R,c}=r10Tri(),b=R[0],m=1e9;for(let p of R){let d=hypot(p[0]+868,p[1]+420);if(d<m){m=d;b=p}}let l=hypot(c[0]-b[0],c[1]-b[1]);return [b[0]+(c[0]-b[0])/l*3.4,b[1]+(c[1]-b[1])/l*3.4]}
// równe drogi osiedlowe i polne: gładki profil wzdłuż osi, poprzecznie poziomo
function exFlat(E){let N=tcIdx(E),M=new Map,Q=new Map,C=E.c,cl=(k,X,Z)=>{let v=Q.get(k);if(v===undefined)Q.set(k,v=(N(X,Z)?.[0]??99)<C*1.42);return v}
let O={...E,H:E.H.slice()};for(let r of E.ex){if(r.k!==3||r.p.length<2)continue;let S=vdDense(r.p),n=S.length;if(n<4)continue;let Y=new Float64Array(n),F=new Uint8Array(n);for(let i=0;i<n;i++){Y[i]=vdAtH(O,...S[i]);F[i]=(N(...S[i])?.[0]??99)<C*1.1||E.vd.some(v=>hypot(v.x-S[i][0],v.z-S[i][1])<75)?1:0}
let Z=new Float64Array(n);for(let t=0;t<90;t++){Z.set(Y);for(let i=1;i<n-1;i++)if(!F[i])Y[i]=(Z[i-1]+2*Z[i]+Z[i+1])/4}
for(let i=0;i<n;i++){if(E.vd.some(v=>hypot(v.x-S[i][0],v.z-S[i][1])<75))continue;vdNode(E,(k,X,Zz)=>{let d=hypot(X-S[i][0],Zz-S[i][1]),o=M.get(k);if(o&&o[0]<=d||d>r.w+C*.95||cl(k,X,Zz))return;M.set(k,[d,Y[i]])},S[i][0],S[i][1],r.w+C)}}
for(let [k,[,y]] of M)E.H[k]=y
// miejsca, gdzie dwie drogi blisko siebie robiły garb
for(let [x,z] of [[-1168,2041],[3341,-669],[2336,2667],[211,17]])for(let t=0;t<9;t++)vdNode(E,(k,X,Z)=>{let d=hypot(X-x,Z-z);if(d<26)E.H[k]+=((E.H[k-1]+E.H[k+1]+E.H[k-E.gn]+E.H[k+E.gn])/4-E.H[k])*clamp((26-d)/10,0,1)},x,z,27)}
// asfalt, trawnik i ścieżka rowerowa
function r10Road(D,mask,isle){let {S,R}=r10Tri();D.poly(S,.054,[1,5,99,0]);D.poly(R,.105,[1,11,99,0]);D.poly([[-882,-437.6],[-876.2,-441.5],[-874.6,-431.5],[-879.4,-430.6]],.053,[1,5,99,0]);S.forEach((p,i)=>{let q=S[(i+1)%S.length];if(hypot(q[0]-p[0],q[1]-p[1])>.5)R9.pv.push({k:2,w:2.6,p:[p,q]})});let [a,b,c,d]=gBox(S);for(let x=a;x<b;x+=.8)for(let z=c;z<d;z+=.8)if(gInside(S,x,z)){let i=(x-WX+RW/2|0)+(z-WZ+RD/2|0)*RW;if(surfMap)surfMap[i]=surfMap[i]&12|1}
let q=r10Tri().c;for(let p of S)R9.pv.push({k:2,w:3.4,p:[[p[0]+(q[0]-p[0])*.22,p[1]+(q[1]-p[1])*.22],q]})
for(let [x,z] of R10J)if(x>0)R9.pv.push({k:2,w:x>500?7.5:5,p:[[x-1,z],[x+1,z]]});D.disc(1502.5,-965,4.6,.053,[1,2.45,99,0]);R9.pv.push({k:2,w:4.4,p:[[1501.5,-965],[1503.5,-965]]});
// jedna wysepka na wlocie Oleskiej zamiast dwóch na sobie
let run=[],X=GEO,end=()=>{if(run.length>2)R9.isl.push([run,run[0][0][1]<-1255?0:1,1]);run=[]};for(let z=-1259;z<-1232;z+=1.3){let f=P=>{for(let i=1;i<P.length;i++){let [a,b]=P[i-1],[c,d]=P[i];if((b-z)*(d-z)<=0)return a+(c-a)*(z-b)/(d-b||1)}return null},l=null,r=null;for(let q of RR)if(q.n==='Oleska'&&q.o){let x=f(q.p);if(x===null||z>-1229)continue;if(l===null||x<l)l=x;if(r===null||x>r)r=x}
if(l===null||r-l<5.6||X.cross?.some(c=>hypot(c[0]-(l+r)/2,c[1]-z)<3)){end();continue}run.push([[l+2.62,z],[r-2.62,z]])}end()
// czerwona ścieżka rowerowa wzdłuż Oleskiej
let P=[];for(let r of RR)if(r.n==='Oleska'&&!r.o&&!r.vd)for(let i=1;i<r.p.length;i++){let [a,b]=r.p[i-1],[c,d]=r.p[i],L=hypot(c-a,d-b),s=d>b?1:-1;for(let t=0;t<L;t+=2.5){let x=a+(c-a)*t/L,z=b+(d-b)*t/L,o=r.w+4.6;if(z>-1226&&z<-1130)P.push([x-(-(d-b)/L*s)*o,z-(c-a)/L*s*o])}}
P.sort((a,b)=>a[1]-b[1]);let cur=[],fl=()=>{if(cur.length>4){D.ribbon(cur,.85,12,.075);mask(cur,.85)}cur=[]};for(let p of P){if(inSolid(...p,1.1)||X.at(...p)&9||cur.length&&hypot(p[0]-cur.at(-1)[0],p[1]-cur.at(-1)[1])>6){fl();if(inSolid(...p,1.1)||X.at(...p)&9)continue}cur.push(p)}fl()}
// punkt na prawym poboczu drogi, którą jedzie się w kierunku (dx,dz)
function r10Side(x,z,dx,dz,g=1.3){let b=null,m=30;for(let r of RR){if(r.vd||isRing(r))continue;for(let i=1;i<r.p.length;i++){let [a,c]=r.p[i-1],[d,e]=r.p[i],L=hypot(d-a,e-c);if(L<.1||abs(a-x)>200&&abs(d-x)>200)continue;let k=((d-a)*dx+(e-c)*dz)/L;if(r.o?k<.6:abs(k)<.6)continue;let t=clamp(((x-a)*(d-a)+(z-c)*(e-c))/L/L,0,1),X=a+(d-a)*t,Z=c+(e-c)*t,q=hypot(X-x,Z-z);if(q<m){m=q;let s=k<0?-1:1;b=[X,Z,(d-a)/L*s,(e-c)/L*s]}}}
if(!b)return null;let N=GEO.tcA||=tcIdx(GEO);for(let o=1;o<16;o+=.25){let X=b[0]-b[3]*o,Z=b[1]+b[2]*o;if((N(X,Z)?.[0]??9)>g&&!inSolid(X,Z,.25))return [X,Z,b[2],b[3]]}return null}
// znaki: k rodzaj, L wiersze tekstu; stoją przodem do nadjeżdżającego
function r10Sign(x,z,ux,uz,k,L=[]){let fx=-ux,fz=-uz,a=atan2(-fx,fz),y=geoH(x,z),zn=col(.42,.44,.44),wh=col(.72,.72,.69),rd=col(.55,.02,.025),bl=col(.02,.085,.36),gn=col(.015,.17,.075),dk=col(.3,.31,.31),big=k==='g'||k==='b',W=big?3.1:0,H=big?.32+L.length*.52:0
sgAdd({x,z,w:big?1.3:.08,d:.08,rot:true,cos:cos(a),sin:sin(a),low:1,fe:bigG(x,z,G=>{G.at(x,y,z,a);let P=(p,d,c)=>G.poly(d<0?p.slice().reverse().map(q=>[q[0],q[1],d]):p.map(q=>[q[0],q[1],d]),p.map(q=>[q[0],q[1]]),LAY.flat,c),ci=(cx,cy,r,n=20)=>[...Array(n).keys()].map(i=>[cx+cos(i/n*PI*2)*r,cy+sin(i/n*PI*2)*r]),re=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]]
if(big){for(let s of [-1,1])G.tube(s*1.05,-.4,0,.045,.045,2+H,LAY.metal,zn,8);let b=1.75;P(re(-W/2,b,W/2,b+H),.06,wh);P(re(-W/2+.05,b+.05,W/2-.05,b+H-.05),.065,k==='g'?gn:bl);P(re(-W/2,b,W/2,b+H),-.05,dk);return}
G.tube(0,-.4,0,.032,.032,k==='m'?1.3:3,LAY.metal,k==='m'?wh:zn,8);if(k==='m'){P(re(-.09,.15,.09,.95),.04,wh);for(let i of [0,1,2])P(re(-.09,.22+i*.26,.09,.35+i*.26),.045,rd);P(re(-.09,.15,.09,.95),-.04,dk);return}
if(k==='rond'){P(ci(0,2.25,.36),.04,wh);P(ci(0,2.25,.33),.046,bl);for(let j=0;j<3;j++){let t0=j*PI*2/3+.35,A=[],n=6;for(let i=0;i<=n;i++){let t=t0+i/n*1.25;A.push([cos(t)*.22,2.25+sin(t)*.22])}for(let i=n;i>=0;i--){let t=t0+i/n*1.25;A.push([cos(t)*.155,2.25+sin(t)*.155])}for(let i=0;i<n;i++)P([A[i],A[i+1],A[2*n-i],A[2*n+1-i]].reverse(),.052,wh);let e=t0;P([[cos(e)*.27,2.25+sin(e)*.27],[cos(e)*.10,2.25+sin(e)*.10],[cos(e-.55)*.2,2.25+sin(e-.55)*.2]].reverse(),.052,wh)}P(ci(0,2.25,.36),-.04,dk)}
else if(k==='nobike'){P(ci(0,2.25,.34),.04,rd);P(ci(0,2.25,.26),.046,wh);for(let s of [-1,1]){P(ci(s*.10,2.2,.075,12),.05,dk);P(ci(s*.10,2.2,.05,12),.054,wh)}P(re(-.1,2.2,.06,2.225),.056,dk);P([[-.02,2.2],[.02,2.2],[.09,2.33],[.05,2.33]],.056,dk);P(ci(0,2.25,.34),-.04,dk)}
else if(k==='give'){P([[-.45,2.62],[0,1.85],[.45,2.62]],.04,rd);P([[-.28,2.53],[0,2.05],[.28,2.53]],.046,wh);P([[-.45,2.62],[0,1.85],[.45,2.62]],-.04,dk)}
else if(k==='dead'){P(re(-.32,1.95,.32,2.59),.04,wh);P(re(-.30,1.97,.30,2.57),.046,bl);P(re(-.05,2.02,.05,2.4),.052,wh);P(re(-.17,2.38,.17,2.49),.053,rd);P(re(-.32,1.95,.32,2.59),-.04,dk)}
else if(k==='warn'){P([[-.45,1.95],[.45,1.95],[0,2.72]],.04,rd);P([[-.32,2.02],[.32,2.02],[0,2.57]],.046,col(.72,.62,.05));P(re(-.03,2.18,.03,2.4),.052,dk);P(ci(0,2.11,.035,8),.052,dk);P([[-.45,1.95],[.45,1.95],[0,2.72]],-.04,dk)}})})
if(big)L.forEach((t,i)=>FCS.push({t,x:x+fx*.075,z:z+fz*.075,y:y+1.75+.16+(L.length-1-i)*.52,w:2.8,h:.46,U:[fz,-fx],st:[k==='g'?'#0f6b3a':'#1a4796','#f4f4f0',0]}))}
function r10Build(){let {R,c}=r10Tri(),X=GEO,cc=col(.46,.45,.43),zn=col(.42,.44,.44),wh=col(.74,.74,.72),t=r10Pole(),F=[-880.5+22-t[0],-423.5+6-t[1]],l=hypot(...F);F=F.map(v=>v/l);let a=atan2(-F[0],F[1])
bigG(c[0],c[1],G=>{G.at(0,0,0,0);R.forEach((p,i)=>{let q=R[(i+1)%R.length],I=v=>{let l=hypot(c[0]-v[0],c[1]-v[1]);return [v[0]+(c[0]-v[0])/l*.17,v[1]+(c[1]-v[1])/l*.17]},A=I(p),B=I(q),Y=(v,h)=>[v[0],geoH(v[0],v[1])+h,v[1]];if(hypot(q[0]-p[0],q[1]-p[1])<.05)return;for(let k of [0,1]){let f=v=>k?v.slice().reverse():v,u=[[0,0],[1,0],[1,.2],[0,.2]];G.poly(f([Y(p,.15),Y(q,.15),Y(B,.15),Y(A,.15)]),u,LAY.concrete,cc);G.poly(f([Y(p,-.2),Y(q,-.2),Y(q,.15),Y(p,.15)]),u,LAY.concrete,cc)}})})
// rabata: niskie krzewy w trzech odcieniach, za nimi wyższe i formowane
let C=[[1.35,1.25,.5],[.72,.95,1.1],[.62,.88,.55],[1.0,1.1,.7]],s=11,rn=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0,n=0;i<1500&&n<96;i++){let p=R[rn()*R.length|0],u=.05+rn()*.6,x=c[0]+(p[0]-c[0])*u,z=c[1]+(p[1]-c[1])*u;if(hypot(x-t[0],z-t[1])<1.1||((x-t[0])*F[0]+(z-t[1])*F[1])>.2)continue;n++;let k=C[n%4];plant(n%3?'bushA':'bushB',x,z,u<.3?1+rn()*.6:.55+rn()*.4,new T.Color(...k))}
for(let [u,h] of [[-3.2,2.3],[-5.6,2.7],[-8,2.2]]){let x=t[0]+F[0]*u+F[1]*.9,z=t[1]+F[1]*u-F[0]*.9;if(gInside(R,x,z))plant('bushB',x,z,h,new T.Color(.7,.95,.55))}
// słup: lampa i tabliczki z nazwami ulic, przed nim dwie białe tablice
let y=geoH(...t);sgAdd({x:t[0],z:t[1],w:.16,d:.16,rot:true,cos:1,sin:0,low:1,fe:bigG(t[0],t[1],G=>{G.at(t[0],y,t[1],a);G.box(-.7,8.1,.1,1.4,.06,.06,LAY.metal,zn);G.box(-1.5,8.05,.1,.55,.1,.24,LAY.metal,col(.30,.31,.32));for(let i of [0,1]){let g=[[.75,2.75],[-.75,2.5]][i];G.box(g[0],g[1],.17,1.3,.24,.03,LAY.metal,col(.02,.085,.36))}})})
let U=[F[1],-F[0]];['Szemrowicka','Wojska Polskiego'].forEach((n,i)=>{let o=i?-.75:.75,h=i?2.5:2.75;FCS.push({t:n,x:t[0]+U[0]*o+F[0]*.2,z:t[1]+U[1]*o+F[1]*.2,y:y+h+.01,w:1.26,h:.22,U,st:['#1a4796','#f4f4f0',0]})})
for(let [o,d,w,h,b] of [[-.9,1.5,1.35,.95,.95],[.35,.35,.75,1.1,2.95]]){let x=t[0]+U[0]*o+F[0]*d,z=t[1]+U[1]*o+F[1]*d;if(b<2)sgAdd({x,z,w:.7,d:.08,rot:true,cos:cos(a),sin:sin(a),low:1,fe:bigG(x,z,G=>{G.at(x,geoH(x,z),z,a);for(let k of [-1,1])G.box(k*(w/2-.04),-.3,0,.06,b+h+.3,.06,LAY.metal,zn);G.box(0,b,0,w,h,.05,LAY.flat,wh)})});else bigG(x,z,G=>{G.at(x,y,z,a);G.box(0,b,-.1,w,h,.05,LAY.flat,wh)})}
// pomarańczowa tablica ze strzałką po drugiej stronie Szemrowickiej
{let x=-880.6,z=-447.6,y=geoH(x,z),f=[.70,.714],a=atan2(-f[0],f[1]),or=col(.74,.27,.08),W=col(.80,.80,.77),U=[f[1],-f[0]];bigG(x,z,G=>{G.at(x,y,z,a);G.box(0,-.4,0,1.7,.75,.6,LAY.concrete,cc);G.box(0,.3,0,1.55,4.5,.34,LAY.flat,or);let P=p=>G.poly(p.map(q=>[q[0],q[1],.18]),p.map(q=>[q[0],q[1]]),LAY.flat,W);P([[-.5,2.62],[.2,2.62],[.2,2.74],[-.5,2.74]]);P([[.2,2.48],[.52,2.68],[.2,2.88]])});sgAdd({x,z,w:.8,d:.25,rot:true,cos:cos(a),sin:sin(a)});FCS.push({t:'150 m',x:x+f[0]*.19,z:z+f[1]*.19,y:y+1.95,w:1.1,h:.42,U,st:['#d9793f','#ffffff',0]});r10Sign(-877.9,-439.6,-.7,-.714,'dead')}
// znaki przy rondzie, obwodnicy i wiaduktach
let G_=(x,z,dx,dz,k,L,g)=>{let p=r10Side(x,z,dx,dz,g);if(p)r10Sign(...p,k,L)}
G_(-330,-1284,1,0,'g',['46 Lubliniec','901 Olesno','Dobrodzień Centrum'],2.6);G_(-70,-1290,-1,0,'g',['46 Opole','901 Olesno','Dobrodzień Centrum'],2.6);G_(-187,-1205,0,-1,'g',['46 Opole','46 Lubliniec'],3.2);G_(-105,-1287,1,0,'g',['46 Lubliniec 26','Częstochowa 53'],2.6);G_(-420,-1276,1,0,'b',['Usługi 400 m'],2.6)
for(let q of [[-232,-1285,1,0],[-146,-1288,-1,0],[-187.6,-1250,0,-1]])G_(...q,'rond');for(let q of [[-390,-1280,1,0],[25,-1294,-1,0]])G_(...q,'warn')
for(let s of [1,-1]){let x=J46[0]+.62*s*26,z=J46[1]+.78*s*26;G_(x,z,-.62*s,-.78*s,'give');G_(x+.62*s*9,z+.78*s*9,-.62*s,-.78*s,'nobike')}
for(let x of [-48,-20,60,88])for(let s of [1,-1])G_(x,-1293,s,0,'m',[],1.1)}
