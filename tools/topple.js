// ===== WYSOKI BUDYNEK: połowa podpór na jednej wysokości stracona = wszystko powyżej przewraca się w stronę, gdzie ich brakuje =====
function topple(b,th=.5){let H=b.nl*b.lh;if(H<10.5||!b.S0)return null;let S=stories(b),{nu,nw}=b,n=nu*nw,cs=cos(b.a),sn=sin(b.a);for(let l=0;l<b.nl-1;l++){let s0=0,ls=0,lu=0,lw=0;for(let q=0;q<n;q++){let a=b.S0[l][q];if(!a)continue;let e=a*(1-clamp(S[l][q]/a-b.sx[l*n+q],0,1));s0+=a;ls+=e;lu+=e*((q%nu+.5)/nu-.5);lw+=e*(((q/nu|0)+.5)/nw-.5)}
if(s0<b.M0*.012||ls<s0*th)continue
let y=b.y+(l+.5)*b.lh,os=b.K.filter(o=>o.on&&o.y>=y);if(!os.length)continue
if(ls<s0*.92){let m=0,x=0,z=0,y0=b.y+l*b.lh;for(let o of b.K)if(!o.on&&!o.fl&&o.y>=y0&&o.y<y0+b.lh){m+=o.m;x+=o.m*(o.x-b.x);z+=o.m*(o.z-b.z)}if(m){lu=(x*cs+z*sn)/m/b.gW*ls;lw=(-x*sn+z*cs)/m/b.gD*ls}}
lu/=ls;lw/=ls;let L=hypot(lu,lw);if(L<.035)return {os,nx:0,nz:0};lu/=L;lw/=L;if(abs(lw)<abs(lu)*.5)lw=0;else if(abs(lu)<abs(lw)*.5)lu=0;L=hypot(lu,lw);lu/=L;lw/=L
let nx=lu*cs-lw*sn,nz=lu*sn+lw*cs,dp=abs(lu)*b.gW+abs(lw)*b.gD,t={os,nx,nz,y,rig:dp<(H-(y-b.y))*1.7};if(t.rig)for(let o of os)o.tl=t;return t}return null}
const _tv=V()
// cała góra jako jedna bryła obraca się na krawędzi ocalałych podpór
function toppleGo(b,t,os,silent){if(silent){for(let o of os)chunkFall(b,o,V(),rv(.3),0,true);return}
let B=slabMake(b,os),n=V(t.nx,0,t.nz),r=V(n.x*.5,B.p.y-t.y,n.z*.5);B.ov={r,p:B.p.clone().sub(r),n,ax:V(n.z,0,-n.x),t:0,w:.05};B.t=.12;bodyAdd(B,false);B.set()}
function toppleStep(B,h){let O=B.ov,rn=O.r.dot(O.n)*cos(O.t)+O.r.y*sin(O.t),L2=O.r.lengthSq()+B.I*.4;O.w=min(1.6,O.w+9.81*max(.25,rn)/L2*h);O.t+=O.w*h;_tv.copy(O.r).applyAxisAngle(O.ax,O.t);B.p.copy(O.p).add(_tv);B.q.setFromAxisAngle(O.ax,O.t)
if(O.t<.12)return false;if(O.t>1.05)return true;for(let c of B.c){_vv.copy(c).applyQuaternion(B.q);if(B.p.y+_vv.y<height(B.p.x+_vv.x,B.p.z+_vv.z)+.1)return true}return false}
// w locie łamie się na kondygnacje, a te na bryły dopiero o ziemię
function toppleSplit(B){let b=B.b,O=B.ov,G=new Map;for(let [o] of B.grp){let k=Math.floor((o.y-b.y)/b.lh)*4096+(o.cl??=cellOf(b,o.x,o.z)),g=G.get(k);g?g.push(o):G.set(k,[o])}
for(let os of G.values()){let P=slabMake(b,os),r=P.p.clone().sub(O.p).applyAxisAngle(O.ax,O.t);P.p.copy(O.p).add(r);P.q.copy(B.q);P.w.copy(O.ax).multiplyScalar(O.w).add(rv(.12));P.v.crossVectors(P.w,r).add(rv(.35));P.sl=0;P.age=0;RB.push(P);P.set()}
let D=dist(B.p,me);b.dust=max(b.dust||0,2.6);rumble(min(1,.4+B.m/80)/(1+D/60),B.m);if(D<90)shake=max(shake,.5/(1+D/22))}
