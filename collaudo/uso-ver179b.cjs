// uso-ver179b — ver179, seconda parte (Christian, 16/12/2026: «adegua anche i vari box o pagine delle app» → «Tutti i Salva»): nel Riepilogo operatori
// «💾 Salva ore lavorate» (riquadro dell'import e tabella) e «💾 Salva simulazione», e «✓ Salva» della modifica del lavoro nella Home, con l'aspetto del 💾
// principale (rosso vivo, scritta gialla; grigiolino e disabilitato quando non c'è niente da salvare). Testi e comportamento invariati.
// Banco comune 8340 con finta Firebase. SOLO DATI INVENTATI. Uso: USO_PNG=<cartella-png> NODE_PATH=/opt/node-tools/node_modules node collaudo/uso-ver179b.cjs
const K = require('./interconnessioni/ic-01-comune.cjs');
const { FO, USO, ADMIN, PWD, ADMIN_UID, chk } = K; const path = require('path'); const fs = require('fs');
const PNG = process.env.USO_PNG || ''; if (PNG) fs.mkdirSync(PNG, { recursive: true });
const doc = { dipendenti: [K.dipendente('d1', 'ROSSI MARIO', {})], dati: { '2026-03': { d1: { giorni: { '2': 4, '3': 5 } } } }, anni: [2026], version: 4 };
const L = require('./uso-a01-lib.cjs');
const md = [Array(12).fill(0)]; md[0][0] = 10; md[0][1] = 12;
const prj = L.prog('p1', 'PROGETTO PROVA', '2026-01-01', '2026-12-31', 1, { personnel: [L.pers(1, { nome: 'ROSSI MARIO', voce: 'EDUCATORE', oreT: 120, eur: 22.5, aOre: [120], md, eurOk: { 0: true } })] });
const seme = (id) => ({ id,
  [FO]: { reset: true, users: [{ email: ADMIN, password: PWD, uid: ADMIN_UID }], docs: Object.assign({}, K.utenteFO(ADMIN_UID, ADMIN, 'AMMINISTRAZIONE', 'PROVA', 'admin'), { ['report-ore-mensile/' + ADMIN_UID]: doc }) },
  [USO]: { reset: true, users: [{ email: 'uso@prova.it', password: PWD, uid: 'USO0001' }], docs: Object.assign({}, K.kvUso('USO0001', 'usoint-idx', [{ id: 'p1', title: 'PROGETTO PROVA', start: '2026-01-01', end: '2026-12-31' }]), K.kvUso('USO0001', 'usoint-p-p1', prj)) } });
const stile = (p, re) => p.evaluate(src => { const re = new RegExp(src); const b = [...document.querySelectorAll('button')].filter(x => x.offsetParent !== null).find(x => re.test(x.innerText.trim())); if (!b) return null;
  const s = getComputedStyle(b), r = b.getBoundingClientRect(); return { txt: b.innerText.trim(), bg: s.backgroundColor, col: s.color, bord: s.borderTopWidth + ' ' + s.borderTopStyle + ' ' + s.borderTopColor, fw: s.fontWeight, fs: s.fontSize, h: Math.round(r.height), dis: b.disabled, dentro: r.left >= 0 && r.right <= innerWidth + 0.5 }; }, re.source);
const rosso = s => s && s.bg === 'rgb(225, 6, 0)' && s.col === 'rgb(255, 230, 0)' && s.bord === '2px solid rgb(127, 0, 0)' && s.fw === '900' && !s.dis;
const pieno = s => rosso(s) && s.fs === '15px' && s.h >= 40;
const grigio = s => s && s.bg === 'rgb(229, 231, 235)' && s.col === 'rgb(156, 163, 175)' && /rgb\(203, 213, 225\)/.test(s.bord) && s.dis;
const desc = s => s ? [s.txt, s.bg, s.col, s.bord, s.fw, s.fs, s.h + 'px', s.dis ? 'disabilitato' : 'attivo'].join(' · ') : 'non trovato';
const shot = async (p, re, nome) => { if (!PNG) return; const l = p.locator('button:visible', { hasText: re }).first(); const bb = await l.boundingBox().catch(() => null); if (!bb) return;
  const vw = p.viewportSize().width; await p.screenshot({ path: path.join(PNG, nome), clip: { x: Math.max(0, Math.min(vw - 900, bb.x - 450)), y: Math.max(0, bb.y - 80), width: Math.min(900, vw), height: 170 } }); };
async function giro(browser, w) {
  const ctx = await K.contesto(browser, { seed: seme('u179b' + w) }); const uso = await K.pagina(ctx); await uso.setViewportSize({ width: w, height: 900 });
  await K.loginUso(uso); return { ctx, uso }; }
