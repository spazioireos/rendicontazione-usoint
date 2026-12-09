// uso-ver174 (09/12/2026, Christian: «In usoint ho le ore di dipendenti e collaboratori … Riesco a capire quante ore di un lavoratore ho usato e posso usare
// per rendicontare? Se si, rendi ben chiaro e visibile la tabella prodotta» e «C'è la tabella riepilogo di tutte le persone, in particolare i dipendenti,
// facilmente fruibile e comprensibile?» → «Nu* per tutto»). Riepilogo operatori: tre riquadri dell'anno nella scheda della persona, caratteri più grandi,
// Avanzo verde/rosso, «(Dipendenti)»/«(scritte a mano)», apertura sull'anno di oggi; in TUTTE LE PERSONE due tabelle per anno (DIPENDENTI, ALTRI OPERATORI).
// Confronto con la ver173 in /uso173/. SOLO DATI INVENTATI.
//   NODE_PATH=/opt/node-tools/node_modules node collaudo/uso-ver174.cjs
const L = require('./uso-a01-lib.cjs');
const { c } = L;
const APP = process.env.USO_APP || 'uso';
const Y = new Date().getFullYear();
const z = () => Array(12).fill(0); const m = o => { const a = z(); Object.keys(o).forEach(k => a[k] = o[k]); return a; };
const orelav = { 'alfa prova': { [Y]: m({ 0: 100, 1: 100 }) }, 'gamma prova': { [Y - 1]: m({ 5: 50 }) } };
const kv = () => ({ 'usoint-orelav': orelav, 'usoint-idx': [{ id: 'pr', title: 'RIEP PROVA', start: Y + '-01-01', end: (Y + 1) + '-12-31' }], 'usoint-p-pr': L.prog('pr', 'RIEP PROVA', Y + '-01-01', (Y + 1) + '-12-31', 2, {
  personnel: [
    L.pers(2, { eurOk: { 0: true, 1: true }, nome: 'ALFA PROVA', voce: 'EDUCATORE', inq: 'DIP', oreT: 500, eur: 20, aOre: [250, 250], md: [m({ 0: 40, 1: 30 }), m({ 0: 10 })] }),
    L.pers(2, { eurOk: { 0: true, 1: true }, nome: 'BETA PROVA', voce: 'ESPERTO', inq: 'COLL', oreT: 100, eur: 20, aOre: [50, 50], md: [m({ 0: 20 }), z()] }),
    L.pers(2, { eurOk: { 0: true, 1: true }, nome: 'GAMMA PROVA', voce: 'REFERENTE', inq: 'DIP', oreT: 100, eur: 20, aOre: [50, 50], md: [m({ 2: 5 }), z()] })] }) });
async function apri(app, chi) { const { ctx } = await L.contesto({ kv: kv() });
  await ctx.addInitScript(v => { try { localStorage.setItem('uso-import-orig', v); } catch (e) {} }, JSON.stringify(orelav));
  const T = await L.pagina(ctx); await T.page.setViewportSize({ width: 1400, height: 1000 });
  await T.page.goto(L.BASE + app + '/index.html'); await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 });
  await T.page.locator('button', { hasText: 'Riepilogo operatori' }).first().click(); await L.aspetta(T, 1200);
  if (chi === '*') await T.page.locator('.uso-pulsp-tutte').first().click(); else await T.page.locator('.uso-pulsp-b button', { hasText: chi }).first().click();
  await L.aspetta(T, 900); return { ctx, T }; }
