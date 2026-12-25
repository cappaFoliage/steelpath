// ===== WALENIE BUDYNKÓW BEZ WYRZUCANIA: co jest głęboko w obrysie czołgu, pęka, a nie wypycha =====
function crushIn(o,b,m,L){if(!b.b||m.p<L+.3)return false;if((o.crT||0)<age&&(!pvp||o.own||o.ai)){o.crT=age+.22;sendWreck(o,{p:[o.x,height(o.x,o.z)+1.25,o.z],r:1.6,k:60,d:dir(o.a).toArray(),o:1})}return true}
// ===== PRZYCZEPNOŚĆ ZRĘCZNOŚCIOWA =====
for(let c of CARS)if(c.ph)Object.assign(c.ph,{mu:c.ph.mu*1.3,bf:c.ph.bf*1.9,br:c.ph.br*1.75})
// prędkość podąża za maską: auto skręca tam, gdzie patrzy, także na hamulcu
function carGrip(c,k,df,brk,h){if(c.air||k.hb||c.tc===false&&!brk)return;let V=hypot(c.u,c.v),g=c.gl??1;if(V<3)return;let q=1-Math.exp(-h*(3.2+brk*4.5)*(1-min(1,df*1.6))*g),v0=c.v;c.v-=c.v*q;c.u=Math.sign(c.u)*Math.sqrt(max(0,c.u*c.u+(v0*v0-c.v*c.v)*.7));if(brk)c.u-=Math.sign(c.u)*min(abs(c.u),brk*4.5*g*h)}

// ===== ŚCIĄGAWKA KLAWISZY POD F1 =====
const keyC=d=>codeName(kbOf('car',d)),carHint=()=>[['nitro','ShiftLeft'],['ręczny','Space'],['wyścig lub warsztat','Enter'],['klakson','KeyB'],['kamera','KeyV'],['na drogę','KeyR'],['mapa','KeyM']].map(([n,d])=>keyC(d)+': '+tr(n)).concat(codeName(kbOf('gen','F1'))+': '+tr('wszystkie klawisze')).join('   ')
function keySheet(on){let el=$('keysh');if(!on){el.hidden=true;return}el.replaceChildren();for(let g of [ride?'car':'tank','mus','gen',...(ride||pvp?[]:['dev'])]){let s=document.createElement('section'),h=document.createElement('h4');h.textContent=tr(KGN[g]);s.append(h);for(let [n,d] of KACT[g]){let r=document.createElement('div'),a=document.createElement('span'),b=document.createElement('kbd'),c=kbOf(g,d);a.textContent=tr(n);b.textContent=codeName(c);b.className=c?'raw':'raw none';r.append(a,b);s.append(r)}el.append(s)}el.hidden=false}
window.addEventListener('keydown',e=>{if(e.code!=='F1')return;e.preventDefault();e.stopImmediatePropagation();if(!e.repeat&&live())keySheet(true)})
window.addEventListener('keyup',e=>{if(e.code==='F1')keySheet(false)});window.addEventListener('blur',()=>keySheet(false))
