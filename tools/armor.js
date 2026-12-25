// ===== PANCERZ: grubości płyt, przebicie, kostki reaktywne =====
// [górna płyta, dolna płyta, bok, tył, czoło wieży, bok wieży, tył wieży, strop, jarzmo] w mm, już z pochyleniem; ostatnia liczba: ile razy lepiej płyta trzyma kumulacyjny
const ARC={a:[760,470,125,70,880,260,90,45,560,1.3],b:[620,410,95,55,720,200,75,42,450,1.2],c:[190,150,60,35,260,90,60,41,230,1]},ARK='aaaaabcababbabababbaabbbccbbbbaa',ARX={1:[1,1,1.2,1.3,1,1.1,1.2,1.3,1],8:[1,1,1,1,1.12,1,1,1,1],22:[1,1,1,1,1.15,1,1,1,1],24:[1.35,1.2,1,1,1,1,1,1,1],25:[.75,.8,.7,.9,.75,.7,.7,1,.8]}
const armOf=t=>{let a=ARC[ARK[t]||'b'],x=ARX[t];return x?a.map((v,i)=>i<9?Math.round(v*x[i]/5)*5:v):a}
const PENT={105:[480,430],120:[690,700],125:[670,730],130:[820,800]},penOf=(t,am)=>am===2?(HESH.includes(t)?200:100):(PENT[fleet[t].mm]||PENT[120])[am]
const PLN=['Górna płyta','Dolna płyta','Bok kadłuba','Tył kadłuba','Czoło wieży','Bok wieży','Tył wieży','Strop','Jarzmo działa','Gąsienica']
const pRay=new T.Raycaster
// dokładne miejsce trafienia na siatce czołgu; współrzędne kadłuba albo wieży, przód to -z
function plateAt(b,p,d){pRay.set(p.clone().addScaledVector(d,-1.2),d);pRay.far=9;let L=[];for(let g of [b.body,b.tur,b.gun])for(let m of g.children)if(m.isMesh&&!m.isInstancedMesh&&m.userData.part!==undefined)L.push(m);let h=pRay.intersectObjects(L,false)[0],A=armOf(b.type),f=b.fit,z,part,n,lp,pt
if(h){part=h.object.userData.part;n=h.face.normal.clone();pt=h.point;lp=h.object.worldToLocal(pt.clone())}else{pt=p.clone();let q=armorAt(b,d,p);part=q.top?1:0;lp=(part?b.tur:b.body).worldToLocal(pt.clone());n=q.side===1?V(Math.sign(lp.x)||1,0,0):V(0,0,q.side?1:-1)}
let a=part?b.u:b.a,fw=abs(d.x*sin(a)+d.z*cos(a)),sd=abs(d.x*cos(a)-d.z*sin(a)),hl=hypot(d.x,d.z)||1,c=1;fw/=hl;sd/=hl
if(part===2){z=8;c=max(fw,.4)}
else if(part===1){if(n.y>.88&&abs(n.z)<.3)z=7;else if(n.z>.55&&lp.z>0)z=6;else if(abs(n.x)>.72)z=5;else if(n.z>.2&&lp.z>.3)z=6;else z=4}
else{let front=lp.z<-f.l*.52,low=lp.y<f.deck*.56;if(abs(n.x)>.72)z=low?9:2;else if(lp.z>f.l*.62&&n.z>.25)z=3;else if(front)z=n.y<-.05||lp.y<f.deck*.5?1:0;else if(n.y>.6)z=7;else z=low?9:2}
if(z===4&&sd>fw*1.7)z=5;let nom=z===9?A[2]+25:A[z];if(z===7)c=max(abs(d.y),.2);else if(z===2||z===5||z===9)c=max(sd,.3);else if(z!==8)c=max(fw,.3)
return {z,part,n,lp,pt,nom,c,eff:nom/c,ce:z<2||z===4||z===8?A[9]:z===9?1.4:1.1,side:[0,0,1,2,0,1,2,1,0,1][z]}}
// wynik trafienia; k = losowy rozrzut przebicia
function pierce(o,b,am,p,d,wall=0,k=1){let q=plateAt(b,p,d),e=eraAt(b,q),E=ERAT[b.type],pen=penOf(o.type,am)*k*.75**wall,eff=q.eff*(am===1?q.ce:1);if(e>=0&&am<2)pen*=1-(am?E.ce:E.ke)
q.e=e;q.pen=pen;q.need=eff;q.ric=(am===0&&q.c<.36||am===1&&q.z===7&&q.c<.25)&&[2,5,7,9].includes(q.z)&&q.nom*3>fleet[o.type].mm;q.ok=!q.ric&&pen>=eff;return q}
// ---- kostki: ke i ce = jaka część przebicia znika, gdy kostka wybuchnie; s = [szerokość, wysokość, grubość]
const ERAT={0:{n:'ARAT',ke:.05,ce:.6,s:[.40,.36,.13],sd:[-.78,.72],ts:1,tn:.8},23:{n:'ARAT',ke:.05,ce:.6,s:[.40,.36,.13],sd:[-.78,.72]},24:{n:'ERA',ke:0,ce:.55,s:[.36,.28,.09],gl:1,tf:1,ts:1},
1:{n:'ERA',ke:.1,ce:.6,s:[.46,.34,.11],sd:[-.8,.3],ts:1},12:{n:'ERA',ke:.15,ce:.55,s:[.42,.32,.10],gl:1,tf:1,ts:1,sd:[-.8,-.1]},14:{n:'FY-4',ke:.25,ce:.6,s:[.38,.30,.10],gl:1,tf:1,ts:1,sd:[-.8,.2]},28:{n:'FY-2',ke:.12,ce:.5,s:[.34,.27,.09],gl:1,tf:1,ts:1,sd:[-.8,-.1]},
11:{n:'ERAWA-2',ke:.15,ce:.55,s:[.26,.24,.07],gl:1,tf:1,ts:1,sd:[-.8,.1]},18:{n:'Kontakt-5',ke:.2,ce:.55,s:[.36,.27,.12],gl:1,tf:1,ts:1,sd:[-.8,.1]},29:{n:'Kontakt-5',ke:.2,ce:.55,s:[.36,.27,.12],gl:1,tf:1,ts:1,sd:[-.8,.1]},
2:{n:'Relikt',ke:.35,ce:.65,s:[.38,.29,.13],gl:1,tf:1,ts:1,sd:[-.82,.35]},19:{n:'Relikt',ke:.35,ce:.65,s:[.38,.29,.13],gl:1,tf:1,ts:1,sd:[-.82,.35]},31:{n:'Relikt',ke:.35,ce:.65,s:[.38,.29,.13],gl:1,tf:1,ts:1,sd:[-.82,.35]}}
// mapa głębokości modelu z jednej strony: kostki siadają na prawdziwej powierzchni
function eraMap(g,f){let N=150,S=.065,O=N/2,D=new Float32Array(N*N).fill(1e9),Q=new Float32Array(N*N*3),P=g.attributes.position.array,ix=g.index?.array,n=ix?ix.length:P.length/3,A=[0,0,0],B=[0,0,0],C=[0,0,0];for(let i=0;i<n;i+=3){let a=(ix?ix[i]:i)*3,b=(ix?ix[i+1]:i+1)*3,c=(ix?ix[i+2]:i+2)*3;f(P[a],P[a+1],P[a+2],A);f(P[b],P[b+1],P[b+2],B);f(P[c],P[c+1],P[c+2],C)
let q=(B[0]-A[0])*(C[1]-A[1])-(C[0]-A[0])*(B[1]-A[1]);if(abs(q)<1e-7)continue;let u0=max(0,Math.ceil(min(A[0],B[0],C[0])/S+O)),u1=min(N-1,Math.floor(max(A[0],B[0],C[0])/S+O)),v0=max(0,Math.ceil(min(A[1],B[1],C[1])/S+O)),v1=min(N-1,Math.floor(max(A[1],B[1],C[1])/S+O));if(u0>u1||v0>v1)continue
let nx=(P[b+1]-P[a+1])*(P[c+2]-P[a+2])-(P[b+2]-P[a+2])*(P[c+1]-P[a+1]),ny=(P[b+2]-P[a+2])*(P[c]-P[a])-(P[b]-P[a])*(P[c+2]-P[a+2]),nz=(P[b]-P[a])*(P[c+1]-P[a+1])-(P[b+1]-P[a+1])*(P[c]-P[a]),l=hypot(nx,ny,nz)||1
for(let v=v0;v<=v1;v++)for(let u=u0;u<=u1;u++){let x=(u-O)*S,y=(v-O)*S,s=((x-A[0])*(C[1]-A[1])-(C[0]-A[0])*(y-A[1]))/q,t=((B[0]-A[0])*(y-A[1])-(x-A[0])*(B[1]-A[1]))/q;if(s<-.001||t<-.001||s+t>1.001)continue;let w=A[2]+(B[2]-A[2])*s+(C[2]-A[2])*t,k=v*N+u;if(w<D[k]){D[k]=w;Q[k*3]=nx/l;Q[k*3+1]=ny/l;Q[k*3+2]=nz/l}}}
let at=(u,v)=>{let i=Math.round(u/S+O),j=Math.round(v/S+O),w=1e9,b=-1;for(let a=-1;a<2;a++)for(let c=-1;c<2;c++){let k=(j+c)*N+i+a;if(i+a>=0&&i+a<N&&j+c>=0&&j+c<N&&D[k]<w){w=D[k];b=k}}return b<0?null:{w,n:V(Q[b*3],Q[b*3+1],Q[b*3+2])}}
// kostka siada tylko na płaskim miejscu: rogi muszą leżeć na tej samej płycie
return (u,v,k=0)=>{let [hu,hv,dn,mn,dw,dr]=[[.13,.09,.8,3,.09,.34],[.10,.05,.7,2,.12,.5],[.10,.06,.5,3,.13,.5]][k];let q=at(u,v);if(!q)return null;let c=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>at(u+a*hu,v+b*hv));if(c.some(e=>!e))return null;let W=c.reduce((s,e)=>s+e.w,0)/4;return c.filter(e=>e.n.dot(q.n)>dn).length<mn||abs(W-q.w)>dw||max(...c.map(e=>e.w))-min(...c.map(e=>e.w))>dr?null:q}}
const ERAC={}
function eraSpots(type){if(ERAC[type])return ERAC[type];let E=ERAT[type],f=designs[type],G=models[type]??=buildTank(type),H=[],U=[],[w,h]=E.s
let push=(L,p,n)=>{if(n.lengthSq()<.5||L.some(q=>q.p.distanceTo(p)<w*.8&&q.n.dot(n)>.3))return;L.push({p,n})}
if(E.gl){let m=eraMap(G[0],(x,y,z,o)=>{o[0]=x;o[1]=z;o[2]=-y});for(let r=0;r<4;r++)for(let c=-4;c<5;c++){let x=c*w*1.07,z=-f.l+.34+r*(h*1.12);if(abs(x)>f.w-.42)continue;let q=m(x,z);if(q&&q.n.y>.4&&q.n.z<.08&&-q.w>f.deck-.72)push(H,V(x,-q.w,z),q.n)}}
if(E.sd){let m=eraMap(G[0],(x,y,z,o)=>{o[0]=z;o[1]=y;o[2]=-x});for(let r=0;r<2;r++)for(let z=E.sd[0]*f.l;z<E.sd[1]*f.l;z+=w*1.06){let y=f.deck-.34-r*(h*1.08),q=m(z,y,1);if(!q||q.n.x<.6||-q.w<f.w*.82)continue;for(let s of [1,-1])push(H,V(-q.w*s,y,z),V(q.n.x*s,q.n.y,q.n.z))}}
if(E.tf){let m=eraMap(G[1],(x,y,z,o)=>{o[0]=x;o[1]=y;o[2]=z});for(let r=0;r<2;r++)for(let i=0;i<4;i++){let x=.52+i*w*.98,y=.17+r*h*1.02,q=m(x,y,2);if(!q||q.n.z>-.22||q.w>.2)continue;for(let s of [1,-1])push(U,V(x*s,y,q.w),V(q.n.x*s,q.n.y,q.n.z))}}
if(E.ts){let m=eraMap(G[1],(x,y,z,o)=>{o[0]=z;o[1]=y;o[2]=-x});for(let r=0;r<2;r++)for(let i=0;i<7;i++){let z=-1.75+i*w*1.05,y=.18+r*h*1.04,q=m(z,y,2);if(!q||q.n.x<(E.tn||.45)||-q.w<.75||-q.w>2.1)continue;for(let s of [1,-1])push(U,V(-q.w*s,y,z),V(q.n.x*s,q.n.y,q.n.z))}}
return ERAC[type]=[H,U]}
let eraBox=null;const eraMt={}
function eraGeo(){if(eraBox)return eraBox;let P=[],N=[],I=[],k=.09,F=[[[0,0,1],[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]]]];let q=(a,n)=>{let o=P.length/3;for(let v of a)P.push(v[0]/2,v[1]/2,v[2]);for(let i=0;i<4;i++)N.push(...n);I.push(o,o+1,o+2,o,o+2,o+3)},i=1-k*2;q([[-i,-i,1],[i,-i,1],[i,i,1],[-i,i,1]],[0,0,1]);let R=[[1,0],[0,1],[-1,0],[0,-1]];for(let [x,y] of R){let u=[-y,x],a=(r,s,z)=>[x*r+u[0]*s,y*r+u[1]*s,z];q([a(1,-1,.72),a(1,1,.72),a(i,i,1),a(i,-i,1)],[x*.6,y*.6,.8]);q([a(1,-1,-.35),a(1,1,-.35),a(1,1,.72),a(1,-1,.72)],[x,y,0])}
let g=eraBox=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setIndex(I);return g}
function eraMount(o,type){for(let m of o.erM||[])m.parent?.remove(m);o.erM=null;o.er=null;let E=ERAT[type];if(!E)return;let S=eraSpots(type),mt=eraMt[type]||=new T.MeshStandardMaterial({color:0xffffff,roughness:.86,metalness:.12}),ct=type===18||type===2||type===31?1:CAMO[fleet[type].country]||0,cc=CAMOC[ct]||[0,0],c0=new T.Color(fleet[type].paint),c1=new T.Color(cc[0]),c2=new T.Color(cc[1]),M=new T.Matrix4,X=V(),Y=V(),sc=V(E.s[0]*.97,E.s[1]*.97,E.s[2]);o.er=S.map(l=>new Uint8Array(l.length).fill(1))
o.erM=S.map((l,k)=>{let m=new T.InstancedMesh(eraGeo(),mt,max(1,l.length));m.count=l.length;l.forEach((t,i)=>{Y.set(0,1,0);if(abs(t.n.y)>.8)Y.set(0,0,1);X.crossVectors(Y,t.n).normalize();Y.crossVectors(t.n,X);M.makeBasis(X,Y,t.n).scale(sc).setPosition(t.p);m.setMatrixAt(i,M);let g=Math.floor(t.p.x*1.1+3)*7+Math.floor(t.p.z*.8+9)*13+k*5,q=sin(g*12.9898)*43758.5453,u=q-Math.floor(q),c=cc[0]&&u<.34?c1:cc[1]&&u>.72?c2:c0;m.setColorAt(i,c.clone().multiplyScalar(.74+.16*((i*.618)%1)))});m.castShadow=m.receiveShadow=true;m.frustumCulled=false;(k?o.tur:o.body).add(m);return m})}
// nienaruszona kostka w miejscu trafienia albo -1
function eraAt(b,q){if(!b.er||q.part===2)return -1;let l=ERAC[b.type][q.part],A=b.er[q.part],s=ERAT[b.type].s,m=max(s[0],s[1])*.66,r=-1;for(let i=0;i<l.length;i++)if(A[i]){let d=l[i].p.distanceTo(q.lp);if(d<m&&l[i].n.dot(q.n)>.1){m=d;r=i}}return r}
function eraPop(b,k,i,quiet){if(!b.er?.[k]?.[i])return;b.er[k][i]=0;let m=b.erM[k];m.setMatrixAt(i,new T.Matrix4().makeScale(0,0,0));m.instanceMatrix.needsUpdate=true;if(quiet)return;let t=ERAC[b.type][k][i],G=k?b.tur:b.body,p=G.localToWorld(t.p.clone()),n=t.n.clone().transformDirection(G.matrixWorld);if(dist(b,me)>260)return
emit(1,p.clone().addScaledVector(n,.2),n.clone().multiplyScalar(3),{s0:.5,s1:2.1,life:.16,dr:3});for(let j=0;j<14;j++)emit(2,p,n.clone().multiplyScalar(R(4,13)).add(rv(4,3)),{s0:.03,l:.25,life:R(.2,.6),c:0xffb050,g:12});for(let j=0;j<4;j++)emit(0,p.clone().addScaledVector(n,.3),n.clone().multiplyScalar(R(1,4)).add(rv(.7,.5)),{s0:.4,s1:R(1.5,2.8),life:R(.8,1.8),c:0x4a4743,a:.5,dr:2});boomAt(p,.42)}
function eraHit(o,b,L){if(!L.length)return;if(!pvp){for(let [k,i] of L)eraPop(b,k,i);return}let m={t:'era',to:b.id,l:L.slice(0,12)};o.ai?NET.hostMsg(m,o.id):NET.send(m)}
const eraOk=m=>Array.isArray(m.l)&&m.l.length<13&&m.l.every(e=>Array.isArray(e)&&(e[0]===0||e[0]===1)&&Number.isInteger(e[1])&&e[1]>=0&&e[1]<200)
function eraBlast(b,q,r){let L=[];if(b.er&&q.part<2)ERAC[b.type][q.part].forEach((t,i)=>{if(b.er[q.part][i]&&t.p.distanceTo(q.lp)<r)L.push([q.part,i])});return L}
// trafienie w czołg: przebicie, rykoszet, kostka; zwraca obrażenia i opis
function hitTank(o,b,s,h,d,base){let am=s.am,q=pierce(o,b,am,h.point,d,s.pen||0,range(.85,1.15)),dmg=0,msg,L=q.e>=0?[[q.part,q.e]]:[]
if(am===2){L=eraBlast(b,q,.75);if(q.ok){dmg=base;msg='Przebicie'}else{dmg=base*(q.eff>300?.22:.42);msg='Wybuch na pancerzu'}}
else if(q.ric)msg='Rykoszet';else if(q.ok){dmg=base;msg='Przebicie'}else msg=L.length?'Pancerz reaktywny zatrzymał pocisk':'Nie przebito'
if(q.ric)L=[];eraHit(o,b,L);if(dmg)msg+=', '+PLN[q.z].toLowerCase();else if(!q.ric&&!L.length)msg+=': '+PLN[q.z].toLowerCase();return [dmg,msg,q]}
// podpowiedź przy celowniku
let armI=null,armT=0
function armHint(){if(age<armT&&armT-age<1)return armI;armT=age+.12;armI=null;let u=aimHit?.unit;if(!u||!(u.hp>0)||!foe(me,u))return null;let am=me.ammo||0,q=pierce(me,u,am,aimHit.point,dir(me.u,me.p),0);armI={t:q.ric?'Rykoszet':PLN[q.z]+' '+Math.min(999,Math.round(q.need))+' mm'+(q.e>=0?' + '+ERAT[u.type].n:''),c:q.ric?2:q.pen>q.need*1.15?0:q.pen<q.need*.85?2:1};return armI}
