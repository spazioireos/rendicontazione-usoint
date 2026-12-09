// uso-ver166 (09/12/2026, Christian: «subentrato mettilo in verdino» e «se qualcuno ha esaurito disponibilità euro con la propria qualifica segna
// pure quello (in rosso crimson: RUOLO CON FONDI ESAURITI DA APR26)», «… intendo che devi tu indicare il mese giusto», «le celle mensili orarie
// della persona … dal mese x metti le celle in grigiolino e al posto del trattino scrivi FONDI DEL RUOLO ESAURITI»). Vista MESI. Confronto con la ver165 in /uso165/. SOLO DATI INVENTATI.
//   NODE_PATH=/opt/node-tools/node_modules node collaudo/uso-ver166.cjs
const L = require('./uso-a01-lib.cjs');
const { c } = L;
const APP = process.env.USO_APP || 'uso';
const m = (a) => { const x = Array(12).fill(0); Object.keys(a).forEach(k => { x[k] = a[k]; }); return x; };
const kv = vin => ({ 'usoint-idx': [{ id: 'pf', title: 'FONDI PROVA', start: '2026-01-01', end: '2027-12-31', vincolo: vin }], 'usoint-p-pf': L.prog('pf', 'FONDI PROVA', '2026-01-01', '2027-12-31', 2, { vincolo: vin,
  personnel: [
    L.pers(2, { nome: 'ALFA PROVA', voce: 'EDUCATORE', oreT: 100, eur: 20, aOre: vin ? [60, 40] : [100, 0], md: [m({ 0: 50, 3: vin ? 10 : 50 }), m({})] }),
    L.pers(2, { nome: 'BETA PROVA', voce: 'REFERENTE', oreT: 100, eur: 20, aOre: vin ? [50, 50] : [100, 0], md: [m({ 0: 10, 1: 10 }), m({ 0: 10 })] }),
    L.pers(2, { nome: 'GAMMA PROVA', voce: 'ANIMATORE', oreT: 0, eur: 20, aOre: [0, 0], subentro: '2026-06-01', md: [m({}), m({})] }),
    L.pers(2, { nome: 'DELTA PROVA', voce: 'MEDIATORE', oreT: 20, eur: 20, aOre: [20, 0], cessato: '2026-02-28', cessTipo: 'sub', md: [m({ 0: 20 }), m({})] }),
    L.pers(2, { nome: 'EPSILON PROVA', voce: 'MEDIATORE', oreT: 0, eur: 20, aOre: [0, 0], subentro: '2026-03-01', subentroDi: 'DELTA PROVA', md: [m({}), m({})] }),
    L.pers(2, { nome: 'ZETA PROVA', voce: 'TUTOR', oreT: 20, eur: 20, aOre: [20, 0], cessato: '2026-03-31', cessTipo: 'esaur', md: [m({ 1: 20 }), m({})] }) ] }) });
async function apri(app, k, anno) { const { ctx } = await L.contesto({ kv: k }); const T = await L.pagina(ctx); await T.page.setViewportSize({ width: 1500, height: 900 });
  await T.page.goto(L.BASE + app + '/index.html'); await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 });
  await T.page.evaluate(() => { const el = [...document.querySelectorAll('div')].filter(d => getComputedStyle(d).cursor === 'pointer' && d.innerText.includes('FONDI PROVA')); el[el.length - 1].click(); }); await L.aspetta(T, 800);
  await T.page.locator('button', { hasText: new RegExp('^' + anno + '$') }).first().click(); await L.aspetta(T, 600); return { ctx, T }; }
const leggi = T => T.page.evaluate(() => { const o = {}; [...document.querySelectorAll('tr')].forEach(tr => { const td0 = tr.querySelector('td'); if (!td0) return; const mm = td0.innerText.match(/(ALFA|BETA|GAMMA|DELTA|EPSILON|ZETA) PROVA/); if (!mm) return;
  const fe = td0.querySelector('.uso-fondi-esauriti'); const sub = td0.querySelector('.uso-pill-sub'); const fc = [...tr.querySelectorAll('td.uso-cella-fondi')];
  o[mm[1]] = { fe: fe ? fe.innerText.trim() : '', col: fe ? getComputedStyle(fe).color : '', sub: sub ? getComputedStyle(sub).backgroundColor : '', celle: fc.length, testo: fc[0] ? fc[0].innerText.trim() : '', bg: fc[0] ? getComputedStyle(fc[0]).backgroundColor : '', inp: tr.querySelectorAll('input').length }; }); return o; });
