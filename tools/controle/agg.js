const R=JSON.parse(require('fs').readFileSync('/tmp/ct/res.json'));
const mv={}, wv={}, al={}, unk={}, ill={}, err={}; let bids=0, unkN=0;
for(const c of R){ for(const r of [c.r,c.rx]){ if(!r) continue; bids+=r.bids; unkN+=r.unk;
  for(const [k,o] of Object.entries(r.mv)){ const g=mv[k]||(mv[k]={n:0,cfg:new Set(),ex:o.ex}); g.n+=o.n; g.cfg.add(c.cfg); }
  for(const [k,o] of Object.entries(r.wv)){ const g=wv[k]||(wv[k]={n:0,ex:o.ex}); g.n+=o.n; }
  for(const [k,o] of Object.entries(r.alerts)){ const g=al[k]||(al[k]={n:0,bad:0,ex:''}); g.n+=o.n; g.bad+=o.bad; if(o.ex) g.ex=o.ex; }
  for(const [k,n] of Object.entries(r.unkK)){ unk[k]=(unk[k]||0)+n; }
  for(const [k,n] of Object.entries(r.illK)){ ill[k]=(ill[k]||0)+n; }
  for(const [k,n] of Object.entries(r.err)){ err[k]=(err[k]||0)+n; } } }
const mode=process.argv[2];
console.log('bids',bids,'unk',unkN);
if(mode==='mv'){ // group model violations by violation type pattern simplify
  const g={}; for(const [k,o] of Object.entries(mv)){ const kk=k; g[kk]=o; }
  Object.entries(g).sort((a,b)=>b[1].n-a[1].n).slice(0,+process.argv[3]||80).forEach(([k,o])=>console.log(o.n, k, '| cfgs', o.cfg.size, '|', JSON.stringify(o.ex)));
}
if(mode==='wv') Object.entries(wv).sort((a,b)=>b[1].n-a[1].n).slice(0,60).forEach(([k,o])=>console.log(o.n,k,'|',o.ex));
if(mode==='al') Object.entries(al).sort((a,b)=>b[1].bad-a[1].bad).forEach(([k,o])=>console.log(o.bad+'/'+o.n,k,'|',o.ex));
if(mode==='unk') Object.entries(unk).sort((a,b)=>b[1]-a[1]).slice(0,40).forEach(([k,n])=>console.log(n,k));
if(mode==='ill') { Object.entries(ill).sort((a,b)=>b[1]-a[1]).slice(0,40).forEach(([k,n])=>console.log(n,k)); console.log(err); }
