// uso-ver189 (19/12/2026, Christian: «Per i pulsanti tortora usa delle iconcine carine di fianco al nome, se possibile.» → «Nu* online e main»).
// Icone colorate accanto ai nomi dei pulsanti tortora fuori dalle tabelle e dalla vista dei mesi (colIcona). Confronto con la ver188 in /uso188/:
// Home, budget, vista dei mesi, Riepilogo operatori. SOLO DATI INVENTATI.
//   NODE_PATH=/opt/node-tools/node_modules PORTA=8340 node collaudo/uso-ver189.cjs
const L = require('./uso-a01-lib.cjs'); const { c } = L;
function kv() {
  const P = [L.pers(2, { nome: 'ALFA PROVA', voce: 'EDUCATORE', oreT: 100, eur: 20, aOre: [50, 50], cessato: '2026-06-30', cessTipo: 'sub', eurOk: { 0: true, 1: true },
      trasf: [{ k: 0, a: 'BETA PROVA', av: 'EDUCATORE', imp: 100, ore: 5, il: '2026-07-01', eur: true }] }),
    L.pers(2, { nome: 'BETA PROVA', voce: 'EDUCATORE', oreT: 0, eur: 20, aOre: [0, 0], subentro: '2026-07-01', subentroDi: 'ALFA PROVA', ricEur: [100, 0], ricBlk: [{ imp: 100, Iorig: 0 }], eurOk: { 0: true, 1: true } })];
  return { 'usoint-idx': [{ id: 'p1', title: 'LAVORO A', start: '2026-01-01', end: '2027-12-31' }, { id: 'p2', title: 'LAVORO B', start: '2026-01-01', end: '2026-12-31' }],
    'usoint-p-p1': L.prog('p1', 'LAVORO A', '2026-01-01', '2027-12-31', 2, { personnel: P, beni: [L.bene(2, { voce: 'MATERIALE', forf: 100, aImp: [100, 0] })], fatture: [{ data: '2026-03-01', num: '1', tipo: 'acconto', importo: 10 }] }),
    'usoint-p-p2': L.prog('p2', 'LAVORO B', '2026-01-01', '2026-12-31', 1) };
}
const norm = t => t.replace(/[\u2190-\u21ff\u2300-\u23ff\u25a0-\u27bf\u2900-\u29ff\u2b00-\u2bff\ufe0f]|[\u{1F300}-\u{1FAFF}]/gu, '').replace(/^\+\s/, '').replace(/\s+/g, ' ').trim();
async function apri(app, w) {
  const { ctx } = await L.contesto({ kv: kv() }); const T = await L.pagina(ctx);
  await T.page.setViewportSize({ width: w || 1280, height: 900 });
  await T.page.goto(L.BASE + app + '/index.html'); await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 }); await L.aspetta(T, 400);
  return { ctx, T };
}
const lav = async T => { await T.page.evaluate(() => { const el = [...document.querySelectorAll('div')].filter(d => getComputedStyle(d).cursor === 'pointer' && /LAVORO A/.test(d.innerText)); el[el.length - 1].click(); }); await T.page.waitForFunction(() => /BUDGET\/PREVENTIVO/.test(document.body.innerText), null, { timeout: 15000 }); await L.aspetta(T, 500); };
const mesi = async T => { await T.page.locator('button[title="Apri i mesi del 2026"]').first().click(); await L.aspetta(T, 700); };
const snap = T => T.page.evaluate(() => ({ sw: document.documentElement.scrollWidth, b: [...document.querySelectorAll('button')].filter(b => b.offsetParent).map(b => { const s = getComputedStyle(b);
  return { t: b.innerText.replace(/\s+/g, ' ').trim(), k: b.getAttribute('data-col'), bg: s.backgroundColor, co: s.color, tab: !!b.closest('table,.uso-mesi-scroll') }; }) }));
