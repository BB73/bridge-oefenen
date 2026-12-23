// node esum.js <uit.json> ...: meldingen van echt.js per spel
const fs=require('fs');for(const f of process.argv.slice(2))for(const x of JSON.parse(fs.readFileSync(f))){console.log(x.id,x.v,x.c,x.err||'',x.stuk??'');(x.hits||[]).forEach(h=>console.log('   ',JSON.stringify(h)));}
