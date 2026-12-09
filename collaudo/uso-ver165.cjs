// uso-ver165 (09/12/2026, Christian: «puoi lasciare ma metti tutti i mesi/anno in grigiolino ineditabile. inoltre, per ogni persona,
// nei fogli anni, scrivi sempre data di avvio, subentro e cessazione»). Vista MESI: negli anni in cui la persona non c'è (cessata in un
// anno prima, o subentra in un anno dopo) tutti i mesi e il €/ora eff. sono grigi «—» non compilabili; sotto il nome «Avvio · Subentro ·
// Cessazione»; poi (stesso giorno): «ogni anno metti tutti indicandone qualifica, data di avvio o di subentro, data di cessazione; e nei
// mesi di non presenza va tutto reso grigiolino e ineditabile»; diciture di Christian: «AVVIATO il» (azzurro), «SUBENTRATO il» (azzurrino), «CESSATO il» (rosso tenue), «MAI CESSATO». Confronto con la ver164 in /uso164/. SOLO DATI INVENTATI.
//   NODE_PATH=/opt/node-tools/node_modules node collaudo/uso-ver165.cjs
const L = require('./uso-a01-lib.cjs');
const { c } = L;
const APP = process.env.USO_APP || 'uso';
const md = () => L.mesi(3);
const kv = { 'usoint-idx': [{ id: 'pa', title: 'ANNI PROVA', start: '2026-01-01', end: '2028-12-31' }], 'usoint-p-pa': L.prog('pa', 'ANNI PROVA', '2026-01-01', '2028-12-31', 3, {
  personnel: [
    L.pers(3, { nome: 'ALFA PROVA', voce: 'REFERENTE', oreT: 300, eur: 20, aOre: [100, 100, 100], md: md() }),
    L.pers(3, { nome: 'BETA PROVA', voce: 'EDUCATORE', oreT: 100, eur: 20, aOre: [100, 0, 0], cessato: '2026-05-31', cessTipo: 'sub', inq: '', md: md() }),
    L.pers(3, { nome: 'GAMMA PROVA', voce: 'EDUCATORE', oreT: 0, eur: 22, aOre: [0, 0, 0], subentro: '2026-06-01', subentroDi: 'BETA PROVA', md: md() }),
    L.pers(3, { nome: 'DELTA PROVA', voce: 'ANIMATORE', oreT: 0, eur: 18, aOre: [0, 0, 0], subentro: '2027-03-01', md: md() }) ] }) };
async function apri(app, anno, w) { const { ctx } = await L.contesto({ kv }); const T = await L.pagina(ctx); await T.page.setViewportSize({ width: w || 1500, height: 900 });
  await T.page.goto(L.BASE + app + '/index.html'); await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 });
  await T.page.evaluate(() => { const el = [...document.querySelectorAll('div')].filter(d => getComputedStyle(d).cursor === 'pointer' && d.innerText.includes('ANNI PROVA')); el[el.length - 1].click(); }); await L.aspetta(T, 800);
  await T.page.locator('button', { hasText: new RegExp('^' + anno + '$') }).first().click(); await L.aspetta(T, 600); return { ctx, T }; }
const righe = T => T.page.evaluate(() => { const o = {}; [...document.querySelectorAll('tr')].forEach(tr => { const td0 = tr.querySelector('td'); if (!td0) return; const m = td0.innerText.match(/(ALFA|BETA|GAMMA|DELTA) PROVA/); if (!m) return;
  const tds = [...tr.querySelectorAll('td')]; const assenti = tds.filter(t => /non è in servizio/.test(t.title || '')).length; const inp = tr.querySelectorAll('input').length;
  const date = ((td0.querySelector('.uso-date-op') || {}).innerText || '').replace(/\n/g, ''); const pill = {}; ['avv', 'sub', 'cess', 'mai'].forEach(k => { const e = td0.querySelector('.uso-pill-' + k); if (e) pill[k] = getComputedStyle(e).backgroundColor; }); const qual = (td0.querySelector('.uso-qual-op') || {}).innerText || '';
  const cess = tds.filter(t => /^Operatore cessato/.test(t.title || '')).map(t => getComputedStyle(t).backgroundColor); const rosa = tds.filter(t => getComputedStyle(t).backgroundColor === 'rgb(251, 228, 228)').length; o[m[1]] = { pill, assenti, inp, date, qual, cess, rosa, bg: tds.filter(t => /non è in servizio/.test(t.title || '')).map(t => getComputedStyle(t).backgroundColor)[0] || '' }; }); return o; });
