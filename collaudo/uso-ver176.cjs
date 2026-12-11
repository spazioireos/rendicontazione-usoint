// uso-ver176 (09/12/2026, Christian: «REVISIONE GRAFICA E SEMPLIFICAZIONE DELLA PARTE INFERIORE DELLA WEB APP»). Sotto le voci del budget: barra «Vai a:»,
// sezioni uguali con titolo e spiegazione (via le righe nere), cessati già a posto chiusi in una riga verde («Dettagli e modifica»), riquadro dei soldi del
// Committente senza bagliore, «Come si calcola il saldo» a scomparsa, «+ Aggiungi fattura» in evidenza, scritte ≥ 12,5 px. Nessun calcolo toccato.
// Confronto con la ver175 in /uso175/. SOLO DATI INVENTATI.
//   NODE_PATH=/opt/node-tools/node_modules PORTA=8340 node collaudo/uso-ver176.cjs
const L = require('./uso-a01-lib.cjs');
const { c } = L;
const APP = process.env.USO_APP || 'uso';
const md = (a) => [a];
const kv = () => ({ 'usoint-idx': [{ id: 'px', title: 'BASSO PROVA', start: '2026-01-01', end: '2026-12-31' }], 'usoint-p-px': L.prog('px', 'BASSO PROVA', '2026-01-01', '2026-12-31', 1, {
  personnel: [
    L.pers(1, { nome: 'ALFA PROVA', voce: 'EDUCATORE (A)', inq: 'COLL', oreT: 100, eur: 20, aOre: [100], cessato: '2026-06-30', cessTipo: 'sub', trasf: [{ k: 'glob', a: 'GAMMA PROVA', imp: 2000, ore: 0, il: '2026-11-28', eur: true }] }),
    L.pers(1, { nome: 'GAMMA PROVA', voce: 'EDUCATORE (A)', inq: 'COLL', subentro: '2026-07-01', subentroDi: 'ALFA PROVA', eurA: [25], ricEur: [2900], ricBlk: [{ imp: 2900, Iorig: 100 }], md: md([0, 0, 0, 0, 0, 0, 0, 0, 10, 5, 0, 0]) }),
    L.pers(1, { nome: 'BETA PROVA', voce: 'EDUCATORE (B)', inq: 'COLL', oreT: 80, eur: 23, aOre: [80], eurA: [23.5], cessato: '2026-04-30', cessTipo: 'sub', md: md([10, 10, 10, 10, 0, 0, 0, 0, 0, 0, 0, 0]),
      trasf: [{ k: 'glob', a: 'GAMMA PROVA', imp: 900, ore: 0, il: '2026-12-09', eur: true }] }),
    L.pers(1, { nome: 'GAMMA PROVA', voce: 'EDUCATORE (B)', inq: 'COLL', subentro: '2026-05-01', subentroDi: 'BETA PROVA', eurA: [23.5] }),
    L.pers(1, { nome: 'DELTA PROVA', voce: 'ANIMATORE', inq: 'COLL', oreT: 50, eur: 18, aOre: [50], md: md([5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]) })] }) });
async function apri(app, w) { const { ctx } = await L.contesto({ kv: kv() }); const T = await L.pagina(ctx); await T.page.setViewportSize({ width: w || 1500, height: 900 });
  await T.page.goto(L.BASE + app + '/index.html'); await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 });
  await T.page.evaluate(() => { const el = [...document.querySelectorAll('div')].filter(d => getComputedStyle(d).cursor === 'pointer' && d.innerText.includes('BASSO PROVA')); el[el.length - 1].click(); }); await L.aspetta(T, 1000); return { ctx, T }; }