async function giro(app, w) {
  const { ctx, T } = await apri(app, w); const r = {};
  r.home = await snap(T); await lav(T); r.budget = await snap(T); await mesi(T); r.mesi = await snap(T);
  await T.page.locator('button', { hasText: '←' }).first().click().catch(() => {}); await L.aspetta(T, 500);
  T.risposte.push(true); await L.aspetta(T, 200);
  if (!/I tuoi Progetti/.test(await L.testo(T))) { await T.page.goto(L.BASE + app + '/index.html'); await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 }); await L.aspetta(T, 400); }
  await T.page.locator('button', { hasText: 'Riepilogo operatori' }).first().click(); await L.aspetta(T, 800); r.riep = await snap(T);
  r.err = T.errori.slice(); r.T = T; r.ctx = ctx; return r;
}
(async () => {
  for (const W of [1280, 390]) {
    const A = await giro('uso188', W); await A.ctx.close(); const B = await giro('uso', W);
    if (W === 1280) { const tx = await L.testo(B.T); c('I01', 'Targhetta (letta dal file)', L.TARGA, (tx.match(/ver1\d\d · \d\d[a-z]{3}\d\d/) || [''])[0], tx.indexOf(L.TARGA) >= 0); }
    for (const n of ['home', 'budget', 'mesi', 'riep']) {
      const a = A[n].b, b = B[n].b;
      c('I02-' + n + '-' + W, W + 'px ' + n + ': stessi pulsanti della ver188, salvo le icone', a.length + ' pulsanti', b.length + (b.length === a.length && b.every((x, i) => norm(x.t) === norm(a[i].t)) ? ' identici' : ' diversi'),
        b.length === a.length && b.every((x, i) => norm(x.t) === norm(a[i].t)));
      c('I03-' + n + '-' + W, W + 'px ' + n + ': stessi colori e stesso tipo (data-col) di ogni pulsante', 'uguali', b.filter((x, i) => !a[i] || x.bg !== a[i].bg || x.co !== a[i].co || x.k !== a[i].k).map(x => x.t).join(' ; ') || 'uguali',
        b.every((x, i) => a[i] && x.bg === a[i].bg && x.co === a[i].co && x.k === a[i].k));
      const camb = b.filter((x, i) => a[i] && x.t !== a[i].t);
      c('I04-' + n + '-' + W, W + 'px ' + n + ': cambiano solo i tortora fuori dalle tabelle e dai mesi', 'solo alt', camb.length + ': ' + camb.slice(0, 6).map(x => x.t).join(' · '), camb.every(x => x.k === 'alt' && !x.tab));
      c('I05-' + n + '-' + W, W + 'px ' + n + ': larghezza della pagina identica', A[n].sw, B[n].sw, A[n].sw === B[n].sw && B[n].sw <= W);
    }
    if (W === 1280) {
      const tutti = ['home', 'budget', 'mesi', 'riep'].reduce((s, n) => s.concat(B[n].b.filter((x, i) => x.t !== A[n].b[i].t).map(x => x.t)), []);
      c('I06', 'Esempi di icone', '> 0', [...new Set(tutti)].slice(0, 10).join(' · '), tutti.length > 0);
      const prima = (await snap(B.T)).b.map(x => x.t);
      await B.T.page.locator('button', { hasText: 'TUTTE LE PERSONE' }).first().click().catch(() => {}); await L.aspetta(B.T, 600);
      await B.T.page.evaluate(() => window.scrollTo(0, 0)); await L.aspetta(B.T, 300);
      const dop = (await snap(B.T)).b.map(x => x.t).filter(t => (t.match(/[\u{1F300}-\u{1FAFF}]|\u2b07\ufe0f|\u2795|\u21a9\ufe0f|\u2705/gu) || []).length > 1 && /^(\u2b07\ufe0f|\u2795|\u21a9\ufe0f|\u2705|\ud83d)/.test(t));
      c('I07', 'Nessuna icona doppia dopo un ridisegno', '0', dop.length + ' ' + dop.slice(0, 3).join(' | ') + ' (prima ' + prima.length + ' pulsanti)', dop.length === 0);
    }
    c('I08-' + W, W + 'px: nessun errore di pagina (ver188 e ver189)', '0', (A.err.length + B.err.length) + ' ' + B.err.slice(0, 2).join(' | '), A.err.length + B.err.length === 0);
    await B.ctx.close();
  }
  L.fine('uso-ver189'); await L.chiudi();
})();
