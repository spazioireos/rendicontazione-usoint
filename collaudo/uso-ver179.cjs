// uso-ver179 (16/12/2026, Christian: «il pulsante salva sia in rosso vivo e scritta gialla in alto a dx, ben visibile e si schiarisca o diventi
// grigiolino se non utilizzabile», uguale in tutte le app). Pulsante principale del salvataggio: scheda del lavoro (ultimo a destra della barra,
// dopo BUDGET/PREVENTIVO) e Tariffario costi orari. Confronto con la ver178 in /uso178/. SOLO DATI INVENTATI.
//   NODE_PATH=/opt/node-tools/node_modules PORTA=8340 node collaudo/uso-ver179.cjs [cartella-png]
const L = require('./uso-a01-lib.cjs');
const { c } = L; const path = require('path'); const fs = require('fs');
const APP = process.env.USO_APP || 'uso'; const PNG = process.argv[2] || ''; if (PNG) fs.mkdirSync(PNG, { recursive: true });
function kv() {
  const pers = [L.pers(1, { eurOk: { 0: true }, nome: 'ALFA PROVA', voce: 'EDUCATORE', oreT: 200, eur: 10, aOre: [200], md: [[20, 0, 0, 15, 0, 0, 0, 0, 0, 0, 0, 0]] })];
  return { 'usoint-idx': [{ id: 'ps', title: 'SALVA PROVA', start: '2026-01-01', end: '2026-12-31' }], 'usoint-p-ps': L.prog('ps', 'SALVA PROVA', '2026-01-01', '2026-12-31', 1, { personnel: pers }) };
}
async function apri(app, w) { const { ctx } = await L.contesto({ kv: kv() }); const T = await L.pagina(ctx); await T.page.setViewportSize({ width: w || 1280, height: 900 });
  await T.page.goto(L.BASE + app + '/index.html'); await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 }); return { ctx, T }; }
async function scheda(T) { await T.page.evaluate(() => { const el = [...document.querySelectorAll('div')].filter(d => getComputedStyle(d).cursor === 'pointer' && /SALVA PROVA/.test(d.innerText)); el[el.length - 1].click(); });
  await T.page.waitForFunction(() => /BUDGET\/PREVENTIVO|Torna a budget/.test(document.body.innerText), null, { timeout: 15000 }); await L.aspetta(T, 400); }
// il pulsante del salvataggio (testo «💾 Salva» o «✓ Salvato») dentro un contenitore: aspetto calcolato e posizione
const stile = (T, cont) => T.page.evaluate(cont => { const box = cont ? document.querySelector(cont) : document.body;
  const b = [...box.querySelectorAll('button')].find(x => /^(💾 Salva|✓ Salvato)$/.test(x.innerText.trim())); if (!b) return null;
  const s = getComputedStyle(b), r = b.getBoundingClientRect(), par = b.parentElement;
  const fr = [...par.children].filter(x => x !== b && x.getBoundingClientRect().width > 0);
  const destra = fr.every(x => { const q = x.getBoundingClientRect(); return q.right <= r.right + 0.5 || q.top >= r.bottom - 1 || q.bottom <= r.top + 1; });
  const ultimo = par.lastElementChild === b;
  return { bg: s.backgroundColor, col: s.color, bord: s.borderTopWidth + ' ' + s.borderTopStyle + ' ' + s.borderTopColor, fw: s.fontWeight, fs: s.fontSize, h: Math.round(r.height), sh: s.boxShadow, cur: s.cursor,
    destra, ultimo, dentro: r.left >= 0 && r.right <= innerWidth + 0.5, txt: b.innerText.trim(), dis: b.disabled }; }, cont);
const rosso = s => s && s.bg === 'rgb(225, 6, 0)' && s.col === 'rgb(255, 230, 0)' && s.bord === '2px solid rgb(127, 0, 0)' && s.fw === '900' && s.fs === '15px' && s.h >= 40 && /rgba\(0, 0, 0, 0\.3\)/.test(s.sh) && s.cur === 'pointer' && !s.dis;
const grigio = s => s && s.bg === 'rgb(229, 231, 235)' && s.col === 'rgb(156, 163, 175)' && s.bord === '2px solid rgb(203, 213, 225)' && s.sh === 'none' && s.cur === 'default' && s.dis;
const desc = s => s ? [s.txt, s.bg, s.col, s.bord, s.fw, s.fs, s.h + 'px', s.dis ? 'disabilitato' : 'attivo', s.ultimo ? 'ultimo' : 'non ultimo', s.destra ? 'a destra' : 'NON a destra'].join(' · ') : 'non trovato';
const shot = async (T, nome) => { if (!PNG) return; const bb = await T.page.locator('button', { hasText: /^(💾 Salva|✓ Salvato)$/ }).first().boundingBox(); if (!bb) return;
  const vw = T.page.viewportSize().width; await T.page.screenshot({ path: path.join(PNG, nome), clip: { x: Math.max(0, vw - 900), y: Math.max(0, bb.y - 30), width: Math.min(900, vw), height: bb.height + 70 } }); };
