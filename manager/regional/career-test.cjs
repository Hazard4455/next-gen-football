const fs=require('node:fs')
const code=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>')[1].split('</script>')[0]
let seed=2601
Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
Object.assign(globalThis,{location:{search:'?db=real'},document:{getElementById:()=>({})},localStorage:{getItem:()=>null,setItem(){}},confirm:()=>true,alert:m=>{throw Error(m)}})
function test(){
 render=save=()=>{}
 start(clubs.findIndex(n=>n.includes(process.argv[4]||'Lech Poznań')))
 s.stepDays=3
 s.polandFocus24=false; order26(-1,0);order26(-1,0);if(s.observations26.length!==1)throw Error("duplicate")
 console.log(own().n,s.teams.length,s.season,seasonLength())
 let end=s.season+Number(process.argv[3]||20),matches=0,cups=0,eu=0,byes=0
 function playOut(){
 if(!s.match)throw Error('missing match')
 while(!s.match.done)tick()
 finish()
 }
 while(s.season<end){
 let year=s.season
 signSponsor24()
 for(let n=0;s.season===year;n++){
 if(n>2000)throw Error('calendar blocked')
 s.xi=autoXI(s.c,s.formation)
 if(winterPending24())winterCamp24('recovery')
 else if(s.day===2&&midweekCup23()){beginCup(cupPending()?'regional':'national');playOut();cups++}
 else if(s.day===4&&euroPending23()){playEurope23();eu++}
 else if(s.day<5)advanceDays()
 else if(fixture()){begin();playOut();matches++}
 else {byeWeek();byes++}
 }
 if(!Number.isFinite(s.cash)||s.teams.some(t=>t.players.some(p=>!Number.isFinite(p.skill))))throw Error("invalid numbers")
 if(firstPlayers().length>32||reservePlayers().length>24)throw Error("roster cap")
 if(year===1&&!s.news.some(n=>n.includes("Raport skauta ·")))throw Error("missing report")
 let raw=JSON.stringify(s),packed=packSave(raw)
 if(JSON.stringify(JSON.parse(unpackSave(packed)))!==raw)throw Error('save')
 s=JSON.parse(unpackSave(packed))
 console.log({year,matches,cups,eu,byes,length:seasonLength(),bytes:packed.length*2,cash:s.cash,first:firstPlayers().length,reserves:reservePlayers().length})
 }
}
new Function(code+'\n;('+test.toString()+')()')()
