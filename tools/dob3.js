// ===== DOBRODZIEŃ 3 (mapa 9): układ, teren i zwykłe domy z mapy 8; rynek, Lubliniecka, zalew, wiadukty i budynki z nagrań z mapy 6 =====
// Świat stoi we współrzędnych mapy 6 (przesunięcie o 169, 212 i 24 m w dół), więc wszystko, co na niej opisano ręcznie, trafia na swoje miejsce.
let BOX=0,BOZ=0,BOY=0
const D3P={xa:478,xb:905,za:-640,zb:-228},D3S={260:34,57:14,302:14}
GX[9]={...GX[8],pl:1,paved:GX[6].paved,races:GX[6].races.map(r=>({...r,id:'h'+r.id})),gar:GX[6].gar,traps:GX[6].traps}
LMK[9]=LMK[6]
function d3Src({M,p}){let m=q=>[q[0]+BOX,q[1]+BOZ,...q.slice(2)];return {p,M:{...M,places:M.places.map(q=>[q[0],q[1],m(q[2]),q[3].map(m)]),poi:M.poi.map(([x,z,t])=>[x+BOX*10,z+BOZ*10,t]),fuel:M.fuel.map(f=>f.length>4&&f[3]!==undefined?[f[0]+BOX,f[1]+BOZ,f[2],f[3]+BOX,f[4]+BOZ,...f.slice(5)]:m(f)),obj:M.obj.map(o=>o[0]==='line'?[o[0],o[1],o[2].map(m),...o.slice(3)]:[o[0],o[1],o[2]+BOX,o[3]+BOZ,...o.slice(4)]),culv:(M.culv||[]).map(c=>[c[0]+BOX,c[1]+BOZ,c[2]+BOX,c[3]+BOZ]),res:M.res.map(r=>[r[0],...r.slice(1).map(m)]),bri:M.bri.map(b=>({...b,p:b.p.map(q=>[q[0]+BOX,q[1]+BOZ,q[2]+BOY])})),towers:M.towers.map(t=>[t[0]+BOX*10,t[1]+BOZ*10,...t.slice(2)])}}}
// odległość od osi ulic z nagrań
function d3Zone(A){let S=[];for(let r of A.rr){let t=r.n==='Lubliniecka'||r.n==='Plac Wolności'?()=>1:r.n==='Piastowska'?p=>p[1]<330:null;if(t)for(let i=1;i<r.p.length;i++)if(t(r.p[i])&&t(r.p[i-1]))S.push([...r.p[i-1],...r.p[i]])}
let H=new Map;for(let s of S){let L=hypot(s[2]-s[0],s[3]-s[1]),n=Math.ceil(L/40),K=new Set;for(let t=0;t<=n;t++)for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)K.add((Math.floor((s[0]+(s[2]-s[0])*t/n)/60)+a)*4096+Math.floor((s[1]+(s[3]-s[1])*t/n)/60)+b);for(let k of K)H.has(k)?H.get(k).push(s):H.set(k,[s])}
let rd=(x,z)=>{let m=99;for(let s of H.get(Math.floor(x/60)*4096+Math.floor(z/60))||[]){let X=s[2]-s[0],Z=s[3]-s[1],t=clamp(((x-s[0])*X+(z-s[1])*Z)/(X*X+Z*Z||1),0,1);m=min(m,hypot(s[0]+X*t-x,s[1]+Z*t-z))}return m},box=(x,z)=>x>D3P.xa&&x<D3P.xb&&z>D3P.za&&z<D3P.zb||x>-272&&x<-24&&z>-262&&z<-160,sp=[];for(let b of A.bld)if(D3S[b.id])sp.push([b.x,b.z,D3S[b.id]])
let at=(x,z,w=34)=>box(x,z)||rd(x,z)<w||sp.some(s=>hypot(s[0]-x,s[1]-z)<s[2]);return {at,rd,box,sp,bl:B=>at(B.x,B.z,0)||B.rc.some(q=>rd(q.x,q.z)-min(q.L,q.Q)/2<21)}}
const d3Yard=(x,z)=>{let c=cos(YD.a),s=sin(YD.a),X=x-YD.o[0],Z=z-YD.o[1],u=X*c+Z*s,v=X*s-Z*c;return u>-7&&u<38&&v>6.8&&v<10.5||u>YD.g0-1.2&&u<YD.g1+1.2&&v>6&&v<38}
// podział łamanej: zostają kawałki, dla których f zwraca prawdę
function d3Cut(P,f){let o=[],c=[];for(let i=0;i<P.length;i++){if(f(P[i])){c.push(P[i])}else{if(c.length>1)o.push(c);c=[]}}if(c.length>1)o.push(c);return o}
function d3Mix(E,M){let c6=GCACHE[6];GCACHE[6]=null;let gx=GOX,gz=GOZ,A=geoParse(6);GCACHE[6]=c6;GOX=gx;GOZ=gz;let Z=E.d3=d3Zone(A),mid=p=>p[p.length>>1],on=r=>{let n=0;for(let q of r.p)n+=Z.at(q[0],q[1])?1:0;return n>r.p.length*.6}
// budynki: z mapy 6 to, co było na nagraniach; reszta z mapy 8, bez nachodzenia na siebie
let up=B=>B.x<-20&&B.z<-440&&!Z.at(B.x,B.z),T_=A.bld.filter(B=>Z.bl(B)||B.ph&&!up(B)),G=new Map,ins=(q,x,z,m)=>{let c=cos(q.a),s=sin(q.a),X=x-q.x,Y=z-q.z;return abs(X*c+Y*s)<q.L/2+m&&abs(-X*s+Y*c)<q.Q/2+m},key=(x,z)=>Math.floor(x/40)*4096+Math.floor(z/40);for(let B of T_)for(let q of B.rc)for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){let k=key(q.x+a*40,q.z+b*40);G.has(k)?G.get(k).push(q):G.set(k,[q])}
let hit=B=>B.rc.some(q=>{let c=cos(q.a),s=sin(q.a),l=G.get(key(q.x,q.z));if(!l)return 0;for(let u of [-.5,-.25,0,.25,.5])for(let v of [-.5,0,.5]){let x=q.x+u*q.L*c-v*q.Q*s,z=q.z+u*q.L*s+v*q.Q*c;if(l.some(o=>ins(o,x,z,-.3)))return 1}return l.some(o=>ins(q,o.x,o.z,0))}),n8=E.bld.length;E.bld=E.bld.filter(B=>!Z.bl(B)&&!hit(B));for(let B of E.bld)B.id+=1e4;for(let B of T_){B.d6=1;B.fcn=undefined}E.d3n=[n8,E.bld.length,T_.length];E.bld=[...T_,...E.bld]
// zieleń, płoty, ścieżki, wody
E.tr=[...A.tr.filter(q=>Z.at(q[0],q[1])),...E.tr.filter(q=>!Z.at(q[0],q[1]))].filter(q=>!d3Yard(q[0],q[1]));E.fen=[...A.fen.filter(f=>Z.at(...mid(f.p))).map(f=>({...f,k:f.k===2?2:f.k===1?1:0})),...E.fen.filter(f=>!Z.at(...mid(f.p)))];E.ex=[...E.ex.filter(r=>!on(r)),...A.ex.filter(on)]
{let g=1024,F=new Uint8Array(E.fh);for(let j=0;j<g;j++)for(let i=0;i<g;i++)if(F[j*g+i]&&Z.at(i*10-BHW+E.wx+5,j*10-BHW+E.wz+5))F[j*g+i]=0;E.fh=F}
{let P=b=>(b[0]+b[1])/2>D3P.xa&&(b[0]+b[1])/2<D3P.xb&&(b[2]+b[3])/2>D3P.za&&(b[2]+b[3])/2<D3P.zb-0,Q=A.wat.filter(w=>P(w.b)),big=Q.findIndex(w=>w.b[1]-w.b[0]>150);E.wat=E.wat.filter(w=>!P(w.b));let [L]=Q.splice(big,1);E.wat.splice(2,0,L);E.wat.push(...Q)}
E.land=[...E.land.filter(q=>!(q.k>9&&q.b[0]<-60&&q.b[1]>-250&&q.b[2]<-170&&q.b[3]>-250&&q.b[1]-q.b[0]<260)),...E.paved.map(([k,p])=>({k,p,b:gBox(p)}))]
E.obj=E.obj.flatMap(o=>{if(o[0]!=='line')return /signals|give|stop/.test(o[0])||!Z.at(o[2],o[3],16)&&!/^look|^tow2/.test(o[0])||!Z.at(o[2],o[3])?[o]:[];if(o[1])return [o];return d3Cut(o[2],p=>!Z.at(p[0],p[1],24)).map(p=>[o[0],o[1],p,...o.slice(3)])})
// szerokości ulic z nagrań
for(let r of E.rr)if(r.n==='Lubliniecka'||r.n==='Plac Wolności'||r.n==='Piastowska'&&r.p.every(p=>p[1]<330)){let [x,z]=mid(r.p),b=null,m=20;for(let q of A.rr)if(q.n===r.n&&!q.vd)for(let i=1;i<q.p.length;i++){let d=onSeg(q.p[i-1],q.p[i],x,z)[1];if(d<m){m=d;b=q}}if(b)r.w=r.n==='Lubliniecka'?4:b.w;r.bi=0}
for(let r of E.ex)if(r.bi&&r.p.some(p=>hypot(p[0]+53,p[1]+3)<14))r.bi=0
// te mosty mają własne modele z mapy 6
let ow=[...VDT.map(v=>v.c),[-53,-3],[849,-480]];E.vbr=M.bri.filter(b=>{let q=mid(b.p);return VDT.some(v=>hypot(v.c[0]-q[0],v.c[1]-q[1])<45)});M.bri=M.bri.map(b=>{let q=mid(b.p);return ow.some(c=>hypot(c[0]-q[0],c[1]-q[1])<45)||Z.box(q[0],q[1])?{...b,p:[]}:b})
let I=E.rr.findIndex(r=>r.n==='Lubliniecka'&&r.p.some(p=>hypot(p[0]+89,p[1]+240)<2.5));if(I>=0)E.rr.unshift(...E.rr.splice(I,1));return M}
// koryto pod mostkiem na Piastowskiej; dalsze odcinki rzeczki zostają
function d3Creek(E){let S=E.str;E.str=[];sqFix(E);let own=E.str;E.str=[...S.flatMap(s=>d3Cut(s.p,p=>!(p[0]>-57&&p[0]<-24&&abs(p[1])<15)).map(p=>({...s,p}))),...own]}
// miejsca urządzone ręcznie: bez losowych drzew
const d3Ban=(x,z,m)=>sqD(x,z)<m||x>-262&&x<-24&&z<-168&&z>-262&&sqBox(x,z)
// model terenu mapy 8 nie ma mostów, a przebieg wiaduktów liczy się z wysokości jezdni: pomost z danych wraca na chwilę do terenu
function d3Deck(E){for(let b of E.vbr){let P=b.p,W=b.w+4.2;for(let i=1;i<P.length;i++){let [x0,z0,y0]=P[i-1],[x1,z1,y1]=P[i],L=hypot(x1-x0,z1-z0);if(L<.1)continue;let ux=(x1-x0)/L,uz=(z1-z0)/L;vdNode(E,(k,x,z)=>{let s=(x-x0)*ux+(z-z0)*uz,l=abs((z-z0)*ux-(x-x0)*uz);if(l>W||s<(i===1?-4:0)||s>L+(i===P.length-1?4:0))return;E.H[k]=max(E.H[k],y0+(y1-y0)*clamp(s/L,0,1))},(x0+x1)/2,(z0+z1)/2,L/2+W+5)}}}
