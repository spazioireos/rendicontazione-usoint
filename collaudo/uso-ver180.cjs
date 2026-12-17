// uso-ver180 (17/12/2026, Christian: «se cambio, mi dice da che mese. io ho detto gennaio, ma il progetto è iniziato dopo … perché non ho alert??»,
// «mi lascia tra l'altro il precedente importo sbagliato da 27 euro»). Vista MESI, cambio del costo orario (doppio clic sulla casella grigia /
// «⇢ dal mese…»): il mese proposto è il primo in cui la persona lavora nell'anno; dal primo mese (o prima) il costo diventa quello dell'intero
// anno e sostituisce il costo dell'anno e i cambi «dal mese» di quell'anno; da un mese a metà si chiede se togliere i cambi già scritti dopo.
// Confronto con la ver179 in /uso179/. SOLO DATI INVENTATI.
//   NODE_PATH=/opt/node-tools/node_modules PORTA=8340 node collaudo/uso-ver180.cjs [cartella-png]
const L = require('./uso-a01-lib.cjs');
const { c } = L; const path = require('path'); const fs = require('fs');
const PNG = process.argv[2] || ''; if (PNG) fs.mkdirSync(PNG, { recursive: true });
const MD0 = [0, 0, 0, 0, 0, 0, 0, 0, 10, 10, 10, 10];
function kv() {
  const pers = [L.pers(2, { nome: 'ALFA PROVA', voce: 'EDUCATORE', oreT: 200, eur: 23, aOre: [100, 100], eurA: [27, 0], eurOk: { 0: true },
    eurDal: [{ yi: 0, m: 11, eur: 27 }], md: [MD0.slice(), [5, 5, 5, 5, 5, 5, 0, 0, 0, 0, 0, 0]] })];
  return { 'usoint-idx': [{ id: 'pc', title: 'COSTO PROVA', start: '2026-09-01', end: '2027-06-30' }],
    'usoint-p-pc': L.prog('pc', 'COSTO PROVA', '2026-09-01', '2027-06-30', 2, { personnel: pers }) };
}
async function apri(app, w) {
  const { ctx } = await L.contesto({ kv: kv() }); const T = await L.pagina(ctx); T.def = [];
  T.page.on('dialog', d => { if (d.type() === 'prompt') T.def.push(d.defaultValue()); });
  await T.page.setViewportSize({ width: w || 1500, height: 950 });
  await T.page.goto(L.BASE + app + '/index.html'); await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 });
  await T.page.evaluate(() => { const el = [...document.querySelectorAll('div')].filter(d => getComputedStyle(d).cursor === 'pointer' && /COSTO PROVA/.test(d.innerText)); el[el.length - 1].click(); });
  await T.page.waitForFunction(() => /BUDGET\/PREVENTIVO/.test(document.body.innerText), null, { timeout: 15000 }); await L.aspetta(T, 300);
  await T.page.locator('.uso-topbar button', { hasText: /^2026$/ }).first().click(); await L.aspetta(T, 500);
  return { ctx, T };
}
const cella = T => T.page.locator('span[title*="Doppio clic per cambiarlo da un mese in poi"]').first();
async function cambia(T, costo, mese, conf) {
  T.risposte.push({ re: /Nuovo costo orario di/, text: costo });
  T.risposte.push({ re: /Da quale mese del/, text: mese });
  if (conf) T.risposte.push(Object.assign({ re: /Sostituisce:|ci sono già questi cambi/ }, conf === 'annulla' ? { dismiss: true } : {}));
  await cella(T).dblclick(); await L.aspetta(T, 400);
}
async function salva(T) { await T.page.locator('.uso-topbar button', { hasText: '💾 Salva' }).click(); await L.aspetta(T, 300); return JSON.parse(await L.ls(T, 'usoint-p-pc')).personnel[0]; }
const dal = p => (p.eurDal || []).filter(x => x.yi === 0).map(x => ['GEN','FEB','MAR','APR','MAG','GIU','LUG','AGO','SET','OTT','NOV','DIC'][x.m] + ' ' + x.eur).join(', ') || 'nessuno';
const ultimo = (T, re) => (T.dialoghi.filter(d => re.test(d.msg)).pop() || { msg: '' }).msg;
(async () => {
  // ver179: il caso di Christian (27 confermato, poi 24 da gennaio)
  { const { ctx, T } = await apri('uso179'); await cambia(T, '24', '1'); const p = await salva(T);
    c('V00', 'ver179 (confronto): propone dicembre (mese di oggi); 24 «da gennaio» lascia il costo dell\'anno 27 e il cambio «dal DIC 27»',
      'proposto 12 · costo dell\'anno 27 · DIC 27 resta', 'proposto ' + T.def[1] + ' · costo dell\'anno ' + p.eurA[0] + ' · cambi: ' + dal(p),
      T.def[1] === '12' && p.eurA[0] === 27 && /DIC 27/.test(dal(p)));
    await ctx.close(); }
  const { ctx, T } = await apri('uso');
  const tx = await L.testo(T);
  c('V01', 'Targhetta (letta dal file)', L.TARGA, (tx.match(/ver1\d\d · \d\d[a-z]{3}\d\d/) || [''])[0], tx.indexOf(L.TARGA) >= 0);
  if (PNG) await T.page.screenshot({ path: path.join(PNG, 'uso180-prima.png'), fullPage: false });
  // annullando la domanda non cambia niente
  await cambia(T, '24', '1', 'annulla');
  const dom = ultimo(T, /Da quale mese del/);
  c('V02', 'Il mese proposto è settembre, il primo mese del lavoro nel 2026 (non dicembre)', '9', T.def[1], T.def[1] === '9');
  c('V03', 'La domanda dice da quando parte il lavoro e che dal primo mese vale per tutto l\'anno', 'parte da settembre (9) · tutto il 2026', dom.replace(/\n/g, ' ⏎ '), /parte da settembre \(9\)/.test(dom) && /vale per tutto il 2026/.test(dom));
  const sost = ultimo(T, /Sostituisce:/);
  c('V04', 'Prima di sostituire avvisa: elenca il costo dell\'anno 27 e il cambio dal DIC 27, e dice che il lavoro parte da settembre', '27 · DIC 27 · settembre', sost.replace(/\n/g, ' ⏎ '),
    /costo del 2026: € 27/.test(sost) && /cambio dal DIC: € 27/.test(sost) && /parte da settembre/.test(sost) && /tutto il 2026/.test(sost));
  let p = JSON.parse(await L.ls(T, 'usoint-p-pc')).personnel[0];
  c('V05', 'Annullando non cambia niente (costo dell\'anno 27, DIC 27)', '27 · DIC 27', p.eurA[0] + ' · ' + dal(p), p.eurA[0] === 27 && dal(p) === 'DIC 27');
  // il caso di Christian: 24 da gennaio, confermando
  await cambia(T, '24', '1', 'ok'); p = await salva(T);
  c('V06', '24 «da gennaio» (prima dell\'avvio): diventa il costo dell\'intero 2026, il 27 e il cambio dal DIC spariscono', 'costo dell\'anno 24 · confermato · nessun cambio', p.eurA[0] + ' · ok ' + !!(p.eurOk && p.eurOk[0]) + ' · ' + dal(p),
    p.eurA[0] === 24 && p.eurOk && p.eurOk[0] && dal(p) === 'nessuno');
  const vis = await T.page.evaluate(() => { const s = document.querySelector('span[title*="Doppio clic per cambiarlo da un mese in poi"]'); const td = s && s.closest('td'); return td ? td.innerText.replace(/\s+/g, ' ') : ''; });
  c('V07', 'La casella mostra 24 e nessuna scritta «dal …»', '24 · niente «dal»', vis, /24/.test(vis) && !/dal (GEN|DIC)/.test(vis) && !/27/.test(vis));
  const cl = await L.aspetta(T, 1700) || JSON.parse(await L.cloud(T, 'usoint-p-pc')).personnel[0];
  c('V08', 'Anche nel cloud (finta Firebase)', '24 · nessun cambio', cl.eurA[0] + ' · ' + dal(cl), cl.eurA[0] === 24 && dal(cl) === 'nessuno');
  if (PNG) await T.page.screenshot({ path: path.join(PNG, 'uso180-dopo.png'), fullPage: false });
  // 24 «da settembre» = stesso risultato, senza domande (niente da sostituire)
  const nDom = T.dialoghi.length; await cambia(T, '24', '9'); p = JSON.parse(await L.ls(T, 'usoint-p-pc')).personnel[0];
  c('V09', 'Stesso costo dal primo mese: nessuna domanda di sostituzione, niente cambia', '24 · nessun cambio · 2 domande (costo e mese)', p.eurA[0] + ' · ' + dal(p) + ' · ' + (T.dialoghi.length - nDom) + ' domande', p.eurA[0] === 24 && dal(p) === 'nessuno' && T.dialoghi.length - nDom === 2);
  // cambi a metà anno
  await cambia(T, '26', '12'); p = await salva(T);
  c('V10', 'Da dicembre 26 €: cambio «dal DIC 26», il costo dell\'anno resta 24', '24 · DIC 26', p.eurA[0] + ' · ' + dal(p), p.eurA[0] === 24 && dal(p) === 'DIC 26');
  await cambia(T, '25', '11', 'annulla'); p = await salva(T);
  const dopoMsg = ultimo(T, /ci sono già questi cambi/);
  c('V11', 'Da novembre 25 € con un cambio già scritto dopo: lo elenca; «Annulla» lo lascia', 'elenca DIC 26 · NOV 25, DIC 26', dopoMsg.replace(/\n/g, ' ⏎ ') + ' → ' + dal(p), /dal DIC: € 26/.test(dopoMsg) && dal(p) === 'NOV 25, DIC 26');
  await cambia(T, '25', '11', 'ok'); p = await salva(T);
  c('V12', 'Di nuovo da novembre 25 €, «OK»: il cambio dopo si toglie', 'NOV 25', dal(p), dal(p) === 'NOV 25');
  // la ✕ del cambio c'è ancora e chiede conferma
  T.risposte.push({ re: /Togliere il cambio del costo orario dal NOV/ });
  await T.page.locator('td span', { hasText: '✕' }).filter({ hasNot: T.page.locator('*') }).first().click(); await L.aspetta(T, 300); p = await salva(T);
  c('V13', 'La ✕ del cambio «dal NOV» chiede conferma e lo toglie', 'nessun cambio', dal(p), dal(p) === 'nessuno' && T.dialoghi.some(d => /Togliere il cambio del costo orario dal NOV/.test(d.msg)));
  c('V14', 'Nessun errore di pagina', '0', L.err(T).length + ' ' + L.err(T).join(' | '), L.err(T).length === 0);
  await ctx.close();
  // un subentrante: il mese proposto è quello del subentro
  { const k = kv(); const d = k['usoint-p-pc']; d.personnel[0].subentro = '2026-10-15';
    const { ctx: c2 } = await L.contesto({ kv: k }); const T2 = await L.pagina(c2); T2.def = []; T2.page.on('dialog', x => { if (x.type() === 'prompt') T2.def.push(x.defaultValue()); });
    await T2.page.setViewportSize({ width: 1500, height: 950 }); await T2.page.goto(L.BASE + 'uso/index.html'); await T2.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 });
    await T2.page.evaluate(() => { const el = [...document.querySelectorAll('div')].filter(d => getComputedStyle(d).cursor === 'pointer' && /COSTO PROVA/.test(d.innerText)); el[el.length - 1].click(); });
    await T2.page.waitForFunction(() => /BUDGET\/PREVENTIVO/.test(document.body.innerText), null, { timeout: 15000 }); await L.aspetta(T2, 300);
    await T2.page.locator('.uso-topbar button', { hasText: /^2026$/ }).first().click(); await L.aspetta(T2, 500);
    T2.risposte.push({ re: /Nuovo costo orario di/, text: '24' }); T2.risposte.push({ re: /Da quale mese del/, dismiss: true });
    const n = await cella(T2).count(); if (n) { await cella(T2).dblclick(); await L.aspetta(T2, 300); }
    c('V15', 'Subentrante dal 15/10/2026: il mese proposto è ottobre (10)', '10', n ? T2.def[1] : 'casella non trovata', T2.def[1] === '10');
    await c2.close(); }
  // 390 px
  { const { ctx: c3, T: T3 } = await apri('uso', 390); const w = await T3.page.evaluate(() => document.documentElement.scrollWidth);
    await cambia(T3, '24', '1', 'ok'); const p3 = await salva(T3);
    c('V16', '390 px: la vista dei mesi non scorre di lato più di prima e il cambio funziona', 'costo dell\'anno 24', 'larghezza ' + w + ' · ' + p3.eurA[0], p3.eurA[0] === 24);
    c('V17', '390 px: nessun errore di pagina', '0', L.err(T3).length, L.err(T3).length === 0); await c3.close(); }
  L.fine('uso-ver180'); await L.chiudi();
})().catch(e => { console.error(e); process.exit(1); });
