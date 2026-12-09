// uso-ver170 (09/12/2026, Christian: «ripristinato, ma questo non deve mai più accadere» → proposta → «Nu*»):
// nel riquadro «Riassegnazione residui» il «Trasferisci» verso una riga che NON è il subentrante (o con un'altra qualifica) chiede conferma con un
// avviso «⚠⚠ ATTENZIONE»; un trasferimento in euro già fatto che non è arrivato al subentrante è segnato in rosso con l'invito a «↩ Annulla» e rifarlo.
// Confronto con la ver169 in /uso169/. SOLO DATI INVENTATI.
//   NODE_PATH=/opt/node-tools/node_modules node collaudo/uso-ver170.cjs
const L = require('./uso-a01-lib.cjs');
const { c } = L;
const APP = process.env.USO_APP || 'uso';
const md = (a) => [a];
// Caso del 09/12: due righe GAMMA PROVA (qualifiche A e B). BETA (B) ha passato 900 € senza qualifica registrata ed è finito sulla riga (A).
const kv = () => ({ 'usoint-idx': [{ id: 'px', title: 'DOPPI PROVA', start: '2026-01-01', end: '2026-12-31' }], 'usoint-p-px': L.prog('px', 'DOPPI PROVA', '2026-01-01', '2026-12-31', 1, {
  personnel: [
    L.pers(1, { nome: 'ALFA PROVA', voce: 'EDUCATORE (A)', inq: 'COLL', oreT: 100, eur: 20, aOre: [100], cessato: '2026-06-30', cessTipo: 'sub', trasf: [{ k: 'glob', a: 'GAMMA PROVA', imp: 2000, ore: 0, il: '2026-11-28', eur: true }] }),
    L.pers(1, { nome: 'GAMMA PROVA', voce: 'EDUCATORE (A)', inq: 'COLL', subentro: '2026-07-01', subentroDi: 'ALFA PROVA', eurA: [25], ricEur: [2900], ricBlk: [{ imp: 2900, Iorig: 100 }], md: md([0, 0, 0, 0, 0, 0, 0, 0, 10, 5, 0, 0]) }),
    L.pers(1, { nome: 'BETA PROVA', voce: 'EDUCATORE (B)', inq: 'COLL', oreT: 80, eur: 23, aOre: [80], eurA: [23.5], cessato: '2026-04-30', cessTipo: 'sub', md: md([10, 10, 10, 10, 0, 0, 0, 0, 0, 0, 0, 0]),
      trasf: [{ k: 'glob', a: 'GAMMA PROVA', imp: 900, ore: 0, il: '2026-12-09', eur: true }] }),
    L.pers(1, { nome: 'GAMMA PROVA', voce: 'EDUCATORE (B)', inq: 'COLL', subentro: '2026-05-01', subentroDi: 'BETA PROVA', eurA: [23.5] }),
    L.pers(1, { nome: 'DELTA PROVA', voce: 'ANIMATORE', inq: 'COLL', oreT: 50, eur: 18, aOre: [50] })] }) });
async function apri(app) { const { ctx } = await L.contesto({ kv: kv() }); const T = await L.pagina(ctx); await T.page.setViewportSize({ width: 1500, height: 900 });
  await T.page.goto(L.BASE + app + '/index.html'); await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 });
  await T.page.evaluate(() => { const el = [...document.querySelectorAll('div')].filter(d => getComputedStyle(d).cursor === 'pointer' && d.innerText.includes('DOPPI PROVA')); el[el.length - 1].click(); }); await L.aspetta(T, 900); return { ctx, T }; }
