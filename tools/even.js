// ===== DOBRODZIEŃ 3: gładki profil bocznych dróg przy obwodnicy; przebieg i skrzyżowania zostają =====
function roadEven(E){let g=E.gn,gr=E.gr,C=E.c,h=E.ws/2-E.wx,hz=E.wd/2-E.wz,H=E.H,at=(x,z)=>{let u=clamp((x+h)/C,0,g-1.001),v=clamp((z+hz)/C,0,gr-1.001),i=u|0,j=v|0,k=j*g+i;u-=i;v-=j;return (H[k]*(1-u)+H[k+1]*u)*(1-v)+(H[k+g]*(1-u)+H[k+g+1]*u)*v}
let box=p=>p[0]>-1720&&p[0]<1720&&p[1]>-1500&&p[1]<-600,len=r=>{let s=0;for(let i=1;i<r.p.length;i++)s+=hypot(r.p[i][0]-r.p[i-1][0],r.p[i][1]-r.p[i-1][1]);return s}
let cut=r=>{let P=[],D=0;for(let i=1;i<r.p.length;i++){let [a,b]=r.p[i-1],[c,d]=r.p[i],L=hypot(c-a,d-b);while(D<L){P.push([a+(c-a)*D/L,b+(d-b)*D/L]);D+=2}D-=L}P.push(r.p.at(-1));return P}
let main=r=>r.w>=3||r.vd||/^46|Lubliniecka|Oleska|Szemrowicka/.test(r.n||''),A=[...E.rr.filter(r=>!main(r)),...E.ex.filter(r=>(r.k===3||r.k===4)&&!r.bi)].filter(r=>r.p.some(box)&&len(r)>60).sort((a,b)=>!!b.n-!!a.n||(a.k===4)-(b.k===4)||b.w-a.w||len(b)-len(a))
// pas zajęty przez inne drogi: tych wysokości nie wolno ruszyć
let own=new Uint8Array(g*gr),mark=(P,R)=>{for(let [x,z] of P)for(let j=max(0,Math.ceil((z-R+hz)/C));j<=min(gr-1,Math.floor((z+R+hz)/C));j++)for(let i=max(0,Math.ceil((x-R+h)/C));i<=min(g-1,Math.floor((x+R+h)/C));i++)if(hypot(i*C-h-x,j*C-hz-z)<R)own[j*g+i]=1}
for(let r of E.rr)if(main(r))mark(cut(r),r.w+C*.75);for(let b of E.vbr||[])mark(cut(b),b.w+1)
let hold=(x,z)=>{let i=Math.floor((x+h)/C),j=Math.floor((z+hz)/C),k=j*g+i;return own[k]+own[k+1]+own[k+g]+own[k+g+1]}
E.evn=[A.length,0];for(let r of A){let P=cut(r),n=P.length,y=P.map(p=>at(...p)),y0=y.slice(),pin=P.map((p,i)=>!i||i===n-1||hold(...p)>1||!box(p))
for(let t=0;t<260;t++){let o=y.slice();for(let i=1;i<n-1;i++)if(!pin[i])y[i]=(o[i-1]+2*o[i]+o[i+1])/4}
// na długich odcinkach zostaje kształt terenu: wygładzone najwyżej o metr
for(let i=0;i<n;i++)if(!pin[i])y[i]=y0[i]+clamp(y[i]-y0[i],-1.2,1.2)
for(let t=0;t<12;t++){let o=y.slice();for(let i=1;i<n-1;i++)if(!pin[i])y[i]=(o[i-1]+2*o[i]+o[i+1])/4}
let Rk=r.w+C*1.05,Rm=Rk+C*1.2,M=new Map;P.forEach(([x,z],q)=>{for(let j=max(0,Math.ceil((z-Rm+hz)/C));j<=min(gr-1,Math.floor((z+Rm+hz)/C));j++)for(let i=max(0,Math.ceil((x-Rm+h)/C));i<=min(g-1,Math.floor((x+Rm+h)/C));i++){let k=j*g+i,d=hypot(i*C-h-x,j*C-hz-z);if(d>Rm||own[k])continue;let w=1/(.3+d*d)**2,e=M.get(k);if(!e)M.set(k,e=[0,0,99]);e[0]+=y[q]*w;e[1]+=w;e[2]=min(e[2],d)}})
for(let [k,[s,w,d]] of M){H[k]+=(s/w-H[k])*(1-ss(Rk,Rm,d));E.evn[1]++}mark(P,r.w+C*.75)}}
