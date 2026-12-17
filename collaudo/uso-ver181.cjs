// uso-ver181 (17/12/2026, Christian: «fai subito i Salva spostati in alto a destra del loro riquadro (usa il rosso acceso come colore pulsante) e «Annulla»
// lascialo in fondo con pulsante morello e scritta gialla. Se non utilizzabili siano grigiolini»). Home (modifica del lavoro: «✓ Salva» in alto a destra
// della scheda, «Annulla» in fondo, morello con la scritta gialla), Riepilogo operatori («💾 Salva ore lavorate» in alto a destra del riquadro dell'import
// e della tabella, «💾 Salva simulazione» in alto a destra del simulatore), Tariffario e scheda del lavoro (già in alto a destra dalla ver179).
// Confronto con la ver180 in /uso180/ (localizza.py su `git show <commit ver180>:index.html`). Banco comune 8340 con finta Firebase. SOLO DATI INVENTATI.
//   USO_PNG=<cartella-png> NODE_PATH=/opt/node-tools/node_modules node collaudo/uso-ver181.cjs
const K = require('./interconnessioni/ic-01-comune.cjs');
const { FO, USO, ADMIN, PWD, ADMIN_UID, chk, URL } = K; const path = require('path'); const fs = require('fs');
const PNG = process.env.USO_PNG || ''; if (PNG) fs.mkdirSync(PNG, { recursive: true });
const L = require('./uso-a01-lib.cjs');
const doc = { dipendenti: [K.dipendente('d1', 'ROSSI MARIO', {})], dati: { '2026-03': { d1: { giorni: { '2': 4, '3': 5 } } } }, anni: [2026], version: 4 };
const md = [Array(12).fill(0)]; md[0][0] = 10; md[0][1] = 12;
const prj = L.prog('p1', 'PROGETTO PROVA', '2026-01-01', '2026-12-31', 1, { personnel: [L.pers(1, { nome: 'ROSSI MARIO', voce: 'EDUCATORE', oreT: 120, eur: 22.5, aOre: [120], md, eurOk: { 0: true } })] });
const IDX = [{ id: 'p1', title: 'PROGETTO PROVA', start: '2026-01-01', end: '2026-12-31' }];
const seme = (id) => ({ id,
  [FO]: { reset: true, users: [{ email: ADMIN, password: PWD, uid: ADMIN_UID }], docs: Object.assign({}, K.utenteFO(ADMIN_UID, ADMIN, 'AMMINISTRAZIONE', 'PROVA', 'admin'), { ['report-ore-mensile/' + ADMIN_UID]: doc }) },
  [USO]: { reset: true, users: [{ email: 'uso@prova.it', password: PWD, uid: 'USO0001' }], docs: Object.assign({}, K.kvUso('USO0001', 'usoint-idx', IDX), K.kvUso('USO0001', 'usoint-p-p1', prj)) } });
// stile e posizione di un pulsante visibile (testo che combacia) rispetto al suo riquadro (l'antenato scelto con `sel`, o il genitore)
const info = (p, re, sel) => p.evaluate(([src, sel]) => { const re = new RegExp(src); const cand = [...document.querySelectorAll('button')].filter(x => x.offsetParent !== null && re.test(x.innerText.trim())); const b = (sel && sel !== 'CARD' ? cand.find(x => x.closest(sel)) : null) || cand[0]; if (!b) return null;
  const s = getComputedStyle(b), r = b.getBoundingClientRect(); let box = sel === 'CARD' ? (function () { let e = b.parentElement; while (e && !([...e.querySelectorAll('button')].some(x => /Duplica/.test(x.innerText)) && /PROGETTO PROVA/.test(e.innerText))) e = e.parentElement; return e; })() : sel ? b.closest(sel) : b.parentElement; const q = box ? box.getBoundingClientRect() : null;
  const altri = [...document.querySelectorAll('button,input,select')].filter(x => x !== b && x.offsetParent !== null).map(x => x.getBoundingClientRect()).filter(o => o.width > 0 && o.height > 0);
  const sovr = altri.filter(o => o.left < r.right - 1 && o.right > r.left + 1 && o.top < r.bottom - 1 && o.bottom > r.top + 1).length;
  return { txt: b.innerText.trim(), bg: s.backgroundColor, col: s.color, bord: s.borderTopWidth + ' ' + s.borderTopStyle + ' ' + s.borderTopColor, fw: s.fontWeight, fs: s.fontSize, h: Math.round(r.height), dis: b.disabled,
    dentro: r.left >= 0 && r.right <= innerWidth + 0.5, top: r.top, bottom: r.bottom, left: r.left, right: r.right, sovr,
    box: q ? { top: q.top, bottom: q.bottom, left: q.left, right: q.right } : null }; }, [re.source, sel || '']);
