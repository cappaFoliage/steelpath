// ===== STATUS NA DISCORDZIE =====
// Application ID z discord.com/developers/applications (numer publiczny). Pusty = status wyłączony.
const DISCORD_ID=''
let dcKey='',dcAt=0
function presence(){let d={id:DISCORD_ID},tank=fleet[(playing||mode==='pause')&&me?me.type:selected].name
let place=()=>tr(missions[level][0])+', '+tr(['Dzień','Wieczór','Noc'][period]).toLowerCase()
if(pvp){d.details='Multiplayer: '+place();d.size=NET.players.size}
else if(NET.on){d.details=tr('W pokoju multiplayer');d.size=NET.players.size}
else if(playing||mode==='pause')d.details=tr('Kampania')+': '+place()
else d.details=tr('W menu')
d.state=tank
let k=pvp?'pvp':NET.on?'room':playing||mode==='pause'?'c'+level:'menu';if(k!==dcKey){dcKey=k;dcAt=Date.now()}
d.start=dcAt;return d}
if(window.desk?.presence&&DISCORD_ID)setInterval(()=>desk.presence(presence()),2000)
