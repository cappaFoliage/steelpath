// ===== DOBRODZIEŃ 3: skrzyżowania i wiadukty według zdjęć z „miejsca" (2.24) =====
let isleG=null,R9=null
// ramię drogi liczone od skrzyżowania: d metrów od niego, o w prawo dla jadącego w jego stronę
function r9Arm(R,x,z,tx,tz,need=60,same=0){let P=null,used=new Set,name='',grab=(x,z,tx,tz,m,c0)=>{let b=null,bc=c0;for(let r of R){if(r.vd||used.has(r)||same&&(!r.o||r.n.split(';')[0]!==name))continue;for(let e of [0,1]){let p=e?r.p.slice().reverse():r.p;if(hypot(p[0][0]-x,p[0][1]-z)>m)continue;let q=p[min(2,p.length-1)],l=hypot(q[0]-p[0][0],q[1]-p[0][1])||1,c=((q[0]-p[0][0])*tx+(q[1]-p[0][1])*tz)/l;if(c>bc){bc=c;b=[r,p]}}}return b},k=same;same=0;let a=grab(x,z,tx,tz,4,.6);if(!a)return null;same=k;used.add(a[0]);name=(a[0].n||'').split(';')[0];P=a[1].slice();let rs=[a[0]]
for(;;){let S=[0];for(let i=1;i<P.length;i++)S.push(S[i-1]+hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));let L=S.at(-1),at=d=>{d=clamp(d,0,L);let i=1;while(i<P.length-1&&S[i]<d)i++;let t=(d-S[i-1])/(S[i]-S[i-1]||1);return [P[i-1][0]+(P[i][0]-P[i-1][0])*t,P[i-1][1]+(P[i][1]-P[i-1][1])*t]};if(L<need){let e=P.at(-1),f=P.at(-2),l=hypot(e[0]-f[0],e[1]-f[1])||1,n=grab(...e,(e[0]-f[0])/l,(e[1]-f[1])/l,.7,.8);if(n){used.add(n[0]);rs.push(n[0]);P.push(...n[1].slice(1));continue}}
return {L,P,rs,at,dir:d=>{let a=at(d-2.5),b=at(d+2.5),l=hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[0]-a[0])/l,(b[1]-a[1])/l]},p(d,o){let [x,z]=at(d),[ux,uz]=this.dir(d);return [x+uz*o,z-ux*o]}}}}
const r9Lp=(d,a,b,x,y)=>x+(y-x)*clamp((d-a)/(b-a),0,1)
// barierki i wysepki w miejscach, gdzie dwie jezdnie schodzą się w jedną
const r9In=(x,z)=>level===9&&z<-1255&&z>-1305
const r9X=(x,z)=>!r9In(x,z)?0:x>-35&&x<23?2.25*(x+35)/57:x<-351&&x>-410?2.25*(-351-x)/58:0
const r9No=(x,z)=>r9In(x,z)&&(x>-36&&x<23||x<-349&&x>-411)
// zmiany w danych, zanim powstanie teren i sieć dróg
const J46=[-1307.2,-952]
function r9Parse(E){let near=(r,x,z,d)=>r.p.some(p=>hypot(p[0]-x,p[1]-z)<d)
// podział drogi w odległości d od końca leżącego na skrzyżowaniu
let split=(x,z,f,d,g)=>{for(let r of E.rr.slice()){if(!f(r)||r.vd)continue;for(let e of [0,1]){let p=e?r.p.at(-1):r.p[0];if(hypot(p[0]-x,p[1]-z)>3)continue;let P=e?r.p.slice().reverse():r.p.slice(),W=e?r.wk.slice().reverse():r.wk.slice(),s=0,i=1;for(;i<P.length;i++){let l=hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);if(s+l>=d){let t=(d-s)/l,q=[P[i-1][0]+(P[i][0]-P[i-1][0])*t,P[i-1][1]+(P[i][1]-P[i-1][1])*t],a=P.slice(0,i).concat([q]),b=[[...q]].concat(P.slice(i)),wa=W.slice(0,i).concat([W[i]]),wb=[W[i]].concat(W.slice(i));if(e){a.reverse();b.reverse();wa.reverse();wb.reverse()}let n={...r,p:a,wk:wa};r.p=b;r.wk=wb;E.rr.push(n);g(n);break}s+=l}if(i>=P.length)g(r);break}}}
let sz=r=>r.n==='Szemrowicka'
split(...J46,sz,62,r=>{r.nl=1});split(...J46,sz,30,r=>{r.nl=1;r.w=4.6});split(-880.5,-423.5,sz,44,r=>{r.nl=1})
for(let r of E.rr){if(r.k!==2)continue;let n=r.n||'';if(!n&&!r.o||/^(Rzędowicka|Dobrodzieńska)/.test(n)&&r.p.some(p=>hypot(p[0]-36,p[1]+1295)<330)){r.nl=1;if(n&&n!=='')r.w=max(r.w,3)}
if(n==='Wojska Polskiego'&&near(r,-890,-425,60))r.nl=1;if(!n&&near(r,-905,-450,14)&&r.w>3)r.w=2.85
if(/46;901/.test(n)&&r.ln===3&&near(r,...J46,3))r.nl=1
if(/46/.test(n)&&r.o&&!isRing(r)&&r9In9(r)){r.nl=1;r.w=3.5}
// cicha droga przez wiadukt „środek": bez ruchu i bez linii
if(!n&&(r.loop||r.p.some(p=>p[0]>600&&p[0]<665&&p[1]<-1060&&p[1]>-1430))){r.nl=1;if(near(r,632,-1256,34)||r.vd&&near(r,632,-1256,6)){}
r.nt=1}}
// chodników przy skrzyżowaniu z obwodnicą nie ma
for(let r of E.rr)if(sz(r)&&r.wk)r.wk=r.wk.map((w,i)=>hypot(r.p[i][0]-J46[0],r.p[i][1]-J46[1])<150?[0,0]:w)
// trójkąt przy Wojska Polskiego: sama zieleń urządzona ręcznie
let tri=(x,z)=>gInside(R9T,x,z);E.tr=E.tr.filter(q=>!tri(q[0],q[1]));E.fen=E.fen.filter(f=>!f.p.some(p=>tri(...p)));E.land=E.land.filter(q=>!(q.k>9&&(q.b[1]-q.b[0])*(q.b[3]-q.b[2])<1500&&tri((q.b[0]+q.b[1])/2,(q.b[2]+q.b[3])/2)))}
const r9In9=r=>r.p.every(p=>p[1]<-1255&&p[1]>-1305&&p[0]>-412&&p[0]<24)
const R9T=[[-911,-431],[-899.5,-452.5],[-882.5,-434],[-885.5,-427.2]]
// malowanie i dodatkowy asfalt
function road9(D){R9=null;if(level!==9||!GEO.big)return;let X=GEO,WH=[1,30,99,1],AS=[1,5,99,0],pv=[],C=X.cross||[];R9={isl:[],pv}
let quad=(a,b,c,d,at=WH,y=.092)=>D.add([a,b,c,d].map(p=>[p[0],p[1],0,0,...at]),y),cr=p=>C.some(c=>hypot(c[0]-p[0],c[1]-p[1])<5.2)
let line=(A,d0,d1,f,w=.12,on=0,off=0)=>{let F=typeof f==='function'?f:()=>f,seg=(a,b)=>{if(!cr(A.at((a+b)/2)))quad(A.p(a,F(a)-w/2),A.p(b,F(b)-w/2),A.p(b,F(b)+w/2),A.p(a,F(a)+w/2))};for(let d=d0;d<d1-.05;){let e=min(d1,d+(on||3));seg(d,e);d=e+off}}
let dbl=(A,a,b,f)=>{let F=typeof f==='function'?f:()=>f;line(A,a,b,d=>F(d)-.13);line(A,a,b,d=>F(d)+.13)}
let hatch=(A,d0,d1,fa,fb,k=1)=>{for(let d=d0+.6;d<d1-.6;d+=3.2){let a=fa(d),b=fb(d),h=min(2.6,b-a)*k;if(b-a<.35)continue;quad(A.p(d,a),A.p(d+.75,a),A.p(d+.75+h,b),A.p(d+h,b))}}
let mask=(p,w)=>{pv.push({k:2,w,p});gStroke(p,-w,w,(x,z)=>{let i=(x-WX+RW/2|0)+(z-WZ+RD/2|0)*RW;if(surfMap)surfMap[i]=surfMap[i]&12|1},.7)}
let pave=(A,d0,d1,fa,fb,ty=5)=>{let n=max(1,Math.ceil((d1-d0)/3)),M=[],w=9;for(let i=0;i<n;i++){let a=d0+(d1-d0)*i/n,b=d0+(d1-d0)*(i+1)/n;quad(A.p(a,fa(a)),A.p(b,fa(b)),A.p(b,fb(b)),A.p(a,fb(a)),[1,ty,99,0],.057);let m=(a+b)/2;mask([A.p(a,(fa(a)+fb(a))/2),A.p(b,(fa(b)+fb(b))/2)],(fb(m)-fa(m))/2)}}
let tri=(A,d,a,b)=>{let n=max(1,Math.round((b-a)/.8)),s=(b-a)/n;for(let i=0;i<n;i++){let m=a+s*(i+.5);D.add([A.p(d,m-.27),A.p(d,m+.27),A.p(d+.75,m)].map(p=>[p[0],p[1],0,0,...WH]),.092)}}
let arrow=(A,d,o,k)=>{let P=(...L)=>D.add(L.map(([x,y])=>{let p=A.p(d-y*(A.s||1),(o+x)*(A.s||1));return [p[0],p[1],0,0,...WH]}),.092),sh=y=>P([-.08,0],[.08,0],[.08,y],[-.08,y]);if(k==='M'){P([.55,0],[.72,0],[-.24,3.2],[-.41,3.2]);P([-.78,2.95],[.13,3.3],[-.78,4.6]);return}
if(/S/.test(k)){sh(3.5);P([-.32,3.4],[.32,3.4],[0,5.2])}else sh(2.6);for(let s of [/L/.test(k)?-1:0,/R/.test(k)?1:0])if(s){P([0,1.7],[s*.62,2.5],[s*.62,2.7],[0,2.1]);P([s*.58,2.15],[s*.58,3.05],[s*1.2,2.6])}}
let isle=(A,d0,d1,f,st=1.5,n0=1,n1=1)=>{let R=[];for(let d=d0;d<=d1+.01;d+=st){let [a,b]=f(d);R.push([A.p(d,a),A.p(d,b)])}if(R.length>2)R9.isl.push([R,n0,n1])}
let lane=(A,d0,d1,f,own=0)=>{let N=NODES,on=(x,z)=>{let m=9,b=0;for(let d=d0;d<=d1;d+=1.5){let p=A.at(d),q=hypot(p[0]-x,p[1]-z);if(q<m){m=q;b=d}}return m<1.6?b:null};for(let i=0;i<N.length;i++){if(hypot(N[i].x-A.P[0][0],N[i].z-A.P[0][1])>A.L+20||on(N[i].x,N[i].z)===null)continue;for(let e of N[i].e){let m=N[e[0]];if(on(m.x,m.z)===null)continue;let d=on((N[i].x+m.x)/2,(N[i].z+m.z)/2);if(d!==null)e[5]=f(d)}}}
let T=(x,z,tx,tz,n)=>r9Arm(RR,x,z,tx,tz,n)
// --- Szemrowicka i obwodnica: pas do skrętu w lewo, podwójna ciągła, pole wyłączone
for(let s of [1,-1]){let A=T(...J46,.64*s,-.76*s,150);if(!A)continue;let E=A.L-1,l1=d=>r9Lp(d,75,min(135,E),-1.75,0),l2=d=>r9Lp(d,75,min(135,E),1.6,0),r=d=>r9Lp(d,75,min(135,E),5.35,3.75),Z=min(135,E)
dbl(A,11,75,-1.75);line(A,11,32,1.6);line(A,32,75,1.6,.12,2,2);line(A,75,Z,l1);line(A,75,Z,l2);hatch(A,77,Z,l1,l2);if(E>Z)dbl(A,Z,E,0);line(A,11,E,r);line(A,11,E,d=>-r(d));if(E>75){line(A,75,E,5.35);line(A,75,E,-5.35);hatch(A,85,E,r,()=>5.35);hatch(A,85,E,()=>-5.35,d=>-r(d),-1)}
quad(A.p(9.75,-1.6),A.p(9.75,.3),A.p(10.2,.3),A.p(10.2,-1.6));for(let d of [20,44]){arrow(A,d,-.07,'L');arrow(A,d,3.5,'SR')}lane(A,0,E,d=>r9Lp(d,75,Z,3.5,1.9))
// boczna droga: szersze gardło, wysepka w kształcie łezki i zakreskowany klin
let B=T(...J46,.62*s,.78*s,80);if(!B)continue;let h=d=>r9Lp(d,30,62,4.6,2.8);pave(B,28,62,d=>-h(d),h);isle(B,12.5,38,d=>{let w=d<16?.35+(d-12.5)*.26:r9Lp(d,16,38,1.26,.3);return [-w,w]})
line(B,11,62,d=>h(d)-.28);line(B,11,62,d=>.28-h(d));let k=d=>r9Lp(d,38,60,.45,.02);line(B,38.5,60,k);line(B,38.5,60,d=>-k(d));hatch(B,39,56,d=>-k(d),k);quad(B.p(8.8,2.4),B.p(8.8,4.25),B.p(9.25,4.25),B.p(9.25,2.4));lane(B,0,62,d=>r9Lp(d,30,62,2.75,1.4))}
// --- rondo: dwa pasy przy samym rondzie, dalej jeden; pas zanika za strzałkami, na końcu jezdnie schodzą się w jedną
{let ends=[[-197,-1267.5,-1,0,0],[-212.3,-1285.8,-1,0,1],[-178.1,-1274.8,1,0,1],[-166.8,-1288.3,1,0,0]],fd=(x0,s,ex)=>{let b=null,m=30;for(let r of RR){if(r.vd||!r.o||isRing(r)||!/46/.test(r.n)||!r9In9(r))continue;let p=ex?r.p[0]:r.p.at(-1),d=abs(p[0]-x0)+abs(p[1]+1281)*.2;if((r.p.at(-1)[0]-r.p[0][0])*s*(ex?1:-1)>0&&d<m){m=d;b=[r,p]}}return b},A_=[]
for(let [x,z,s,,ex] of ends){let q=fd(s<0?-212:-172,s,ex);if(!q)continue;let A=r9Arm(RR,q[1][0],q[1][1],s,0,190,1);if(!A)continue;A.s=ex?-1:1;A.jd=57;A_.push([A,s,ex])}
for(let [A,s,ex] of A_){let S=A.s,L=A.L-.5,J=L-A.jd,t0=s>0?62:ex?100:72,t1=t0+34,P=f=>d=>S*f(d),lf=d=>r9Lp(d,J,L,-3.15,0),rt=d=>d<J?r9Lp(d,t0,t1,3.15,.4):r9Lp(d,J,L,.4,3.75),ed=d=>r9Lp(d,J,L,3.15,5.35)
line(A,8,L,P(lf));line(A,8,L,P(ed));line(A,t0,L,P(rt));if(ex)line(A,8,t0+6,0,.12,2,2);else{line(A,8,28,0);line(A,28,t0+4,0,.12,2,2)}
S>0?hatch(A,t0+8,L,rt,ed,-1):hatch(A,t0+8,L,d=>-ed(d),d=>-rt(d));pave(A,J,L,P(d=>ex?r9Lp(d,J,L,3.5,5.75):2),P(d=>ex?2:r9Lp(d,J,L,3.5,5.75)))
if(ex)for(let d of [t0-32,t0-10]){arrow(A,d,1.6,'M');arrow(A,d,-1.6,'S')}else for(let d of [21,46]){arrow(A,d,-1.6,'LS');arrow(A,d,1.6,'SR')}
let own=d=>d<t0?null:d<J?r9Lp(d,t0,t1,0,-1.4):r9Lp(d,J,L,-1.4,1.9);lane(A,t0,A.L,own)
// między jezdniami: wysepka zwężająca się przed złączeniem, potem kreski
if(!ex){let O=A_.find(q=>q[1]===s&&q[2])?.[0];if(!O)continue;let sep=d=>{let p=A.at(d),m=99;for(let e=max(0,d-25);e<d+25;e+=1)m=min(m,hypot(O.at(e)[0]-p[0],O.at(e)[1]-p[1]));return m},a=d=>-(sep(d)+lf(d)),I=0;for(let d=J;d<L;d+=1.5)if(lf(d)-a(d)>1.35)I=d;else break;if(I>J+6)isle(A,J,I,d=>[a(d)+.35,lf(d)-.35],1.5,0,1);hatch(A,max(I,J)+2,L-3,a,lf)}}}
// --- Szemrowicka i Wojska Polskiego: trójkąty ustąpienia i krótka podwójna linia
{let A=T(-880.5,-423.5,-.6,-.7,50);if(A){tri(A,5.6,.2,2.6);dbl(A,8,24,0);line(A,26,44,0,.12,2,3)}let B=T(-914.9,-431.5,.4,-.9,20);if(B)tri(B,4.4,.2,2.6)}
// --- łagodne wloty: zaokrąglone narożniki dróg poza zabudową
{let H=new Map,id=p=>{let b=-1,m=3.1;for(let i=0;i<NODES.length;i++){let n=NODES[i],d=abs(n.x-p[0])>3.1?9:hypot(n.x-p[0],n.z-p[1]);if(d<m){m=d;b=i}}return b},J=NODES.filter(n=>n.j&&n.k===2&&(!X.nr(n.x,n.z)||hypot(n.x-J46[0],n.z-J46[1])<110)&&!HRN?.has(Math.round(n.x)+','+Math.round(n.z)));R9.fil=0
let G=new Map;for(let r of RR){if(r.vd&&!r.nl)continue;r.p.forEach((p,i)=>{let k=Math.floor(p[0]/8)*8192+Math.floor(p[1]/8);(G.get(k)||G.set(k,[]).get(k)).push([r,i])})}
for(let n of J){let E=[];for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let [r,i] of G.get((Math.floor(n.x/8)+a)*8192+Math.floor(n.z/8)+b)||[]){if(hypot(r.p[i][0]-n.x,r.p[i][1]-n.z)>.6)continue;for(let j of [i-1,i+1]){let q=r.p[j];if(!q)continue;let l=hypot(q[0]-n.x,q[1]-n.z);if(l>.6)E.push({a:atan2(q[1]-n.z,q[0]-n.x),u:[(q[0]-n.x)/l,(q[1]-n.z)/l],w:r.w,o:r.o&&/46/.test(r.n),k:r.k})}}
if(E.length<3||E.some(e=>e.o||e.k!==2))continue;E.sort((a,b)=>a.a-b.a);E.forEach((e,i)=>{let f=E[(i+1)%E.length],t=(f.a-e.a+PI*2)%(PI*2);if(t<.5||t>2.7)return;// prawa krawędź pierwszej i lewa drugiej
let n1=[-e.u[1],e.u[0]],n2=[f.u[1],-f.u[0]],P=[n.x+n1[0]*e.w,n.z+n1[1]*e.w],Q=[n.x+n2[0]*f.w,n.z+n2[1]*f.w],D_=e.u[0]*f.u[1]-e.u[1]*f.u[0],s=((Q[0]-P[0])*f.u[1]-(Q[1]-P[1])*f.u[0])/D_,c=[P[0]+e.u[0]*s,P[1]+e.u[1]*s];if(hypot(c[0]-n.x,c[1]-n.z)>22)return
let R=min(13,(max(e.w,f.w)>4?12:9)*clamp(t/1.57,.6,1.25)),A=[c[0]+e.u[0]*R,c[1]+e.u[1]*R],B=[c[0]+f.u[0]*R,c[1]+f.u[1]*R],K=[];for(let k=0;k<=8;k++){let h=k/8;K.push([A[0]*(1-h)**2+2*c[0]*h*(1-h)+B[0]*h*h,A[1]*(1-h)**2+2*c[1]*h*(1-h)+B[1]*h*h])}
let in_=[c[0]-(e.u[0]+f.u[0])*.6,c[1]-(e.u[1]+f.u[1])*.6],a0=[A[0]-n1[0]*.6,A[1]-n1[1]*.6],b0=[B[0]-n2[0]*.6,B[1]-n2[1]*.6],Y=[a0,...K,b0];for(let k=1;k<Y.length;k++)D.add([in_,Y[k-1],Y[k]].map(p=>[p[0],p[1],0,0,...AS]),.056);R9.fil++;let m=K[4];mask([[(c[0]+m[0])/2+e.u[0]*R*.22,(c[1]+m[1])/2+e.u[1]*R*.22],[(c[0]+m[0])/2+f.u[0]*R*.22,(c[1]+m[1])/2+f.u[1]*R*.22]],R*.13)})}}
// --- drogi bez ruchu
let nt=RR.filter(r=>r.nt),Kn=new Set;for(let r of nt)for(let p of r.p)Kn.add(Math.round(p[0])+','+Math.round(p[1]));let is=n=>{for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(Kn.has(Math.round(n.x)+a+','+(Math.round(n.z)+b)))return 1;return 0};for(let n of NODES)if(n.x>150&&n.z<-900&&is(n))for(let e of n.e)if(is(NODES[e[0]]))e[6]=1}
// wysepki, zieleń w trójkącie i słup ogłoszeniowy
function r9Build(){if(!R9||level!==9)return;let X=GEO;(X.isr||=[]).push(...R9.pv);for(let [R,n0,n1] of R9.isl){isleG?.(R);for(let [on,a,b] of [[n0,R[0],R[1]],[n1,R.at(-1),R.at(-2)]]){if(!on)continue;let mx=(a[0][0]+a[1][0])/2,mz=(a[0][1]+a[1][1])/2,ix=(b[0][0]+b[1][0])/2-mx,iz=(b[0][1]+b[1][1])/2-mz,l=hypot(ix,iz)||1;(X.nose||=[]).push([mx+ix/l*1.1,mz+iz/l*1.1,-ix/l,-iz/l])}for(let i=0;i<R.length-1;i+=6){let q=R.slice(i,i+7);if(q.length>1)X.isr.push({k:2,w:max(.3,q.reduce((s,[a,b])=>s+hypot(a[0]-b[0],a[1]-b[1]),0)/q.length/2),p:q.map(([a,b])=>[(a[0]+b[0])/2,(a[1]+b[1])/2])})}}
for(let [x,z,h] of [[-896,-446,1.3],[-898.5,-445.2,1.1],[-895,-443,1.2],[-900.5,-441,1],[-893,-440,1.25],[-890.5,-437,1.1],[-903,-437.5,1.1],[-905.5,-434.5,.9]])plant(rand()<.5?'bushA':'bushB',x,z,h,new T.Color(range(.8,1.1),range(.9,1.15),range(.6,.8)))
let gy=col(.44,.43,.41);bigG(-897,-438,G=>{for(let [x,z,s] of [[-899,-437,.55],[-897.6,-436.2,.4],[-900.6,-438.4,.45],[-893.2,-434.4,.5],[-888.6,-431.6,.4]]){G.at(x,geoH(x,z),z,x);G.box(0,-.2,0,s*1.5,s+.2,s,LAY.ashlar,gy)}
let x=-895.4,z=-436.6,y=geoH(x,z);G.at(x,y,z,0);G.tube(0,-.2,0,.72,.72,.45,LAY.concrete,gy,18);G.tube(0,.25,0,.62,.62,2.5,LAY.flat,col(.80,.26,.03),18);G.tube(0,2.75,0,.74,.74,.16,LAY.flat,col(.62,.18,.02),18);G.tube(0,2.91,0,.6,.1,.42,LAY.flat,col(.62,.18,.02),18)});sgAdd({x:-895.4,z:-436.6,w:.62,d:.62,rot:true,cos:1,sin:0})}
