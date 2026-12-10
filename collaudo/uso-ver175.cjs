// uso-ver175 (09/12/2026, Christian: «Togli le due colonne e riprendi il collaudo»). Riepilogo operatori → TUTTE LE PERSONE: nella tabella di prima
// «Tutti gli operatori — ore per anno civile» via «Tot. lavorate» e «Differenza» (sommavano anni diversi) e la riga che le spiegava.
// Restano Operatore, gli anni e «Tot. rendic.». Le due tabelle per anno della ver174 non cambiano. Confronto con la ver174 in /uso174/. SOLO DATI INVENTATI.
//   NODE_PATH=/opt/node-tools/node_modules PORTA=8340 node collaudo/uso-ver175.cjs
const L = require('./uso-a01-lib.cjs');
const { c } = L;
const Y = new Date().getFullYear();
const z = () => Array(12).fill(0); const m = o => { const a = z(); Object.keys(o).forEach(k => a[k] = o[k]); return a; };
const orelav = { 'alfa prova': { [Y]: m({ 0: 100, 1: 100 }) }, 'gamma prova': { [Y - 1]: m({ 5: 50 }) } };
const kv = () => ({ 'usoint-orelav': orelav, 'usoint-idx': [{ id: 'pr', title: 'RIEP PROVA', start: Y + '-01-01', end: (Y + 1) + '-12-31' }], 'usoint-p-pr': L.prog('pr', 'RIEP PROVA', Y + '-01-01', (Y + 1) + '-12-31', 2, {
  personnel: [
    L.pers(2, { eurOk: { 0: true, 1: true }, nome: 'ALFA PROVA', voce: 'EDUCATORE', inq: 'DIP', oreT: 500, eur: 20, aOre: [250, 250], md: [m({ 0: 40, 1: 30 }), m({ 0: 10 })] }),
    L.pers(2, { eurOk: { 0: true, 1: true }, nome: 'BETA PROVA', voce: 'ESPERTO', inq: 'COLL', oreT: 100, eur: 20, aOre: [50, 50], md: [m({ 0: 20 }), z()] }),
    L.pers(2, { eurOk: { 0: true, 1: true }, nome: 'GAMMA PROVA', voce: 'REFERENTE', inq: 'DIP', oreT: 100, eur: 20, aOre: [50, 50], md: [m({ 2: 5 }), z()] })] }) });
async function apri(app, w) { const { ctx } = await L.contesto({ kv: kv() });
  await ctx.addInitScript(v => { try { localStorage.setItem('uso-import-orig', v); } catch (e) {} }, JSON.stringify(orelav));
  const T = await L.pagina(ctx); await T.page.setViewportSize({ width: w || 1400, height: 1000 });
  await T.page.goto(L.BASE + app + '/index.html'); await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 });
  await T.page.locator('button', { hasText: 'Riepilogo operatori' }).first().click(); await L.aspetta(T, 1200);
  await T.page.locator('.uso-pulsp-tutte').first().click(); await L.aspetta(T, 900); return { ctx, T }; }
const vecchia = T => T.page.evaluate(() => { const t = [...document.querySelectorAll('table')].find(x => /Tot\. rendic\./.test(x.innerText)); if (!t) return null;
  return { th: [...t.querySelectorAll('thead th')].map(h => h.innerText.trim()), righe: [...t.querySelectorAll('tbody tr')].map(r => [...r.children].map(d => d.innerText.trim()).join('|')) }; });
(async () => {
  let { ctx, T } = await apri('uso174'); const v4 = await vecchia(T); const r4 = await T.page.evaluate(() => document.body.innerText); await ctx.close();
  c('X00', 'ver174 (confronto): la tabella di prima ha «Tot. lavorate» e «Differenza»', 'presenti', JSON.stringify(v4 && v4.th), !!v4 && v4.th.includes('Tot. lavorate') && v4.th.includes('Differenza'));
  ({ ctx, T } = await apri('uso')); const v5 = await vecchia(T); const r5 = await T.page.evaluate(() => document.body.innerText);
  const VERF = (require('fs').readFileSync(__dirname + '/../index.html', 'utf8').match(/const VER="(ver\d+)"/) || [])[1]; /* la versione si legge dal file (attesa aggiornata, non aggirata) */
  c('X01', 'Targhetta della versione di oggi', VERF, (r5.match(/ver\d+/) || [''])[0], !!VERF && r5.indexOf(VERF) >= 0);
  c('X02', 'Intestazione: Operatore, gli anni, «Tot. rendic.» (niente «Tot. lavorate» e «Differenza»)', 'Operatore|' + Y + '|' + (Y + 1) + '|Tot. rendic.', v5 && v5.th.join('|'), !!v5 && v5.th.join('|') === ['Operatore', String(Y), String(Y + 1), 'Tot. rendic.'].join('|'));
  c('X03', 'Ogni riga ha 4 celle; ALFA ' + Y + ' 70,00 · ' + (Y + 1) + ' 10,00 · totale 80,00', 'ALFA PROVA|70,00|10,00|80,00', v5 && v5.righe.find(x => /ALFA/.test(x)), !!v5 && v5.righe.every(x => x.split('|').length === 4) && v5.righe.includes('ALFA PROVA|70,00|10,00|80,00'));
  const pref = s => s.split('|').slice(0, 4).join('|');
  c('X04', 'Le colonne rimaste dicono gli stessi numeri della ver174', 'uguali', JSON.stringify(v5 && v5.righe), !!v4 && !!v5 && v4.righe.length === v5.righe.length && v4.righe.every((x, i) => pref(x) === v5.righe[i]));
  c('X05', 'Tolta la riga che spiegava «Differenza» e «Tot. lavorate»', 'assente', '', !/Differenza = lavorate/.test(r5) && !/«Tot\. lavorate» vuoto/.test(r5) && /Differenza = lavorate/.test(r4));
  const tabs = await T.page.evaluate(() => [...document.querySelectorAll('table')].map(t => t.innerText));
  const dip = tabs.find(t => /ALFA PROVA/.test(t) && /Quanto è rendicontato/.test(t) && /GAMMA PROVA/.test(t)) || '';
  c('X06', 'Le tabelle per anno della ver174 restano (DIPENDENTI con Lavorate e Avanzo)', 'ALFA 200,00 · 70,00 · 130,00', (dip.match(/ALFA PROVA[^\n]*/) || [''])[0], /👔 DIPENDENTI/.test(r5) && /🧾 ALTRI OPERATORI/.test(r5) && /ALFA PROVA\s+200,00\s+70,00\s+130,00/.test(dip));
  await T.page.locator('td', { hasText: 'BETA PROVA' }).last().click(); await L.aspetta(T, 700);
  c('X07', 'Clic sul nome nella tabella di prima: si apre la scheda', '«Ore lavorate e rendicontate — BETA PROVA»', '', /Ore lavorate e rendicontate — BETA PROVA/.test(await T.page.evaluate(() => document.body.innerText)));
  c('X08', 'Errori di pagina', '0', T.errori.length, T.errori.length === 0); await ctx.close();
  ({ ctx, T } = await apri('uso', 390)); const sw = await T.page.evaluate(() => document.documentElement.scrollWidth);
  c('X09', '390 px: la pagina non scorre di lato', '≤ 392', sw, sw <= 392); await ctx.close();
  await L.chiudi(); L.fine('uso-ver175');
})().catch(async e => { console.error(e); process.exit(1); });
