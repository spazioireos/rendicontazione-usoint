// uso-ver184 (18/12/2026, Christian: «Consenti nella home di usoint di far salire e scendere i box con i progetti a mio piacimento»).
// Nella Home, accanto a «📋 Duplica», due frecce ▲ ▼: scambiano il lavoro col vicino nell'elenco che si vede (anche con la ricerca) e salvano
// l'elenco come Duplica ed Elimina (timbro compreso). Confronto con la ver183 in /uso183/ (localizza.py su `git show <commit ver183>:index.html`).
// Banco comune 8340. SOLO DATI INVENTATI.
//   NODE_PATH=/opt/node-tools/node_modules PORTA=8340 node collaudo/uso-ver184.cjs [cartella PNG]
const L = require('./uso-a01-lib.cjs'); const { c } = L;
const path = require('path'); const fs = require('fs');
const PNG = process.argv[2] || ''; if (PNG) fs.mkdirSync(PNG, { recursive: true });
const TIT = ['ALFA LAVORO', 'BETA LAVORO', 'GAMMA SERVIZIO', 'DELTA LAVORO'];
function kv() {
  const o = { 'usoint-idx': TIT.map((t, i) => ({ id: 'p' + i, title: t, start: '2026-01-01', end: '2026-12-31' })) };
  TIT.forEach((t, i) => { o['usoint-p-p' + i] = L.prog('p' + i, t, '2026-01-01', '2026-12-31', 1, { personnel: [L.pers(1, { nome: i === 2 ? 'VERDI PROVA' : 'ROSSI PROVA', voce: 'EDUCATORE' })] }); });
  return o;
}
async function apri(app, w, ctx0) {
  const ctx = ctx0 || (await L.contesto({ kv: kv(), dsf: PNG ? 2 : 1 })).ctx; const T = await L.pagina(ctx);
  await T.page.setViewportSize({ width: w || 1280, height: 900 });
  await T.page.goto(L.BASE + app + '/index.html'); await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 });
  await L.aspetta(T, 400); return { ctx, T };
}
const ordineVideo = T => T.page.evaluate(t => { const tx = document.body.innerText; return t.map(x => [x, tx.indexOf(x)]).filter(a => a[1] >= 0).sort((a, b) => a[1] - b[1]).map(a => a[0].split(' ')[0]).join(','); }, TIT);
const ordineLs = async T => JSON.parse(await L.ls(T, 'usoint-idx')).map(p => p.title.split(' ')[0]).join(',');
const ordineCloud = async T => { const v = await L.cloud(T, 'usoint-idx'); return v ? JSON.parse(v).map(p => p.title.split(' ')[0]).join(',') : '—'; };
const freccia = (T, i, su) => T.page.locator('.uso-sposta').nth(i).locator('button').nth(su ? 0 : 1);
const shot = async (T, nome) => { if (PNG) await T.page.screenshot({ path: path.join(PNG, nome), fullPage: true }); };
(async () => {
  // ---------- ver183 (confronto) ----------
  { const { ctx, T } = await apri('uso183');
    c('S00', 'ver183 (confronto): nessuna freccia nella Home', '0', String(await T.page.locator('.uso-sposta').count()), (await T.page.locator('.uso-sposta').count()) === 0);
    await ctx.close(); }
  // ---------- ver184 ----------
  { const { ctx, T } = await apri('uso');
    const tx = await L.testo(T);
    c('S01', 'Targhetta (letta dal file)', L.TARGA, (tx.match(/ver1\d\d · \d\d[a-z]{3}\d\d/) || [''])[0], tx.indexOf(L.TARGA) >= 0);
    const n = await T.page.locator('.uso-sposta').count();
    c('S02', 'Una coppia di frecce per ogni lavoro', '4', String(n), n === 4);
    const d1 = await freccia(T, 0, true).isDisabled(), dN = await freccia(T, 3, false).isDisabled(), a1 = await freccia(T, 0, false).isEnabled(), aN = await freccia(T, 3, true).isEnabled();
    c('S03', '▲ del primo e ▼ dell\'ultimo spenti, gli altri accesi', 'true true true true', [d1, dN, a1, aN].join(' '), d1 && dN && a1 && aN);
    const ttl = await T.page.locator('.uso-sposta button').evaluateAll(b => b.slice(0, 2).map(x => x.title).join(' / '));
    c('S04', 'Suggerimenti', 'Sposta su / Sposta giù', ttl, ttl === 'Sposta su / Sposta giù');
    const h = await freccia(T, 1, true).evaluate(b => Math.round(b.getBoundingClientRect().height));
    c('S05', 'Frecce alte almeno 32px', '≥32', String(h), h >= 32);
    await shot(T, 'uso184-home-1280-prima.png');
    await freccia(T, 2, true).click(); await L.aspetta(T, 400);
    c('S06', '▲ su GAMMA: sale sopra BETA, a video', 'ALFA,GAMMA,BETA,DELTA', await ordineVideo(T), (await ordineVideo(T)) === 'ALFA,GAMMA,BETA,DELTA');
    c('S07', 'Il clic sulla freccia non apre il lavoro', 'Home', (await L.testo(T)).indexOf('I tuoi Progetti') >= 0 ? 'Home' : 'aperto', (await L.testo(T)).indexOf('I tuoi Progetti') >= 0);
    c('S08', 'Elenco salvato subito in questo browser', 'ALFA,GAMMA,BETA,DELTA', await ordineLs(T), (await ordineLs(T)) === 'ALFA,GAMMA,BETA,DELTA');
    await L.aspetta(T, 1800);
    c('S09', 'Elenco salvato anche nel cloud (finta Firebase)', 'ALFA,GAMMA,BETA,DELTA', await ordineCloud(T), (await ordineCloud(T)) === 'ALFA,GAMMA,BETA,DELTA');
    await freccia(T, 0, false).click(); await L.aspetta(T, 300); await freccia(T, 3, true).click(); await L.aspetta(T, 300);
    c('S10', '▼ su ALFA e ▲ su DELTA', 'GAMMA,ALFA,DELTA,BETA', await ordineVideo(T), (await ordineVideo(T)) === 'GAMMA,ALFA,DELTA,BETA');
    const dati = await T.page.evaluate(() => Object.keys(localStorage).filter(k => /^usoint-p-/.test(k)).sort().map(k => k + ':' + JSON.parse(localStorage.getItem(k)).title).join('|'));
    c('S11', 'I lavori non cambiano (solo l\'ordine dell\'elenco)', '4 lavori con i loro titoli', dati, dati === 'usoint-p-p0:ALFA LAVORO|usoint-p-p1:BETA LAVORO|usoint-p-p2:GAMMA SERVIZIO|usoint-p-p3:DELTA LAVORO');
    await T.page.reload(); await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText)); await L.aspetta(T, 600);
    c('S12', 'Dopo il ricaricamento l\'ordine resta', 'GAMMA,ALFA,DELTA,BETA', await ordineVideo(T), (await ordineVideo(T)) === 'GAMMA,ALFA,DELTA,BETA');
    // ricerca (cerca nei nomi): «rossi» mostra ALFA, DELTA, BETA (non GAMMA): ▲ su BETA scambia con DELTA
    await T.page.fill('input[placeholder^="Cerca nome"]', 'rossi'); await L.aspetta(T, 300);
    const nv = await T.page.locator('.uso-sposta').count();
    c('S13', 'Con la ricerca le frecce seguono i lavori che si vedono', '3', String(nv), nv === 3);
    await freccia(T, 2, true).click(); await L.aspetta(T, 300);
    c('S14', 'Ricerca: ▲ su BETA lo scambia col vicino visibile (DELTA)', 'GAMMA,ALFA,BETA,DELTA', await ordineLs(T), (await ordineLs(T)) === 'GAMMA,ALFA,BETA,DELTA');
    await T.page.fill('input[placeholder^="Cerca nome"]', 'verdi'); await L.aspetta(T, 300);
    c('S15', 'Un solo lavoro visibile: niente frecce', '0', String(await T.page.locator('.uso-sposta').count()), (await T.page.locator('.uso-sposta').count()) === 0);
    await T.page.fill('input[placeholder^="Cerca nome"]', ''); await L.aspetta(T, 300);
    // in modifica (✏️) le frecce del lavoro in modifica non ci sono
    const ed = T.page.locator('button[title*="odifica"]').first();
    if (await ed.count()) { await ed.click(); await L.aspetta(T, 300); }
    const n2 = await T.page.locator('.uso-sposta').count();
    c('S16', 'In modifica di un lavoro le sue frecce spariscono (le altre restano)', '3', String(n2), n2 === 3);
    c('S17', 'Nessun errore di pagina', '0', L.err(T).length + ' ' + L.err(T).join(' | ').slice(0, 200), L.err(T).length === 0);
    await ctx.close(); }
  // ---------- timbro: due schede ----------
  { const { ctx } = await L.contesto({ kv: kv() });
    const { T: A } = await apri('uso', 1280, ctx); const { T: B } = await apri('uso', 1280, ctx);
    await freccia(B, 1, false).click(); await L.aspetta(B, 400); const idxB = await L.ls(B, 'usoint-idx');
    A.risposte.push({ re: /Un'altra scheda ha salvato/, dismiss: true });
    await freccia(A, 3, true).click(); await L.aspetta(A, 400);
    const dA = A.dialoghi.filter(x => /Un'altra scheda ha salvato/.test(x.msg));
    c('S18', 'Due schede: la vecchia che sposta riceve l\'avviso del timbro e annullando non tocca l\'elenco', '1 avviso · elenco di B', dA.length + ' · ' + ((await L.ls(A, 'usoint-idx')) === idxB ? 'elenco di B' : 'cambiato'),
      dA.length === 1 && (await L.ls(A, 'usoint-idx')) === idxB);
    await ctx.close(); }
  // ---------- telefono ----------
  { const { ctx, T } = await apri('uso', 390);
    const sw = await T.page.evaluate(() => document.documentElement.scrollWidth);
    c('S19', '390px: niente scorrimento laterale', '≤390', String(sw), sw <= 390);
    await shot(T, 'uso184-home-390.png');
    await freccia(T, 1, true).click(); await L.aspetta(T, 300);
    c('S20', '390px: la freccia funziona', 'BETA,ALFA,GAMMA,DELTA', await ordineLs(T), (await ordineLs(T)) === 'BETA,ALFA,GAMMA,DELTA');
    await ctx.close(); }
  if (PNG) { const { ctx, T } = await apri('uso'); await shot(T, 'uso184-home-1280.png'); await ctx.close(); }
  L.fine('uso-ver184'); await L.chiudi();
})().catch(e => { console.error(e); process.exit(1); });
