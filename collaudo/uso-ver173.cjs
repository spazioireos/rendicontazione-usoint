// uso-ver173 (09/12/2026, Christian: «Graficamente modificheresti in usoint le voci (nomi e ruoli) vista budget?» → «Anteprima di tutti e quattro»,
// poi «I subentri vanno in verdino. Armonizza e omogeneizza i colori della webapp» → «Nu* per tutto»).
// PERSONALE — Budget: inquadramento accanto al ruolo (stessa posizione in tutte le righe), nome largo come il ruolo, una sola pastiglia «ricevuti € …»
// (dettaglio nel suggerimento), «Cess.» più leggibile; subentri in verdino; toni quasi uguali riportati alla stessa scala, bordo delle caselle ambra.
// Confronto con la ver172 in /uso172/. SOLO DATI INVENTATI.
//   NODE_PATH=/opt/node-tools/node_modules node collaudo/uso-ver173.cjs
const L = require('./uso-a01-lib.cjs');
const { c } = L;
const APP = process.env.USO_APP || 'uso';
const kv = () => ({ 'usoint-idx': [{ id: 'pb', title: 'BUDGET PROVA', start: '2026-01-01', end: '2026-12-31' }], 'usoint-p-pb': L.prog('pb', 'BUDGET PROVA', '2026-01-01', '2026-12-31', 1, {
  personnel: [
    L.pers(1, { eurOk: { 0: true }, nome: 'ALFA PROVA', voce: 'EDUCATORE', inq: 'COLL', oreT: 100, eur: 20, aOre: [100], cessato: '2026-06-30', cessTipo: 'sub', trasf: [{ k: 'glob', a: 'GAMMA PROVA CON UN NOME LUNGO', imp: 2000, ore: 0, il: '2026-11-28', eur: true }] }),
    L.pers(1, { eurOk: { 0: true }, nome: 'GAMMA PROVA CON UN NOME LUNGO', voce: 'EDUCATORE', inq: 'P.IVA', subentro: '2026-07-01', subentroDi: 'ALFA PROVA', eurA: [25], ricEur: [2000], ricBlk: [{ imp: 2000, Iorig: 100 }] }),
    L.pers(1, { eurOk: { 0: true }, nome: 'DELTA PROVA', voce: 'ANIMATORE', inq: 'DIP', oreT: 50, eur: 18, aOre: [50] })] }) });
async function apri(app) { const { ctx } = await L.contesto({ kv: kv() }); const T = await L.pagina(ctx); await T.page.setViewportSize({ width: 1500, height: 900 });
  await T.page.goto(L.BASE + app + '/index.html'); await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 });
  await T.page.evaluate(() => { const el = [...document.querySelectorAll('div')].filter(d => getComputedStyle(d).cursor === 'pointer' && d.innerText.includes('BUDGET PROVA')); el[el.length - 1].click(); }); await L.aspetta(T, 900); return { ctx, T }; }
const misura = T => T.page.evaluate(() => {
  const ins = [...document.querySelectorAll('input')]; const o = {};
  ['ALFA PROVA', 'GAMMA PROVA CON UN NOME LUNGO', 'DELTA PROVA'].forEach(n => { const nm = ins.find(i => i.value === n); if (!nm) return; const cell = nm.closest('div[style*="height: 46px"]') || nm.parentElement.parentElement.parentElement;
    const sel = [...cell.querySelectorAll('select')].find(s => [...s.options].some(o => o.value === 'COLL')); const ro = [...cell.querySelectorAll('input')].find(i => i !== nm);
    o[n] = { selX: sel ? Math.round(sel.getBoundingClientRect().left) : null, nomeW: Math.round(nm.getBoundingClientRect().width), ruoloW: ro ? Math.round(ro.getBoundingClientRect().width) : null, nomeTaglio: nm.scrollWidth > nm.clientWidth + 1 }; });
  const sub = [...document.querySelectorAll('span')].find(s => /^SUB\. 01\/07$/.test(s.innerText.trim()));
  const ric = document.querySelector('.uso-ricevuti'); const fr = [...document.querySelectorAll('span')].find(s => s.innerText.trim() === '↳');
  const cess = [...document.querySelectorAll('button')].find(b => b.innerText.trim() === 'Cess.');
  const num = [...document.querySelectorAll('input')].find(i => i.value === '100,00' || i.value === '100');
  return { o, sub: sub ? getComputedStyle(sub).backgroundColor : null, ric: ric ? { t: ric.innerText, bg: getComputedStyle(ric).backgroundColor, tit: ric.title } : null, fr: fr ? getComputedStyle(fr).color : null,
    cess: cess ? getComputedStyle(cess).fontSize : null, num: num ? getComputedStyle(num).borderTopColor : null, vecchie: /@ 100,00%/.test(document.body.innerText) }; });
