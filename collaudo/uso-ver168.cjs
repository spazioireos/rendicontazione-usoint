// uso-ver168 (09/12/2026, Christian: «Nu*» dopo il caso dei 900 € trasferiti alla riga sbagliata di un operatore con due righe dallo stesso nome):
// nel riquadro «Riassegnazione residui» la tendina del «Trasferisci» parte dal subentrante e, se due righe hanno lo stesso nome, mostra la qualifica;
// un trasferimento in euro si annulla con «↩ Annulla» (i soldi tornano a chi li ha ceduti); i trasferimenti nuovi ricordano la qualifica del
// destinatario. Confronto con la ver167 in /uso167/. SOLO DATI INVENTATI.
//   NODE_PATH=/opt/node-tools/node_modules node collaudo/uso-ver168.cjs
const L = require('./uso-a01-lib.cjs');
const { c } = L;
const APP = process.env.USO_APP || 'uso';
const md = (a) => [a];
const kv = () => ({ 'usoint-idx': [{ id: 'px', title: 'DOPPI PROVA', start: '2026-01-01', end: '2026-12-31' }], 'usoint-p-px': L.prog('px', 'DOPPI PROVA', '2026-01-01', '2026-12-31', 1, {
  personnel: [
    L.pers(1, { nome: 'ALFA PROVA', voce: 'EDUCATORE (A)', inq: 'COLL', oreT: 100, eur: 20, aOre: [100], cessato: '2026-06-30', cessTipo: 'sub', trasf: [{ k: 'glob', a: 'GAMMA PROVA', imp: 2000, ore: 0, il: '2026-11-28', eur: true }] }),
    L.pers(1, { nome: 'GAMMA PROVA', voce: 'EDUCATORE (A)', inq: 'COLL', subentro: '2026-07-01', subentroDi: 'ALFA PROVA', eurA: [25], ricEur: [2900], ricBlk: [{ imp: 2900, Iorig: 100 }], md: md([0, 0, 0, 0, 0, 0, 0, 0, 10, 5, 0, 0]) }),
    L.pers(1, { nome: 'BETA PROVA', voce: 'EDUCATORE (B)', inq: 'COLL', oreT: 80, eur: 23, aOre: [80], eurA: [23.5], cessato: '2026-04-30', cessTipo: 'sub', md: md([10, 10, 10, 10, 0, 0, 0, 0, 0, 0, 0, 0]),
      trasf: [{ k: 'glob', a: 'GAMMA PROVA', imp: 900, ore: 0, il: '2026-12-09', eur: true }] }),
    L.pers(1, { nome: 'GAMMA PROVA', voce: 'EDUCATORE (B)', inq: 'COLL', subentro: '2026-05-01', subentroDi: 'BETA PROVA', eurA: [23.5] })] }) });
async function apri(app) { const { ctx } = await L.contesto({ kv: kv() }); const T = await L.pagina(ctx); await T.page.setViewportSize({ width: 1500, height: 900 });
  await T.page.goto(L.BASE + app + '/index.html'); await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 });
  await T.page.evaluate(() => { const el = [...document.querySelectorAll('div')].filter(d => getComputedStyle(d).cursor === 'pointer' && d.innerText.includes('DOPPI PROVA')); el[el.length - 1].click(); }); await L.aspetta(T, 900); return { ctx, T }; }