const rosso = s => s && s.bg === 'rgb(225, 6, 0)' && s.col === 'rgb(255, 230, 0)' && s.bord === '2px solid rgb(127, 0, 0)' && s.fw === '900' && !s.dis;
const pieno = s => rosso(s) && s.fs === '15px' && s.h >= 40;
const grigio = s => s && s.bg === 'rgb(229, 231, 235)' && s.col === 'rgb(156, 163, 175)' && /rgb\(203, 213, 225\)/.test(s.bord) && s.dis;
const morello = s => s && s.bg === 'rgb(91, 42, 107)' && s.col === 'rgb(255, 230, 0)' && s.bord === '2px solid rgb(59, 24, 70)' && s.fw === '800' && /^1[45]px$/.test(s.fs) && s.h >= 36 && !s.dis;
// «in alto a destra del riquadro»: il bordo destro del pulsante sta a ≤ 14px dal bordo destro del riquadro e la sua cima a ≤ 14px dalla cima del riquadro
const altoDx = (s, tol) => s && s.box && (s.box.right - s.right) <= (tol || 14) && (s.top - s.box.top) <= (tol || 14) && s.sovr === 0;
const pos = s => s && s.box ? 'dx ' + Math.round(s.box.right - s.right) + 'px · alto ' + Math.round(s.top - s.box.top) + 'px · sovrapposti ' + s.sovr : 'non trovato';
const desc = s => s ? [s.txt, s.bg, s.col, s.bord, s.fw, s.fs, s.h + 'px', s.dis ? 'disabilitato' : 'attivo'].join(' · ') : 'non trovato';
const shot = async (p, nome, y0, h) => { if (!PNG) return; const vw = p.viewportSize().width; await p.screenshot({ path: path.join(PNG, nome), clip: { x: 0, y: Math.max(0, y0), width: vw, height: h || 260 } }); };
async function giro(browser, app, w) {
  const ctx = await K.contesto(browser, { seed: seme('u181' + app + w), dsf: PNG ? 2 : 1 }); const uso = await K.pagina(ctx); await uso.setViewportSize({ width: w, height: 900 });
  await uso.goto(URL + app + '/'); await uso.waitForSelector('input[type=email], button', { timeout: 40000 });
  if (await uso.$('input[type=password]')) { await uso.fill('input[type=email]', 'uso@prova.it'); await uso.fill('input[type=password]', PWD); await uso.press('input[type=password]', 'Enter'); }
  await K.aspettaTesto(uso, /I tuoi Progetti/, 30000); await K.attesa(500); return { ctx, uso }; }
