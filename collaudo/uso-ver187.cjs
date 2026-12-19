// uso-ver187 (18/12/2026, Christian: «in tutti i progetti ove ci sono report excel da caricare o scaricare il pulsante sia verde ral 6037, se vi sono
// word il pulsante sia blu ral 5005. Eventuali altri pulsanti già non segnalati, siano color tortora ral 1020 con scritta bianca o morello» → «restano
// come sono i pulsanti per i quali già ti ho chiesto specifiche modifiche, ad esempio SALVA» → «il colore del carattere nei pulsanti tortora è C.
// Elimina divenga rosso #960018 con scritta a tuo gusto» → «ok» sull'anteprima). Solo colori: confronto con la ver186 in /uso186/.
//   NODE_PATH=/opt/node-tools/node_modules PORTA=8340 node collaudo/uso-ver187.cjs [cartella PNG]
const L = require('./uso-a01-lib.cjs'); const { c } = L;
const path = require('path'); const fs = require('fs');
const PNG = process.argv[2] || ''; if (PNG) fs.mkdirSync(PNG, { recursive: true });
const TORT = 'rgb(216, 205, 176)', MOR = 'rgb(91, 42, 107)', CARM = 'rgb(150, 0, 24)', VERDE = 'rgb(0, 139, 41)', BIANCO = 'rgb(255, 255, 255)', GRIGIO = 'rgb(229, 231, 235)';
function kv() {
  const P = [L.pers(2, { nome: 'ALFA PROVA', voce: 'EDUCATORE', oreT: 100, eur: 20, aOre: [50, 50], cessato: '2026-06-30', cessTipo: 'sub', eurOk: { 0: true, 1: true } }),
    L.pers(2, { nome: 'BETA PROVA', voce: 'EDUCATORE', oreT: 10, eur: 20, aOre: [10, 0], eurOk: { 0: true, 1: true } })];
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
const stile = (T, txt, i) => T.page.locator('button', { hasText: txt }).nth(i || 0).evaluate(b => { const s = getComputedStyle(b); return { bg: s.backgroundColor, co: s.color, fw: s.fontWeight, col: b.getAttribute('data-col') }; });
const testi = T => T.page.evaluate(() => [...document.querySelectorAll('button')].filter(b => b.offsetParent).map(b => b.innerText.replace(/[\u2190-\u21ff\u2300-\u23ff\u25a0-\u27bf\u2900-\u29ff\u2b00-\u2bff\ufe0f]|[\u{1F300}-\u{1FAFF}]/gu, '').replace(/^\s*\+\s/, '').replace(/\s+/g, ' ').trim()));
const colori = T => T.page.evaluate(() => [...document.querySelectorAll('button')].filter(b => b.offsetParent).map(b => b.innerText.replace(/[\u2190-\u21ff\u2300-\u23ff\u25a0-\u27bf\u2900-\u29ff\u2b00-\u2bff\ufe0f]|[\u{1F300}-\u{1FAFF}]/gu, '').replace(/^\s*\+\s/, '').replace(/\s+/g, ' ').trim() + '=' + getComputedStyle(b).backgroundColor));
function lum(rgb) { const v = rgb.match(/\d+/g).slice(0, 3).map(x => { x = x / 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; }
const contr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const shot = async (T, n) => { if (PNG) await T.page.screenshot({ path: path.join(PNG, n) }); };
(async () => {
  // ---- ver186: confronto ----
  const V = {};
  { const { ctx, T } = await apri('uso186');
    const d = await stile(T, 'Duplica'); V.homeTesti = await testi(T);
    c('C00', 'ver186 (confronto): «Duplica» bianco, nessun data-col', 'bianco · null', d.bg + ' · ' + d.col, d.bg === BIANCO && d.col === null);
    await lav(T); V.budTesti = await testi(T); V.budCol = await colori(T);
    await ctx.close(); }
  // ---- ver187 ----
  const { ctx, T } = await apri('uso');
  const tx = await L.testo(T);
  c('C01', 'Targhetta (letta dal file)', L.TARGA, (tx.match(/ver1\d\d · \d\d[a-z]{3}\d\d/) || [''])[0], tx.indexOf(L.TARGA) >= 0);
  c('C02', 'Home: le scritte dei pulsanti sono le stesse della ver186', V.homeTesti.length + ' pulsanti', JSON.stringify(await testi(T)) === JSON.stringify(V.homeTesti) ? 'identiche' : 'diverse', JSON.stringify(await testi(T)) === JSON.stringify(V.homeTesti));
  const du = await stile(T, 'Duplica'), el = await stile(T, 'Elimina'), np = await stile(T, 'Nuovo Progetto'), bk = await stile(T, 'Backup dati'), lo = await stile(T, 'Logout');
  c('C03', 'Home: Duplica, Nuovo Progetto, Backup, Logout tortora chiaro con scritta morello in grassetto', TORT + ' · ' + MOR + ' · 800',
    [du, np, bk, lo].map(x => x.bg + '/' + x.co + '/' + x.fw).join(' ; '), [du, np, bk, lo].every(x => x.bg === TORT && x.co === MOR && x.fw === '800'));
  c('C04', 'Home: «🗑 Elimina» rosso #960018 con scritta bianca', CARM + ' · ' + BIANCO, el.bg + ' · ' + el.co, el.bg === CARM && el.co === BIANCO);
  const su = await T.page.locator('button[title="Sposta su"]').first().evaluate(b => [b.disabled, getComputedStyle(b).backgroundColor].join(' · '));
  c('C05', 'Home: freccia ▲ non utilizzabile (primo lavoro) grigiolina', 'true · ' + GRIGIO, su, su === 'true · ' + GRIGIO);
  c('C06', 'Contrasto: morello su tortora ≥ 4,5 · bianco su #960018 ≥ 4,5', '≥4,5 · ≥4,5', contr(TORT, MOR).toFixed(2) + ' · ' + contr(CARM, BIANCO).toFixed(2), contr(TORT, MOR) >= 4.5 && contr(CARM, BIANCO) >= 4.5);
  await shot(T, 'uso187-home-1280.png');
  // modifica del cartellino: Salva e Annulla come prima
  await T.page.locator('button', { hasText: '✏️' }).first().click(); await L.aspetta(T, 300);
  const sv = await stile(T, '✓ Salva'), an = await stile(T, 'Annulla');
  c('C07', 'Modifica del lavoro: «✓ Salva» rosso con scritta gialla e «Annulla» morello restano come sono', 'rgb(225, 6, 0) · rgb(91, 42, 107)', sv.bg + ' · ' + an.bg, sv.bg === 'rgb(225, 6, 0)' && an.bg === MOR && sv.co === 'rgb(255, 230, 0)' && an.co === 'rgb(255, 230, 0)');
  await an.col; await T.page.locator('button', { hasText: 'Annulla' }).first().click(); await L.aspetta(T, 300);
  // pulsanti nati dopo (modulo Nuovo Progetto): si colorano da soli
  await T.page.locator('button', { hasText: 'Nuovo Progetto' }).click(); await L.aspetta(T, 300);
  const av = await stile(T, 'Avanti');
  c('C08', 'Pulsanti che compaiono dopo (modulo «+ Nuovo Progetto»): «Avanti →» tortora', TORT, av.bg, av.bg === TORT);
  await T.page.locator('button', { hasText: 'Annulla' }).first().click(); await L.aspetta(T, 300);
  // funzioni ancora a posto
  await T.page.locator('button[title="Sposta giù"]').first().click(); await L.aspetta(T, 400);
  const idx = JSON.parse(await L.ls(T, 'usoint-idx')).map(x => x.title).join(',');
  c('C09', '▼ sposta ancora i lavori (salvato)', 'LAVORO B,LAVORO A', idx, idx === 'LAVORO B,LAVORO A');
  T.risposte.push({ re: /ELIMINARE/, dismiss: true }); await T.page.locator('button', { hasText: 'Elimina' }).first().click(); await L.aspetta(T, 300);
  c('C10', '«🗑 Elimina» chiede ancora conferma (annullando il lavoro resta)', '2 lavori', JSON.parse(await L.ls(T, 'usoint-idx')).length + ' lavori', JSON.parse(await L.ls(T, 'usoint-idx')).length === 2);
  await lav(T);
  c('C11', 'Budget: le scritte dei pulsanti sono le stesse della ver186', V.budTesti.length + ' pulsanti', JSON.stringify(await testi(T)) === JSON.stringify(V.budTesti) ? 'identiche' : 'diverse', JSON.stringify(await testi(T)) === JSON.stringify(V.budTesti));
  const xl = await stile(T, '📊 Excel'), pv = await stile(T, 'Carica preventivo'), mp = await stile(T, '− Pers.'), pp = await stile(T, /(\+|➕) Pers\./), rs = await stile(T, 'Residui');
  c('C12', 'Budget: «📊 Excel» verde RAL 6037 con scritta bianca; «📥 Carica preventivo Excel» come prima', VERDE + ' bianco · ' + VERDE, xl.bg + ' ' + xl.co + ' · ' + pv.bg, xl.bg === VERDE && xl.co === BIANCO && pv.bg === VERDE);
  c('C13', 'Budget: «− Pers.» rosso #960018, «+ Pers.» e «📊 Residui» tortora', CARM + ' · ' + TORT + ' · ' + TORT, mp.bg + ' · ' + pp.bg + ' · ' + rs.bg, mp.bg === CARM && pp.bg === TORT && rs.bg === TORT);
  const fx = await T.page.locator('button[title="Elimina questa fattura"]').evaluate(b => getComputedStyle(b).backgroundColor);
  c('C14', 'Budget: la ✕ della fattura rosso #960018', CARM, fx, fx === CARM);
  const nuovi = await colori(T); const tieni = ['2026', '2027', 'BUDGET/PREVENTIVO', 'Cess.', 'CESSAZ. CON SUBENTRO', '✓ Salvato'];
  const diff = tieni.filter(t => (V.budCol.find(x => x.startsWith(t + '=')) || '') !== (nuovi.find(x => x.startsWith(t + '=')) || ''));
  const lib = V.budCol.find(x => /^🔓 LIBERO/.test(x)) === nuovi.find(x => /^🔓 LIBERO/.test(x));
  c('C15', 'Restano come sono: linguette degli anni, BUDGET/PREVENTIVO, LIBERO, Cess., CESSAZ., «✓ Salvato»', 'nessuna differenza', diff.join(',') || ('nessuna' + (lib ? '' : ' (LIBERO diverso)')), !diff.length && lib);
  const fr = await T.page.evaluate(() => [...document.querySelectorAll('button')].filter(b => /^[▲▼]$/.test(b.innerText.trim()) && !b.closest('.uso-sposta')).map(b => b.getAttribute('data-col')).join(','));
  c('C16', 'Frecce piccole della griglia invariate', 'keep', fr, fr.split(',').every(x => x === 'keep'));
  await shot(T, 'uso187-budget-1280.png');
  // funzioni: + Pers., Salva rosso poi grigio
  const n0 = JSON.parse(await L.ls(T, 'usoint-p-p1')).personnel.length;
  await T.page.locator('button', { hasText: /(\+|➕) Pers\./ }).first().click(); await L.aspetta(T, 300);
  const sr = await T.page.locator('.uso-topbar button', { hasText: 'Salva' }).evaluate(b => getComputedStyle(b).backgroundColor);
  await T.page.locator('.uso-topbar button', { hasText: 'Salva' }).click(); await L.aspetta(T, 400);
  const n1 = JSON.parse(await L.ls(T, 'usoint-p-p1')).personnel.length;
  const sg = await T.page.locator('.uso-topbar button', { hasText: /Salvat/ }).evaluate(b => getComputedStyle(b).backgroundColor);
  c('C17', '«+ Pers.» aggiunge ancora una riga; «💾 Salva» rosso, dopo il salvataggio grigiolino', (n0 + 1) + ' · rgb(225, 6, 0) · ' + GRIGIO, n1 + ' · ' + sr + ' · ' + sg, n1 === n0 + 1 && sr === 'rgb(225, 6, 0)' && sg === GRIGIO);
  const dl = T.page.waitForEvent('download', { timeout: 15000 }).catch(() => null); await T.page.locator('button', { hasText: '📊 Excel' }).click(); const f = await dl;
  c('C18', '«📊 Excel» scarica ancora il file', '.xlsx', f ? f.suggestedFilename() : 'nessun file', !!f && /\.xlsx$/.test(f.suggestedFilename()));
  // Riepilogo operatori
  await T.page.goto(L.BASE + 'uso/index.html'); await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 });
  await T.page.locator('button', { hasText: 'Riepilogo operatori' }).click(); await L.aspetta(T, 600);
  const nm = await T.page.locator('.uso-pulsp-b button').evaluateAll(bs => bs.map(b => b.getAttribute('data-col')).join(','));
  const cg = await stile(T, 'Collega il gestionale');
  c('C19', 'Riepilogo: la fila dei nomi resta com\'è; «Collega il gestionale Dipendenti» tortora', 'keep… · ' + TORT, nm + ' · ' + cg.bg, nm.split(',').every(x => x === 'keep') && cg.bg === TORT);
  // telefono
  await T.page.setViewportSize({ width: 390, height: 800 }); await L.apriUso(T); await L.aspetta(T, 300);
  const sw = await T.page.evaluate(() => document.documentElement.scrollWidth);
  c('C20', '390px: nessuno scorrimento laterale', '≤390', sw, sw <= 390);
  c('C21', 'Nessun errore di pagina', '0', T.errori.length + ' ' + T.errori.slice(0, 2).join(' | '), T.errori.length === 0);
  await ctx.close();
  L.fine('uso-ver187'); await L.chiudi();
})();