(async () => {
  const browser = await K.chromium.launch();
  { const { ctx, uso } = await giro(browser, 1280);
    // Home: modifica del lavoro (✏️) → «✓ Salva»
    await uso.locator('button[title="Modifica date e cadenza"]').first().click(); await K.attesa(400);
    let s = await stile(uso, /^✓ Salva$/); await shot(uso, /^✓ Salva$/, 'uso179b-home-modifica-1280.png');
    chk('V01', 'USOINT', 'Home, modifica del lavoro', '«✓ Salva» rosso con la scritta gialla (riga compatta: solo i colori)', 'rgb(225, 6, 0) · rgb(255, 230, 0)', desc(s), rosso(s));
    await uso.locator('button', { hasText: /^✓ Salva$/ }).click(); await K.attesa(500);
    chk('V02', 'USOINT', 'Home, modifica del lavoro', 'premendolo si chiude come prima', 'niente più «✓ Salva»', String(await stile(uso, /^✓ Salva$/)), !(await stile(uso, /^✓ Salva$/)));
    // Riepilogo operatori: import → riquadro con «💾 Salva ore lavorate»
    await K.usoRiepilogo(uso);
    s = await stile(uso, /^💾 Salva ore lavorate$/); await shot(uso, /^💾 Salva ore lavorate$/, 'uso179b-import-1280.png');
    chk('V03', 'USOINT', 'Riepilogo, riquadro dell\'import non salvato', '«💾 Salva ore lavorate» rosso pieno (15px, ≥40px)', 'rosso · 15px', desc(s), pieno(s));
    await uso.locator('button:visible', { hasText: /^ROSSI MARIO$/ }).first().click(); await K.attesa(700);
    const n = await uso.evaluate(() => [...document.querySelectorAll('button')].filter(x => x.offsetParent !== null && /Salva ore lavorate/.test(x.innerText)).length);
    s = await stile(uso, /^💾 Salva ore lavorate$/);
    chk('V04', 'USOINT', 'Riepilogo, scheda della persona con ore non salvate', 'i due «💾 Salva ore lavorate» rossi', '2 · rosso', n + ' · ' + desc(s), n === 2 && rosso(s));
    await uso.locator('button:visible', { hasText: /^💾 Salva ore lavorate$/ }).last().click(); await K.attesa(800);
    const lav = await K.usoLav(uso); const mar = lav['rossi mario'] && lav['rossi mario']['2026'] ? lav['rossi mario']['2026'][2] : null;
    s = await stile(uso, /Salva ore lavorate|^✓ Salvato$/);
    chk('V05', 'USOINT', 'Riepilogo, salvataggio', 'le ore arrivano come prima', '9 (marzo)', String(mar), mar === 9);
    chk('V06', 'USOINT', 'Riepilogo, dopo il salvataggio', '«✓ Salvato» grigiolino e disabilitato', 'rgb(229, 231, 235) · disabilitato', desc(s), s && s.txt === '✓ Salvato' && grigio(s));
    await shot(uso, /^✓ Salvato$/, 'uso179b-lavorate-salvato-1280.png');
    const nAvv = await uso.evaluate(() => [...document.querySelectorAll('button')].filter(x => x.offsetParent !== null && /^💾 Salva ore lavorate$/.test(x.innerText.trim())).length);
    chk('V07', 'USOINT', 'Riepilogo, dopo il salvataggio', 'il riquadro «non sono ancora salvate» e il suo pulsante spariscono come prima', '0', String(nAvv), nAvv === 0);
    // simulatore
    let sm = await stile(uso, /Salva simulazione|^✓ Salvato$/);
    const simBtn = await uso.evaluate(() => { const b = [...document.querySelectorAll('button')].filter(x => x.offsetParent !== null && /^(💾 Salva simulazione|✓ Salvato)$/.test(x.innerText.trim())); return b.length; });
    const sim = uso.locator('input[style*="width: 38px"]'); const ns = await sim.count();
    if (ns > 1) { await sim.nth(1).click(); await sim.nth(1).fill('5'); await sim.nth(1).press('Tab'); await K.attesa(400); }
    sm = await stile(uso, /^💾 Salva simulazione$/); await shot(uso, /^💾 Salva simulazione$/, 'uso179b-simulazione-1280.png');
    chk('V09', 'USOINT', 'Simulatore di spalmatura, ora simulata scritta', '«💾 Salva simulazione» rosso pieno', 'rosso · 15px', ns + ' caselle · ' + desc(sm), ns > 1 && pieno(sm));
    await uso.locator('button:visible', { hasText: /^💾 Salva simulazione$/ }).first().click(); await K.attesa(600);
    const sv = await uso.evaluate(() => localStorage.getItem('usoint-simul') || ''); const smd = await uso.evaluate(() => { const b = [...document.querySelectorAll('button')].filter(x => x.offsetParent !== null && x.innerText.trim() === '✓ Salvato'); return b.map(x => getComputedStyle(x).backgroundColor + '/' + x.disabled).join(','); });
    chk('V10', 'USOINT', 'Simulatore, salvataggio', 'la simulazione si salva e il pulsante torna grigiolino', '"h" in usoint-simul · grigio', (sv.indexOf('"h"') >= 0) + ' · ' + smd, sv.indexOf('"h"') >= 0 && /rgb\(229, 231, 235\)\/true/.test(smd));
    chk('V11', 'USOINT', 'errori di pagina', '0', '0', String(uso.__errori.length) + ' ' + uso.__errori.join(' | ').slice(0, 200), uso.__errori.length === 0);
    await ctx.close(); }
  { const { ctx, uso } = await giro(browser, 390); await K.usoRiepilogo(uso); await uso.locator('button:visible', { hasText: /^ROSSI MARIO$/ }).first().click(); await K.attesa(700);
    const w = await uso.evaluate(() => document.documentElement.scrollWidth); const s = await stile(uso, /^💾 Salva ore lavorate$/);
    chk('V12', 'USOINT', '390px, Riepilogo', 'pagina senza scorrimento laterale, pulsante rosso dentro lo schermo', '390 · dentro', w + ' · ' + (s && s.dentro), w <= 390 && rosso(s) && s.dentro);
    chk('V13', 'USOINT', '390px, errori di pagina', '0', '0', String(uso.__errori.length), uso.__errori.length === 0); await ctx.close(); }
  await browser.close(); K.riepilogo('uso-ver179b');
})().catch(e => { console.error(e); process.exit(1); });