(async () => {
  { const { ctx, T } = await apri('uso178'); await scheda(T); const s = await stile(T, '.uso-topbar');
    c('S00', 'ver178 (confronto): «💾 Salva» azzurrino, non ultimo nella barra', 'rgb(239, 246, 255) · non ultimo', desc(s), s && s.bg === 'rgb(239, 246, 255)' && !s.ultimo); await ctx.close(); }
  const { ctx, T } = await apri(APP);
  const tx = await L.testo(T);
  c('S01', 'Targhetta (letta dal file, ver179 o successiva)', L.TARGA, (tx.match(/ver1\d\d · \d\d[a-z]{3}\d\d/) || [''])[0], tx.indexOf(L.TARGA) >= 0 && +L.VER.slice(3) >= 179);
  await scheda(T); let s = await stile(T, '.uso-topbar'); await shot(T, 'uso179-scheda-1280.png');
  /* ver182 (Christian: «Salva si riaccende dopo che ho salvato»): all'apertura, senza modifiche, è «✓ Salvato» grigiolino; il rosso si prova in S09. Attese aggiornate, non aggirate. */
  c('S02', 'Scheda del lavoro all\'apertura (ver182: niente da salvare): «✓ Salvato» grigiolino e disabilitato, 15px, alto ≥ 40px', '✓ Salvato · rgb(229,231,235) · disabilitato', desc(s), grigio(s) && s.txt === '✓ Salvato' && s.fs === '15px' && s.h >= 40);
  c('S03', 'È l\'ultimo a destra della barra in alto (dopo BUDGET/PREVENTIVO)', 'ultimo · a destra', desc(s), s.ultimo && s.destra && s.txt === '✓ Salvato');
  // modifica (rinomina) e salvataggio
  T.risposte.push({ re: /Rinomina il lavoro/, text: 'SALVA PROVA DUE' });
  await T.page.locator('span[title="Clicca per rinominare il lavoro"]').click(); await L.aspetta(T, 300);
  const prima = JSON.parse(await L.ls(T, 'usoint-p-ps')).title;
  await T.page.locator('.uso-topbar button', { hasText: '💾 Salva' }).click(); await L.aspetta(T, 200);
  const sv = await stile(T, '.uso-topbar'); const dopoLS = JSON.parse(await L.ls(T, 'usoint-p-ps')).title;
  c('S04', 'Premendo 💾 il lavoro si salva (prima no, dopo sì)', 'SALVA PROVA → SALVA PROVA DUE', prima + ' → ' + dopoLS, prima === 'SALVA PROVA' && dopoLS === 'SALVA PROVA DUE');
  c('S05', 'Subito dopo «✓ Salvato»: grigiolino, scritta grigia, niente ombra, disabilitato', '✓ Salvato · rgb(229,231,235) · rgb(156,163,175) · disabilitato', desc(sv), sv.txt === '✓ Salvato' && grigio(sv));
  await L.aspetta(T, 1700); const cl = await L.cloud(T, 'usoint-p-ps'); s = await stile(T, '.uso-topbar');
  c('S06', 'Anche nel cloud (finta Firebase)', 'SALVA PROVA DUE', cl ? JSON.parse(cl).title : 'null', cl && JSON.parse(cl).title === 'SALVA PROVA DUE');
  c('S07', 'ver182: 1,9 s dopo il salvataggio resta «✓ Salvato» grigiolino (prima tornava rosso)', '✓ Salvato · grigio', desc(s), s.txt === '✓ Salvato' && grigio(s));
  // uscita con modifiche non salvate: la domanda c'è ancora
  T.risposte.push({ re: /Rinomina il lavoro/, text: 'SALVA PROVA TRE' }); await T.page.locator('span[title="Clicca per rinominare il lavoro"]').click(); await L.aspetta(T, 300);
  T.risposte.push({ re: /modifiche non salvate/, dismiss: true }); await T.page.locator('.uso-topbar button', { hasText: /^(←|⬅️)/ }).click(); await L.aspetta(T, 300);
  const dom = T.dialoghi.filter(d => /modifiche non salvate/.test(d.msg)).length; const resta = /BUDGET\/PREVENTIVO/.test(await L.testo(T));
  c('S08', '← con modifiche non salvate: chiede ancora conferma e annullando si resta', 'domanda 1 · resta', 'domanda ' + dom + ' · ' + (resta ? 'resta' : 'uscito'), dom === 1 && resta);
  // vista dei mesi: il pulsante resta l'ultimo a destra
  await T.page.locator('.uso-topbar button', { hasText: /^2026$/ }).first().click(); await L.aspetta(T, 500); s = await stile(T, '.uso-topbar');
  c('S09', 'Vista dei mesi: «💾 Salva» ancora rosso e ultimo a destra (dopo Torna a budget)', 'rosso · ultimo', desc(s), rosso(s) && s.ultimo && s.destra);
  T.risposte.push({ re: /modifiche non salvate/ }); await T.page.locator('.uso-topbar button', { hasText: /^(←|⬅️)/ }).click(); await L.aspetta(T, 500);
  // Tariffario
  await T.page.click('button:has-text("📋 Tariffario costi orari")'); await L.aspetta(T, 500);
  const t0 = await stile(T); await shot(T, 'uso179-tariffario-salvato-1280.png');
  c('S10', 'Tariffario, niente da salvare: «✓ Salvato» grigiolino e disabilitato', '✓ Salvato · grigio · disabilitato', desc(t0), t0.txt === '✓ Salvato' && grigio(t0));
  for (let q = 0; q < 6; q++) T.risposte.unshift({ re: /Da quale mese del/, text: '1' });
  const tar = T.page.locator('input[style*="width: 82px"]').first(); await tar.click(); await tar.fill('9'); await tar.press('Tab'); await L.aspetta(T, 300);
  const t1 = await stile(T); await shot(T, 'uso179-tariffario-1280.png');
  c('S11', 'Tariffario dopo una modifica: «💾 Salva» rosso, attivo, ultimo a destra', '💾 Salva · rosso · a destra', desc(t1), t1.txt === '💾 Salva' && rosso(t1) && t1.ultimo && t1.destra);
  await T.page.locator('button', { hasText: '💾 Salva' }).first().click(); await L.aspetta(T, 300);
  const tsal = JSON.parse(await L.ls(T, 'usoint-tariffe') || '{}'); const t2 = await stile(T);
  c('S12', 'Tariffario: premendo 💾 si salva e torna grigiolino', 'alfa prova 2026 = 9 · ✓ Salvato grigio', JSON.stringify(tsal) + ' · ' + desc(t2), tsal['alfa prova'] && tsal['alfa prova']['2026'] === 9 && grigio(t2) && t2.txt === '✓ Salvato');
  c('S13', 'Nessun errore di pagina', '0', L.err(T).length + ' ' + L.err(T).join(' | '), L.err(T).length === 0);
  await ctx.close();
  { const { ctx: c2, T: T2 } = await apri(APP, 390); await scheda(T2); const w = await T2.page.evaluate(() => document.documentElement.scrollWidth); const m = await stile(T2, '.uso-topbar');
    if (PNG) await T2.page.screenshot({ path: path.join(PNG, 'uso179-scheda-390.png') });
    c('S14', '390 px: niente scorrimento laterale, il pulsante (ver182: «✓ Salvato» grigiolino all\'apertura) dentro lo schermo e a destra della sua riga', '390 · dentro · a destra', w + ' · ' + desc(m) + ' · dentro ' + m.dentro, w <= 390 && grigio(m) && m.dentro && m.destra);
    await T2.page.locator('.uso-topbar button', { hasText: /^(←|⬅️)/ }).click(); await L.aspetta(T2, 400); await T2.page.click('button:has-text("📋 Tariffario costi orari")'); await L.aspetta(T2, 500);
    const w2 = await T2.page.evaluate(() => document.documentElement.scrollWidth); const m2 = await stile(T2);
    c('S15', '390 px, Tariffario: niente scorrimento laterale, pulsante dentro lo schermo', '390 · dentro', w2 + ' · dentro ' + m2.dentro, w2 <= 390 && m2.dentro);
    c('S16', '390 px: nessun errore di pagina', '0', L.err(T2).length, L.err(T2).length === 0); await c2.close(); }
  L.fine('uso-ver179'); await L.chiudi();
})().catch(e => { console.error(e); process.exit(1); });
