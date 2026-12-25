# taranowanie jak w WoT; wykonywane na końcu build.py
sub("if(o.own&&abs(v)>5&&b.hp>0&&foe(o,b)&&!(o.ram>age)){o.ram=age+1.2;armorHit(center(b),.7);boomAt(center(b),.3);hurt(b,Math.round(abs(v)*mo*.12),o,'Taran')}}}","ramHit(o,b,v,m.nx,m.nz)}}")
sub("function hurt(b,dmg,by,msg){","""// Taran: energia zderzenia z mas i prędkości względnej, podzielona odwrotnie do mas; pancerz w miejscu uderzenia pochłania część.
const RUB=new WeakMap,velOf=o=>o.own?speed:o.net?o.buf?.at(-1)?.s[5]||0:o.velocity||0
function ramArmor(o,nx,nz){let f=-sin(o.a)*nx-cos(o.a)*nz;return f>.7?[.75,24]:f<-.7?[1.2,6]:[1,12]}
function ramDamage(o,b,v,nx,nz){let w=velOf(b),mo=ph(o)[0],mb=ph(b)[0],close=(v*sin(o.a)-w*sin(b.a))*nx+(v*cos(o.a)-w*cos(b.a))*nz
if(close<3)return null;let E=.5*mo*mb/(mo+mb)*close*close*.17,part=(t,share,x,z)=>{let [k,a]=ramArmor(t,x,z);return Math.round(clamp(E*share*k-a,0,900))}
return [part(o,mb/(mo+mb),-nx,-nz),part(b,mo/(mo+mb),nx,nz)]}
function ramHit(o,b,v,nx,nz){if(!(o.hp>0&&b.hp>0)||!foe(o,b)||pvp&&!o.own)return
let M=RUB.get(o)||new WeakMap,N=RUB.get(b)||new WeakMap,t=M.get(b);RUB.set(o,M);RUB.set(b,N);M.set(b,age);N.set(o,age);if(t!==undefined&&t<=age&&age-t<.5)return
let d=ramDamage(o,b,v,nx,nz);if(!d||!(d[0]+d[1]))return
if(pvp){NET.send({t:'ram',to:b.id,da:d[0],db:d[1]});return}
ramShow(o,b,...d);for(let [q,n] of [[o,d[0]],[b,d[1]]])if(n){q.hp=max(0,q.hp-n);if(q.own)red=.65;if(q.type===1&&q.hp&&!q.usedSmoke)smokeScreen(q);if(!q.hp)kill(q)}
let e=o.own?b:o;if(!e.hp&&me.hp)tell('Cel zniszczony. Twoje straty −'+(o.own?d[0]:d[1]))}
function ramShow(a,b,da,db){let p=center(a).lerp(center(b),.5);armorHit(p,.7);boomAt(p,.3);if(a!==me&&b!==me)return;let [own,foeD]=a===me?[da,db]:[db,da];shake=max(shake,.3);tell('Taran −'+foeD+'. Twoje straty −'+own)}
function hurt(b,dmg,by,msg){""")
i=s.index("if(m.t==='hit'){let b=this.players.get(m.to)");j=s.index("spot(team){",i)
s=s[:i]+"""if(m.t==='hit'){let b=this.players.get(m.to);if(!this.canHit(p,b))return;this.harm(b,p,m.dmg);if(!b.hp){this.down(b,p);this.score()}return}
if(m.t==='ram'){let b=this.players.get(m.to),n=performance.now();if(!this.canHit(p,b)||!(p.hp>0))return;let k=min(p.id,b.id)+'-'+max(p.id,b.id);if(n-(this.rams[k]||-1e4)<700)return;this.rams[k]=n
let da=clamp(+m.da||0,0,900),db=clamp(+m.db||0,0,900);if(!(da+db))return;let q={t:'ram',a:p.id,b:b.id,da,db};this.cast(q);this.apply(q);if(db)this.harm(b,p,db,1);if(da)this.harm(p,b,da,1)
let x=!b.hp,y=!p.hp;if(x)this.down(b,p);if(y)this.down(p,b);if(x||y)this.score()}},
rams:{},canHit(p,b){return b&&b!==p&&b.hp>0&&!this.over&&!(this.teams&&b.team===p.team)},
harm(b,p,dmg,ram){b.hp=max(0,b.hp-clamp(+dmg||0,0,900));let q={t:'hp',id:b.id,hp:b.hp,by:p.id,ram};this.cast(q);this.apply(q)},
down(b,p){p.k++;b.d++;let q={t:'kill',id:b.id,by:p.id,a:this.pub()};this.cast(q);this.apply(q);setTimeout(()=>{if(pvp&&this.players.has(b.id)&&!this.over)this.spawn(b)},5000)},
score(){let l=[...this.players.values()],sc=this.teams?[0,1].map(t=>l.filter(q=>q.team===t).reduce((s,q)=>s+q.k,0)):l.map(q=>q.k);if(max(...sc)>=this.cfg.limit)this.finish()},
"""+s[j:]
sub("if(m.t==='hp'){","if(m.t==='ram'){let a=this.unit(m.a),b=this.unit(m.b);if(a&&b)ramShow(a,b,m.da,m.db);return}\nif(m.t==='hp'){")
sub("red=.65;shake=.42;tell('Trafienie −'+q)}b.hp=","red=.65;if(!m.ram){shake=.42;tell('Trafienie −'+q)}}b.hp=")