(async () => {
  // confronto ver164
  let { ctx, T } = await apri('uso164', 2027); let r = await righe(T);
  c('A00', 'ver164 (confronto) 2027: BETA (cessata nel 2026)', 'nessuna cella «non è in servizio», nessuna riga di date', JSON.stringify(r.BETA), r.BETA && r.BETA.assenti === 0 && !r.BETA.date); await ctx.close();
  ({ ctx, T } = await apri(APP, 2026)); r = await righe(T);
  c('A01', '2026: DELTA (subentra nel 2027) assente', '13 celle grigie (12 mesi + €/ora eff.), 0 caselle', JSON.stringify(r.DELTA), r.DELTA.assenti === 13 && r.DELTA.inp === 0);
  c('A02', '2026: BETA (cessata il 31/05/2026) c\'è', '0 celle «non è in servizio» e caselle scrivibili', JSON.stringify(r.BETA), r.BETA.assenti === 0 && r.BETA.inp > 0);
  c('A03', '2026: ALFA e GAMMA presenti', '0 celle assenti', JSON.stringify([r.ALFA.assenti, r.GAMMA.assenti]), r.ALFA.assenti === 0 && r.GAMMA.assenti === 0);
  c('A04', 'Righe sotto i nomi (2026): qualifica, avvio o subentro, cessazione', 'ALFA «AVVIATO il 01/01/2026»; BETA «CESSATO il 31/05/2026»; GAMMA e DELTA «SUBENTRATO il»',
    JSON.stringify([r.ALFA.date, r.BETA.date, r.GAMMA.date, r.DELTA.date, r.BETA.qual]),
    r.ALFA.date === 'AVVIATO il 01/01/2026MAI CESSATO' && r.BETA.date === 'AVVIATO il 01/01/2026CESSATO il 31/05/2026' && r.GAMMA.date === 'SUBENTRATO il 01/06/2026MAI CESSATO' && r.DELTA.date === 'SUBENTRATO il 01/03/2027MAI CESSATO' && r.BETA.qual === 'Qualifica: EDUCATORE' && r.ALFA.qual === 'Qualifica: REFERENTE');
  c('A04c', 'Colori: AVVIATO azzurro, SUBENTRATO verdino (ver166; azzurrino nella ver165), CESSATO rosso tenue, MAI CESSATO senza sfondo', 'rgb(191, 219, 254) · rgb(220, 252, 231) · rgb(253, 232, 232)', JSON.stringify([r.ALFA.pill, r.BETA.pill, r.GAMMA.pill]),
    r.ALFA.pill.avv === 'rgb(191, 219, 254)' && r.GAMMA.pill.sub === (/ver16[5]"/.test(require('fs').readFileSync(__dirname + '/../index.html','utf8').match(/const VER="ver\d+"/)[0]) ? 'rgb(224, 242, 254)' : 'rgb(220, 252, 231)') && r.BETA.pill.cess === 'rgb(253, 232, 232)' && r.ALFA.pill.mai === 'rgba(0, 0, 0, 0)');
  c('A04b', '2026: mesi di BETA dopo la cessazione (giu-dic)', '7 celle grigioline, nessuna rosa, 0 caselle in quei mesi', JSON.stringify({ n: r.BETA.cess.length, bg: r.BETA.cess[0], rosa: r.BETA.rosa }), r.BETA.cess.length === 7 && r.BETA.cess.every(b => b === 'rgb(226, 232, 240)') && r.BETA.rosa === 0);
  c('A05', 'Colore delle celle assenti', 'grigiolino rgb(226, 232, 240)', r.DELTA.bg, r.DELTA.bg === 'rgb(226, 232, 240)');
  c('A06', 'Errori di pagina 2026', '0', T.errori.length, T.errori.length === 0); await ctx.close();
  ({ ctx, T } = await apri(APP, 2027)); r = await righe(T);
  c('A07', '2027: BETA (cessata nel 2026) assente', '13 celle grigie, 0 caselle', JSON.stringify(r.BETA), r.BETA.assenti === 13 && r.BETA.inp === 0);
  c('A08', '2027: DELTA (subentro 01/03/2027) c\'è', '0 celle assenti, caselle scrivibili', JSON.stringify(r.DELTA), r.DELTA.assenti === 0 && r.DELTA.inp > 0);
  c('A09', '2027: qualifica e date sempre scritte', 'su tutte e quattro', JSON.stringify(Object.keys(r).map(k => r[k].qual + ' | ' + r[k].date)), ['ALFA', 'BETA', 'GAMMA', 'DELTA'].every(k => r[k] && /^Qualifica: /.test(r[k].qual) && /^(AVVIATO il|SUBENTRATO il) \d\d\/\d\d\/\d{4}(CESSATO il \d\d\/\d\d\/\d{4}|MAI CESSATO)$/.test(r[k].date)));
  c('A10', 'Errori di pagina 2027', '0', T.errori.length, T.errori.length === 0); await ctx.close();
  ({ ctx, T } = await apri(APP, 2028, 390)); r = await righe(T);
  const sw = await T.page.evaluate(() => document.documentElement.scrollWidth);
  c('A11', '2028 a 390px: BETA assente, ALFA/GAMMA/DELTA presenti', 'BETA 13, altri 0', JSON.stringify([r.BETA.assenti, r.ALFA.assenti, r.GAMMA.assenti, r.DELTA.assenti]), r.BETA.assenti === 13 && r.ALFA.assenti + r.GAMMA.assenti + r.DELTA.assenti === 0);
  c('A12', 'Pagina a 390px', 'nessuno scorrimento laterale (la griglia scorre nel suo riquadro)', sw, sw <= 390);
  c('A13', 'Errori di pagina 2028', '0', T.errori.length, T.errori.length === 0); await ctx.close();
  await L.chiudi(); L.fine('uso-ver165');
})();
