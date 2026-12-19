// uso-ver188 (18/12/2026, Christian: «Annulla, se presente, sia sempre morello»). Solo colori: ogni pulsante con «Annulla» nella scritta
// diventa morello #5b2a6b con scritta gialla #ffe600 (come «Annulla» della ver181). Confronto con la ver187 in /uso187/.
//   NODE_PATH=/opt/node-tools/node_modules PORTA=8340 node collaudo/uso-ver188.cjs [cartella PNG]
const L = require('./uso-a01-lib.cjs'); const { c } = L;
const path = require('path'); const fs = require('fs');
const PNG = process.argv[2] || ''; if (PNG) fs.mkdirSync(PNG, { recursive: true });
const TORT = 'rgb(216, 205, 176)', MOR = 'rgb(91, 42, 107)', GIALLO = 'rgb(255, 230, 0)', CARM = 'rgb(150, 0, 24)', VERDE = 'rgb(0, 139, 41)';
function kv() {
  const P = [L.pers(2, { nome: 'ALFA PROVA', voce: 'EDUCATORE', oreT: 100, eur: 20, aOre: [50, 50], cessato: '2026-06-30', cessTipo: 'sub', eurOk: { 0: true, 1: true },
      trasf: [{ k: 0, a: 'BETA PROVA', av: 'EDUCATORE', imp: 100, ore: 5, il: '2026-07-01', eur: true }] }),
    L.pers(2, { nome: 'BETA PROVA', voce: 'EDUCATORE', oreT: 0, eur: 20, aOre: [0, 0], subentro: '2026-07-01', subentroDi: 'ALFA PROVA', ricEur: [100, 0], ricBlk: [{ imp: 100, Iorig: 0 }], eurOk: { 0: true, 1: true } })];
  return { 'usoint-idx': [{ id: 'p1', title: 'LAVORO A', start: '2026-01-01', end: '2027-12-31' }, { id: 'p2', title: 'LAVORO B', start: '2026-01-01', end: '2026-12-31' }],
    'usoint-p-p1': L.prog('p1', 'LAVORO A', '2026-01-01', '2027-12-31', 2, { personnel: P, beni: [L.bene(2, { voce: 'MATERIALE', forf: 100, aImp: [100, 0] })], fatture: [{ data: '2026-03-01', num: '1', tipo: 'acconto', importo: 10 }] }),
    'usoint-p-p2': L.prog('p2', 'LAVORO B', '2026-01-01', '2026-12-31', 1) };
}
async function apri(app, w) {
  const { ctx } = await L.contesto({ kv: kv(), dsf: PNG ? 2 : 1 }); const T = await L.pagina(ctx);
  await T.page.setViewportSize({ width: w || 1280, height: 900 });
  await T.page.goto(L.BASE + app + '/index.html'); await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 }); await L.aspetta(T, 300);
  return { ctx, T };
}
const lav = async T => { await T.page.evaluate(() => { const el = [...document.querySelectorAll('div')].filter(d => getComputedStyle(d).cursor === 'pointer' && /LAVORO A/.test(d.innerText)); el[el.length - 1].click(); }); await T.page.waitForFunction(() => /BUDGET\/PREVENTIVO/.test(document.body.innerText), null, { timeout: 15000 }); await L.aspetta(T, 500); };
const stile = (T, txt, i) => T.page.locator('button', { hasText: txt }).nth(i || 0).evaluate(b => { const s = getComputedStyle(b); return { bg: s.backgroundColor, co: s.color, fw: s.fontWeight, col: b.getAttribute('data-col'), w: Math.round(b.getBoundingClientRect().width) }; });
const testi = T => T.page.evaluate(() => [...document.querySelectorAll('button')].filter(b => b.offsetParent).map(b => b.innerText.replace(/[\u2190-\u21ff\u2300-\u23ff\u25a0-\u27bf\u2900-\u29ff\u2b00-\u2bff\ufe0f]|[\u{1F300}-\u{1FAFF}]/gu, '').replace(/^\s*\+\s/, '').replace(/\s+/g, ' ').trim()));
const colori = T => T.page.evaluate(() => [...document.querySelectorAll('button')].filter(b => b.offsetParent && !/Annulla/.test(b.innerText)).map(b => b.innerText.replace(/[\u2190-\u21ff\u2300-\u23ff\u25a0-\u27bf\u2900-\u29ff\u2b00-\u2bff\ufe0f]|[\u{1F300}-\u{1FAFF}]/gu, '').replace(/^\s*\+\s/, '').replace(/\s+/g, ' ').trim() + '=' + getComputedStyle(b).backgroundColor));
function lum(rgb) { const v = rgb.match(/\d+/g).slice(0, 3).map(x => { x = x / 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; }
const contr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const shot = async (T, n) => { if (PNG) await T.page.screenshot({ path: path.join(PNG, n) }); };
const apriRiass = async T => { const d = T.page.locator('button', { hasText: 'Dettagli e modifica' }); if (await d.count()) { await d.first().click(); await L.aspetta(T, 300); } };
(async () => {
  const V = {};
  { const { ctx, T } = await apri('uso187');
    V.homeTesti = await testi(T); V.homeCol = await colori(T);
    await T.page.locator('button', { hasText: 'Nuovo Progetto' }).click(); await L.aspetta(T, 300);
    V.npAnn = await stile(T, 'Annulla'); await T.page.locator('button', { hasText: 'Annulla' }).first().click(); await L.aspetta(T, 300);
    await lav(T); await apriRiass(T); V.budTesti = await testi(T); V.budCol = await colori(T);
    V.trs = await T.page.locator('button', { hasText: '↩ Annulla' }).count() ? await stile(T, '↩ Annulla') : null;
    c('C00', 'ver187 (confronto): «Annulla» del modulo «+ Nuovo Progetto» e «↩ Annulla» del trasferimento tortora', TORT + ' · ' + TORT, V.npAnn.bg + ' · ' + (V.trs ? V.trs.bg : 'assente'), V.npAnn.bg === TORT && V.trs && V.trs.bg === TORT);
    await ctx.close(); }
  const { ctx, T } = await apri('uso');
  const tx = await L.testo(T);
  c('C01', 'Targhetta (letta dal file)', L.TARGA, (tx.match(/ver1\d\d · \d\d[a-z]{3}\d\d/) || [''])[0], tx.indexOf(L.TARGA) >= 0);
  const ht = await testi(T);
  c('C02', 'Home: stesse scritte dei pulsanti della ver187', V.homeTesti.length + ' pulsanti', JSON.stringify(ht) === JSON.stringify(V.homeTesti) ? 'identiche' : 'diverse', JSON.stringify(ht) === JSON.stringify(V.homeTesti));
  const hc = await colori(T);
  c('C03', 'Home: tutti gli altri pulsanti hanno gli stessi colori della ver187', 'nessuna differenza', hc.filter((x, i) => x !== V.homeCol[i]).join(' ; ') || 'nessuna', JSON.stringify(hc) === JSON.stringify(V.homeCol));
  await T.page.locator('button', { hasText: '✏️' }).first().click(); await L.aspetta(T, 300);
  const ma = await stile(T, 'Annulla');
  c('C04', 'Modifica del lavoro: «Annulla» morello con scritta gialla, esattamente come prima (data-col keep)', MOR + ' · ' + GIALLO, ma.bg + ' · ' + ma.co, ma.bg === MOR && ma.co === GIALLO && ma.col === 'keep');
  await T.page.locator('button', { hasText: 'Annulla' }).first().click(); await L.aspetta(T, 300);
  await T.page.locator('button', { hasText: 'Nuovo Progetto' }).click(); await L.aspetta(T, 300);
  const na = await stile(T, 'Annulla'), av = await stile(T, 'Avanti');
  c('C05', 'Modulo «+ Nuovo Progetto»: «Annulla» morello con scritta gialla in grassetto; «Avanti →» resta tortora', MOR + ' · ' + GIALLO + ' · 800 · ' + TORT, [na.bg, na.co, na.fw, av.bg].join(' · '), na.bg === MOR && na.co === GIALLO && na.fw === '800' && av.bg === TORT && na.col === 'ann');
  c('C06', 'Modulo «+ Nuovo Progetto»: «Annulla» largo come prima', V.npAnn.w + 'px', na.w + 'px', Math.abs(na.w - V.npAnn.w) <= 1);
  await shot(T, 'uso188-nuovo-1280.png');
  await T.page.locator('button', { hasText: 'Annulla' }).first().click(); await L.aspetta(T, 300);
  const chiuso = !(await T.page.locator('button', { hasText: 'Avanti' }).count());
  c('C07', '«Annulla» chiude ancora il modulo senza creare niente', 'chiuso · 2 lavori', (chiuso ? 'chiuso' : 'aperto') + ' · ' + JSON.parse(await L.ls(T, 'usoint-idx')).length + ' lavori', chiuso && JSON.parse(await L.ls(T, 'usoint-idx')).length === 2);
  c('C08', 'Contrasto: giallo su morello ≥ 4,5', '≥4,5', contr(MOR, GIALLO).toFixed(2), contr(MOR, GIALLO) >= 4.5);
  await lav(T); await apriRiass(T);
  const bt = await testi(T);
  c('C09', 'Budget (riassegnazione aperta): stesse scritte dei pulsanti della ver187', V.budTesti.length + ' pulsanti', JSON.stringify(bt) === JSON.stringify(V.budTesti) ? 'identiche' : 'diverse', JSON.stringify(bt) === JSON.stringify(V.budTesti));
  const bc = await colori(T);
  c('C10', 'Budget: tutti gli altri pulsanti hanno gli stessi colori della ver187 (Excel verde, − Pers. rosso, + Pers. tortora…)', 'nessuna differenza', bc.filter((x, i) => x !== V.budCol[i]).join(' ; ') || 'nessuna', JSON.stringify(bc) === JSON.stringify(V.budCol));
  const xl = await stile(T, '📊 Excel'), mp = await stile(T, '− Pers.');
  c('C11', 'Budget: «📊 Excel» verde, «− Pers.» rosso #960018', VERDE + ' · ' + CARM, xl.bg + ' · ' + mp.bg, xl.bg === VERDE && mp.bg === CARM);
  const tr = await stile(T, '↩ Annulla');
  c('C12', 'Riassegnazione: «↩ Annulla» del trasferimento morello con scritta gialla', MOR + ' · ' + GIALLO, tr.bg + ' · ' + tr.co, tr.bg === MOR && tr.co === GIALLO);
  await shot(T, 'uso188-riass-1280.png');
  T.risposte.push({ dismiss: true }); await T.page.locator('button', { hasText: '↩ Annulla' }).first().click(); await L.aspetta(T, 300);
  const dlg = T.dialoghi.slice(-1)[0];
  const tf = JSON.parse(await L.ls(T, 'usoint-p-p1')).personnel[0].trasf.length;
  c('C13', '«↩ Annulla» chiede ancora conferma; rispondendo no il trasferimento resta', 'domanda · 1 trasferimento', (dlg ? 'domanda' : 'nessuna') + ' · ' + tf + ' trasferimento', !!dlg && tf === 1);
  // anteprima del preventivo: «Annulla» era già bAnnulla
  await T.page.setViewportSize({ width: 390, height: 800 }); await L.aspetta(T, 300);
  const sw = await T.page.evaluate(() => document.documentElement.scrollWidth);
  c('C14', '390px: nessuno scorrimento laterale', '≤390', sw, sw <= 390);
  c('C15', 'Nessun errore di pagina', '0', T.errori.length + ' ' + T.errori.slice(0, 2).join(' | '), T.errori.length === 0);
  await ctx.close();
  L.fine('uso-ver188'); await L.chiudi();
})();