const P = async T => JSON.parse(await L.ls(T, 'usoint-p-px')).personnel;
const testo = T => T.page.evaluate(() => document.body.innerText);
const ERR = /Non è andato al subentrante/;
const tendina = T => T.page.locator('select').filter({ has: T.page.locator('option', { hasText: 'DELTA PROVA' }) }).filter({ hasNot: T.page.locator('option', { hasText: '— nessuno —' }) }).first();
(async () => {
  let { ctx, T } = await apri('uso169'); let r = await testo(T);
  c('S00', 'ver169 (confronto): il trasferimento finito sulla riga sbagliata non è segnalato', 'nessun avviso', ERR.test(r), !ERR.test(r)); await ctx.close();
  ({ ctx, T } = await apri(APP)); r = await testo(T);
  const righe = (r.match(/✓ Trasferito[^\n]*/g) || []);
  c('S01', 'Il trasferimento di BETA (900 €, finito sulla riga A) è segnato in rosso', '1 avviso, sulla riga dei 900 €', JSON.stringify(righe), (r.match(new RegExp(ERR.source, 'g')) || []).length === 1 && await T.page.evaluate(() => { const e = document.querySelector('.uso-trs-err'); return !!e && /900,00/.test(e.parentElement.innerText); }));
  const col = await T.page.evaluate(() => { const e = document.querySelector('.uso-trs-err'); return e ? getComputedStyle(e).color + ' · ' + e.innerText : ''; });
  c('S02', 'Avviso in rosso, col nome del subentrante e l\'invito ad annullare', 'rgb(185, 28, 28) · «GAMMA PROVA — EDUCATORE (B)» · «↩ Annulla»', col, /rgb\(185, 28, 28\)/.test(col) && /GAMMA PROVA — EDUCATORE \(B\)/.test(col) && /↩ Annulla/.test(col));
  c('S03', 'Il trasferimento giusto di ALFA (2000 € a GAMMA A) non è segnato', 'nessun avviso sulla riga dei 2.000 €', '', !/2\.000,00[^\n]*Non è andato/.test(r));
  // annullo, poi provo a trasferire verso la riga sbagliata
  T.risposte.push({ re: /Annullare il trasferimento di € 900,00/ });
  const bts = T.page.locator('button', { hasText: '↩ Annulla' }); const n = await bts.count(); let k = -1;
  for (let q = 0; q < n; q++) { const row = await bts.nth(q).evaluate(b => b.parentElement.innerText); if (/900,00/.test(row)) k = q; }
  await bts.nth(k).click(); await L.aspetta(T, 600); r = await testo(T);
  c('S04', 'Annullato: l\'avviso rosso sparisce e il residuo torna', 'niente avviso · Residuo € 900,00', (r.match(/Residuo totale progetto: € [\d.,]+/) || [''])[0], !ERR.test(r) && /Residuo totale progetto: € 900,00/.test(r));
  const sel = tendina(T); await sel.selectOption({ label: 'GAMMA PROVA — EDUCATORE (A)' }); await L.aspetta(T, 200);
  T.risposte.push({ re: /Trasferire l'intero residuo/, dismiss: true });
  await T.page.locator('button', { hasText: /^Trasferisci/ }).first().click(); await L.aspetta(T, 500);
  let dl = T.dialoghi[T.dialoghi.length - 1].msg;
  c('S05', 'Verso la riga (A) che non è il subentrante: la domanda comincia con «⚠⚠ ATTENZIONE» e nomina il subentrante giusto', '«il subentrante di «BETA PROVA — EDUCATORE (B)» è «GAMMA PROVA — EDUCATORE (B)», NON «GAMMA PROVA — EDUCATORE (A)»»', dl.slice(0, 170), /^⚠⚠ ATTENZIONE: il subentrante di «BETA PROVA — EDUCATORE \(B\)» è «GAMMA PROVA — EDUCATORE \(B\)», NON «GAMMA PROVA — EDUCATORE \(A\)»/.test(dl));
  r = await testo(T); c('S06', 'Rispondendo Annulla non si trasferisce niente', 'il residuo resta € 900,00 e non compare nessun «✓ Trasferito € 900,00»', (r.match(/Residuo totale progetto: € [\d.,]+/) || [''])[0], /Residuo totale progetto: € 900,00/.test(r) && !/✓ Trasferito € 900,00/.test(r));
  let d;
  await sel.selectOption({ label: 'DELTA PROVA' }); await L.aspetta(T, 200);
  T.risposte.push({ re: /Trasferire l'intero residuo/, dismiss: true });
  await T.page.locator('button', { hasText: /^Trasferisci/ }).first().click(); await L.aspetta(T, 500);
  dl = T.dialoghi[T.dialoghi.length - 1].msg;
  c('S07', 'Verso un\'altra persona (DELTA): stesso avviso', '«NON «DELTA PROVA — ANIMATORE»»', dl.slice(0, 160), /^⚠⚠ ATTENZIONE: [^\n]*NON «DELTA PROVA — ANIMATORE»/.test(dl));
  await sel.selectOption({ label: 'GAMMA PROVA — EDUCATORE (B)' }); await L.aspetta(T, 200);
  T.risposte.push({ re: /Trasferire l'intero residuo/ });
  await T.page.locator('button', { hasText: /^Trasferisci/ }).first().click(); await L.aspetta(T, 600);
  dl = T.dialoghi[T.dialoghi.length - 1].msg;
  c('S08', 'Verso il subentrante: la domanda è quella di prima, senza avviso', 'comincia con «Trasferire l\'intero residuo»', dl.slice(0, 80), /^Trasferire l'intero residuo/.test(dl) && !/ATTENZIONE/.test(dl));
  await T.page.click('button:has-text("💾 Salva")'); await L.aspetta(T, 400); d = await P(T); r = await testo(T);
  c('S09', 'Dopo il «Trasferisci» giusto: 900 € alla riga (B), nessun avviso rosso', 'riga3 ricEur 900 · niente avviso', JSON.stringify([d[3].ricEur, d[1].ricEur]), d[3].ricEur[0] === 900 && d[1].ricEur[0] === 2000 && !ERR.test(r));
  c('S10', 'Errori di pagina', '0', T.errori.length, T.errori.length === 0); await ctx.close();
  await L.chiudi(); L.fine('uso-ver170');
})();
