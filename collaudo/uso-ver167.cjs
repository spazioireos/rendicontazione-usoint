// uso-ver167 (09/12/2026, Christian: «devi crearmi tu subito i box sotto ricordandomi di compilare e poi di andare sotto a confermare che è il
// subentrante»): segnando «CESSAZ. CON SUBENTRO» l'app aggiunge sotto la riga nuova del subentrante col promemoria; nel riquadro Riassegnazione la
// tendina «↳ Subentra» è già su di lei. Poi («rendi chiari anche nelle annualità i lavoratori legati»): nei fogli degli anni cessato e subentrante hanno
// la stessa cornice colorata a sinistra e le scritte «🔗 SUBENTRA: …» / «🔗 AL POSTO DI: …». Confronto con la ver166 in /uso166/. SOLO DATI INVENTATI.
//   NODE_PATH=/opt/node-tools/node_modules node collaudo/uso-ver167.cjs
const L = require('./uso-a01-lib.cjs');
const { c } = L;
const APP = process.env.USO_APP || 'uso';
const kv = () => ({ 'usoint-idx': [{ id: 'ps', title: 'SUB PROVA', start: '2026-01-01', end: '2026-12-31' }], 'usoint-p-ps': L.prog('ps', 'SUB PROVA', '2026-01-01', '2026-12-31', 1, {
  personnel: [L.pers(1, { nome: 'ALFA PROVA', voce: 'EDUCATORE', inq: 'DIP', oreT: 100, eur: 20, aOre: [100] }), L.pers(1, { nome: 'BETA PROVA', voce: 'REFERENTE', oreT: 50, eur: 20, aOre: [50] })] }) });
async function apri(app) { const { ctx } = await L.contesto({ kv: kv() }); const T = await L.pagina(ctx); await T.page.setViewportSize({ width: 1500, height: 900 });
  await T.page.goto(L.BASE + app + '/index.html'); await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 });
  await T.page.evaluate(() => { const el = [...document.querySelectorAll('div')].filter(d => getComputedStyle(d).cursor === 'pointer' && d.innerText.includes('SUB PROVA')); el[el.length - 1].click(); }); await L.aspetta(T, 800); return { ctx, T }; }
async function cessa(T, tipo) { const n0 = T.dialoghi.length; T.risposte.push({ re: /Data cessazione/, text: '30/06/2026' }, { re: /tipo di fine/, text: tipo });
  await T.page.locator('button', { hasText: /^Cess\.$/ }).first().click(); await L.aspetta(T, 800); return T.dialoghi.slice(n0).map(x => x.msg); }
