// uso-ver186 (18/12/2026) — tre richieste di Christian:
//  1) «IN USOINT bloccami se sforo il preventivo vincolato … va rafforzata la cosa»
//  2) «non voglio assolutamente disallineamenti grafici» (vista mesi: tabelle del personale e dei beni scorrevano separate)
//  3) «in usoint consenti sempre 4 decimali massimo negli importi e nelle ore»
// Confronto con la ver185 in /uso185/. SOLO DATI INVENTATI.
//   NODE_PATH=/opt/node-tools/node_modules PORTA=8340 node collaudo/uso-ver186.cjs [cartella-png]
const L = require('./uso-a01-lib.cjs');
const { c } = L;
const APP = process.env.USO_APP || 'uso';
const PNG = process.argv[2] || '';
const z = () => Array(12).fill(0);
const m = (o) => { const a = z(); Object.keys(o).forEach(k => { a[+k] = o[k]; }); return a; };
function kv(vin, mdP, mdB, extra) {
  const pers = [L.pers(1, { nome: 'ALFA PROVA', voce: 'EDUCATORE', oreT: 10, eur: 20, cofin: 0, aOre: [10], aAuto: false, eurOk: { 0: true }, md: [mdP] })];
  if (extra) {
    pers.push(L.pers(1, { nome: 'BETA PROVA', voce: 'COORDINATORE DEL SERVIZIO', oreT: 40, eur: 25, cofin: 0, aOre: [40], aAuto: false, eurOk: { 0: true }, md: [m({ 0: 5, 1: 5 })], cessato: '2026-02-28', cessTipo: 'sub' }));
    pers.push(L.pers(1, { nome: 'GAMMA PROVA', voce: 'COORDINATORE DEL SERVIZIO', oreT: 0, eur: 25, cofin: 0, aOre: [0], aAuto: false, eurOk: { 0: true }, md: [m({ 2: 3 })], subentro: '2026-03-01', subentroDi: 'BETA PROVA' }));
  }
  return { 'usoint-idx': [{ id: 'pv', title: 'LAVORO PROVA', start: '2026-01-01', end: '2026-12-31', vincolo: vin }],
    'usoint-p-pv': L.prog('pv', 'LAVORO PROVA', '2026-01-01', '2026-12-31', 1, { vincolo: vin, personnel: pers,
      beni: [L.bene(1, { voce: 'MATERIALI PROVA', forf: 100, cofin: 0, aImp: [100], aAuto: false, md: [mdB] })] }) };
}
async function apri(app, k, W) {
  const { ctx } = await L.contesto({ kv: k, viewport: { width: W || 1500, height: 900 } }); const T = await L.pagina(ctx);
  await T.page.goto(L.BASE + app + '/index.html'); await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 });
  await T.page.getByText('LAVORO PROVA', { exact: true }).first().click(); await L.aspetta(T, 900);
  return { ctx, T };
}
async function mesi(T) { await T.page.locator('button[title="Apri i mesi del 2026"]').first().click(); await L.aspetta(T, 700); }
// segna la casella del mese «mes» nella riga che contiene «riga» (tabella del personale o dei beni)
async function cella(T, riga, mes) {
  const ok = await T.page.evaluate(([riga, mes]) => {
    document.querySelectorAll('[data-t186]').forEach(e => e.removeAttribute('data-t186'));
    const ts = [...document.querySelectorAll('table')].filter(t => /Alloc/.test(t.innerText));
    for (const t of ts) { const hs = [...t.querySelector('tr').querySelectorAll('th')]; const ci = hs.findIndex(h => h.innerText.trim().replace(/^€ /, '') === mes); if (ci < 0) continue;
      const tr = [...t.querySelectorAll('tbody tr')].find(r => r.innerText.includes(riga)); if (!tr) continue; const td = tr.children[ci]; const inp = td && td.querySelector('input'); if (inp) { inp.setAttribute('data-t186', '1'); return true; } }
    return false; }, [riga, mes]);
  return ok ? T.page.locator('[data-t186="1"]') : null;
}
async function scrivi(T, riga, mes, txt, incolla) {
  const l = await cella(T, riga, mes); if (!l) return 'nessuna casella';
  await l.click(); if (incolla) { await l.fill(txt); } else { await T.page.keyboard.press('Control+A'); await T.page.keyboard.type(txt); }
  await T.page.keyboard.press('Tab'); await L.aspetta(T, 350);
  const l2 = await cella(T, riga, mes); return l2 ? l2.inputValue() : 'nessuna casella';
}
async function salvaELeggi(T) {
  await T.page.locator('button', { hasText: /💾 Salva/ }).first().click(); await L.aspetta(T, 600);
  return JSON.parse(await L.ls(T, 'usoint-p-pv'));
}
async function colonne(T) {
  return T.page.evaluate(() => { const ts = [...document.querySelectorAll('table')].filter(t => /Alloc/.test(t.innerText)); const g = (t, k) => { const h = [...t.querySelector('tr').querySelectorAll('th')].find(h => h.innerText.trim().replace(/^€ /, '') === k); return h ? h.getBoundingClientRect().left : null; };
    return ['GEN', 'MAG', 'DIC', 'Stato'].map(k => Math.round((g(ts[0], k) - g(ts[1], k)) * 10) / 10); });
}
async function scorri(T, pos) { await T.page.evaluate(pos => { const t = [...document.querySelectorAll('table')].filter(t => /Alloc/.test(t.innerText))[0].parentElement; t.scrollLeft = pos === 'max' ? t.scrollWidth : pos; }, pos); await L.aspetta(T, 300); }
const zero = a => a.every(x => x === 0);
(async () => {
  // ===== 1) BLOCCO DEL VINCOLATO =====
  { const { ctx, T } = await apri('uso185', kv(true, m({ 0: 6 }), m({ 0: 80 }))); await mesi(T);
    const v = await scrivi(T, 'ALFA PROVA', 'FEB', '8');
    c('B00', 'ver185 (confronto): vincolato, 6 h di 10 già spese, scrivo 8 h a FEB', 'entra 8 senza domande', v + ' · dialoghi ' + T.dialoghi.length, /^8/.test(v) && T.dialoghi.length === 0);
    await ctx.close(); }
  { const { ctx, T } = await apri(APP, kv(true, m({ 0: 6 }), m({ 0: 80 }))); await mesi(T);
    let v = await scrivi(T, 'ALFA PROVA', 'FEB', '8'); const d1 = T.dialoghi[0] || {};
    c('B01', 'Vincolato: 8 h a FEB oltre il budget → domanda che propone il massimo (4 h)', 'confirm «al massimo 4,00 h», cella 4', (d1.tipo || '') + ' · ' + (d1.msg || '').replace(/\n+/g, ' / ').slice(0, 160) + ' · cella ' + v, d1.tipo === 'confirm' && /al massimo 4,00 h/.test(d1.msg) && /ALFA PROVA/.test(d1.msg) && /^4/.test(v));
    const marBloc = await cella(T, 'ALFA PROVA', 'MAR');
    c('B01b', 'Budget finito: i mesi dopo diventano «FONDI DEL RUOLO ESAURITI» (ver166), niente casella', 'nessuna casella a MAR', marBloc ? 'casella presente' : 'nessuna casella', !marBloc);
    v = await scrivi(T, 'ALFA PROVA', 'GEN', '9'); const d2 = T.dialoghi[1] || {};
    c('B02', 'Budget finito: GEN da 6 a 9 h → avviso, la cella resta com\'era', 'alert «non permette di aggiungere altro», cella 6', (d2.tipo || '') + ' · ' + (d2.msg || '').replace(/\n+/g, ' / ').slice(0, 120) + ' · cella ' + v, d2.tipo === 'alert' && /non permette di aggiungere altro/.test(d2.msg) && /^6/.test(v));
    v = await scrivi(T, 'ALFA PROVA', 'FEB', '2');
    c('B03', 'Abbassare non chiede niente', 'FEB 2, nessun dialogo nuovo', v + ' · dialoghi ' + T.dialoghi.length, /^2/.test(v) && T.dialoghi.length === 2);
    T.risposte.push({ re: /Budget vincolato superato/, dismiss: true }); const n3 = T.dialoghi.length;
    v = await scrivi(T, 'ALFA PROVA', 'MAR', '5'); const d3 = T.dialoghi[n3] || {};
    c('B04', 'Restano 2 h: 5 h a MAR → domanda (max 2,00 h); Annulla = la cella resta com\'era', 'cella 0', (d3.msg || '').replace(/\n+/g, ' / ').slice(0, 120) + ' · cella ' + v, /al massimo 2,00 h/.test(d3.msg || '') && /^0/.test(v));
    const n4 = T.dialoghi.length; v = await scrivi(T, 'MATERIALI PROVA', 'FEB', '50'); const d4 = T.dialoghi[n4] || {};
    c('B05', 'Beni: € 80 di 100 spesi, € 50 a FEB → propone € 20,00', 'cella € 20,00', (d4.msg || '').replace(/\n+/g, ' / ').slice(0, 140) + ' · cella ' + v, /al massimo € 20,00/.test(d4.msg || '') && /20,00/.test(v));
    const d = await salvaELeggi(T);
    c('B06', 'Salvato col 💾: ALFA GEN 6 · FEB 2 · MAR 0; materiali GEN 80 · FEB 20', '6/2/0 · 80/20', d.personnel[0].md[0].slice(0, 3).join('/') + ' · ' + d.beni[0].md[0].slice(0, 2).join('/'), d.personnel[0].md[0].slice(0, 3).join('/') === '6/2/0' && d.beni[0].md[0].slice(0, 2).join('/') === '80/20');
    c('B07', 'Errori di pagina', '0', T.errori.length, T.errori.length === 0); await ctx.close(); }
  { const { ctx, T } = await apri(APP, kv(false, m({ 0: 6 }), m({ 0: 80 }))); await mesi(T);
    const v = await scrivi(T, 'ALFA PROVA', 'FEB', '8');
    c('B08', 'Lavoro LIBERO: 8 h a FEB entrano senza domande (il blocco vale solo nel vincolato)', 'cella 8, nessun dialogo', v + ' · dialoghi ' + T.dialoghi.length, /^8/.test(v) && T.dialoghi.length === 0); await ctx.close(); }
  // fascia rossa
  for (const app of ['uso185', APP]) {
    const { ctx, T } = await apri(app, kv(true, m({ 0: 15 }), m({ 0: 130 })));
    const fb = await T.page.locator('.uso-sforo').count(); const tb = fb ? await T.page.locator('.uso-sforo').first().innerText() : '';
    const red = await T.page.evaluate(() => { const s = [...document.querySelectorAll('span')].find(x => x.innerText.trim() === '!' && /Budget superato/.test(x.title || '')); return s ? getComputedStyle(s).backgroundColor : 'nessuno'; });
    await mesi(T); const fm = await T.page.locator('.uso-sforo').count(); const tm = fm ? await T.page.locator('.uso-sforo').first().innerText() : '';
    if (PNG && app === APP) await T.page.screenshot({ path: PNG + '/uso186-sforo-1500.png' });
    if (app === 'uso185') c('F00', 'ver185 (confronto): nessuna fascia rossa', '0 · 0', fb + ' · ' + fm, fb === 0 && fm === 0);
    else {
      c('F01', 'Budget: fascia «⛔ Voci oltre il budget vincolato» con le due voci', 'ALFA +5,00 h · MATERIALI + € 30,00', tb.replace(/\n+/g, ' / ').slice(0, 220), /Voci oltre il budget vincolato \(2\)/.test(tb) && /ALFA PROVA — EDUCATORE · 2026: \+5,00 h/.test(tb) && /MATERIALI PROVA · 2026: \+ € 30,00/.test(tb));
      c('F02', 'Foglio dell\'anno: la stessa fascia, «nel 2026»', 'presente', tm.replace(/\n+/g, ' / ').slice(0, 120), /oltre il budget vincolato nel 2026 \(2\)/.test(tm));
      c('F03', 'Il «!» del budget è rosso (era arancio)', 'rgb(220, 38, 38)', red, red === 'rgb(220, 38, 38)');
    }
    await ctx.close();
  }
  { const { ctx, T } = await apri(APP, kv(true, m({ 0: 6 }), m({ 0: 80 }))); const n = await T.page.locator('.uso-sforo').count();
    c('F04', 'Nessuna voce oltre il budget: nessuna fascia', '0', n, n === 0); await ctx.close(); }
  // ===== 2) ALLINEAMENTO =====
  { const { ctx, T } = await apri('uso185', kv(false, m({ 0: 6 }), m({ 0: 80 }), true), 1280); await mesi(T); await scorri(T, 300); const d = await colonne(T);
    c('A00', 'ver185 (confronto): scorrendo il personale di 300 px i beni restano indietro', 'scarto ≠ 0', d.join('/'), d.some(x => Math.abs(x) > 1)); await ctx.close(); }
  for (const W of [1280, 1920, 2560, 390]) {
    const { ctx, T } = await apri(APP, kv(false, m({ 0: 6 }), m({ 0: 80 }), true), W); await mesi(T);
    const r = []; for (const p of [0, 300, 'max']) { await scorri(T, p); r.push(p + ':' + (await colonne(T)).join('/')); }
    const lato = await T.page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
    if (PNG && W === 1280) { await scorri(T, 300); await T.page.screenshot({ path: PNG + '/uso186-allineate-1280.png' }); }
    c('A01.' + W, W + ' px, lavoro con cessato e subentrante (cornice del legame): GEN, MAG, DIC e Stato allineati da fermi, scorsi di 300 px e in fondo', 'scarto 0 ovunque', r.join(' | '), r.every(x => /:0\/0\/0\/0$/.test(x)));
    c('A02.' + W, W + ' px: pagina senza scorrimento laterale, zero errori', 'no · 0', (lato ? 'sì' : 'no') + ' · ' + T.errori.length, !lato && T.errori.length === 0);
    await ctx.close();
  }
  // ===== 3) QUATTRO DECIMALI =====
  { const { ctx, T } = await apri('uso185', kv(false, z(), z())); await mesi(T);
    const v = await scrivi(T, 'MATERIALI PROVA', 'GEN', '10,12345'); const w = await scrivi(T, 'ALFA PROVA', 'MAR', '18.3333', true);
    c('D00', 'ver185 (confronto): importo «10,12345» e ore incollate «18.3333»', 'importo a 2 decimali, 18.3333 letto come 183333', v + ' · ' + w, /10,12/.test(v) && /183\.333/.test(w)); await ctx.close(); }
  { const { ctx, T } = await apri(APP, kv(false, z(), z())); await mesi(T);
    const a = await scrivi(T, 'ALFA PROVA', 'FEB', '1,23456');
    const b = await scrivi(T, 'MATERIALI PROVA', 'GEN', '10,12345');
    const e = await scrivi(T, 'ALFA PROVA', 'MAR', '18.3333', true);
    const f = await scrivi(T, 'MATERIALI PROVA', 'FEB', '7,5');
    c('D01', 'Ore: battendo «1,23456» il quinto decimale non entra', '1,2345', a, a === '1,2345');
    c('D02', 'Importo: «10,12345» → € 10,1234 (prima si arrotondava a 2)', '€ 10,1234', b, b === '€ 10,1234');
    c('D03', 'Ore incollate col punto «18.3333» = 18,3333 h', '18,3333', e, e === '18,3333');
    c('D04', 'Con meno decimali resta come prima', '€ 7,50', f, f === '€ 7,50');
    const d = await salvaELeggi(T);
    c('D05', 'Salvato col 💾 a 4 decimali', 'FEB 1.2345 · MAR 18.3333 · materiali 10.1234 / 7.5', d.personnel[0].md[0].slice(1, 3).join(' / ') + ' · ' + d.beni[0].md[0].slice(0, 2).join(' / '), d.personnel[0].md[0].slice(1, 3).join('/') === '1.2345/18.3333' && d.beni[0].md[0].slice(0, 2).join('/') === '10.1234/7.5');
    c('D06', 'Errori di pagina', '0', T.errori.length, T.errori.length === 0); await ctx.close(); }
  await L.chiudi(); L.fine('uso-ver186');
})();
