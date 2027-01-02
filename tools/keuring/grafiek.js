// Grafiek met het verloop van de maatstaf per versie (Bas, 30 dec 2026: "Dit is super informatief, graag toevoegen"; uitkomst en verder tegenspel apart). node tools/keuring/grafiek.js [png]
// Leest maatstaf.json; de keuring draait hem aan het eind en noemt het bestand. Stuur het plaatje mee met de checklist.
const path=require('path'),m=require('./maatstaf.json'),{chromium}=require('playwright'),UIT=process.argv[2]||path.join(require('os').tmpdir(),'maatstaf-verloop.png'),NU=m[m.length-1].v;
// v924: het spelen komt uit het veld vast (elke versie op dezelfde vaste spellen, met de bieding van v874), met het target van Bas als stippellijn
// v933 (Bas, 2 jan 2027: "Ik wil 3 lijnen per grafiek", kaart "Drie niveaus": eenvoudig = Berry beginners, clubspeler = Berry clubspelers, gevorderd = VS 2/1; targets van zijn kaart "Ja, en de nieuwe targets"): per grafiek een lijn per kaart uit het veld kaart,
// vanaf de versie waarin dat gemeten is; het gemiddelde over alle kaarten blijft als grijze lijn staan voor het verloop daarvoor
const V=k=>m.filter(x=>x.vast).map(x=>[x.v,x.vast[k]]),KRT=[['berryB','Berry beginners','#d9730d'],['berryC','Berry clubspelers','#257de0'],['us21','VS 2/1','#2e8b57']],GRIJS='#9a9a9a';
const P=[
 ['Bieden: IMP verlies per 100 spellen','sinds versie 877 (28 dec), lager is beter',m.filter(x=>x.bied).map(x=>[x.v,x.bied.totaal]),85,'bied'],
 ['Uitkomstkaart: IMP verlies per 100 spellen','dezelfde vaste spellen als versie 874, lager is beter',V('uitkomst'),55,'uitkomst'],
 ['Tegenspel na de uitkomst: IMP verlies per 100 spellen','dezelfde vaste spellen als versie 874, lager is beter',V('tegen'),95,'tegen'],
 ['Leider (afspelen): IMP verlies per 100 spellen','dezelfde vaste spellen als versie 874, lager is beter',V('leider'),135,'leider'],
 ['Echte missers bij het bieden, in procenten','oudste maat, sinds versie 786 (25 dec), lager is beter',m.filter(x=>x.echt!=null).map(x=>[x.v,x.echt]),6.5,'echt']];
