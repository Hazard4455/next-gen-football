const fs=require('node:fs'),assert=require('node:assert/strict')
const script=path=>fs.readFileSync(path,'utf8').split('<script>')[1].split('</script>')[0]
const mem=new Map()
Object.assign(globalThis,{assert,location:{search:'?db=real'},document:{getElementById:()=>({})},localStorage:{getItem:k=>mem.get(k)||null,setItem:(k,v)=>mem.set(k,v)},confirm:()=>true,alert:m=>{throw Error(m)}})
new Function(script(process.argv[2]||'index.html')+";start(clubs.indexOf('Moto Jelcz Oława'));save()")()
function verify(){
 assert.equal(own().n,'Moto Jelcz Oława')
 delete s.observations26;enrich();const persist=save
 save=()=>{}
 for(let t of ['Dom','Kadra','Taktyka','Transfery','Rozgrywki','Akademia','Finanse','Kluby','Wiadomości']){
 nav(t);assert(app.innerHTML.length>300)
 if(t==='Finanse')assert(app.innerHTML.includes('Budżet na kolejkę')); if(t==='Transfery')assert(app.innerHTML.includes('Obserwuj 2 tyg.'))
 }
 s.cash=100000
 order26(0,0);order26(0,0);order26(-1,0)
 assert.equal(s.observations26.length,2)
 assert.equal(s.cash,95000-scoutCost23())
 reports26();assert(!s.scouted.includes(0));persist()
}
new Function(script('index.html')+';('+verify.toString()+')()')()
new Function(script('index.html')+`
assert.equal(s.observations26[0].left,1)
reports26()
assert(s.scouted.includes(0)&&s.clubReports['0:0'])
assert.equal(s.observations26.length,0)
nav('Transfery');assert(app.innerHTML.includes('Złóż ofertę'))
console.log('OK',own().n,new Set(clubs.map((n,k)=>style26(k)[0])).size,'styles')
`)()