const tx = T => T.page.evaluate(() => document.body.innerText);
(async () => {
  let { ctx, T } = await apri('uso173', 'ALFA PROVA'); let r = await tx(T);
  c('R00', 'ver173 (confronto): la scheda si apre sull\'ultimo anno, senza riquadri', 'anno ' + (Y + 1) + ', nessun «Avanzo: ore ancora da rendicontare»', (r.match(/Ore lavorate e rendicontate — ALFA PROVA\s*· (\d{4})/) || [])[1], !/Avanzo: ore ancora da rendicontare/.test(r) && new RegExp('· ' + (Y + 1)).test(r)); await ctx.close();
  ({ ctx, T } = await apri(APP, 'ALFA PROVA')); r = await tx(T);
  c('R01', 'La scheda si apre sull\'anno di oggi', String(Y), (r.match(/Ore lavorate e rendicontate — ALFA PROVA\s*· (\d{4})/) || [])[1], new RegExp('ALFA PROVA\\s*· ' + Y).test(r));
  const box = await T.page.evaluate(() => [...document.querySelectorAll('.uso-riass-ore > div')].map(d => d.innerText.replace(/\n/g, ' | ')));
  c('R02', 'Tre riquadri: lavorate 200,00 · rendicontate 70,00 · avanzo 130,00', 'Lavorate 200,00 h (Dipendenti) · 70,00 h · 130,00 h', JSON.stringify(box), box.length === 3 && /200,00 h \| arrivate da Dipendenti/.test(box[0]) && /70,00 h/.test(box[1]) && /130,00 h/.test(box[2]));
  const st = await T.page.evaluate(() => { const b = document.querySelectorAll('.uso-riass-ore > div')[2]; const v = b.children[1]; const td = [...document.querySelectorAll('td')].find(t => t.innerText.trim() === 'GEN'); return { col: getComputedStyle(v).color, fs: td ? getComputedStyle(td).fontSize : null }; });
  c('R03', 'Avanzo verde, celle a 13 px', 'rgb(21, 128, 61) · 13px', JSON.stringify(st), st.col === 'rgb(21, 128, 61)' && st.fs === '13px');
  c('R04', 'Sotto «Lavorate»: «(Dipendenti)»', '(Dipendenti)', /Lavorate\s*\(Dipendenti\)/.test(r), /Lavorate\s*\(Dipendenti\)/.test(r)); await ctx.close();
  ({ ctx, T } = await apri(APP, 'BETA PROVA')); r = await tx(T);
  c('R05', 'Collaboratore: «(scritte a mano)» e invito a scriverle', '(scritte a mano) · «scrivile nella colonna «Lavorate»»', '', /\(scritte a mano\)/.test(r) && /scrivile nella colonna «Lavorate»/.test(r)); await ctx.close();
  ({ ctx, T } = await apri(APP, '*')); r = await tx(T);
  const tabs = await T.page.evaluate(() => [...document.querySelectorAll('table')].map(t => t.innerText));
  const dip = tabs.find(t => /ALFA PROVA/.test(t) && /Quanto è rendicontato/.test(t) && /GAMMA PROVA/.test(t)) || ''; const alt = tabs.find(t => /BETA PROVA/.test(t) && /Quanto è rendicontato/.test(t)) || '';
  c('R06', 'TUTTE LE PERSONE: tabella DIPENDENTI dell\'anno con ALFA 200,00 · 70,00 · 130,00 · 35%', 'riga presente', (dip.match(/ALFA PROVA[^\n]*/) || [''])[0], /👔 DIPENDENTI — \d{4}/.test(r) && /ALFA PROVA\s+200,00\s+70,00\s+130,00\s+35%/.test(dip));
  c('R07', 'Dipendente senza ore nell\'anno: lavorate 0,00 e avanzo −5,00 in rosso', 'GAMMA 0,00 · 5,00 · -5,00 rosso', (dip.match(/GAMMA PROVA[^\n]*/) || [''])[0], /GAMMA PROVA\s+0,00\s+5,00\s+-5,00/.test(dip) && await T.page.evaluate(() => { const td = [...document.querySelectorAll('td')].find(t => t.innerText.trim() === '-5,00'); return !!td && getComputedStyle(td).color === 'rgb(220, 38, 38)'; }));
  c('R08', 'Tabella ALTRI OPERATORI: BETA «da scrivere» · 20,00', 'riga presente', (alt.match(/BETA PROVA[^\n]*/) || [''])[0], /🧾 ALTRI OPERATORI/.test(r) && /BETA PROVA\s+da scrivere\s+20,00/.test(alt) && !/BETA PROVA/.test(dip));
  c('R09', 'Totale dei dipendenti 200,00 · 75,00 · 125,00', 'TOTALE 200,00 75,00 125,00', (dip.match(/TOTALE[^\n]*/) || [''])[0], /TOTALE\s+200,00\s+75,00\s+125,00/.test(dip));
  c('R10', 'La tabella di prima «Tutti gli operatori — ore per anno civile» resta (dalla ver175 senza «Tot. lavorate» e «Differenza»)', 'presente', '', /Tutti gli operatori — ore per anno civile/.test(r) && (/«Tot\. lavorate» vuoto = la persona non è in Dipendenti/.test(r) || (process.env.USO_APP === undefined && !/Tot\. lavorate/.test(r))));
  await T.page.locator('select').filter({ has: T.page.locator('option', { hasText: String(Y + 1) }) }).filter({ hasNot: T.page.locator('option', { hasText: 'TUTTE LE PERSONE' }) }).first().selectOption(String(Y + 1)); await L.aspetta(T, 500); r = await tx(T);
  c('R11', 'Cambiando anno le tabelle seguono', '👔 DIPENDENTI — ' + (Y + 1) + ' · ALFA 0,00 · 10,00', (r.match(/ALFA PROVA[^\n]*/) || [''])[0], new RegExp('DIPENDENTI — ' + (Y + 1)).test(r) && /ALFA PROVA\s+0,00\s+10,00\s+-10,00/.test(r));
  await T.page.locator('td', { hasText: /^ALFA PROVA$/ }).first().click(); await L.aspetta(T, 600); r = await tx(T);
  c('R12', 'Clic sul nome: si apre la scheda mese per mese', '«Ore lavorate e rendicontate — ALFA PROVA»', '', /Ore lavorate e rendicontate — ALFA PROVA/.test(r));
  await T.page.setViewportSize({ width: 390, height: 800 }); await L.aspetta(T, 300); const sw = await T.page.evaluate(() => document.documentElement.scrollWidth);
  c('R13', '390 px: la pagina non scorre di lato', '≤ 392', sw, sw <= 392);
  c('R14', 'Errori di pagina', '0', T.errori.length, T.errori.length === 0); await ctx.close();
  await L.chiudi(); L.fine('uso-ver174');
})();