const testo = T => T.page.evaluate(() => document.body.innerText);
// importi della parte inferiore (da «Riepilogo per anno» in giù)
const soldi = T => T.page.evaluate(() => { const t = document.body.innerText; const k = t.search(/RIEPILOGO PER ANNO\n|Riepilogo per anno\nOre e soldi/); return (t.slice(k).match(/-?€ ?-?[\d.]+,\d\d/g) || []).join(' '); });
(async () => {
  let { ctx, T } = await apri('uso175'); let r = await testo(T); const s5 = await soldi(T);
  c('F00', 'ver175 (confronto): niente «Vai a:» e niente righe chiuse', 'assenti', '', !/Vai a:/.test(r) && !/Dettagli e modifica/.test(r)); await ctx.close();
  ({ ctx, T } = await apri(APP)); r = await testo(T);
  c('F01', 'Targhetta (letta dal file)', L.VER, (r.match(/ver1\d\d/) || [''])[0], r.includes(L.VER));
  const nav = await T.page.evaluate(() => [...document.querySelectorAll('.uso-vai button')].map(b => b.innerText.trim()));
  c('F02', 'Barra «Vai a:» con le sei destinazioni', '📋 Riassegnazione … ▲ Torna su', JSON.stringify(nav), nav.length === 6 && /Riassegnazione/.test(nav[0]) && /Torna su/.test(nav[5]));
  const s6 = await soldi(T);
  c('F03', 'Gli importi della parte inferiore sono gli stessi della ver175', 'uguali (' + s5.split(' ').length + ' importi)', s6 === s5 ? 'uguali' : s6.slice(0, 200), s6 === s5 && s5.length > 50);
  await T.page.locator('.uso-vai button', { hasText: 'Fatture' }).click(); await L.aspetta(T, 900);
  const vis = await T.page.evaluate(() => { const r2 = document.getElementById('uso-s-fatt').getBoundingClientRect(); return { top: Math.round(r2.top), sy: Math.round(window.scrollY), h: innerHeight }; });
  c('F04', '«🧾 Fatture» porta alla sezione delle fatture (la pagina scorre e la sezione è sullo schermo)', 'scrollY > 0 · 0 ≤ top < altezza', JSON.stringify(vis), vis.sy > 0 && vis.top >= 0 && vis.top < vis.h);
  const rig = await T.page.evaluate(() => [...document.querySelectorAll('.uso-pieg-riga')].map(e => e.innerText.replace(/\s+/g, ' ').trim()));
  c('F05', 'ALFA (già a posto) è chiusa in una riga verde col riassunto', 'ALFA … subentra GAMMA PROVA — EDUCATORE (A) dal 01/07/2026 · trasferiti € 2.000,00', JSON.stringify(rig), rig.length === 1 && /ALFA PROVA — CESSAZ\. CON SUBENTRO \(30\/06\/2026\) · subentra GAMMA PROVA — EDUCATORE \(A\) dal 01\/07\/2026 · trasferiti € 2\.000,00/.test(rig[0]));
  c('F06', 'BETA (trasferimento sbagliato) resta aperta con l\'avviso rosso', '1 «Tipo di fine» · avviso', (r.match(/Tipo di fine:/g) || []).length, (r.match(/Tipo di fine:/g) || []).length === 1 && /Non è andato al subentrante/.test(r));
  await T.page.locator('.uso-pieg-b', { hasText: 'Dettagli e modifica' }).click(); await L.aspetta(T, 400); r = await testo(T);
  c('F07', '«Dettagli e modifica» riapre ALFA (tendine e trasferimento)', '2 «Tipo di fine» · «Trasferito € 2.000,00»', (r.match(/Tipo di fine:/g) || []).length, (r.match(/Tipo di fine:/g) || []).length === 2 && /Trasferito € 2\.000,00 a GAMMA PROVA/.test(r));
  await T.page.locator('.uso-pieg-b', { hasText: 'Chiudi i dettagli' }).click(); await L.aspetta(T, 400); r = await testo(T);
  c('F08', '«Chiudi i dettagli» la richiude', '1 «Tipo di fine»', (r.match(/Tipo di fine:/g) || []).length, (r.match(/Tipo di fine:/g) || []).length === 1);
  // annullo il trasferimento sbagliato di BETA e rifaccio il «Trasferisci»: le funzioni della riga aperta restano
  T.risposte.push({ re: /Annullare il trasferimento di € 900,00/ });
  const bts = T.page.locator('button', { hasText: '↩ Annulla' }); const n = await bts.count(); let k = -1;
  for (let q = 0; q < n; q++) { const row = await bts.nth(q).evaluate(b => b.parentElement.innerText); if (/900,00/.test(row)) k = q; }
  await bts.nth(k).click(); await L.aspetta(T, 600); r = await testo(T);
  c('F09', '«↩ Annulla» funziona nella riga aperta', 'Residuo totale progetto: € 900,00', (r.match(/Residuo totale progetto: € [\d.,]+/) || [''])[0], /Residuo totale progetto: € 900,00/.test(r));
  T.risposte.push({ re: /Trasferire l'intero residuo € 900,00/ });
  await T.page.locator('button', { hasText: /Trasferisci su prima annualità/ }).first().click(); await L.aspetta(T, 700); r = await testo(T);
  const rig2 = await T.page.evaluate(() => [...document.querySelectorAll('.uso-pieg-riga')].map(e => e.innerText.replace(/\s+/g, ' ').trim()));
  c('F10', '«Trasferisci» funziona e BETA, ora a posto, si chiude da sola', '2 righe verdi · BETA trasferiti € 900,00', JSON.stringify(rig2), rig2.length === 2 && rig2.some(x => /BETA PROVA[^·]*· subentra GAMMA PROVA — EDUCATORE \(B\)[^·]*· trasferiti € 900,00/.test(x)));
  const pb = JSON.parse(await L.ls(T, 'usoint-p-px'));
  c('F11', 'Nulla scritto in memoria senza 💾 (come prima)', 'trasferimento di BETA ancora quello di prima', JSON.stringify(pb.personnel[2].trasf), pb.personnel[2].trasf.length === 1 && pb.personnel[2].trasf[0].imp === 900);
  const det = await T.page.evaluate(() => { const d = document.querySelector('details.uso-come'); return d ? (d.open ? 'aperto' : 'chiuso') : 'manca'; });
  await T.page.locator('details.uso-come summary').click(); await L.aspetta(T, 200);
  const det2 = await T.page.evaluate(() => { const d = document.querySelector('details.uso-come'); return d.open && /Metodo «% sul totale»/.test(d.innerText); });
  c('F12', '«ⓘ Come si calcola il saldo» chiuso, si apre col tocco', 'chiuso → aperto con «Metodo «% sul totale»»', det + ' → ' + det2, det === 'chiuso' && det2);
  const nf = async () => (await T.page.locator('#uso-s-fatt tbody tr').count());
  const f0 = await nf(); await T.page.locator('.uso-fatt-add').click(); await L.aspetta(T, 300); await T.page.locator('.uso-fatt-add').click(); await L.aspetta(T, 300); const f1 = await nf();
  T.risposte.push({ re: /./ }); await T.page.locator('#uso-s-fatt tbody tr').last().locator('button[title="Elimina questa fattura"]').click(); await L.aspetta(T, 300); const f2 = await nf();
  c('F13', '«+ Aggiungi fattura» aggiunge righe e la ✕ (con conferma) le toglie', f0 + ' → ' + (f0 + 2) + ' → ' + (f0 + 1), f0 + ' → ' + f1 + ' → ' + f2, f1 === f0 + 2 && f2 === f0 + 1);
  const pic = await T.page.evaluate(() => { const out = []; document.querySelectorAll('.uso-riass *, .uso-soldi *, .uso-sez-tit, .uso-sez-sub, .uso-vai *').forEach(e => { if (e.closest('table')) return; if (![...e.childNodes].some(x => x.nodeType === 3 && x.textContent.trim())) return; const fs = parseFloat(getComputedStyle(e).fontSize); if (fs < 12.5) out.push(fs + ':' + e.textContent.trim().slice(0, 30)); }); return out; });
  c('F14', 'Fuori dalle tabelle niente sotto i 12,5 px (riassegnazione, soldi, fatture, barra)', '0', JSON.stringify(pic.slice(0, 5)), pic.length === 0);
  const sb = await T.page.evaluate(() => { const b = [...document.querySelectorAll('#uso-s-soldi div')].find(d => d.firstElementChild && /Soldi del Committente/.test(d.firstElementChild.textContent) && d.children.length === 2); return b ? getComputedStyle(b).boxShadow + ' · ' + getComputedStyle(b).borderTopWidth : 'manca'; });
  c('F15', 'Riquadro «Soldi del Committente»: bordo 2 px, senza bagliore', 'none · 2px', sb, /^none · 2px$/.test(sb));
  c('F16', 'Errori di pagina', '0', T.errori.length, T.errori.length === 0); await ctx.close();
  ({ ctx, T } = await apri(APP, 390)); const sw = await T.page.evaluate(() => document.documentElement.scrollWidth);
  c('F17', '390 px: la pagina non scorre di lato', '≤ 392', sw, sw <= 392); await ctx.close();
  await L.chiudi(); L.fine('uso-ver176');
})().catch(async e => { console.error(e); process.exit(1); });
