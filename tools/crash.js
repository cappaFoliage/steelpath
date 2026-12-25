// ===== WGNIECENIA ROZŁOŻONE NA KLATKI =====
// każda część auta to osobne zadanie; na klatkę przypada mały budżet czasu, a wierzchołki szukane są w siatce komórek
const DQ=[],DCELL=.3
function dentGrid(o){let u=o.userData;if(u.dg)return u.dg;let B=o.attributes.position.array,n=B.length/3,x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let i=0;i<B.length;i+=3){let x=B[i],z=B[i+2];if(x<x0)x0=x;if(x>x1)x1=x;if(z<z0)z0=z;if(z>z1)z1=z}
let w=max(1,Math.floor((x1-x0)/DCELL)+1),h=max(1,Math.floor((z1-z0)/DCELL)+1),S=new Uint32Array(w*h+1),K=new Uint16Array(n),I=new Uint32Array(n);for(let i=0;i<n;i++){let k=((B[i*3+2]-z0)/DCELL|0)*w+((B[i*3]-x0)/DCELL|0);K[i]=k;S[k+1]++}for(let k=0;k<w*h;k++)S[k+1]+=S[k];let P=S.slice();for(let i=0;i<n;i++)I[P[K[i]]++]=i
return u.dg={x0,x1,z0,z1,w,h,S,I}}
function nfDent(c,lx,lz,d){let w=c.fit.w,l=c.fit.l,ex=abs(lx)/w>abs(lz)/l;lx=clamp(lx,-w,w);lz=clamp(lz,-l,l);let nx=ex?-Math.sign(lx):0,nz=ex?0:-Math.sign(lz),r=.45+d*2.2
if(DQ.length<400)for(let m of c.mod?c.hi.children:[c.shell])if(m.geometry)DQ.push([c,m,lx,lz,nx,nz,r,d])
if(d>.10&&lz<-l*.6)c.noLens=1;if(d>.12&&lz>l*.6)c.noTail=1}
function dentOne(c,m,lx,lz,nx,nz,r,d){let ly=.55,g=c.mod?m.geometry:c.g.body,o=g.userData.src||g,G=dentGrid(o),R=r+.36
if(lx+R<G.x0||lx-R>G.x1||lz+R<G.z0||lz-R>G.z1)return
let i0=clamp((lx-R-G.x0)/DCELL|0,0,G.w-1),i1=clamp((lx+R-G.x0)/DCELL|0,0,G.w-1),j0=clamp((lz-R-G.z0)/DCELL|0,0,G.h-1),j1=clamp((lz+R-G.z0)/DCELL|0,0,G.h-1),B=o.attributes.position.array,A=g.attributes.position.array,N=g.attributes.normal.array,q=N instanceof Int8Array?127:1,lo=1e9,hi=-1
for(let j=j0;j<=j1;j++)for(let s=G.S[j*G.w+i0],e=G.S[j*G.w+i1+1];s<e;s++){let i=G.I[s]*3,x=A[i]-lx,z=A[i+2]-lz;if(x>r||x<-r||z>r||z<-r)continue;let y=(A[i+1]-ly)*.8,t=(x*x+y*y+z*z)/(r*r);if(t>=1)continue
if(hi<0&&!g.userData.src){let n=new T.BufferGeometry;n.index=g.index;for(let k in g.attributes)n.attributes[k]=k==='position'||k==='normal'?g.attributes[k].clone():g.attributes[k];n.boundingSphere=g.boundingSphere;n.groups=g.groups;n.userData.src=g;(c.own||=[]).push(n);g=n;if(!c.mod)c.g={...c.g,body:n};m.geometry=n;A=g.attributes.position.array;N=g.attributes.normal.array}
let k=(1-t)*(1-t)*d,n=sin(B[i]*17+B[i+2]*11)*sin(B[i+1]*19+B[i+2]*7)+.25*sin(B[i]*31+B[i+1]*19)*sin(B[i+2]*23),p=k*(.85+.38*n);A[i]=clamp(A[i]+nx*p+.12*k*n*nz,B[i]-.34,B[i]+.34);A[i+1]=clamp(A[i+1]+k*.16*n,B[i+1]-.07,B[i+1]+.07);A[i+2]=clamp(A[i+2]+nz*p+.12*k*n*nx,B[i+2]-.34,B[i+2]+.34)
let a=N[i]/q+x/r*k*3+n*k*1.5,b=N[i+1]/q+y/r*k*3,f=N[i+2]/q+z/r*k*3+n*k*1.2,L=hypot(a,b,f)||1;N[i]=a/L*q;N[i+1]=b/L*q;N[i+2]=f/L*q;if(i<lo)lo=i;if(i>hi)hi=i}
if(hi>=0)for(let k of ['position','normal']){let a=g.attributes[k];if(a.itemSize===3)a.addUpdateRange(lo,hi-lo+3);a.needsUpdate=true}}
function dentRun(){if(!DQ.length)return;let t=performance.now();while(DQ.length&&performance.now()-t<1.6){let j=DQ.shift();if(j[0].o?.parent)dentOne(...j)}}
// ===== SHADERY AUT GOTOWE, ZANIM AUTO WJEDZIE W KADR =====
function modGroup(D,id){let g=new T.Group,s=vCar(id),P=null;try{P=modPaint(D,(s?.colors?.[0]||CARS[0].colors[0])[1],false)}catch{}
for(let k in D.G){let n=k.split('.').pop(),m=n==='paint'?P:D.M[n]||D.M.flat;if(!m)continue;let e=new T.Mesh(D.G[k],m);e.receiveShadow=!m.transparent;g.add(e)}return g}
function shBuild(g,async_){let o=renderer.getRenderTarget();renderer.setRenderTarget(RT.main);let r=async_?renderer.compileAsync(g,camera,scene):renderer.compile(g,camera,scene);renderer.setRenderTarget(o);return r}
async function modReady(D,id){if(!ride||!scene||!RT.main||!playing||!RC)return;let wait=t=>new Promise(r=>setTimeout(r,t));try{await Promise.race([shBuild(modGroup(D,id),true),wait(6000)]);for(let k in D.X){if(D.X[k]?.isTexture)renderer.initTexture(D.X[k]);await wait(12)}}catch(e){console.warn('shadery:',id,e.message)}}
