// int-rev19 — pagina integrata rev 19 (23/12/2026, Fase 1, P10): «🩺 Errori», elenco degli errori raccolti dalle app in questo browser
// (registro comune «spazioireos_errori» della libreria v1 e registro di Fogli ore «fo_errlog»), sola lettura salvo «Svuota l'elenco».
// Confronto con la rev 18 in /int18/. Dati INVENTATI. Uso: PORTA=8340 NODE_PATH=/opt/node-tools/node_modules node collaudo/int-rev19.cjs
const { chromium } = require('playwright');
const PORTA = process.env.PORTA || 8340, B = 'http://127.0.0.1:' + PORTA;
let ok = 0, ko = 0; const c = (id, d, eff, cond) => { cond ? ok++ : ko++; console.log((cond ? 'OK  ' : 'KO  ') + id + ' | ' + d + ' | ' + String(eff).slice(0, 220)); };
const ora = Date.now();
const ERR = [
  { quando: new Date(ora - 3 * 36e5).toISOString(), app: 'Anagrafiche', rev: 'rev 14', tipo: 'database', msg: 'unavailable: Failed to get document because the client is offline.', dove: '' },
  { quando: new Date(ora - 26 * 36e5).toISOString(), app: 'Anagrafiche', rev: 'rev 14', tipo: 'pagina', msg: 'Uncaught TypeError: prova', dove: '' },
  { quando: new Date(ora - 20 * 864e5).toISOString(), app: 'Anagrafiche', rev: 'rev 14', tipo: 'pagina', msg: 'errore vecchio', dove: '' }];
