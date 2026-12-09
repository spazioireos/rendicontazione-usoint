// uso-ver171 (09/12/2026, Christian: «l'esaurimento dei fondi è considerabile tale quando manca il 49,99% del costo orario dell'ultimo anno dell'ultima
// persona che svolge il ruolo x: esempio: costo orario ultimo anno di x nel ruolo y 25 euro, esaurimento quando mancano 12,4975 euro»).
// Vista MESI: «RUOLO CON FONDI ESAURITI DA …» e le celle grigie «FONDI DEL RUOLO ESAURITI» scattano quando restano 49,99% del costo orario o meno.
// Confronto con la ver170 in /uso170/. SOLO DATI INVENTATI.
//   NODE_PATH=/opt/node-tools/node_modules node collaudo/uso-ver171.cjs
const L = require('./uso-a01-lib.cjs');
const { c } = L;
const APP = process.env.USO_APP || 'uso';
const m = (a) => { const x = Array(12).fill(0); Object.keys(a).forEach(k => { x[k] = a[k]; }); return x; };
// ALFA: 100 h × 25 € = 2.500 €; spende 40 + 40 + mar h. BETA: stesso, costo dell'anno cambiato a 30 € (soglia 14,997 €).
const kv = (marA, marB) => ({ 'usoint-idx': [{ id: 'pg', title: 'SOGLIA PROVA', start: '2026-01-01', end: '2026-12-31' }], 'usoint-p-pg': L.prog('pg', 'SOGLIA PROVA', '2026-01-01', '2026-12-31', 1, {
  personnel: [
    L.pers(1, { eurOk: { 0: true }, nome: 'ALFA PROVA', voce: 'EDUCATORE', oreT: 100, eur: 25, aOre: [100], md: [m({ 0: 40, 1: 40, 2: marA })] }),
    L.pers(1, { eurOk: { 0: true }, nome: 'BETA PROVA', voce: 'REFERENTE', oreT: 100, eur: 30, aOre: [100], md: [m({ 0: 40, 1: 40, 2: marB })] })] }) });
async function apri(app, k) { const { ctx } = await L.contesto({ kv: k }); const T = await L.pagina(ctx); await T.page.setViewportSize({ width: 1500, height: 900 });
  await T.page.goto(L.BASE + app + '/index.html'); await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 });
  await T.page.evaluate(() => { const el = [...document.querySelectorAll('div')].filter(d => getComputedStyle(d).cursor === 'pointer' && d.innerText.includes('SOGLIA PROVA')); el[el.length - 1].click(); }); await L.aspetta(T, 800);
  await T.page.locator('button', { hasText: /^2026$/ }).first().click(); await L.aspetta(T, 600); return { ctx, T }; }
const leggi = T => T.page.evaluate(() => { const o = {}; [...document.querySelectorAll('tr')].forEach(tr => { const td0 = tr.querySelector('td'); if (!td0) return; const mm = td0.innerText.match(/(ALFA|BETA) PROVA/); if (!mm) return;
  const fe = td0.querySelector('.uso-fondi-esauriti'); const fc = [...tr.querySelectorAll('td.uso-cella-fondi')];
  o[mm[1]] = { fe: fe ? fe.innerText.trim() : '', tit: fe ? fe.title : '', celle: fc.length }; }); return o; });
(async () => {
  // ALFA: MAR 19,51 h → speso 2.487,75, restano 12,25 € (≤ 12,4975: esaurito). BETA: MAR 19,5 h a 30 → speso 2.985, restano 15 € (> 14,997: no).
  let { ctx, T } = await apri('uso170', kv(19.51, 19.5)); let r = await leggi(T);
  c('S00', 'ver170 (confronto): con 12,25 € rimasti ALFA non risulta esaurito', 'nessuna scritta', JSON.stringify(r.ALFA), !r.ALFA.fe); await ctx.close();
  ({ ctx, T } = await apri(APP, kv(19.51, 19.5))); r = await leggi(T);
  c('S01', 'ALFA a 25 €/h: restano 12,25 € (≤ 49,99% = 12,4975) → esaurito da MAR', '«EDUCATORE CON FONDI ESAURITI DA MAR26», 9 celle grigie (APR-DIC)', JSON.stringify(r.ALFA), r.ALFA.fe === 'EDUCATORE CON FONDI ESAURITI DA MAR26' && r.ALFA.celle === 9);
  c('S02', 'Il suggerimento dice quanto resta e la soglia', '«€ 12,25» e «€ 12,4975» (49,99% di 25)', r.ALFA.tit, /€ 12,25/.test(r.ALFA.tit) && /49,99%/.test(r.ALFA.tit) && /€ 12,4975/.test(r.ALFA.tit));
  c('S03', 'BETA a 30 €/h: restano 15,00 € (> 14,997) → non esaurito', 'nessuna scritta, nessuna cella grigia', JSON.stringify(r.BETA), !r.BETA.fe && r.BETA.celle === 0);
  c('S04', 'Errori di pagina', '0', T.errori.length, T.errori.length === 0); await ctx.close();
  // ALFA: MAR 19,5 h → restano 12,50 € (> 12,4975: non esaurito). BETA: MAR 19,51 h → restano 14,70 € (≤ 14,997: esaurito).
  ({ ctx, T } = await apri(APP, kv(19.5, 19.51))); r = await leggi(T);
  c('S05', 'ALFA con 12,50 € rimasti (appena sopra la soglia)', 'nessuna scritta', JSON.stringify(r.ALFA), !r.ALFA.fe && r.ALFA.celle === 0);
  c('S06', 'BETA a 30 €/h con 14,70 € rimasti', '«REFERENTE CON FONDI ESAURITI DA MAR26»', JSON.stringify(r.BETA), r.BETA.fe === 'REFERENTE CON FONDI ESAURITI DA MAR26' && r.BETA.celle === 9);
  await ctx.close();
  // Fondi del tutto finiti (come prima): ALFA 20 h a MAR → speso 2.500
  ({ ctx, T } = await apri(APP, kv(20, 0))); r = await leggi(T);
  c('S07', 'Fondi del tutto finiti: come prima', '«… DA MAR26»', JSON.stringify(r.ALFA), r.ALFA.fe === 'EDUCATORE CON FONDI ESAURITI DA MAR26');
  c('S08', 'Con 40 h a MAR (2.180 € rimasti dopo FEB) BETA non è esaurito', 'nessuna scritta', JSON.stringify(r.BETA), !r.BETA.fe);
  c('S09', 'Errori di pagina', '0', T.errori.length, T.errori.length === 0); await ctx.close();
  await L.chiudi(); L.fine('uso-ver171');
})();
