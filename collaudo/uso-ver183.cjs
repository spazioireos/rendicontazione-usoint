// uso-ver183 (17/12/2026, Christian: «Ver183 subito su main»). Caso: un costo orario 2024 a 24 € non arrivava nel 2025, perché il 2025 e il 2026 erano
// confermati (impostati da lui) a 27,20. Ora, cambiando il costo di un anno, se negli anni dopo c'è un costo impostato da lui diverso, l'app chiede
// «Anche questi anni … hanno un costo orario impostato da te … Li porto a € …?»: OK = diventano quel costo, grigi («Costo portato dal …»), e i loro
// cambi «dal mese» si tolgono; Annulla = restano come sono (la ver182).
// Confronto con la ver182 in /uso182/ (localizza.py su `git show <commit ver182>:index.html`). Banco comune 8340. SOLO DATI INVENTATI.
//   NODE_PATH=/opt/node-tools/node_modules PORTA=8340 node collaudo/uso-ver183.cjs
const L = require('./uso-a01-lib.cjs'); const { c } = L;
const M = require('./audit-formule/motore.cjs');
const path = require('path'); const fs = require('fs');
const PNG = process.env.USO_PNG || ''; if (PNG) fs.mkdirSync(PNG, { recursive: true });
const md3 = () => [0, 1, 2].map(() => { const a = Array(12).fill(0); a[0] = 10; return a; });
const BASE = { nome: 'ALFA PROVA', voce: 'EDUCATORE', oreT: 300, eur: 23, aOre: [100, 100, 100], md: md3(),
  eurA: [27.2, 27.2, 27.2], eurOk: { 0: true, 1: true, 2: true } };