const righe = T => T.page.evaluate(() => [...document.querySelectorAll('input[placeholder="Ruolo (es. EDUCATORE)"]')].map(v => { const box = v.closest('span[style*="flex-direction: column"]') || v.parentElement; /* ver173: il ruolo sta in una riga sua, col nome sotto */ const n = box.querySelector('input[list="uso-nomi-op"]'); return { voce: v.value, nome: n ? n.value : '', ph: n ? n.placeholder : '' }; }));
const prom = T => T.page.evaluate(() => { const e = document.querySelector('.uso-promemoria-sub'); return e ? e.innerText : ''; });
(async () => {
  let { ctx, T } = await apri('uso166'); let m = await cessa(T, '2'); let r = await righe(T);
  c('S00', 'ver166 (confronto): «Cess.» con tipo 2 non aggiunge righe', '2 righe', JSON.stringify(r.map(x => x.nome)), r.length === 2); await ctx.close();
  ({ ctx, T } = await apri(APP)); m = await cessa(T, '2'); r = await righe(T);
  c('S01', 'Cessazione con subentro di ALFA: riga nuova subito sotto', '3 righe, la 2ª vuota con qualifica EDUCATORE', JSON.stringify(r), r.length === 3 && r[1].nome === '' && r[1].voce === 'EDUCATORE' && r[2].nome === 'BETA PROVA' && r[1].ph === '⚠ NOME del subentrante');
  const pm = await prom(T);
  c('S02', 'Promemoria sopra il PERSONALE — Budget', 'nomina ALFA PROVA, nome e €/ora, «✔ Imposta subentro»', pm, /ALFA PROVA/.test(pm) && /NOME e €\/ORA/.test(pm) && /Imposta subentro/.test(pm));
  c('S03', 'Avviso subito dopo la scelta del tipo', 'spiega i due passi', m[m.length - 1].slice(0, 80), /riga nuova per chi subentra/.test(m[m.length - 1]) && /Imposta subentro/.test(m[m.length - 1]));
  const sel = await T.page.evaluate(() => { const s = [...document.querySelectorAll('select')].find(x => [...x.options].some(o => o.text === '— nessuno —')); return s ? s.options[s.selectedIndex].value : null; });
  c('S04', 'Riquadro Riassegnazione: «↳ Subentra» già sulla riga nuova', 'valore 1', sel, sel === '1');
  // compila nome e €/ora e conferma
  const nomi = T.page.locator('input[list="uso-nomi-op"]'); await nomi.nth(1).fill('GAMMA PROVA'); await nomi.nth(1).press('Tab'); await L.aspetta(T, 300);
    await T.page.locator('button', { hasText: 'Imposta subentro' }).first().click(); await L.aspetta(T, 600); r = await righe(T);
  const st = await T.page.evaluate(() => document.body.innerText.includes('SUB. 01/07'));
  const pm2 = await prom(T); c('S05', '«✔ Imposta subentro»: GAMMA subentra dal 01/07/2026 e il promemoria sparisce', 'SUB. 01/07, nessun promemoria', JSON.stringify([st, pm2]), st && !pm2);
  await T.page.locator('button', { hasText: /^2026$/ }).first().click(); await L.aspetta(T, 600);
  const lg = await T.page.evaluate(() => { const o = {}; [...document.querySelectorAll('tr')].forEach(tr => { const td = tr.querySelector('td'); if (!td) return; const m = td.innerText.match(/(ALFA|BETA|GAMMA) PROVA/); if (!m) return; const tx = td.querySelector('.uso-legame-txt'); o[m[1]] = { bl: getComputedStyle(td).boxShadow, /* ver186: la cornice del legame è un'ombra interna di 6px (era il bordo sinistro): attesa aggiornata, non aggirata */ tx: tx ? tx.innerText.replace(/\n/g, ' | ') : '' }; }); return o; });
  c('S05b', 'Foglio 2026: ALFA e GAMMA legati (stesso colore a sinistra), BETA no', 'stessa cornice; «🔗 SUBENTRA: GAMMA PROVA (dal 01/07/2026)» e «🔗 AL POSTO DI: ALFA PROVA (cessato il 30/06/2026)»', JSON.stringify(lg),
    lg.ALFA && lg.GAMMA && lg.ALFA.bl === lg.GAMMA.bl && /inset/.test(lg.ALFA.bl) && /6px/.test(lg.ALFA.bl) && lg.ALFA.tx === '🔗 SUBENTRA: GAMMA PROVA (dal 01/07/2026)' && lg.GAMMA.tx === '🔗 AL POSTO DI: ALFA PROVA (cessato il 30/06/2026)' && !lg.BETA.tx && lg.BETA.bl !== lg.ALFA.bl);
  c('S06', 'Errori di pagina', '0', T.errori.length, T.errori.length === 0); await ctx.close();
  ({ ctx, T } = await apri(APP)); m = await cessa(T, '1'); r = await righe(T);
  c('S07', 'Fine incarico per esaurimento (tipo 1): nessuna riga nuova', '2 righe', JSON.stringify(r.map(x => x.nome)), r.length === 2); await ctx.close();
  await L.chiudi(); L.fine('uso-ver167');
})();