const FO = [{ t: new Date(ora - 5 * 36e5).toISOString(), k: 'UIDPROVA__2026_12_0', perm: true }];
(async () => {
  const b = await chromium.launch(); const errori = [];
  const misura = p => p.evaluate(() => { const n = document.querySelector('.pulsanti'); return { nav: n.scrollWidth - n.clientWidth, barra: Math.round(document.querySelector('header').getBoundingClientRect().height), sw: document.documentElement.scrollWidth }; });
  async function apri(url, w, semina){
    const ctx = await b.newContext({ viewport: { width: w, height: 800 } });
    if (semina) await ctx.addInitScript(([a, f]) => { if (!sessionStorage.__s) { localStorage.setItem('spazioireos_errori', JSON.stringify(a)); localStorage.setItem('fo_errlog', JSON.stringify(f)); sessionStorage.__s = 1; } }, [ERR, FO]);
    const p = await ctx.newPage(); p.on('pageerror', e => errori.push(url + ' ' + e.message)); p.__d = []; p.on('dialog', d => { p.__d.push(d.message()); (p.__no ? d.dismiss() : d.accept()).catch(() => {}); });
    await p.goto(B + url); await p.waitForTimeout(1500); return { ctx, p };
  }
  // confronto con la rev 18
  for (const w of [1280, 1440, 1700]) {
    const A = await apri('/int18/', w), N = await apri('/integrata/', w); const a = await misura(A.p), n = await misura(N.p);
    c('L0' + (w === 1280 ? 1 : w === 1440 ? 2 : 3), w + 'px: barra alta come la rev 18 e i sei pulsanti ancora senza scorrimento', JSON.stringify(a) + ' → ' + JSON.stringify(n), a.barra === n.barra && n.nav <= 0 && n.sw === w);
    await A.ctx.close(); await N.ctx.close();
  }
  { const A = await apri('/int18/', 1280); c('V01', 'la rev 18 non ha il pulsante 🩺', String(!!(await A.p.$('#btn-errori'))), !(await A.p.$('#btn-errori'))); await A.ctx.close(); }
  const { ctx, p } = await apri('/integrata/', 1280, true);
  c('N01', 'targhetta rev 19', await p.textContent('.rev'), /^rev (19|2\d) · \d{2}[a-z]{3}\d{2}$/.test((await p.textContent('.rev')).trim()));
  c('N02', 'pallino col numero degli errori degli ultimi 7 giorni (3: 2 di Anagrafiche + 1 di Fogli ore; quello di 20 giorni fa no)', await p.textContent('#er-num'), (await p.textContent('#er-num')) === '3');
  const col = await p.$eval('#btn-errori', x => [x.getAttribute('data-col'), getComputedStyle(x).backgroundColor].join(' '));
  c('N03', 'pulsante 🩺 tortora come «📦 Backup»', col, /^alt rgb\(216, 205, 176\)/.test(col));
  await p.click('#btn-errori'); await p.waitForTimeout(400);
  const app = await p.$$eval('.er-app', r => r.map(x => x.innerText.replace(/\s+/g, ' ')));
  c('N04', 'una riga per app: Anagrafiche 3 errori, Fogli ore 1, le altre «non raccoglie ancora gli errori»', app.join(' | '), app.length === 6 && /Anagrafiche 3 errori/.test(app[0]) && /Fogli ore \(TS\) 1 errore .*solo i salvataggi non riusciti/.test(app[4]) && [1, 5].every(i => /non raccoglie ancora gli errori|nessun errore/.test(app[i])));   /* dalla rev 21 Dipendenti e Rendicontazione progetti raccolgono gli errori: «nessun errore» (attesa aggiornata, non aggirata) */
  const righe = await p.$$eval('.er-tab tbody tr', r => r.map(x => x.innerText.replace(/\s+/g, ' ')));
  c('N05', 'elenco dal più recente: database, Fogli ore (mese chiuso), pagina, vecchio', righe.join(' | '), righe.length === 4 && /database/.test(righe[0]) && /Fogli ore.*rifiutato dal database: mese chiuso/.test(righe[1]) && /pagina bloccata/.test(righe[2]) && /errore vecchio/.test(righe[3]));
  c('N06', 'nell\'elenco non compare l\'identificativo del foglio di Fogli ore', String(/UIDPROVA/.test(await p.innerText('#er-velo'))), !/UIDPROVA/.test(await p.innerText('#er-velo')));
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write']);
  await p.click('#er-copia'); await p.waitForTimeout(400);
  const clip = await p.evaluate(() => navigator.clipboard.readText()).catch(() => '');
  c('N07', '«📋 Copia per Claude» copia le 4 righe e dice «Copiato»', clip.split('\n').length + ' righe · ' + (await p.innerText('#er-esito')), clip.split('\n').length === 5 && /pagina integrata rev (19|2\d)/.test(clip) && /Copiato/.test(await p.innerText('#er-esito')));
  p.__no = true; const d0 = p.__d.length; await p.click('#er-svuota'); await p.waitForTimeout(300);
  c('N08', '«🗑️ Svuota l\'elenco» chiede conferma; annullando niente cambia', p.__d[d0], p.__d.length === d0 + 1 && /Svuotare/.test(p.__d[d0]) && (await p.evaluate(() => JSON.parse(localStorage.spazioireos_errori).length)) === 3);
  p.__no = false; await p.click('#er-svuota'); await p.waitForTimeout(300);
  const dopo = await p.evaluate(() => [localStorage.getItem('spazioireos_errori'), JSON.parse(localStorage.getItem('fo_errlog')).length]);
  c('N09', 'confermando si toglie solo il registro comune; quello di Fogli ore resta', JSON.stringify(dopo), dopo[0] === null && dopo[1] === 1);
  c('N10', 'dopo lo svuotamento: pallino 1 (Fogli ore), «Svuota» spento, «Copia» acceso', (await p.textContent('#er-num')) + ' ' + (await p.$eval('#er-svuota', x => x.disabled)) + ' ' + (await p.$eval('#er-copia', x => x.disabled)), (await p.textContent('#er-num')) === '1' && (await p.$eval('#er-svuota', x => x.disabled)) && !(await p.$eval('#er-copia', x => x.disabled)));
  await p.keyboard.press('Escape'); await p.waitForTimeout(200);
  c('N11', 'Esc chiude il riquadro', String(await p.$eval('#er-velo', x => x.classList.contains('aperto'))), !(await p.$eval('#er-velo', x => x.classList.contains('aperto'))));
  // errore scritto da Anagrafiche dentro la pagina integrata: il pallino si aggiorna da solo
  await p.click('#btn-anagrafiche'); await p.waitForTimeout(2500);
  const fr = p.frames().find(f => /\/anag\//.test(f.url()));
  const gsi = fr ? await fr.evaluate(() => !!(window.GSI && GSI.errori)) : false;
  if (fr && gsi) { await fr.evaluate(() => GSI.errori.registra('database', 'permission-denied: prova dal riquadro', '')); await p.waitForTimeout(600); }
  c('N12', 'un errore registrato da Anagrafiche nel riquadro fa salire il pallino da solo (1 → 2)', 'GSI ' + gsi + ' · ' + (await p.textContent('#er-num')), gsi && (await p.textContent('#er-num')) === '2');
  await ctx.close();
  // vuoto
  { const V = await apri('/integrata/', 1280); await V.p.click('#btn-errori'); await V.p.waitForTimeout(300);
    c('N13', 'senza errori: niente pallino, «✔ Nessun errore raccolto», Copia e Svuota spenti', (await V.p.textContent('#er-num')) + '|' + (await V.p.innerText('#er-lista')), (await V.p.textContent('#er-num')) === '' && /Nessun errore raccolto/.test(await V.p.innerText('#er-lista')) && (await V.p.$eval('#er-copia', x => x.disabled)) && (await V.p.$eval('#er-svuota', x => x.disabled)));
    await V.ctx.close(); }
  // telefono
  { const M = await apri('/integrata/', 390, true); const t = await M.p.innerText('#btn-errori'); await M.p.click('#btn-errori'); await M.p.waitForTimeout(300);
    const m = await M.p.evaluate(() => ({ sw: document.documentElement.scrollWidth, box: Math.round(document.querySelector('#er-velo .bk-box').getBoundingClientRect().right), tab: Math.round(document.querySelector('.er-tab').getBoundingClientRect().right), h: Math.round(document.getElementById('btn-errori').getBoundingClientRect().height) }));
    c('N14', '390px: «🩺 Errori 3» alto 40px, riquadro e elenco dentro lo schermo', t.replace(/\s+/g, ' ') + ' · ' + JSON.stringify(m), /Errori\s*3/.test(t) && m.h >= 40 && m.sw <= 390 && m.tab <= m.box);
    await M.ctx.close(); }
  // backup ancora come prima
  { const K = await apri('/integrata/', 1280); await K.p.click('#btn-backup'); await K.p.waitForTimeout(800);
    c('N15', '«📦 Backup» apre ancora il suo riquadro', String(await K.p.$eval('#bk-velo', x => x.classList.contains('aperto'))), await K.p.$eval('#bk-velo', x => x.classList.contains('aperto')));
    await K.ctx.close(); }
  c('N16', '0 errori di pagina', errori.join(' | ') || 'nessuno', errori.length === 0);
  await b.close(); console.log('\n=== int-rev19: ' + ok + ' superati, ' + ko + ' falliti ==='); process.exit(ko ? 1 : 0);
})();
