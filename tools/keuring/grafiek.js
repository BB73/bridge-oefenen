// Grafiek met het verloop van de maatstaf per versie (Bas, 30 dec 2026: "Dit is super informatief, graag toevoegen"; uitkomst en verder tegenspel apart). node tools/keuring/grafiek.js [png]
// Leest maatstaf.json; de keuring draait hem aan het eind en noemt het bestand. Stuur het plaatje mee met de checklist.
const path=require('path'),m=require('./maatstaf.json'),{chromium}=require('playwright'),UIT=process.argv[2]||path.join(require('os').tmpdir(),'maatstaf-verloop.png'),NU=m[m.length-1].v;
// v920: het spelen komt uit het veld vast (elke versie op dezelfde vaste spellen, met de bieding van v874), met het target van Bas als stippellijn
const V=k=>m.filter(x=>x.vast).map(x=>[x.v,x.vast[k]]);
const P=[
 ['Bieden: IMP verlies per 100 spellen','sinds versie 877 (28 dec), lager is beter',m.filter(x=>x.bied).map(x=>[x.v,x.bied.totaal])],
 ['Uitkomstkaart: IMP verlies per 100 spellen','dezelfde 474 vaste spellen als versie 874, lager is beter',V('uitkomst'),80],
 ['Tegenspel na de uitkomst: IMP verlies per 100 spellen','dezelfde 474 vaste spellen als versie 874, lager is beter',V('tegen'),95],
 ['Leider (afspelen): IMP verlies per 100 spellen','dezelfde 474 vaste spellen als versie 874, lager is beter',V('leider'),210],
 ['Echte missers bij het bieden, in procenten','oudste maat, sinds versie 786 (25 dec), lager is beter',m.filter(x=>x.echt!=null).map(x=>[x.v,x.echt])]];
const W=760,H=230,l=52,r=70,t=58,b=34;
const svg=([ti,sub,D,doel])=>{const ys=D.map(d=>d[1]).concat(doel?[doel]:[]),lo=Math.min(...ys),hi=Math.max(...ys),pad=(hi-lo)*0.15||1,y0=lo-pad,y1=hi+pad,X=i=>l+(W-l-r)*i/(D.length-1),Y=v=>t+(H-t-b)*(1-(v-y0)/(y1-y0)),f=v=>String(Math.round(v*10)/10).replace('.',',');
 const ticks=[lo,(lo+hi)/2,hi],step=Math.ceil(D.length/9);
 let s=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif"><text x="0" y="20" font-size="17" font-weight="600" fill="#191919">${ti}</text><text x="0" y="40" font-size="13" fill="#666">${sub}</text>`;
 ticks.forEach(v=>{s+=`<line x1="${l}" x2="${W-r}" y1="${Y(v)}" y2="${Y(v)}" stroke="#e6e6e6"/><text x="${l-8}" y="${Y(v)+4}" font-size="12" fill="#666" text-anchor="end">${f(v)}</text>`;});
 D.forEach((d,i)=>{if(i%step===0||i===D.length-1){if(i!==D.length-1&&D.length-1-i<step*0.6)return;s+=`<text x="${X(i)}" y="${H-12}" font-size="12" fill="#666" text-anchor="middle">${d[0]}</text>`;}});
 if(doel)s+=`<line x1="${l}" x2="${W-r}" y1="${Y(doel)}" y2="${Y(doel)}" stroke="#8a8a8a" stroke-width="1.5" stroke-dasharray="5 4"/><text x="${W-r+9}" y="${Y(doel)+4}" font-size="12" fill="#666">target ${f(doel)}</text>`;
 s+=`<path d="${D.map((d,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(d[1]).toFixed(1)).join(' ')}" fill="none" stroke="#257de0" stroke-width="2" stroke-linejoin="round"/>`;
 [[0,-10,'start'],[D.length-1,4,'start']].forEach(([i,dy,a])=>{s+=`<circle cx="${X(i)}" cy="${Y(D[i][1])}" r="4.5" fill="#257de0" stroke="#fff" stroke-width="2"/>`;});
 s+=`<text x="${X(0)+2}" y="${Y(D[0][1])-10}" font-size="13" font-weight="600" fill="#191919">${f(D[0][1])}</text><text x="${X(D.length-1)+9}" y="${Y(D[D.length-1][1])+5}" font-size="14" font-weight="600" fill="#191919">${f(D[D.length-1][1])}</text></svg>`;return s;};
const html=`<body style="margin:0;background:#fff"><div style="padding:22px 20px 8px;width:${W}px;font-family:system-ui,sans-serif"><div style="font-size:21px;font-weight:700;color:#191919;margin-bottom:4px">Verloop van de maatstaf per versie</div><div style="font-size:13px;color:#666;margin-bottom:18px">Uit de keuring van elke versie, tot en met versie ${NU.slice(1)}. Alleen de robots, tegenover perfect spel met open kaarten. Bieden: willekeurige spellen per keuring; spelen: steeds dezelfde vaste spellen</div>${P.map(p=>'<div style="margin-bottom:18px">'+svg(p)+'</div>').join('')}</div></body>`;
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:W+40,height:900},deviceScaleFactor:2});await p.setContent(html);await p.screenshot({path:UIT,fullPage:true});await b.close();console.log('Grafiek van het verloop: '+UIT);})();
