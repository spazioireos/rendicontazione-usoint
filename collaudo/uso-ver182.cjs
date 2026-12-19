// uso-ver182 (17/12/2026). Due richieste di Christian:
// 1) «Su usoint Salva si riaccende dopo che ho salvato (non resta cioè grigiolino)»: il 💾 Salva della scheda del lavoro resta grigiolino («✓ Salvato»)
//    finché non si cambia qualcosa; all'apertura è grigiolino, rosso solo se l'elenco della Home non è allineato al lavoro. Stessa regola per
//    «💾 Salva simulazione», «💾 Salva ore lavorate» (tabella) e Tariffario (entrare e uscire da una casella senza cambiare non lo riaccende).
// 2) «… l'importo orario contrattuale della persona … se modificato deve ritrovarsi così anche nell'anno successivo (grigiolino), ferma restando
//    sempre la mia possibilità di cambiarlo nuovamente»: gli anni dopo, non impostati da lui, prendono il costo (eurA, eurOk, eurAuto).
// Confronto con la ver181 in /uso181/ (localizza.py su `git show <commit ver181>:index.html`). Banco comune 8340. SOLO DATI INVENTATI.
//   USO_PNG=<cartella-png> NODE_PATH=/opt/node-tools/node_modules PORTA=8340 node collaudo/uso-ver182.cjs
const L = require('./uso-a01-lib.cjs'); const { c } = L;
const K = require('./interconnessioni/ic-01-comune.cjs');
const M = require('./audit-formule/motore.cjs');
const path = require('path'); const fs = require('fs');
const PNG = process.env.USO_PNG || ''; if (PNG) fs.mkdirSync(PNG, { recursive: true });
const md3 = () => [0, 1, 2].map(() => { const a = Array(12).fill(0); a[0] = 10; return a; });
function kv(o) {
  o = o || {};
  const p = L.pers(3, Object.assign({ nome: 'ALFA PROVA', voce: 'EDUCATORE', oreT: 300, eur: 23, aOre: [100, 100, 100], md: md3() }, o.p || {}));
  return { 'usoint-idx': [{ id: 'p3', title: o.titoloIdx || 'TRE ANNI', start: '2026-01-01', end: '2028-12-31' }],
    'usoint-p-p3': L.prog('p3', 'TRE ANNI', '2026-01-01', '2028-12-31', 3, { personnel: [p] }) };
}
async function apri(app, o, w) {
  const { ctx } = await L.contesto({ kv: kv(o), dsf: PNG ? 2 : 1 }); const T = await L.pagina(ctx);
  await T.page.setViewportSize({ width: w || 1500, height: 950 });
  await T.page.goto(L.BASE + app + '/index.html'); await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 });
  await T.page.evaluate(() => { const el = [...document.querySelectorAll('div')].filter(d => getComputedStyle(d).cursor === 'pointer' && /TRE ANNI|VECCHIO TITOLO/.test(d.innerText)); el[el.length - 1].click(); });
  await T.page.waitForFunction(() => /BUDGET\/PREVENTIVO/.test(document.body.innerText), null, { timeout: 15000 }); await L.aspetta(T, 400);
  return { ctx, T };
}
const anno = async (T, y) => { await T.page.locator('.uso-topbar button', { hasText: new RegExp('^' + y + '$') }).first().click(); await L.aspetta(T, 500); };
const salvaInfo = T => T.page.evaluate(() => { const b = [...document.querySelectorAll('.uso-topbar button')].find(x => /Salva/.test(x.innerText)); if (!b) return null; const s = getComputedStyle(b); return { txt: b.innerText.trim(), dis: b.disabled, bg: s.backgroundColor }; });
const grigio = s => s && s.dis && s.txt === '✓ Salvato' && s.bg === 'rgb(229, 231, 235)';
const rosso = s => s && !s.dis && s.txt === '💾 Salva' && s.bg === 'rgb(225, 6, 0)';
const ds = s => s ? s.txt + ' · ' + (s.dis ? 'disabilitato' : 'attivo') + ' · ' + s.bg : 'non trovato';
const salva = async T => { await T.page.locator('.uso-topbar button', { hasText: '💾 Salva' }).click(); await L.aspetta(T, 300); };
const riga = async T => JSON.parse(await L.ls(T, 'usoint-p-p3')).personnel[0];
const ea = p => (p.eurA || []).slice(0, 3).join('/');
const ks = o => Object.keys(o || {}).filter(k => o[k]).sort().join(',') || '—';
const cellaGrigia = T => T.page.locator('span[title*="oppio clic per cambiarlo"]').first();
const titolo = T => T.page.evaluate(() => { const s = document.querySelector('span[title*="oppio clic per cambiarlo"]'); return s ? s.title + ' | ' + s.innerText : ''; });
async function cambiaDal(T, costo, mese, conf) {
  T.risposte.push({ re: /Nuovo costo orario di/, text: costo }); T.risposte.push({ re: /Da quale mese del/, text: mese });
  if (conf) T.risposte.push({ re: /Sostituisce:|ci sono già questi cambi/ });
  await cellaGrigia(T).dblclick(); await L.aspetta(T, 400);
}
const costoAnno = (p, y) => { const cy = M.calcCY('2026-01-01', '2028-12-31'); return Math.round(M.cP(p, cy, false, null).yrs[y].iE * 100) / 100; };
const shot = async (T, nome) => { if (PNG) await T.page.screenshot({ path: path.join(PNG, nome), fullPage: false }); };
(async () => {
  // ---------- ver181 (confronto) ----------
  { const { ctx, T } = await apri('uso181'); await anno(T, 2026);
    const s0 = await salvaInfo(T);
    T.risposte.push({ re: /Costo orario di «ALFA PROVA/, text: '24' }); await T.page.locator('td.uso-costo-conf button', { hasText: /(✎|✏️) Cambia/ }).first().click(); await L.aspetta(T, 300);
    await salva(T); await L.aspetta(T, 3000); const s1 = await salvaInfo(T); const p = await riga(T);
    c('S00', 'ver181 (confronto): Salva rosso all\'apertura e di nuovo rosso 3 s dopo il salvataggio; 24 nel 2026 non passa al 2027 (eurA 24/0/0)', 'rosso · rosso · 24/0/0',
      ds(s0) + ' → ' + ds(s1) + ' · ' + ea(p), rosso(s0) && rosso(s1) && ea(p) === '24/0/0');
    await ctx.close(); }
  // ---------- ver182, punto 1 + punto 2 ----------
  const { ctx, T } = await apri('uso');
  const tx = await L.testo(T);
  c('S01', 'Targhetta (letta dal file)', L.TARGA, (tx.match(/ver1\d\d · \d\d[a-z]{3}\d\d/) || [''])[0], tx.indexOf(L.TARGA) >= 0);
  let s = await salvaInfo(T);
  c('S02', 'Apertura (elenco allineato): «✓ Salvato» grigiolino e disabilitato', 'grigio', ds(s), grigio(s));
  await anno(T, 2026);
  const ore = T.page.locator('td input[type=text]').first(); await ore.click(); await ore.press('Tab'); await L.aspetta(T, 300);
  s = await salvaInfo(T);
  c('S03', 'Entrare e uscire da una casella senza scrivere: resta grigiolino', 'grigio', ds(s), grigio(s));
  T.risposte.push({ re: /Costo orario di «ALFA PROVA/, text: '24' }); await T.page.locator('td.uso-costo-conf button', { hasText: /(✎|✏️) Cambia/ }).first().click(); await L.aspetta(T, 300);
  s = await salvaInfo(T);
  c('S04', 'Dopo una modifica («✎ Cambia» 2026 a 24): «💾 Salva» rosso', 'rosso', ds(s), rosso(s));
  await salva(T); const sA = await salvaInfo(T); await L.aspetta(T, 3000); const sB = await salvaInfo(T);
  c('S05', 'Dopo il salvataggio grigiolino, e ancora grigiolino dopo 3 s', 'grigio · grigio', ds(sA) + ' → ' + ds(sB), grigio(sA) && grigio(sB));
  let p = await riga(T);
  c('S06', '«✎ Cambia» 2026 a 24 (budget 23): 2027 e 2028 prendono 24, confermati e automatici', 'eurA 24/24/24 · eurOk 0,1,2 · eurAuto 1,2', 'eurA ' + ea(p) + ' · eurOk ' + ks(p.eurOk) + ' · eurAuto ' + ks(p.eurAuto),
    ea(p) === '24/24/24' && ks(p.eurOk) === '0,1,2' && ks(p.eurAuto) === '1,2');
  const cl = JSON.parse(await L.cloud(T, 'usoint-p-p3') || '{"personnel":[{}]}').personnel[0];
  c('S07', 'Anche nel cloud (finta Firebase)', '24/24/24', ea(cl), ea(cl) === '24/24/24');
  await anno(T, 2027); await shot(T, 'uso182-mesi-2027-costo-portato.png');
  const t27 = await titolo(T); const conf27 = await T.page.locator('td.uso-costo-conf').count();
  c('S08', 'Vista MESI 2027: casella grigiolina a 24, «Costo portato dal 2026: doppio clic per cambiarlo.», niente ✔/✎', '24 · portato dal 2026 · 0 da confermare', t27 + ' · ' + conf27,
    /^Costo portato dal 2026: doppio clic per cambiarlo\./.test(t27) && /24/.test(t27.split('|')[1] || '') && conf27 === 0);
  c('S09', 'I conti del 2027 usano 24 (motore sui dati salvati: 10 h a GEN)', '240', String(costoAnno(p, 1)), costoAnno(p, 1) === 240);
  s = await salvaInfo(T);
  c('S10', 'Cambiare anno non riaccende il Salva', 'grigio', ds(s), grigio(s));
  // cambio successivo del 2026 a 25: gli anni automatici seguono
  await anno(T, 2026); await cambiaDal(T, '25', '1', true); await salva(T); p = await riga(T);
  c('S11', 'Doppio clic sul 2026: 25 da gennaio → 2027 e 2028 automatici seguono 25', '25/25/25 · eurAuto 1,2', ea(p) + ' · eurAuto ' + ks(p.eurAuto), ea(p) === '25/25/25' && ks(p.eurAuto) === '1,2');
  // Christian cambia il 2027 (automatico) a 26
  await anno(T, 2027); await cambiaDal(T, '26', '1', true); await salva(T); p = await riga(T);
  c('S12', 'Doppio clic sul 2027 (automatico) a 26: il 2027 non è più automatico, il 2028 segue 26, il 2026 resta 25', '25/26/26 · eurAuto 2 · eurOk 0,1,2', ea(p) + ' · eurAuto ' + ks(p.eurAuto) + ' · eurOk ' + ks(p.eurOk),
    ea(p) === '25/26/26' && ks(p.eurAuto) === '2' && ks(p.eurOk) === '0,1,2');
  await anno(T, 2028); const t28 = await titolo(T);
  c('S13', 'Vista MESI 2028: «Costo portato dal 2027»', 'portato dal 2027', t28, /^Costo portato dal 2027:/.test(t28));
  // il 2026 cambia ancora: il 2027 (impostato da lui) e il 2028 (che segue il 2027) non si toccano
  await anno(T, 2026); T.risposte.push({ re: /Anche quest/, dismiss: true })/* ver183: la domanda «Li porto a …?» → Annulla = comportamento della ver182 */; await cambiaDal(T, '27', '1', true); await salva(T); p = await riga(T);
  c('S14', '2026 a 27: il 2027 impostato da lui resta 26 e il 2028 resta 26', '27/26/26 · eurAuto 2', ea(p) + ' · eurAuto ' + ks(p.eurAuto), ea(p) === '27/26/26' && ks(p.eurAuto) === '2');
  c('S15', 'Nessun errore di pagina', '0', L.err(T).length + ' ' + L.err(T).join(' | ').slice(0, 200), L.err(T).length === 0);
  await ctx.close();
  // ---------- conferma uguale al budget, poi «dal LUG 2026 € 27» ----------
  { const { ctx: c2, T: T2 } = await apri('uso'); await anno(T2, 2026);
    await T2.page.locator('td.uso-costo-conf button', { hasText: /(✔|✅) Conferma/ }).first().click(); await L.aspetta(T2, 300); await salva(T2); let q = await riga(T2);
    c('S16', '«✔ Conferma» del 2026 uguale al budget (23), senza anni automatici: niente cambia negli anni dopo', '23/0/0 · eurOk 0 · eurAuto —', ea(q) + ' · eurOk ' + ks(q.eurOk) + ' · eurAuto ' + ks(q.eurAuto),
      ea(q) === '23/0/0' && ks(q.eurOk) === '0' && ks(q.eurAuto) === '—');
    T2.risposte.push({ re: /Nuovo costo orario di/, text: '27' }); T2.risposte.push({ re: /Da quale mese del/, text: '7' });
    await T2.page.locator('button', { hasText: /(⇢|➡️) dal mese…/ }).first().click(); await L.aspetta(T2, 400); await salva(T2); q = await riga(T2);
    const dal = (q.eurDal || []).map(x => x.yi + ':' + x.m + ':' + x.eur).join(',');
    c('S17', '«dal LUG 2026 € 27»: 2027 e 2028 automatici a 27; il 2026 resta 23 fino a giugno', '23/27/27 · eurAuto 1,2 · dal 0:6:27 · GEN 2026 = 230', ea(q) + ' · eurAuto ' + ks(q.eurAuto) + ' · dal ' + dal + ' · GEN 2026 = ' + costoAnno(q, 0),
      ea(q) === '23/27/27' && ks(q.eurAuto) === '1,2' && dal === '0:6:27' && costoAnno(q, 0) === 230);
    c('S18', 'Nessun errore di pagina', '0', L.err(T2).length, L.err(T2).length === 0); await c2.close(); }
  // ---------- un anno impostato da lui non si tocca ----------
  { const { ctx: c3, T: T3 } = await apri('uso', { p: { eurA: [0, 30, 0], eurOk: { 1: true } } }); await anno(T3, 2026);
    T3.risposte.push({ re: /Anche quest/, dismiss: true })/* ver183: Annulla */; T3.risposte.push({ re: /Costo orario di «ALFA PROVA/, text: '24' }); await T3.page.locator('td.uso-costo-conf button', { hasText: /(✎|✏️) Cambia/ }).first().click(); await L.aspetta(T3, 300);
    await salva(T3); const q = await riga(T3);
    c('S19', 'Con il 2027 impostato da lui a 30: 2026 a 24 non tocca né il 2027 né il 2028', '24/30/0 · eurAuto —', ea(q) + ' · eurAuto ' + ks(q.eurAuto), ea(q) === '24/30/0' && ks(q.eurAuto) === '—');
    await c3.close(); }
  // ---------- elenco della Home non allineato ----------
  { const { ctx: c4, T: T4 } = await apri('uso', { titoloIdx: 'VECCHIO TITOLO' }); const a = await salvaInfo(T4);
    await salva(T4); const b = await salvaInfo(T4); const ix = JSON.parse(await L.ls(T4, 'usoint-idx'))[0].title;
    c('S20', 'Elenco non allineato (titolo diverso): rosso all\'apertura; salvando l\'elenco si riallinea e torna grigiolino', 'rosso → grigio · TRE ANNI', ds(a) + ' → ' + ds(b) + ' · ' + ix, rosso(a) && grigio(b) && ix === 'TRE ANNI');
    await c4.close(); }
  // ---------- 390 px ----------
  { const { ctx: c5, T: T5 } = await apri('uso181', null, 390); await anno(T5, 2027); const w0 = await T5.page.evaluate(() => document.documentElement.scrollWidth); await c5.close();
    const { ctx: c6, T: T6 } = await apri('uso', { p: { eurA: [24, 24, 24], eurOk: { 0: true, 1: true, 2: true }, eurAuto: { 1: true, 2: true } } }, 390); await anno(T6, 2027);
    const w = await T6.page.evaluate(() => document.documentElement.scrollWidth); const t = await titolo(T6); await shot(T6, 'uso182-mesi-2027-390.png');
    c('S21', '390 px: vista MESI 2027 col costo portato, nessuno scorrimento laterale in più della ver181', 'larghezza ≤ ver181 (' + w0 + ')', w + ' · ' + t.split('|')[0], w <= w0 && /Costo portato dal 2026/.test(t));
    c('S22', '390 px: nessun errore di pagina', '0', L.err(T6).length, L.err(T6).length === 0); await c6.close(); }
  // ---------- Riepilogo operatori (simulazione e ore lavorate) e Tariffario ----------
  const browser = await K.chromium.launch();
  const doc = { dipendenti: [K.dipendente('d1', 'ROSSI MARIO', {})], dati: { '2026-03': { d1: { giorni: { '2': 4, '3': 5 } } } }, anni: [2026], version: 4 };
  const md = [Array(12).fill(0)]; md[0][0] = 10;
  const prj = L.prog('p1', 'PROGETTO PROVA', '2026-01-01', '2026-12-31', 1, { personnel: [L.pers(1, { nome: 'ROSSI MARIO', voce: 'EDUCATORE', oreT: 120, eur: 22.5, aOre: [120], md, eurOk: { 0: true } }),
    L.pers(1, { nome: 'BIANCHI LUCA', voce: 'EDUCATORE', oreT: 120, eur: 22.5, aOre: [120], md: md.map(a => a.slice()), eurOk: { 0: true } })] });
  const seme = id => ({ id, [K.FO]: { reset: true, users: [{ email: K.ADMIN, password: K.PWD, uid: K.ADMIN_UID }], docs: Object.assign({}, K.utenteFO(K.ADMIN_UID, K.ADMIN, 'AMMINISTRAZIONE', 'PROVA', 'admin'), { ['report-ore-mensile/' + K.ADMIN_UID]: doc }) },
    [K.USO]: { reset: true, users: [{ email: 'uso@prova.it', password: K.PWD, uid: 'USO0001' }], docs: Object.assign({}, K.kvUso('USO0001', 'usoint-idx', [{ id: 'p1', title: 'PROGETTO PROVA', start: '2026-01-01', end: '2026-12-31' }]), K.kvUso('USO0001', 'usoint-p-p1', prj)) } });
  const SIMB = 'div[style*="221, 214, 254"]';
  const bInfo = (p, re, dentroSim) => p.evaluate(([src, ds, SIMB]) => { const re = new RegExp(src); const b = [...document.querySelectorAll('button')].filter(x => x.offsetParent !== null && re.test(x.innerText.trim()) && (ds === null || !!x.closest(SIMB) === ds)).pop(); if (!b) return null; const s = getComputedStyle(b); return { txt: b.innerText.trim(), dis: b.disabled, bg: s.backgroundColor }; }, [re.source, dentroSim === undefined ? null : dentroSim, SIMB]);
  const gr = s => s && s.dis && s.txt === '✓ Salvato' && s.bg === 'rgb(229, 231, 235)';
  const ro = s => s && !s.dis && /^💾/.test(s.txt) && s.bg === 'rgb(225, 6, 0)';
  async function giro(app) {
    const ctx = await K.contesto(browser, { seed: seme('u182' + app + Math.random()) }); const uso = await K.pagina(ctx); await uso.setViewportSize({ width: 1280, height: 900 });
    await uso.goto(K.URL + app + '/'); await uso.waitForSelector('input[type=email], button', { timeout: 40000 });
    if (await uso.$('input[type=password]')) { await uso.fill('input[type=email]', 'uso@prova.it'); await uso.fill('input[type=password]', K.PWD); await uso.press('input[type=password]', 'Enter'); }
    await K.aspettaTesto(uso, /I tuoi Progetti/, 30000); await K.attesa(500); return { ctx, uso }; }
  async function lavGiro(app) {
    const { ctx, uso } = await giro(app); await K.usoRiepilogo(uso); await uso.locator('button:visible', { hasText: /^ROSSI MARIO$/ }).first().click(); await K.attesa(700);
    await uso.locator('button:visible', { hasText: /^💾 Salva ore lavorate$/ }).last().click(); await K.attesa(600);   // salva l'import
    await uso.locator('select').filter({ hasText: 'BIANCHI LUCA' }).first().selectOption({ label: 'BIANCHI LUCA' }); await K.attesa(600);   // non è in Dipendenti: «Lavorate» scrivibili
    const lav = uso.locator('input[style*="width: 54px"]').nth(5); await lav.click(); await lav.press('Tab'); await K.attesa(400);
    const a = await bInfo(uso, /^(✓ Salvato|💾 Salva ore lavorate)$/, false); return { ctx, uso, a }; }
  { const { ctx, a } = await lavGiro('uso181');
    c('R00', 'ver181 (confronto): entrare e uscire da una casella «Lavorate» senza scrivere riaccende «💾 Salva ore lavorate»', 'rosso', ds(a), ro(a)); await ctx.close(); }
  { const { ctx, uso, a } = await lavGiro('uso');
    c('R01', 'Ore lavorate: entrare e uscire senza scrivere lascia «✓ Salvato» grigiolino', 'grigio', ds(a), gr(a));
    const lav = uso.locator('input[style*="width: 54px"]').nth(5); await lav.click(); await lav.fill('7'); await lav.press('Tab'); await K.attesa(400);
    const b = await bInfo(uso, /^(✓ Salvato|💾 Salva ore lavorate)$/, false);
    await uso.locator('button:visible', { hasText: /^💾 Salva ore lavorate$/ }).last().click(); await K.attesa(500); const d0 = await bInfo(uso, /^(✓ Salvato|💾 Salva ore lavorate)$/, false); await K.attesa(3000);
    const d = await bInfo(uso, /^(✓ Salvato|💾 Salva ore lavorate)$/, false);
    c('R02', 'Ore lavorate: rosso dopo una modifica, grigiolino dopo il salvataggio e ancora dopo 3 s', 'rosso → grigio → grigio', ds(b) + ' → ' + ds(d0) + ' → ' + ds(d), ro(b) && gr(d0) && gr(d));
    // simulazione
    const s0 = await bInfo(uso, /^(✓ Salvato|💾 Salva simulazione)$/, true);
    const sim = uso.locator('input[style*="width: 38px"]'); await sim.nth(1).click(); await sim.nth(1).fill('5'); await sim.nth(1).press('Tab'); await K.attesa(400);
    const s1 = await bInfo(uso, /^(✓ Salvato|💾 Salva simulazione)$/, true);
    await uso.locator('button:visible', { hasText: /^💾 Salva simulazione$/ }).first().click(); await K.attesa(500); await K.attesa(3000);
    const s2 = await bInfo(uso, /^(✓ Salvato|💾 Salva simulazione)$/, true);
    await sim.nth(2).click(); await sim.nth(2).press('Tab'); await K.attesa(300); const s3 = await bInfo(uso, /^(✓ Salvato|💾 Salva simulazione)$/, true);
    c('R03', 'Simulazione: grigiolino all\'inizio, rosso dopo un\'ora simulata, grigiolino 3 s dopo il salvataggio e dopo un ingresso senza scrivere', 'grigio → rosso → grigio → grigio',
      [s0, s1, s2, s3].map(ds).join(' → '), gr(s0) && ro(s1) && gr(s2) && gr(s3));
    c('R04', 'Riepilogo: nessun errore di pagina', '0', String(uso.__errori.length) + ' ' + uso.__errori.join(' | ').slice(0, 200), uso.__errori.length === 0); await ctx.close(); }
  async function tarGiro(app) {
    const { ctx, uso } = await giro(app); await uso.locator('button', { hasText: 'Tariffario costi orari' }).first().click(); await K.attesa(600);
    const a = await bInfo(uso, /^(✓ Salvato|💾 Salva)$/); const t = uso.locator('input[style*="width: 82px"]').first(); await t.click(); await t.press('Tab'); await K.attesa(300);
    const b = await bInfo(uso, /^(✓ Salvato|💾 Salva)$/); return { ctx, uso, a, b }; }
  { const { ctx, a, b } = await tarGiro('uso181');
    c('R05', 'ver181 (confronto): Tariffario, entrare e uscire da una casella vuota riaccende il 💾', 'grigio → rosso', ds(a) + ' → ' + ds(b), gr(a) && ro(b)); await ctx.close(); }
  { const { ctx, uso, a, b } = await tarGiro('uso');
    const t = uso.locator('input[style*="width: 82px"]').first(); uso.__risposte.push({ re: /Da quale mese/, val: '1' }); await t.click(); await t.fill('21'); await t.press('Tab'); await K.attesa(400);
    const r = await bInfo(uso, /^(✓ Salvato|💾 Salva)$/);
    await uso.locator('button:visible', { hasText: /^💾 Salva$/ }).first().click(); await K.attesa(3300); const g = await bInfo(uso, /^(✓ Salvato|💾 Salva)$/);
    c('R06', 'Tariffario: grigiolino, ancora grigiolino dopo una casella vuota lasciata vuota, rosso dopo un costo, grigiolino 3 s dopo il salvataggio', 'grigio → grigio → rosso → grigio',
      [a, b, r, g].map(ds).join(' → '), gr(a) && gr(b) && ro(r) && gr(g));
    c('R07', 'Tariffario: nessun errore di pagina', '0', String(uso.__errori.length), uso.__errori.length === 0); await ctx.close(); }
  await browser.close();
  L.fine('uso-ver182'); await L.chiudi();
})().catch(e => { console.error(e); process.exit(1); });