const SCH = 'CARD';   // la scheda del lavoro nella Home (il primo antenato che contiene «📋 Duplica»)
const apriMod = async uso => { await uso.locator('button[title="Modifica date e cadenza"]').first().click(); await K.attesa(400); };
const idxEnd = uso => uso.evaluate(() => { try { return JSON.parse(localStorage.getItem('usoint-idx'))[0].end; } catch (e) { return null; } });
(async () => {
  const browser = await K.chromium.launch();
  // ---------- ver180 (confronto) ----------
  { const { ctx, uso } = await giro(browser, 'uso180', 1280); await apriMod(uso);
    const s = await info(uso, /^✓ Salva$/, SCH), a = await info(uso, /^Annulla$/, SCH);
    if (PNG && s) await shot(uso, 'uso-ver181-prima-home-1280.png', s.box.top - 10, s.box.bottom - s.box.top + 20);
    chk('V00', 'USOINT ver180', 'Home, modifica del lavoro (confronto)', '«✓ Salva» non in alto a destra della scheda (in fondo alla riga di modifica), «Annulla» grigio', 'non in alto a destra · non morello', pos(s) + ' · ' + desc(a), !altoDx(s) && !morello(a));
    await K.usoRiepilogo(uso); await uso.locator('button:visible', { hasText: /^ROSSI MARIO$/ }).first().click(); await K.attesa(700);
    if (PNG) { const r = await info(uso, /^💾 Salva ore lavorate$/, 'div[style*="253, 230, 138"]'); if (r) await shot(uso, 'uso-ver181-prima-import-1280.png', r.box.top - 10, 90); }
    await ctx.close(); }
  { const { ctx, uso } = await giro(browser, 'uso180', 390); await K.usoRiepilogo(uso);
    const s = await info(uso, /^💾 Salva ore lavorate$/, 'div[style*="253, 230, 138"]');
    if (PNG && s) await shot(uso, 'uso-ver181-prima-import-390.png', s.box.top - 10, s.box.bottom - s.box.top + 20);
    chk('V00b', 'USOINT ver180', '390px, riquadro dell\'import (confronto)', '«💾 Salva ore lavorate» sotto il testo, non in alto', 'non in alto a destra', pos(s), !altoDx(s));
    await uso.locator('button:visible', { hasText: /^ROSSI MARIO$/ }).first().click(); await K.attesa(700);
    const sim = uso.locator('input[style*="width: 38px"]'); if (await sim.count() > 1) { await sim.nth(1).click(); await sim.nth(1).fill('5'); await sim.nth(1).press('Tab'); await K.attesa(400); }
    const sm = await info(uso, /^💾 Salva simulazione$/, 'div[style*="221, 214, 254"]');
    if (PNG && sm) await shot(uso, 'uso-ver181-prima-simulazione-390.png', sm.box.top - 10, 150);
    chk('V00c', 'USOINT ver180', '390px, simulatore (confronto)', '«💾 Salva simulazione» in fondo alla testata, non in alto', 'non in alto a destra', pos(sm), sm && !altoDx(sm, 16));
    await ctx.close(); }
  // ---------- ver181, 1280px ----------
  { const { ctx, uso } = await giro(browser, 'uso', 1280);
    const t = await uso.evaluate(() => document.body.innerText.match(/ver\d+ · \d+[a-z]+\d+/)); chk('V01', 'USOINT', 'targhetta', 'ver181 · 17dic26', 'ver181 · 17dic26', String(t && t[0]), t && t[0] === 'ver181 · 17dic26');
    await apriMod(uso);
    let s = await info(uso, /^✓ Salva$/, SCH), a = await info(uso, /^Annulla$/, SCH);
    if (PNG && s) await shot(uso, 'uso-ver181-dopo-home-1280.png', s.box.top - 10, s.box.bottom - s.box.top + 20);
    const ins = await uso.evaluate(() => { const b0 = [...document.querySelectorAll('button')].find(x => /Duplica/.test(x.innerText)); let c = b0; while (c && !c.querySelector('input')) c = c.parentElement; return [...c.querySelectorAll('input,select')].filter(x => x.offsetParent !== null && getComputedStyle(x).opacity !== '0').map(x => x.getBoundingClientRect()).filter(r => r.width > 0 && r.height > 0).map(r => ({ top: r.top, bottom: r.bottom })); });
    const sopra = s && ins.length && ins.every(r => s.top <= r.top + 1), sotto = a && ins.length && ins.every(r => a.top >= r.top - 1);
    // in alto a destra della scheda: sopra «Duplica»/«Elimina», che scendono in fondo alla colonna di destra
    const du = await info(uso, /Duplica$/);
    chk('V02', 'USOINT', 'Home, modifica del lavoro', '«✓ Salva» rosso pieno in alto a destra della scheda (non più in basso delle caselle, sopra «Duplica»/«Elimina»), senza coprire niente', 'rosso · 15px · ≥40px · alto a destra', desc(s) + ' · ' + pos(s) + ' · non più in basso delle caselle ' + sopra + ' · sopra Duplica ' + (du && s && s.bottom <= du.top), pieno(s) && altoDx(s, 18) && sopra && du && s.bottom <= du.top);
    chk('V03', 'USOINT', 'Home, modifica del lavoro', '«Annulla» in fondo, morello con la scritta gialla', 'rgb(91, 42, 107) · rgb(255, 230, 0) · in fondo', desc(a) + ' · in fondo ' + sotto, morello(a) && sotto);
    // Annulla non salva
    const e0 = await idxEnd(uso);
    await uso.locator('input[type=date]').nth(1).fill('2027-06-30'); await uso.locator('button', { hasText: /^Annulla$/ }).click(); await K.attesa(400);
    const e1 = await idxEnd(uso); const chiuso = !(await info(uso, /^✓ Salva$/));
    chk('V04', 'USOINT', 'Home, «Annulla»', 'non salva e chiude la modifica', '2026-12-31 · chiusa', e1 + ' · chiusa ' + chiuso, e0 === '2026-12-31' && e1 === '2026-12-31' && chiuso);
    // Salva salva
    await apriMod(uso); await uso.locator('input[type=date]').nth(1).fill('2027-03-31'); await uso.locator('button', { hasText: /^✓ Salva$/ }).click(); await K.attesa(600);
    const e2 = await idxEnd(uso); const aperto = await uso.evaluate(() => /PROGETTO PROVA/.test(document.body.innerText) && /I tuoi Progetti/.test(document.body.innerText));
    chk('V05', 'USOINT', 'Home, «✓ Salva»', 'salva la data di fine e resta nella Home (il clic non apre il lavoro)', '2027-03-31 · Home', e2 + ' · Home ' + aperto, e2 === '2027-03-31' && aperto && !(await info(uso, /^✓ Salva$/)));
    // Tariffario
    await uso.locator('button', { hasText: 'Tariffario costi orari' }).first().click(); await K.attesa(600);
    const tf = await info(uso, /^(✓ Salvato|💾 Salva)$/, 'div[style*="min-height: 100vh"]');
    const tfDx = await uso.evaluate(() => { const b = [...document.querySelectorAll('button')].find(x => /^(✓ Salvato|💾 Salva)$/.test(x.innerText.trim())); const r = b.getBoundingClientRect(); return Math.round(innerWidth - r.right); });
    chk('V06', 'USOINT', 'Tariffario', '«✓ Salvato» grigiolino in alto a destra della pagina (ver179, invariato)', 'grigio · in alto · a destra', desc(tf) + ' · dal bordo dx ' + tfDx + 'px · alto ' + Math.round(tf && tf.top), grigio(tf) && tf.top < 80 && tfDx <= 40);
    await uso.locator('button', { hasText: /Indietro/ }).first().click(); await K.attesa(400);
    // Riepilogo operatori
    await K.usoRiepilogo(uso);
    s = await info(uso, /^💾 Salva ore lavorate$/, 'div[style*="253, 230, 138"]');
    if (PNG && s) await shot(uso, 'uso-ver181-dopo-import-1280.png', s.box.top - 10, s.box.bottom - s.box.top + 20);
    chk('V07', 'USOINT', 'Riepilogo, riquadro dell\'import non salvato', '«💾 Salva ore lavorate» rosso pieno in alto a destra del riquadro', 'rosso · alto a destra', desc(s) + ' · ' + pos(s), pieno(s) && altoDx(s));
    await uso.locator('button:visible', { hasText: /^ROSSI MARIO$/ }).first().click(); await K.attesa(700);
    const tb = await uso.evaluate(() => { const b = [...document.querySelectorAll('button')].filter(x => x.offsetParent !== null && /^💾 Salva ore lavorate$/.test(x.innerText.trim())).pop(); const box = b.closest('div[style*="overflow: auto"]'); const r = b.getBoundingClientRect(), q = box.getBoundingClientRect(); return { dx: Math.round(q.right - r.right), alto: Math.round(r.top - q.top) }; });
    chk('V08', 'USOINT', 'Riepilogo, tabella delle ore lavorate', '«💾 Salva ore lavorate» in alto a destra del riquadro della tabella (ver179, invariato)', 'dx ≤ 30 · alto ≤ 40', 'dx ' + tb.dx + ' · alto ' + tb.alto, tb.dx <= 30 && tb.alto <= 40);
    if (PNG) { const r = await info(uso, /^💾 Salva ore lavorate$/, 'div[style*="253, 230, 138"]'); if (r) await shot(uso, 'uso-ver181-dopo-riepilogo-1280.png', r.box.top - 10, 420); }
    await uso.locator('button:visible', { hasText: /^💾 Salva ore lavorate$/ }).last().click(); await K.attesa(800);
    const lav = await K.usoLav(uso); const mar = lav['rossi mario'] && lav['rossi mario']['2026'] ? lav['rossi mario']['2026'][2] : null;
    const sv = await info(uso, /^✓ Salvato$/);
    chk('V09', 'USOINT', 'Riepilogo, «💾 Salva ore lavorate»', 'le ore arrivano come prima e il pulsante torna grigiolino', '9 (marzo) · grigio', mar + ' · ' + desc(sv), mar === 9 && grigio(sv));
    // simulatore
    const SIMBOX = 'div[style*="221, 214, 254"]';
    let sm = await info(uso, /^(✓ Salvato|💾 Salva simulazione)$/, SIMBOX);
    const sim = uso.locator('input[style*="width: 38px"]'); const ns = await sim.count();
    if (ns > 1) { await sim.nth(1).click(); await sim.nth(1).fill('5'); await sim.nth(1).press('Tab'); await K.attesa(400); }
    sm = await info(uso, /^💾 Salva simulazione$/, SIMBOX);
    if (PNG && sm) await shot(uso, 'uso-ver181-dopo-simulazione-1280.png', sm.box.top - 10, 120);
    chk('V10', 'USOINT', 'Simulatore, ora simulata scritta', '«💾 Salva simulazione» rosso pieno in alto a destra del riquadro, ultimo a destra (dopo «🗑 Svuota»)', 'rosso · alto a destra', desc(sm) + ' · ' + pos(sm), ns > 1 && pieno(sm) && altoDx(sm, 16));
    await uso.locator('button:visible', { hasText: /^💾 Salva simulazione$/ }).first().click(); await K.attesa(600);
    const ss = await uso.evaluate(() => localStorage.getItem('usoint-simul') || '');
    const sg = await info(uso, /^✓ Salvato$/, SIMBOX);
    chk('V11', 'USOINT', 'Simulatore, salvataggio', 'la simulazione si salva e il pulsante torna grigiolino, sempre in alto a destra', '"h" in usoint-simul · grigio', (ss.indexOf('"h"') >= 0) + ' · ' + desc(sg) + ' · ' + pos(sg), ss.indexOf('"h"') >= 0 && grigio(sg) && altoDx(sg, 16));
    chk('V12', 'USOINT', '1280px, errori di pagina', '0', '0', String(uso.__errori.length) + ' ' + uso.__errori.join(' | ').slice(0, 200), uso.__errori.length === 0);
    await ctx.close(); }
  // ---------- ver181, 390px ----------
  { const { ctx, uso } = await giro(browser, 'uso', 390); await apriMod(uso);
    const s = await info(uso, /^✓ Salva$/, SCH), a = await info(uso, /^Annulla$/, SCH);
    if (PNG && s) await shot(uso, 'uso-ver181-dopo-home-390.png', s.box.top - 10, s.box.bottom - s.box.top + 30);
    const w0 = await uso.evaluate(() => document.documentElement.scrollWidth);
    chk('V13', 'USOINT', '390px, Home', '«✓ Salva» rosso in alto a destra, «Annulla» morello, pagina senza scorrimento laterale', '390 · alto a destra · morello', w0 + ' · ' + pos(s) + ' · ' + desc(a), w0 <= 390 && rosso(s) && s.dentro && altoDx(s, 18) && morello(a));
    await K.usoRiepilogo(uso);
    const r = await info(uso, /^💾 Salva ore lavorate$/, 'div[style*="253, 230, 138"]');
    if (PNG && r) await shot(uso, 'uso-ver181-dopo-import-390.png', r.box.top - 10, r.box.bottom - r.box.top + 20);
    await uso.locator('button:visible', { hasText: /^ROSSI MARIO$/ }).first().click(); await K.attesa(700);
    const sim = uso.locator('input[style*="width: 38px"]'); if (await sim.count() > 1) { await sim.nth(1).click(); await sim.nth(1).fill('5'); await sim.nth(1).press('Tab'); await K.attesa(400); }
    const sm = await info(uso, /^💾 Salva simulazione$/, 'div[style*="221, 214, 254"]');
    if (PNG && sm) await shot(uso, 'uso-ver181-dopo-simulazione-390.png', sm.box.top - 10, 150);
    const w = await uso.evaluate(() => document.documentElement.scrollWidth);
    chk('V14', 'USOINT', '390px, Riepilogo', 'pagina senza scorrimento laterale; «💾 Salva ore lavorate» e «💾 Salva simulazione» rossi in alto a destra dei loro riquadri', '390 · alto a destra', w + ' · import ' + pos(r) + ' · simulatore ' + pos(sm), w <= 390 && rosso(r) && r.dentro && altoDx(r) && rosso(sm) && sm.dentro && altoDx(sm, 16));
    chk('V15', 'USOINT', '390px, errori di pagina', '0', '0', String(uso.__errori.length), uso.__errori.length === 0); await ctx.close(); }
  await browser.close(); K.riepilogo('uso-ver181');
})().catch(e => { console.error(e); process.exit(1); });