(async () => {
  let { ctx, T } = await apri('uso165', kv(false), 2026); let r = await leggi(T);
  c('F00', 'ver165 (confronto): nessuna scritta dei fondi esauriti, subentro azzurrino', 'nessuna · rgb(224, 242, 254)', JSON.stringify(r), !r.ALFA.fe && r.GAMMA.sub === 'rgb(224, 242, 254)'); await ctx.close();
  ({ ctx, T } = await apri(APP, kv(false), 2026)); r = await leggi(T);
  c('F01', 'Libero 2026: ALFA 100 h × € 20 = € 2.000, spese 50 h GEN + 50 h APR', '«EDUCATORE CON FONDI ESAURITI DA APR26» crimson', JSON.stringify(r.ALFA), r.ALFA.fe === 'EDUCATORE CON FONDI ESAURITI DA APR26' && r.ALFA.col === 'rgb(220, 20, 60)');
  c('F02', 'Libero 2026: BETA ha ancora fondi', 'nessuna scritta', JSON.stringify(r.BETA), !r.BETA.fe);
  c('F03', 'SUBENTRATO verdino', 'rgb(220, 252, 231)', r.GAMMA.sub, r.GAMMA.sub === 'rgb(220, 252, 231)');
  c('F03b', 'Libero 2026: mesi di ALFA dopo APR (MAG-DIC, vuoti)', '8 celle grigioline «FONDI DEL RUOLO ESAURITI»', JSON.stringify([r.ALFA.celle, r.ALFA.testo, r.ALFA.bg]), r.ALFA.celle === 8 && r.ALFA.testo === 'FONDI DEL RUOLO ESAURITI' && r.ALFA.bg === 'rgb(226, 232, 240)');
  c('F03e', 'DELTA cessata con subentrante (EPSILON): non è l\'ultima incaricata', 'nessuna scritta, nessuna cella «FONDI…»', JSON.stringify(r.DELTA), !r.DELTA.fe && r.DELTA.celle === 0);
  c('F03f', 'ZETA cessata il 31/03 senza subentrante, fondi finiti a FEB (in servizio)', '«TUTOR CON FONDI ESAURITI DA FEB26», MAR bloccato (dopo: mesi da cessata)', JSON.stringify([r.ZETA.fe, r.ZETA.celle]), r.ZETA.fe === 'TUTOR CON FONDI ESAURITI DA FEB26' && r.ZETA.celle === 1);
  c('F03c', 'BETA (con fondi): nessuna cella bloccata', '0', r.BETA.celle, r.BETA.celle === 0);
  c('F04', 'Errori di pagina', '0', T.errori.length, T.errori.length === 0); await ctx.close();
  { const k2 = kv(false); const pp = JSON.parse(JSON.stringify(k2['usoint-p-pf'])); pp.personnel[0].md[0][7] = 5; k2['usoint-p-pf'] = pp;
    ({ ctx, T } = await apri(APP, k2, 2026)); r = await leggi(T);
    c('F03d', 'Libero 2026, ALFA con 5 h già scritte ad AGO (oltre i fondi)', 'AGO resta visibile e scrivibile, 7 celle bloccate', JSON.stringify([r.ALFA.celle, r.ALFA.fe]), r.ALFA.celle === 7); await ctx.close(); }
  ({ ctx, T } = await apri(APP, kv(false), 2027)); r = await leggi(T);
  c('F05', 'Libero 2027: ALFA senza disponibile (tutto speso nel 2026)', 'resta «… DA APR26» e i 12 mesi bloccati', JSON.stringify([r.ALFA.fe, r.ALFA.celle]), r.ALFA.fe === 'EDUCATORE CON FONDI ESAURITI DA APR26' && r.ALFA.celle === 12); await ctx.close();
  ({ ctx, T } = await apri(APP, kv(true), 2026)); r = await leggi(T);
  c('F06', 'Vincolato 2026: ALFA 60 h (€ 1.200) spese 60 h (50 GEN + 10 APR)', '«… DA APR26» e MAG-DIC bloccati', JSON.stringify([r.ALFA.fe, r.ALFA.celle]), r.ALFA.fe === 'EDUCATORE CON FONDI ESAURITI DA APR26' && r.ALFA.celle === 8); await ctx.close();
  ({ ctx, T } = await apri(APP, kv(true), 2027)); r = await leggi(T);
  c('F07', 'Vincolato 2027: ALFA ha 40 h nuove e non spende', 'nessuna scritta, nessuna cella bloccata', JSON.stringify(r.ALFA), !r.ALFA.fe && r.ALFA.celle === 0);
  c('F08', 'Errori di pagina', '0', T.errori.length, T.errori.length === 0); await ctx.close();
  await L.chiudi(); L.fine('uso-ver166');
})();
