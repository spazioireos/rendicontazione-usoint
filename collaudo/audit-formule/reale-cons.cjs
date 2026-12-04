// V Formule App 04/12/2026: per ogni lavoro del backup (argomento), budget del personale contro euro assegnati dal motore di oggi (Σ iAlloc),
// euro ricevuti/ceduti, speso, passaggi vecchi da convertire. Sostituisce reale-prev.cjs (formula di prima della ver156). Nessun dato qui.
// Uso: node collaudo/audit-formule/reale-cons.cjs <backup> [index.html]
const fs=require('fs');process.env.APPF=process.argv[3]||(__dirname+"/../../index.html");const m=require('/home/user/rendicontazione-usoint/collaudo/audit-formule/motore.cjs');
const BK=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));const idx=JSON.parse(BK['usoint-idx']);const tar=JSON.parse(BK['usoint-tariffe']||'{}');
for(const it of idx){const P=JSON.parse(BK['usoint-p-'+it.id]);const cy=m.calcCY(P.start,P.end);
 let bud=0,all=0,ric=0,ced=0,sp=0;const righe=[];
 P.personnel.forEach((p,i)=>{bud+=(p.oreT||0)*(p.eur||0);const pp=Object.assign({},p);if(p.cessato&&m.cessLibero&&m.cessLibero(p,P.personnel))pp._annOk=true;const A=m.cP(m.applyTar(pp,cy,tar),cy,P.vincolo,null);const a=A.yrs.reduce((s,y)=>s+y.iAlloc,0);all+=a;sp+=A.tI;
  const r=(p.ricEur||[]).reduce((s,x)=>s+(x||0),0);ric+=r;const c=(p.trasf||[]).filter(t=>t.eur).reduce((s,t)=>s+(t.imp||0),0);ced+=c;
  if(r||c||(p.recBlk||[]).length)righe.push(`${p.nome} [${p.voce}] all ${a.toFixed(2)} ric€ ${r} ced€ ${c} recBlk ${(p.recBlk||[]).map(b=>b.ore).join('+')} aOre ${JSON.stringify(p.aOre)} eur ${p.eur}`)});
 const vp=m.vecchiPassaggi?m.vecchiPassaggi(P.personnel):null;
 console.log(`== ${P.title}: budget personale ${bud.toFixed(2)} · assegnato (Σ iAlloc) ${all.toFixed(2)} · diff ${(all-bud).toFixed(2)} · ric€ ${ric.toFixed(2)} ced€ ${ced.toFixed(2)} · speso ${sp.toFixed(2)} · vecchi: conv ${vp?vp.conv.length:'?'} man ${vp?vp.man.length:'?'}`);
 if(vp)vp.man.forEach(x=>console.log('   a mano: '+x.nome+' — '+x.motivo));righe.forEach(r=>console.log('   '+r));}
