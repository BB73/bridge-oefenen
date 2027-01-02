// per regel van de volgorde bij het uitkomen: hoe vaak kost de uitkomst geen slag (open kaarten), en hoe vaak levert hij bij uitspelen door de robots minstens zoveel slagen als een uitkomst in een andere kleur
// node meet.js <van> <n> [preset] [poort] [uit.json]
const fs=require('fs'),{chromium}=require('playwright'),R=require('path').join(__dirname,'../..')+'/';
const van=+process.argv[2],N=+process.argv[3],preset=process.argv[4]||'app',PORT=process.argv[5]||'8765',UIT=process.argv[6]||(require('path').join(require('os').tmpdir(),'uitkomst-'+van+'.json'));
(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.goto('http://localhost:'+PORT+'/index.html');await p.waitForFunction(()=>typeof ddsLoad==='function');
for(const f of ['tools/controle/lib.js','tools/nacontrole/chk.js','tools/keuring/pagina.js'])await p.addScriptTag({content:fs.readFileSync(R+f,'utf8')});
await p.evaluate(()=>{window.zaai=z=>{let s=z>>>0;Math.random=()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};};});await p.evaluate(()=>ddsLoad());await p.waitForFunction(()=>window.DDS&&DDS.ok());
const uit=[];for(let a=0;a<N;a+=5){const r=await p.evaluate(([van,m,preset])=>{K.kaart({preset});const U=[];
for(let q=0;q<m;q++){const g=van+q;zaai(g);const HB=CT.deal(),dealer=g%4,vul=['','NZ','OW','Allen'][(g>>2)%4],calls=CK.on(HB,HB.map(h=>makeHand(h)),dealer,vul,[]),ct=brContract(calls,dealer);if(!ct)continue;const k=(2-ct.decl+4)%4,H=[];for(let s=0;s<4;s++)H[(s+k)%4]=HB[s];
 const nieuw=()=>({hands:H.map(h=>h.slice()),trump:ct.trump,turn:3,trick:[],played:[],voids:[{},{},{},{}],defSuit:null,ns:0,ew:0,over:false,level:ct.level,contract:calls.filter(c=>/^\d/.test(c)).pop(),need:6+ct.level,dbl:ct.dbl,auc:{calls,dealer,k,vul,sys:(q,f)=>f()}});
 const tr=ct.trump,sa=tr===4,hand=H[3],by=s=>hand.filter(c=>gSuit(c)===s).sort((x,y)=>gRank(y)-gRank(x));
 let regel=null,st0=nieuw();
 try{if(gLigSuit(st0,3)>=0)regel='1';else{const ps=gPartnerSuit(st0,3);if(ps!=null)regel=gLeadException(hand,tr,ps)?'2u':'2';else{let ctx={};try{ctx=ntLeadCtx(calls,dealer)}catch(e){}const P=sa?ntLeadPick(hand,ctx.decl,ctx.slam,ctx.alleenSA,ctx.ong):suitLeadPick(hand,tr,ctx),m=P&&/regel (\d) van de volgorde/.exec(P.why||'');regel=m?m[1]:'?';}}}catch(e){regel='?'}
 zaai(g*31+1);const c=withSys(true,()=>gAI(st0,3)),legal=gLegal(nieuw(),3);
 const dd=DDS.solveAll(H.map(h=>h.slice()),tr,3,[],legal),mx=Math.max(...legal.map(x=>dd[x]));
 // uitspelen: de regelkaart en per andere kleur de kaart die de robot daar zou kiezen
 const speel=c0=>{const st=nieuw();st.defSuit=gSuit(c0);gPlay(st,3,c0);let n=0;while(!st.over&&n++<60){const s=st.turn,lg=gLegal(st,s);let x=lg[0];if(lg.length>1){zaai(g*53+st.played.length);try{x=withSys(s%2===1,()=>s%2===0?gDeclAI(st,s):gAIStrong(st,s));}catch(e){x=lg[0]}}gPlay(st,s,x);}return st.ew;};
 const alt=[0,1,2,3].filter(s=>s!==gSuit(c)&&by(s).length&&(sa||s!==tr)).map(s=>{try{return gLeadCard(by(s),sa)}catch(e){return by(s)[by(s).length-1]}});
 const tc=speel(c),ta=alt.map(speel);
 U.push({g,sa,regel,kaart:c,geen:dd[c]===mx?1:0,kost:mx-dd[c],slagen:tc,alt:ta,best:ta.length?(tc>=Math.max(...ta)?1:0):1,alleen:ta.length?(tc>Math.max(...ta)?1:0):0,len:by(gSuit(c)).length,tl:sa?0:by(tr).length});}
return U;},[van+a,Math.min(5,N-a),preset]);uit.push(...r);fs.writeFileSync(UIT,JSON.stringify(uit));}
await b.close();})();
