const SET={disp:'window',res:0,dyn:1,fps:1,vol:80,sens:100,inv:0},screen_=SCR
try{let s=JSON.parse(localStorage.getItem('zs-set')||'{}');for(let k in SET)if(typeof s[k]===typeof SET[k])SET[k]=s[k]}catch{}
if(![0,2160,1440,1080,900,720].includes(SET.res))SET.res=0
SET.vol=Math.min(100,Math.max(0,SET.vol));SET.sens=Math.min(300,Math.max(20,SET.sens))
const saveSet=()=>{try{localStorage.setItem('zs-set',JSON.stringify(SET))}catch{}}