(async () => {
  let { ctx, T } = await apri('uso172'); let a = await misura(T);
  c('V00', 'ver172 (confronto): inquadramento in posizioni diverse e pastiglie «… @ …%»', 'x diverse · pastiglie presenti', JSON.stringify(a.o) + ' ' + a.vecchie, a.o['ALFA PROVA'].selX !== a.o['GAMMA PROVA CON UN NOME LUNGO'].selX && a.vecchie); await ctx.close();
  ({ ctx, T } = await apri(APP)); a = await misura(T);
  const xs = Object.values(a.o).map(v => v.selX);
  c('V01', 'Inquadramento nella stessa colonna in tutte le righe (titolari e subentrante)', 'stessa x', JSON.stringify(xs), xs.length === 3 && xs.every(x => x === xs[0]));
  c('V02', 'Nome largo come il ruolo, non tagliato', 'nomeW = ruoloW, nessun taglio', JSON.stringify(a.o), Object.values(a.o).every(v => v.nomeW === v.ruoloW && !v.nomeTaglio));
  c('V03', 'Subentrante: una sola pastiglia «ricevuti € 2.000,00» verdina, dettaglio nel suggerimento; niente «… @ …%» a video', 'ricevuti € 2.000,00 · rgb(220, 252, 231) · «100,00%» nel suggerimento', JSON.stringify(a.ric) + ' ' + a.vecchie, a.ric && a.ric.t === 'ricevuti € 2.000,00' && a.ric.bg === 'rgb(220, 252, 231)' && /100,00%/.test(a.ric.tit) && !a.vecchie);
  c('V04', 'SUB. 01/07 e ↳ in verdino', 'rgb(220, 252, 231) · rgb(21, 128, 61)', a.sub + ' · ' + a.fr, a.sub === 'rgb(220, 252, 231)' && a.fr === 'rgb(21, 128, 61)');
  c('V05', '«Cess.» a 8,5 px', '8.5px', a.cess, a.cess === '8.5px');
  c('V06', 'Caselle da compilare col bordo ambra', 'rgb(245, 158, 11)', a.num, a.num === 'rgb(245, 158, 11)');
  // riassegnazione: riquadro del subentro in verdino
  await L.apriDettagli(T); const rz = await T.page.evaluate(() => { const s = [...document.querySelectorAll('span')].find(x => x.innerText.trim() === '↳ Subentra:'); const b = [...document.querySelectorAll('button')].find(x => /^(✔|✅) Imposta subentro$/.test(x.innerText.trim())); return { s: s ? getComputedStyle(s).color : null, box: s ? getComputedStyle(s.parentElement).backgroundColor : null, b: b ? getComputedStyle(b).backgroundColor : null }; });
  c('V07', 'Riassegnazione: «↳ Subentra», il suo riquadro e «✔ Imposta subentro» in verdino', 'rgb(21, 128, 61) · rgb(240, 253, 244) · rgb(21, 128, 61)', JSON.stringify(rz), rz.s === 'rgb(21, 128, 61)' && rz.box === 'rgb(240, 253, 244)' && (rz.b === 'rgb(21, 128, 61)' || rz.b === 'rgb(216, 205, 176)') /* ver187: «✔ Imposta subentro» tortora come gli altri pulsanti (Christian): attesa aggiornata, non aggirata */);
  // nessun dato cambia: si scrive un nome e si salva
  await T.page.locator('input[value="DELTA PROVA"]').fill('DELTA PROVA BIS'); await T.page.locator('button', { hasText: '💾 Salva' }).first().click(); await L.aspetta(T, 500);
  const p = JSON.parse(await L.ls(T, 'usoint-p-pb')).personnel;
  c('V08', 'I campi si scrivono come prima (nome cambiato e salvato, il resto intatto)', 'DELTA PROVA BIS · DIP · ricEur 2000', p[2].nome + ' · ' + p[2].inq + ' · ' + p[1].ricEur[0], p[2].nome === 'DELTA PROVA BIS' && p[2].inq === 'DIP' && p[1].ricEur[0] === 2000);
  await T.page.setViewportSize({ width: 390, height: 800 }); await L.aspetta(T, 300);
  const sw = await T.page.evaluate(() => document.documentElement.scrollWidth);
  c('V09', '390 px: la pagina non scorre di lato (la griglia scorre nel suo riquadro)', '≤ 390', sw, sw <= 392);
  c('V10', 'Errori di pagina', '0', T.errori.length, T.errori.length === 0); await ctx.close();
  await L.chiudi(); L.fine('uso-ver173');
})();
