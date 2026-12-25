# ===== ZAWALANIE ŚCIAN I KONDYGNACJI (2.21) =====
sub("// ===== NISZCZENIE: budynek pęka",rd('tools/bfdestr.js')+"// ===== NISZCZENIE: budynek pęka")
sub("b.S0=stories(b)","b.S0=stories(b);pnInit(b)")
# trafienie: mniej uszkodzeń dla całego kwadratu, za to ściana wypada jako płyta
sub("const SXK=[.05,.19,.3]","const SXK=[.03,.10,.16]")
sub("if(!hit)return null\nlet l=clamp(","if(!hit)return null\npnHit(b,q,n,am,m.k)\nlet l=clamp(")
# piętro siada, gdy zostało z połowy podpór
sub("let all=gone>s0*.62||","let all=gone>=s0*(b.nu*b.nw>8?.55:.48)||")
sub("out.push([o,u*.7,w*.7])}}","out.push([o,all?u*.2:u*.7,all?w*.2:w*.7,all])}}")
sub("for(let [o,lx,lz] of dn){o.on=false;","for(let [o,lx,lz,all] of dn){o.on=false;")
sub("wz:(lx*sn+lz*cs)/L*k,it})}}","wz:(lx*sn+lz*cs)/L*k,it,all})}}")
sub("return false;let F=collapse(b),n=RB.length" if s.count("return false;let F=collapse(b),n=RB.length")==1 else "let F=collapse(b),n=RB.length","return false;let pn=pnFail(b),F=collapse(b),n=RB.length" if s.count("return false;let F=collapse(b),n=RB.length")==1 else "let pn=pnFail(b),F=collapse(b),n=RB.length")
_a=s.index("let y0=F.length?min(...F.map(f=>f.o.y)):0;for(let f of F)");_b=s.index("if(F.length&&!silent){let M=F.reduce(",_a)
s=s[:_a]+"if(F.length)fyDrop(b);bfFall(b,pn,F,silent)\n"+s[_b:]
# krok fizyki
sub("B.age+=h;let hit=bodyStep(B,h);","B.age+=h;if(B.grp){let q=slabStep(B,h);if(q){RB[i]=RB[RB.length-1];RB.pop();slabSplit(B,q)}continue}let hit=bodyStep(B,h);")
_a=s.index("function bodyStep(B,h){");_b=s.index("for(let c of B.c)",_a);s=s[:_a]+s[_a:_b].replace("gY(","gB(B,")+s[_b:]
sub("B.p.y=gY(B.p.x,B.p.z)-lo-.06}B.set()","B.p.y=gB(B,B.p.x,B.p.z)-lo-.06}B.set()")
sub("if(B.vol){let r=clamp(B.r*.95","if(B.vol&&!(B.fy!==undefined&&fyIn(B,B.p.x,B.p.z))){let r=clamp(B.r*.95")
sub("(own?.36:.30/(1+(d/16)**1.6))","(own?.60:.46/(1+(d/16)**1.6))")
# budynek wyładowany z pamięci w trakcie szykowania do pękania zatrzymywał obraz
sub("function preFrac(){if(!preB){","function preFrac(){if(preB&&!preB.done&&!preB.mesh){preB.gen=null;preB=null}if(!preB){")
sub("if(b.done)continue;let q=min(dist(b,me)","if(b.done||!b.mesh)continue;let q=min(dist(b,me)")
sub("preB=b}}if(!preB)return}","preB=b}}if(preB&&!preB.mesh)preB=null;if(!preB)return}")
