// uso-ver172 (09/12/2026, Christian: «In ver171 non mi tornano i tuoi conteggi se vado nella scheda Residui» → «Nu*»).
// Scheda «📊 Residui»: un ruolo che nei fogli dell'anno ha «FONDI ESAURITI» (regola della ver171: resta il 49,99% del costo orario o meno)
// ora è «✓ Esaurito (resto € …: meno di mezz'ora)», non più «Disponibile». Importi identici. Confronto con la ver171 in /uso171/. SOLO DATI INVENTATI.
//   NODE_PATH=/opt/node-tools/node_modules node collaudo/uso-ver172.cjs
const L = require('./uso-a01-lib.cjs');
const { c } = L;
const APP = process.env.USO_APP || 'uso';
const m = (a) => { const x = Array(12).fill(0); Object.keys(a).forEach(k => { x[k] = a[k]; }); return x; };
const kv = (marA, marB, gamma) => ({ 'usoint-idx': [{ id: 'pg', title: 'SOGLIA PROVA', start: '2026-01-01', end: '2026-12-31' }], 'usoint-p-pg': L.prog('pg', 'SOGLIA PROVA', '2026-01-01', '2026-12-31', 1, {
  personnel: [
    L.pers(1, { eurOk: { 0: true }, nome: 'ALFA PROVA', voce: 'EDUCATORE', oreT: 100, eur: 25, aOre: [100], md: [m({ 0: 40, 1: 40, 2: marA })] }),
    L.pers(1, { eurOk: { 0: true }, nome: 'BETA PROVA', voce: 'REFERENTE', oreT: 100, eur: 30, aOre: [100], md: [m({ 0: 40, 1: 40, 2: marB })] })]
    .concat(gamma ? [L.pers(1, { eurOk: { 0: true }, nome: 'GAMMA PROVA', voce: 'EDUCATORE', oreT: 50, eur: 20, aOre: [50], md: [m({ 0: 10 })] })] : []) }) });
async function residui(app, k) { const { ctx } = await L.contesto({ kv: k }); const T = await L.pagina(ctx); await T.page.setViewportSize({ width: 1500, height: 900 });
  await T.page.goto(L.BASE + app + '/index.html'); await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 });
  await T.page.evaluate(() => { const el = [...document.querySelectorAll('div')].filter(d => getComputedStyle(d).cursor === 'pointer' && d.innerText.includes('SOGLIA PROVA')); el[el.length - 1].click(); }); await L.aspetta(T, 800);
  await T.page.locator('button', { hasText: 'Residui' }).first().click(); await L.aspetta(T, 300);
  const r = await T.page.evaluate(() => { const o = {}; [...document.querySelectorAll('div[style*="position: fixed"] tr')].forEach(tr => { const t = [...tr.children].map(x => x.innerText.trim()); o[t[0]] = t; }); o._leg = (document.body.innerText.match(/Legenda:[^\n]*/) || [''])[0]; return o; });
  await ctx.close(); return { r, T }; }
(async () => {
  // ALFA EDUCATORE: restano 12,25 € (≤ 12,4975) → fondi esauriti; BETA REFERENTE: restano 15,00 € (> 14,997) → disponibile.
  let { r } = await residui('uso171', kv(19.51, 19.5));
  c('R00', 'ver171 (confronto): EDUCATORE con 12,25 € rimasti', '«Disponibile»', r.EDUCATORE && r.EDUCATORE.join(' | '), r.EDUCATORE && r.EDUCATORE[4] === 'Disponibile');
  let o = await residui(APP, kv(19.51, 19.5)); r = o.r;
  c('R01', 'EDUCATORE (fondi esauriti nei fogli dell\'anno)', '«✓ Esaurito (resto € 12,25: meno di mezz\'ora)»', r.EDUCATORE.join(' | '), r.EDUCATORE[4] === "✓ Esaurito (resto € 12,25: meno di mezz'ora)");
  c('R02', 'Importi identici: speso e residuo', '€ 2.487,75 · € 12,25', r.EDUCATORE[2] + ' · ' + r.EDUCATORE[3], r.EDUCATORE[2] === '€ 2.487,75' && r.EDUCATORE[3] === '€ 12,25');
  c('R03', 'REFERENTE con 15,00 € rimasti (sopra la soglia di 14,997)', '«Disponibile»', r.REFERENTE.join(' | '), r.REFERENTE[4] === 'Disponibile' && r.REFERENTE[3] === '€ 15,00');
  c('R04', 'La legenda spiega il caso', '«meno di mezz\'ora di lavoro (il 49,99% del costo orario o meno)»', r._leg, /meno di mezz'ora di lavoro \(il 49,99% del costo orario o meno\)/.test(r._leg));
  c('R05', 'Errori di pagina', '0', o.T.errori.length, o.T.errori.length === 0);
  ({ r } = await residui(APP, kv(19.5, 19.51)));
  c('R06', 'EDUCATORE con 12,50 € (sopra la soglia)', '«Disponibile»', r.EDUCATORE.join(' | '), r.EDUCATORE[4] === 'Disponibile');
  c('R07', 'REFERENTE con 14,70 € (sotto la soglia di 30 €/h)', '«✓ Esaurito (resto € 14,70: …)»', r.REFERENTE.join(' | '), /^✓ Esaurito \(resto € 14,70/.test(r.REFERENTE[4]));
  ({ r } = await residui(APP, kv(20, 0)));
  c('R08', 'Fondi del tutto finiti: come prima', '«✓ Esaurito» · € 0,00', r.EDUCATORE.join(' | '), r.EDUCATORE[4] === '✓ Esaurito' && r.EDUCATORE[3] === '€ 0,00');
  // Ruolo con due persone: ALFA esaurito, GAMMA ha ancora 800 € → il ruolo resta Disponibile
  ({ r } = await residui(APP, kv(19.51, 0, true)));
  c('R09', 'Ruolo con due persone, una esaurita e una con 800 € ancora', '«Disponibile» € 812,25', r.EDUCATORE.join(' | '), r.EDUCATORE[4] === 'Disponibile' && r.EDUCATORE[3] === '€ 812,25');
  await L.chiudi(); L.fine('uso-ver172');
})();
