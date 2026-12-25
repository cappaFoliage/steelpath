# ===== PASY RUCHU, KIERUNKI ULIC, RUCH I RYWALE (2.19) =====
import re as _re
def _cut(a,b): # wycina starą funkcję: od a (włącznie) do b (bez b)
    global s
    i=s.find(a);j=s.find(b,i+1)
    assert i>=0 and j>i and s.count(a)==1,(a,b,i,j)
    s=s[:i]+s[j:]
_cut("function traffic(c,dt){","let RALL=[],carN=1")
_cut("function nfRivals(dt){","function nfBeep(f,d){")
sub("let RALL=[],carN=1",rd('tools/lanes.js')+"let RALL=[],carN=1")
# graf: przy krawędzi zapisany też właściwy kierunek jednokierunkowej
sub("N[q].e.push([i,L]);n.e.push([q,L,r.o])","N[q].e.push([i,L,0,r.o?lane2(r)?2:1:0]);n.e.push([q,L,r.o])")
sub("function flood(src){","function flood(src,kw=1){")
sub("for(let [j,L] of NODES[i].e){let e=d+L;if(e<D[j])","for(let [j,L,,f] of NODES[i].e){let e=d+(f?L*kw:L);if(e<D[j])")
sub("let {N}=flood(I[s]),i=I[s-1],g=0;","let {N}=flood(I[s],40),i=I[s-1],g=0;")
# wyścig bez ruchu
sub("if(mine<0)return;put(RC,mine);","raceOn_=ids&&mine<0?{ids,P,min:performance.now()+25e3,end:performance.now()+P.len*(r.laps||1)/9*1e3}:null;trafClear();if(mine<0)return;put(RC,mine);")
sub("for(let c of [...TRAF]){if(min(dist(c,RC),hypot(c.x-r.x,c.z-r.z))<70){let j=spawnNode(130,330);if(j>=0)onNode(c,j)}}}","}")
sub("function trafficStep(){","function trafficStep(){if(racing())return;")
sub("c.skl=[1.03,.99,.95,.90][q];","c.skl=[1,.98,.96,.935][q];")
sub("let want=RP.on?","let want=!RP.on&&racing()?0:RP.on?")
# linie na jezdni
sub("ribbon(p,w,ty,y0,JN_=null){","ribbon(p,w,ty,y0,JN_=null,fl=0){")
s=s.replace("w,s,w,tk,dj,sg]);F.push([p[i][0]+tz*w*m,p[i][1]-tx*w*m,-w,s,w,tk,dj,sg])","w,s,w,tk,dj,fl||sg]);F.push([p[i][0]+tz*w*m,p[i][1]-tx*w*m,-w,s,w,tk,dj,fl||sg])")
sub("r.k===2?.06:.05,r.k===2?jn:null)","r.k===2?.06:.05,jn,laneFl(r))")
sub("D.ribbon(pl,w,v.dk?2:5,.05)","D.ribbon(pl,w,v.dk?2:5,.05,null,v.wt||w<2.25?0:v.dk||w>=3?14:10)")
sub("D.ribbon(q,r.w,15,.074)","D.ribbon(q,r.w,15,.074,JN,laneFl(r))")
sub("mk*=ty>2.5?1.:off;","if(vR.w>9.)mk=0.;mk*=ty>2.5?1.:off;")
i=s.find("float sg(float d,float w)");j=s.find("diffuseColor.rgb=c;",i);assert 0<i<j
s=s[:j]+"""if(vR.w>9.){float ed=vR.w>13.5||ty<2.42?1.:0.,fm=floor(mod(vR.w-10.+.5,4.)),lm=0.;
if(fm<.5)lm=ty>2.1&&ty<2.3?sg(ax-.15,.06):sg(ax,.065)*(ed>.5?ds(vQ.y,9.,3.):ds(vQ.y,6.,2.5));
else if(fm<2.5){if(fm>1.5)lm=sg(ax,.06)*ds(vQ.y,6.,2.);float ly=mod(vQ.y,34.)-9.,lx=fm>1.5?abs(ax-W*.5):ax,aw=fwidth(vQ.y)*.8+.01,ay=smoothstep(-aw,aw,ly)*(1.-smoothstep(4.8-aw,4.8+aw,ly));
lm=max(lm,ay*(ly<2.9?sg(lx,.085):1.-smoothstep(-.02,.02+fwidth(lx),lx-.42*(4.8-ly)/1.9)));}
lm=max(lm,ed*sg(ax-(W>5.4?W-2.:W-.35),.07));lm*=off*(.62+.38*smoothstep(.30,.55,n2+n1*.4));c=mix(c,vec3(.62,.61,.56),lm*.9);rRo=mix(rRo,.62,lm);}
"""+s[j:]
# znaki D-3 i B-2
sub("for(let c of CH.values()){if(!c.G.I.length)continue;let m=c.G.part(worldMat,c.G.I);m.castShadow=true;m.receiveShadow=true;for(let g of c.S)g.m=m;c.G=null}CH.clear()","""oneWaySigns((n,m,tx,tz,bad)=>{for(let e of bad?[1,-1]:[1]){let q=n.w+3.2,o=(m.w+1.0)*e,x=n.x+tx*q-tz*o,z=n.z+tz*q+tx*o;if(!free(x,z,.3)||sqBan(x,z,6)||SP.some(p=>hypot(p[0]-x,p[1]-z)<3))continue;SP.push([x,z]);let c=ch(x,z),G=c.G,i0=G.I.length,y=geoH(x,z),oc=r=>Array.from({length:14},(_,i)=>[cos(-i/14*PI*2)*r,sin(-i/14*PI*2)*r]).reverse(),box=(a,b,d,f)=>[[a,b],[d,b],[d,f],[a,f]];G.at(x,y,z,0);G.tube(0,-.4,0,.032,.032,2.9,LAY.metal,gr,7);G.at(x,y+2.3,z,atan2(tx,-tz))
if(bad){D(G,oc(.36),.04,col(.55,.02,.025));D(G,box(-.26,-.065,.26,.065),.046,col(.72,.72,.69));D(G,oc(.36).reverse(),-.04,col(.3,.31,.31))}else{D(G,box(-.34,-.34,.34,.34),.04,col(.02,.085,.36));D(G,box(-.055,-.24,.055,.08),.046,col(.72,.72,.69));D(G,[[-.17,.06],[.17,.06],[0,.26]],.046,col(.72,.72,.69));D(G,box(-.34,-.34,.34,.34).reverse(),-.04,col(.3,.31,.31))}seg(c,i0,x,z,.08,2.4)}})
for(let c of CH.values()){if(!c.G.I.length)continue;let m=c.G.part(worldMat,c.G.I);m.castShadow=true;m.receiveShadow=true;for(let g of c.S)g.m=m;c.G=null}CH.clear()""")
# trasa bez zawracania na punkcie pomocniczym, a pętla w tę stronę, w którą da się jechać zgodnie ze znakami
sub("if(!closed)o.push(I[I.length-1])\n","if(!closed)o.push(I[I.length-1]);if(GEO&&!closed){let far=i=>abs(NODES[i].x-WX)>RW/2-110||abs(NODES[i].z-WZ)>RD/2-110;while(o.length>20&&far(o.at(-1)))o.pop();while(o.length>20&&far(o[0]))o.shift()}for(let k=1;k;){k=0;for(let i=closed?0:1;i<o.length-(closed?0:1);i++){let n=o.length,g=j=>closed?o[(j%n+n)%n]:o[j],m=0;while(m<14&&g(i-1-m)!==undefined&&g(i-1-m)===g(i+1+m))m++;if(m&&m<14&&n>40){let x=new Set;for(let q=1-m;q<=m;q++)x.add(((i+q)%n+n)%n);o=o.filter((_,q)=>!x.has(q));k=1;break}}}\n")
sub("for(let r of RACES){r.P=nfPath(r.pts,!!r.closed);","for(let r of RACES){r.P=GEO?raceRoute(r):nfPath(r.pts,!!r.closed);")
# postęp na trasie liczony od odcinka, nie od węzła, bo na obwodnicy węzły są rzadko
sub("let d=hypot(P[i].x-c.x,P[i].z-c.z);if(d<m){m=d;b=i;c.dj=j}}","let e=P.closed?(i+1)%n:min(i+1,n-1),[t,d]=onSeg([P[i].x,P[i].z],[P[e].x,P[e].z],c.x,c.z);if(d<m){m=d;b=t>.5?e:i;c.dj=j}}")
sub("if(m>26)return;if(P.closed){if(c.rk>n-16","if(c.riv&&P.rl&&c.li>=P.rl.n-3&&!P.closed)b=n-1;else if(c.riv&&c.li!==undefined&&P.rl){b=P.rl[c.li].pi}if(c.riv)m=0;if(m>26)return;if(P.closed){if(c.rk>n-16")
sub("let put=(c,q)=>{let [x,z]=slot(q);c.x=x;c.z=z;c.a=r.a;","let put=(c,q)=>{let [x,z,a]=GEO?gridSlot(P,q):[...slot(q),r.a];c.x=x;c.z=z;c.a=a;")
# latarnie i znaki przy rynku stoją obok jezdni
sub("let sign=(x,z,a,L,yl=0)=>{let y=A(x,z,a)","let sign=(x,z,a,L,yl=0)=>{[x,z]=sqOut(x,z);let y=A(x,z,a)")
sub("if(two!==undefined){let l={x,z,","if(two!==undefined){[x,z]=sqOut(x,z);let l={x,z,")
sub("function trafficStep(){if(racing())return;","function trafficStep(){if(racing())return;trafBlock();")
sub("let n=NODES[i],we=n.e.filter(e=>!e[2]),","let n=NODES[i],we=n.e.filter(e=>!e[2]&&!e[4]),")
sub("if(d<lo||d>hi||n.e.length!==2||","if(d<lo||d>hi||n.e.length!==2||!trafSpawnOk(i)||")
