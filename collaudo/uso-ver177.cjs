// uso-ver177 (11/12/2026, Christian: «quando in USOINT certifico le 0 ore flaggando, lasciale un po' più sbiadite»).
// Vista MESI, personale: la cella certificata ✓ con 0 ore è sbiadita (opacità 0,45); con ore > 0 resta come prima; i beni non cambiano.
// Confronto con la ver176 in /uso176/. SOLO DATI INVENTATI.
//   NODE_PATH=/opt/node-tools/node_modules PORTA=8340 node collaudo/uso-ver177.cjs
const L = require('./uso-a01-lib.cjs');
const { c } = L;
const APP = process.env.USO_APP || 'uso';
function kv() {
  const pers = [L.pers(1, { eurOk: { 0: true }, nome: 'ALFA PROVA', voce: 'EDUCATORE', oreT: 200, eur: 10, aOre: [200], md: [[20, 0, 0, 15, 0, 0, 0, 0, 0, 0, 0, 0]], mv: [[1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]] })];
  const beni = [L.bene(1, { voce: 'MATERIALI', forf: 500, aImp: [500], md: [[100, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], mv: [[1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]] })];
  return { 'usoint-idx': [{ id: 'pc', title: 'CERT PROVA', start: '2026-01-01', end: '2026-12-31' }], 'usoint-p-pc': L.prog('pc', 'CERT PROVA', '2026-01-01', '2026-12-31', 1, { personnel: pers, beni }) };
}
async function apri(app, w) { const { ctx } = await L.contesto({ kv: kv() }); const T = await L.pagina(ctx); await T.page.setViewportSize({ width: w || 1500, height: 900 });
  await T.page.goto(L.BASE + app + '/index.html'); await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 });
  await T.page.evaluate(() => { const el = [...document.querySelectorAll('div')].filter(d => getComputedStyle(d).cursor === 'pointer' && /CERT PROVA/.test(d.innerText)); el[el.length - 1].click(); });
  await T.page.waitForFunction(() => /BUDGET\/PREVENTIVO|Torna a budget/.test(document.body.innerText), null, { timeout: 15000 });
  await T.page.locator('button', { hasText: /^2026$/ }).first().click(); await L.aspetta(T, 600); return { ctx, T }; }
// celle certificate: testo, opacità, colore del bordo; ordine del DOM (personale poi beni)
const cert = T => T.page.evaluate(() => [...document.querySelectorAll('span[title^="Certificata ✓"]')].map(s => ({ t: s.innerText.trim(), op: getComputedStyle(s).opacity, bc: getComputedStyle(s).borderColor, bg: getComputedStyle(s).backgroundColor })));
(async () => {
  { const { ctx, T } = await apri('uso176'); const k = await cert(T);
    c('S00', 'ver176 (confronto): la cella certificata a 0,00 ha la stessa opacità delle altre', 'tutte 1', JSON.stringify(k.map(x => x.t + ':' + x.op)), k.length === 4 && k.every(x => x.op === '1')); await ctx.close(); }
  const { ctx, T } = await apri(APP);
  let r = await T.page.evaluate(() => document.body.innerText);
  c('S01', 'Targhetta (letta dal file, ver177 o successiva)', L.TARGA, (r.match(/ver1\d\d · \d\d[a-z]{3}\d\d/) || [''])[0], r.indexOf(L.TARGA) >= 0 && +L.VER.slice(3) >= 177);
  let k = await cert(T);
  c('S02', 'Personale GEN certificata con 20,00: non sbiadita', '20,00 · opacità 1', k[0].t + ' · ' + k[0].op, k[0].t === '20,00' && k[0].op === '1');
  c('S03', 'Personale FEB certificata con 0,00: sbiadita', '0,00 · opacità 0.45', k[1].t + ' · ' + k[1].op, k[1].t === '0,00' && k[1].op === '0.45');
  c('S04', 'Colori della cella sbiadita invariati (grigio, bordo verde)', 'rgb(241, 245, 249) · rgb(22, 163, 74)', k[1].bg + ' · ' + k[1].bc, k[1].bg === 'rgb(241, 245, 249)' && k[1].bc === 'rgb(22, 163, 74)');
  c('S05', 'Beni certificati (anche a 0): non toccati', 'opacità 1 e 1', k[2].op + ' e ' + k[3].op, k.length === 4 && k[2].op === '1' && k[3].op === '1');
  // certifico APR (15 ore) e MAR (0 ore): MAR sbiadita, APR no
  const ok = await T.page.evaluate(() => { const tr = [...document.querySelectorAll('tbody tr')].find(x => /ALFA PROVA/.test(x.innerText)); const pal = [...tr.querySelectorAll('span[title="Clic per certificare (verificata)"]')]; return pal.length; });
  await T.page.evaluate(() => { const tr = [...document.querySelectorAll('tbody tr')].find(x => /ALFA PROVA/.test(x.innerText)); [...tr.querySelectorAll('span[title="Clic per certificare (verificata)"]')][0].click(); }); await L.aspetta(T, 300);
  await T.page.evaluate(() => { const tr = [...document.querySelectorAll('tbody tr')].find(x => /ALFA PROVA/.test(x.innerText)); [...tr.querySelectorAll('span[title="Clic per certificare (verificata)"]')][0].click(); }); await L.aspetta(T, 300);
  k = await cert(T);
  c('S06', 'Certificando MAR (0) e APR (15): MAR sbiadita, APR no', 'MAR 0,00·0.45 · APR 15,00·1', JSON.stringify(k.slice(0, 4).map(x => x.t + '·' + x.op)) + ' (pallini prima: ' + ok + ')', k[2].t === '0,00' && k[2].op === '0.45' && k[3].t === '15,00' && k[3].op === '1');
  // doppio clic sulla sbiadita: la domanda c'è ancora e toglie la ✓
  T.risposte.push({ re: /è certificata ✓/ });
  await T.page.locator('span.uso-cert-zero').first().dblclick(); await L.aspetta(T, 400);
  const n = await T.page.locator('span.uso-cert-zero').count(); const dom = T.dialoghi.filter(d => /è certificata ✓/.test(d.msg)).length;
  c('S07', 'Doppio clic sulla cella sbiadita: domanda e la ✓ si toglie (resta la casella)', 'domanda 1 · sbiadite 1', 'domanda ' + dom + ' · sbiadite ' + n, dom === 1 && n === 1);
  const tot = await T.page.evaluate(() => { const t = document.body.innerText; return (t.match(/€ ?[\d.]+,\d\d/g) || []).length; });
  c('S08', 'Nessun errore di pagina', '0', L.err(T).length, L.err(T).length === 0 && tot > 0);
  await T.page.evaluate(() => { const s = document.querySelector('span.uso-cert-zero'); s.scrollIntoView({ block: 'center', inline: 'center' }); });
  const tr = T.page.locator('tbody tr', { hasText: 'ALFA PROVA' }).first(); await tr.screenshot({ path: __dirname + '/out/uso-ver177-riga.png' }).catch(() => {});
  await ctx.close();
  { const { ctx: c2, T: T2 } = await apri(APP, 390); const w = await T2.page.evaluate(() => document.documentElement.scrollWidth); const k2 = await cert(T2);
    c('S09', '390 px: niente scorrimento laterale della pagina, sbiadita anche lì', '390 · 0.45', w + ' · ' + (k2[1] || {}).op, w <= 390 && (k2[1] || {}).op === '0.45'); await c2.close(); }
  L.fine('uso-ver177'); await L.chiudi();
})().catch(e => { console.error(e); process.exit(1); });