function kv(pp) {
  const p = L.pers(3, Object.assign({}, BASE, { md: md3() }, pp || {}));
  return { 'usoint-idx': [{ id: 'p3', title: 'TRE ANNI', start: '2026-01-01', end: '2028-12-31' }],
    'usoint-p-p3': L.prog('p3', 'TRE ANNI', '2026-01-01', '2028-12-31', 3, { personnel: [p] }) };
}
async function apri(app, pp, w) {
  const { ctx } = await L.contesto({ kv: kv(pp), dsf: PNG ? 2 : 1 }); const T = await L.pagina(ctx);
  await T.page.setViewportSize({ width: w || 1500, height: 950 });
  await T.page.goto(L.BASE + app + '/index.html'); await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 });
  await T.page.evaluate(() => { const el = [...document.querySelectorAll('div')].filter(d => getComputedStyle(d).cursor === 'pointer' && /TRE ANNI/.test(d.innerText)); el[el.length - 1].click(); });
  await T.page.waitForFunction(() => /BUDGET\/PREVENTIVO/.test(document.body.innerText), null, { timeout: 15000 }); await L.aspetta(T, 400);
  return { ctx, T };
}
const anno = async (T, y) => { await T.page.locator('.uso-topbar button', { hasText: new RegExp('^' + y + '$') }).first().click(); await L.aspetta(T, 500); };
const salva = async T => { const b = T.page.locator('.uso-topbar button', { hasText: '💾 Salva' }); if (await b.count() && await b.isEnabled()) { await b.click(); await L.aspetta(T, 300); } };
const riga = async T => JSON.parse(await L.ls(T, 'usoint-p-p3')).personnel[0];
const ea = p => (p.eurA || []).slice(0, 3).join('/');
const ks = o => Object.keys(o || {}).filter(k => o[k]).sort().join(',') || '—';
const dalS = p => (p.eurDal || []).map(x => x.yi + ':' + x.m + ':' + x.eur).join(',') || '—';
const cellaGrigia = T => T.page.locator('span[title*="oppio clic per cambiarlo"]').first();
const titolo = T => T.page.evaluate(() => { const s = document.querySelector('span[title*="oppio clic per cambiarlo"]'); return s ? s.title + ' | ' + s.innerText : ''; });
const RE_PORTA = /Anche quest/;
async function cambiaDal(T, costo, mese, porta) {
  T.risposte.push({ re: /Nuovo costo orario di/, text: costo }); T.risposte.push({ re: /Da quale mese del/, text: mese });
  T.risposte.push({ re: /Sostituisce:|ci sono già questi cambi/ });
  if (porta === false) T.risposte.push({ re: RE_PORTA, dismiss: true });
  await cellaGrigia(T).dblclick(); await L.aspetta(T, 400);
}
const domande = T => T.dialoghi.filter(d => RE_PORTA.test(d.msg));
const costoAnno = (p, y) => { const cy = M.calcCY('2026-01-01', '2028-12-31'); return Math.round(M.cP(p, cy, false, null).yrs[y].iE * 100) / 100; };
const shot = async (T, nome) => { if (PNG) await T.page.screenshot({ path: path.join(PNG, nome), fullPage: false }); };
(async () => {
  // ---------- ver182 (confronto) ----------
  { const { ctx, T } = await apri('uso182'); await anno(T, 2026); await cambiaDal(T, '24', '1'); await salva(T); const p = await riga(T);
    c('T00', 'ver182 (confronto): 2026 a 24 da gennaio; il 2027 e il 2028 confermati a 27,20 restano 27,20 e nessuna domanda', '24/27.2/27.2 · 0 domande',
      ea(p) + ' · ' + domande(T).length + ' domande', ea(p) === '24/27.2/27.2' && domande(T).length === 0);
    await ctx.close(); }
  // ---------- ver183: OK ----------
  { const { ctx, T } = await apri('uso');
    const tx = await L.testo(T);
    c('T01', 'Targhetta (letta dal file)', L.TARGA, (tx.match(/ver1\d\d · \d\d[a-z]{3}\d\d/) || [''])[0], tx.indexOf(L.TARGA) >= 0);
    await anno(T, 2026); await cambiaDal(T, '24', '1'); const dq = domande(T);
    const m = dq.length ? dq[0].msg : '';
    c('T02', 'Cambiando il 2026 a 24: la domanda elenca il 2027 e il 2028 a € 27,20 e propone € 24,00 come il 2026', '1 domanda · 2027: € 27,20 · 2028: € 27,20 · a € 24,00, come il 2026',
      dq.length + ' · ' + m.replace(/\n/g, ' ⏎ ').slice(0, 260), dq.length === 1 && /2027: € 27,20/.test(m) && /2028: € 27,20/.test(m) && /a € 24,00, come il 2026\?/.test(m) && /ALFA PROVA/.test(m) && /Serve 💾/.test(m));
    await salva(T); let p = await riga(T);
    c('T03', 'OK: 2027 e 2028 diventano 24, confermati e automatici (grigi)', '24/24/24 · eurOk 0,1,2 · eurAuto 1,2', ea(p) + ' · eurOk ' + ks(p.eurOk) + ' · eurAuto ' + ks(p.eurAuto),
      ea(p) === '24/24/24' && ks(p.eurOk) === '0,1,2' && ks(p.eurAuto) === '1,2');
    c('T04', 'I conti del 2027 e del 2028 usano 24 (motore sui dati salvati: 10 h a GEN)', '240 · 240', costoAnno(p, 1) + ' · ' + costoAnno(p, 2), costoAnno(p, 1) === 240 && costoAnno(p, 2) === 240);
    await anno(T, 2027); const t = await titolo(T); await shot(T, 'uso183-mesi-2027.png');
    c('T05', 'Vista MESI 2027: «Costo portato dal 2026: doppio clic per cambiarlo.» a 24', 'portato dal 2026 · 24', t, /^Costo portato dal 2026/.test(t) && /24/.test(t.split('|')[1] || ''));
    // il 2026 cambia ancora: ora gli anni dopo sono automatici, nessuna domanda
    await anno(T, 2026); const n0 = domande(T).length; await cambiaDal(T, '25', '1'); await salva(T); p = await riga(T);
    c('T06', 'Poi 2026 a 25: gli anni automatici seguono senza domanda', '25/25/25 · 0 domande in più', ea(p) + ' · ' + (domande(T).length - n0), ea(p) === '25/25/25' && domande(T).length === n0);
    c('T07', 'Nessun errore di pagina', '0', L.err(T).length + ' ' + L.err(T).join(' | ').slice(0, 200), L.err(T).length === 0);
    await ctx.close(); }
  // ---------- ver183: Annulla ----------
  { const { ctx, T } = await apri('uso'); await anno(T, 2026); await cambiaDal(T, '24', '1', false); await salva(T); const p = await riga(T);
    c('T08', 'Annulla: il 2027 e il 2028 restano 27,20 impostati da lui (come la ver182)', '24/27.2/27.2 · eurAuto —', ea(p) + ' · eurAuto ' + ks(p.eurAuto) + ' · ' + domande(T).length + ' domanda',
      ea(p) === '24/27.2/27.2' && ks(p.eurAuto) === '—' && domande(T).length === 1);
    await ctx.close(); }
  // ---------- il caso di Christian: 2026 col costo dell'anno 27,20 e un cambio «dal GIU 24»; il 2027 ha un suo cambio «dal MAR 28» ----------
  { const { ctx, T } = await apri('uso', { eurDal: [{ yi: 0, m: 5, eur: 24 }, { yi: 1, m: 2, eur: 28 }] }); await anno(T, 2026);
    await cambiaDal(T, '24', '1'); const dq = domande(T); const m = dq.length ? dq[0].msg : ''; await salva(T); const p = await riga(T);
    c('T09', 'Con un cambio «dal MAR» nel 2027: la domanda lo dice («con cambi durante l\'anno … si tolgono»)', '1 domanda · cambi durante l\'anno', dq.length + ' · ' + m.replace(/\n/g, ' ⏎ ').slice(0, 220),
      dq.length === 1 && /2027: € 27,20 \(con cambi durante l'anno\)/.test(m) && /i cambi durante l'anno si tolgono/.test(m));
    c('T10', 'OK: 24 su tutti e tre gli anni, i cambi «dal mese» tolti', '24/24/24 · dal —', ea(p) + ' · dal ' + dalS(p), ea(p) === '24/24/24' && dalS(p) === '—');
    c('T11', 'Conti: 240 in ogni anno', '240/240/240', [0, 1, 2].map(y => costoAnno(p, y)).join('/'), [0, 1, 2].every(y => costoAnno(p, y) === 240));
    await ctx.close(); }
  // ---------- anni dopo con lo stesso costo: nessuna domanda ----------
  { const { ctx, T } = await apri('uso', { eurA: [27.2, 24, 24] }); await anno(T, 2026); await cambiaDal(T, '24', '1'); await salva(T); const p = await riga(T);
    c('T12', 'Se il 2027 e il 2028 sono già a 24 (impostati da lui): nessuna domanda, restano come sono', '24/24/24 · eurAuto — · 0 domande', ea(p) + ' · eurAuto ' + ks(p.eurAuto) + ' · ' + domande(T).length,
      ea(p) === '24/24/24' && ks(p.eurAuto) === '—' && domande(T).length === 0);
    await ctx.close(); }
  // ---------- uno uguale e uno diverso: si porta solo quello diverso, e oltre quello uguale ----------
  { const { ctx, T } = await apri('uso', { eurA: [27.2, 24, 30] }); await anno(T, 2026); await cambiaDal(T, '24', '1'); const dq = domande(T); await salva(T); const p = await riga(T);
    const m = dq.length ? dq[0].msg : '';
    c('T13', '2027 già a 24, 2028 a 30: la domanda nomina solo il 2028; OK → 24/24/24, solo il 2028 automatico', '24/24/24 · eurAuto 2 · solo 2028',
      ea(p) + ' · eurAuto ' + ks(p.eurAuto) + ' · ' + m.replace(/\n/g, ' ⏎ ').slice(0, 120), ea(p) === '24/24/24' && ks(p.eurAuto) === '2' && /2028: € 30,00/.test(m) && !/2027:/.test(m));
    await ctx.close(); }
  // ---------- «✔ Conferma» e «✎ Cambia» (ver169) ----------
  { const { ctx, T } = await apri('uso', { eurA: [0, 27.2, 27.2], eurOk: { 1: true, 2: true } }); await anno(T, 2026);
    T.risposte.push({ re: /Costo orario di «ALFA PROVA/, text: '24' }); await T.page.locator('td.uso-costo-conf button', { hasText: /(✎|✏️) Cambia/ }).first().click(); await L.aspetta(T, 400);
    await salva(T); const p = await riga(T);
    c('T14', '«✎ Cambia» del 2026 a 24 con il 2027 e il 2028 confermati a 27,20: domanda, OK → 24/24/24', '1 domanda · 24/24/24', domande(T).length + ' · ' + ea(p), domande(T).length === 1 && ea(p) === '24/24/24');
    await ctx.close(); }
  // ---------- 390 px ----------
  { const { ctx: c0, T: T0 } = await apri('uso182', null, 390); await anno(T0, 2026); const w0 = await T0.page.evaluate(() => document.documentElement.scrollWidth); await c0.close();
    const { ctx, T } = await apri('uso', null, 390); await anno(T, 2026); await cambiaDal(T, '24', '1'); await salva(T); await anno(T, 2027);
    const w = await T.page.evaluate(() => document.documentElement.scrollWidth); const p = await riga(T);
    c('T15', '390 px: stessa larghezza della ver182, domanda e costo portato', '≤ ' + w0 + ' · 24/24/24', w + ' · ' + ea(p), w <= w0 && ea(p) === '24/24/24');
    c('T16', '390 px: nessun errore di pagina', '0', L.err(T).length, L.err(T).length === 0); await ctx.close(); }
  L.fine('uso-ver183'); await L.chiudi();
})().catch(e => { console.error(e); process.exit(1); });