const W=760,H=250,l=52,r=170,t=58,b=34;
const svg=([ti,sub,G,doel,veld])=>{const D=m.filter(x=>G.some(g=>g[0]===x.v)||KRT.some(([k])=>x.kaart&&x.kaart[k]&&x.kaart[k][veld]!=null)).map(x=>[x.v]),GP=G.map(g=>[D.findIndex(d=>d[0]===g[0]),g[1]]);const S=KRT.map(([k,n,c])=>({n,c,p:D.map(([v],i)=>{const x=m.find(y=>y.v===v),w=x&&x.kaart&&x.kaart[k]?x.kaart[k][veld]:null;return w==null?null:[i,w];}).filter(Boolean)})).filter(q=>q.p.length);
 const ys=G.map(d=>d[1]).concat(doel?[doel]:[],S.flatMap(q=>q.p.map(z=>z[1]))),lo=Math.min(...ys),hi=Math.max(...ys),pad=(hi-lo)*0.15||1,y0=lo-pad,y1=hi+pad,X=i=>l+(W-l-r)*i/Math.max(1,D.length-1),Y=v=>t+(H-t-b)*(1-(v-y0)/(y1-y0)),f=v=>String(Math.round(v*10)/10).replace('.',',');
 const ticks=[lo,(lo+hi)/2,hi],step=Math.ceil(D.length/9);
 let s=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif"><text x="0" y="20" font-size="17" font-weight="600" fill="#191919">${ti}</text><text x="0" y="40" font-size="13" fill="#666">${sub}</text>`;
 ticks.forEach(v=>{s+=`<line x1="${l}" x2="${W-r}" y1="${Y(v)}" y2="${Y(v)}" stroke="#e6e6e6"/><text x="${l-8}" y="${Y(v)+4}" font-size="12" fill="#666" text-anchor="end">${f(v)}</text>`;});
 D.forEach((d,i)=>{if(i%step===0||i===D.length-1){if(i!==D.length-1&&D.length-1-i<step*0.6)return;s+=`<text x="${X(i)}" y="${H-12}" font-size="12" fill="#666" text-anchor="middle">${d[0]}</text>`;}});
 if(doel)s+=`<line x1="${l}" x2="${W-r}" y1="${Y(doel)}" y2="${Y(doel)}" stroke="#8a8a8a" stroke-width="1.5" stroke-dasharray="5 4"/>`;
 const lijn=(p,c,w)=>{s+=`<path d="${p.map(([i,v],q)=>(q?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1)).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/><circle cx="${X(p[p.length-1][0])}" cy="${Y(p[p.length-1][1])}" r="4.5" fill="${c}" stroke="#fff" stroke-width="2"/>`;};
 lijn(GP,GRIJS,S.length?1.5:2);S.forEach(q=>lijn(q.p,q.c,2));
 // de labels rechts: bij het eindpunt van elke lijn, onder elkaar geschoven als ze botsen
 const lab=[{y:Y(G[G.length-1][1]),c:'#666',tx:f(G[G.length-1][1])+' alle kaarten'+(GP[GP.length-1][0]<D.length-1?' ('+G[G.length-1][0]+')':''),g:400},...S.map(q=>({y:Y(q.p[q.p.length-1][1]),c:q.c,tx:f(q.p[q.p.length-1][1])+' '+q.n,g:600}))];if(doel)lab.push({y:Y(doel),c:'#666',tx:'target '+f(doel),g:400});
 lab.sort((a,b)=>a.y-b.y);for(let i=1;i<lab.length;i++)if(lab[i].y-lab[i-1].y<15)lab[i].y=lab[i-1].y+15;const ov=lab[lab.length-1].y-(H-b-2);if(ov>0)lab.forEach(q=>{q.y-=ov;});for(let i=lab.length-2;i>=0;i--)if(lab[i+1].y-lab[i].y<15)lab[i].y=lab[i+1].y-15;
 lab.forEach(q=>{s+=`<text x="${W-r+10}" y="${q.y+4}" font-size="12.5" font-weight="${q.g}" fill="${q.c}">${q.tx}</text>`;});
 s+=`<text x="${X(0)+2}" y="${Y(G[0][1])-10}" font-size="13" font-weight="600" fill="#191919">${f(G[0][1])}</text></svg>`;return s;};
const html=`<body style="margin:0;background:#fff"><div style="padding:22px 20px 8px;width:${W}px;font-family:system-ui,sans-serif"><div style="font-size:21px;font-weight:700;color:#191919;margin-bottom:4px">Verloop van de maatstaf per versie</div><div style="font-size:13px;color:#666;margin-bottom:18px">Uit de keuring van elke versie, tot en met versie ${NU.slice(1)}. Alleen de robots, tegenover perfect spel met open kaarten. Bieden: willekeurige spellen per keuring; spelen: steeds dezelfde vaste spellen. Grijs: alle kaarten samen. In kleur drie niveaus: eenvoudig (Berry beginners), clubspeler (Berry clubspelers), gevorderd (VS 2/1); oudere versies zijn nagemeten op dezelfde spellen</div>${P.map(p=>'<div style="margin-bottom:18px">'+svg(p)+'</div>').join('')}</div></body>`;
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:W+40,height:900},deviceScaleFactor:2});await p.setContent(html);await p.screenshot({path:UIT,fullPage:true});await b.close();console.log('Grafiek van het verloop: '+UIT);})();