const tendine = T => T.page.evaluate(() => [...document.querySelectorAll('select')].filter(s => [...s.options].some(o => /GAMMA PROVA/.test(o.text)) && ![...s.options].some(o => o.text === '— nessuno —')).map(s => ({ val: s.value, opts: [...s.options].map(o => o.value + ':' + o.text) })));
const P = async T => JSON.parse(await L.ls(T, 'usoint-p-px')).personnel;
const testo = T => T.page.evaluate(() => document.body.innerText);
(async () => {
  let { ctx, T } = await apri('uso167'); let r = await testo(T);
  c('S00', 'ver167 (confronto): niente «↩ Annulla» sul trasferimento di BETA', 'nessun pulsante', /↩ Annulla/.test(r), !/↩ Annulla/.test(r)); await ctx.close();
  ({ ctx, T } = await apri(APP)); r = await testo(T);
  c('S01', 'Riga «✓ Trasferito € 900,00 a GAMMA PROVA» con «↩ Annulla»', 'pulsante presente', (r.match(/✓ Trasferito € 900,00[^\n]*/) || [''])[0], /✓ Trasferito € 900,00 a GAMMA PROVA/.test(r) && T.page.locator('button', { hasText: '↩ Annulla' }).count().then(n => n >= 1));
  T.risposte.push({ re: /Annullare il trasferimento di € 900,00/ });
  const bts = T.page.locator('button', { hasText: '↩ Annulla' }); const n = await bts.count(); let k = -1;
  for (let q = 0; q < n; q++) { const row = await bts.nth(q).evaluate(b => b.parentElement.innerText); if (/900,00/.test(row)) k = q; }
  await bts.nth(k).click(); await L.aspetta(T, 600);
  const dlg = T.dialoghi[T.dialoghi.length - 1].msg;
  c('S02', 'La domanda dice da chi a quale riga (con la qualifica)', '«BETA PROVA» → «GAMMA PROVA — EDUCATORE (A)»', dlg.slice(0, 120), /da «BETA PROVA» a «GAMMA PROVA — EDUCATORE \(A\)»/.test(dlg));
  r = await testo(T); let td = await tendine(T);
  c('S03', 'Il residuo di BETA torna (€ 900,00) e la tendina parte dal subentrante (riga 4)', 'Residuo € 900,00, valore 3', JSON.stringify([(r.match(/Residuo totale progetto: € [\d.,]+/) || [''])[0], td]), /Residuo totale progetto: € 900,00/.test(r) && td.length === 1 && td[0].val === '3');
  c('S04', 'Nomi uguali distinti dalla qualifica', '«GAMMA PROVA — EDUCATORE (A)» e «… (B)»', JSON.stringify(td[0] && td[0].opts), td[0] && td[0].opts.includes('1:GAMMA PROVA — EDUCATORE (A)') && td[0].opts.includes('3:GAMMA PROVA — EDUCATORE (B)') && td[0].opts.includes('0:ALFA PROVA (CESS.)'));
  await L.apriDettagli(T); const so = await T.page.evaluate(() => [...document.querySelectorAll('select')].filter(x => [...x.options].some(o => o.text === '— nessuno —')).map(x => x.options[x.selectedIndex].text));
  c('S04c', 'Anche la tendina «↳ Subentra» distingue le righe con lo stesso nome', '«GAMMA PROVA — EDUCATORE (A)» per ALFA e «… (B)» per BETA', JSON.stringify(so), so.includes('GAMMA PROVA — EDUCATORE (A)') && so.includes('GAMMA PROVA — EDUCATORE (B)'));
  T.risposte.push({ re: /Trasferire l'intero residuo/ });
  await T.page.locator('button', { hasText: /^Trasferisci/ }).first().click(); await L.aspetta(T, 600);
  const dl2 = T.dialoghi[T.dialoghi.length - 1].msg; c('S04b', 'La domanda del «Trasferisci» nomina la riga con la qualifica', '«a GAMMA PROVA — EDUCATORE (B)»', dl2.slice(0, 110), /a GAMMA PROVA — EDUCATORE \(B\)/.test(dl2));
  await T.page.click('button:has-text("💾 Salva")'); await L.aspetta(T, 400); const d = await P(T);
  c('S05', 'Dopo «Trasferisci» e 💾: i 900 € sulla riga (B), tolti dalla riga (A)', 'riga1 ricEur 2000, riga3 ricEur 900', JSON.stringify([d[1].ricEur, d[1].ricBlk, d[3].ricEur, d[3].ricBlk]),
    d[1].ricEur[0] === 2000 && d[1].ricBlk.length === 1 && d[1].ricBlk[0].imp === 2000 && d[3].ricEur[0] === 900 && d[3].ricBlk[0].imp === 900 && d[3].ricBlk[0].Iorig === 100);
  const tb = d[2].trasf; c('S06', 'Il trasferimento nuovo ricorda la qualifica e la % d\'origine; quello annullato è sparito', '1 voce con av «EDUCATORE (B)», io 100', JSON.stringify(tb),
    tb.length === 1 && tb[0].av === 'EDUCATORE (B)' && tb[0].io === 100 && tb[0].imp === 900);
  await L.apriDettagli(T); r = await testo(T); c('S07', 'La riga del trasferimento nomina la qualifica', '«a GAMMA PROVA — EDUCATORE (B)»', (r.match(/✓ Trasferito € 900,00[^\n]*/) || [''])[0], /✓ Trasferito € 900,00 a GAMMA PROVA — EDUCATORE \(B\)/.test(r));
  c('S08', 'ALFA non cambia (2000 € a GAMMA (A))', 'trasf intatto', JSON.stringify(d[0].trasf), d[0].trasf.length === 1 && d[0].trasf[0].imp === 2000);
  c('S09', 'Errori di pagina', '0', T.errori.length, T.errori.length === 0); await ctx.close();
  await L.chiudi(); L.fine('uso-ver168');
})();
