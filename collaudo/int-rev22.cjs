// int-rev22 — pagina integrata rev 22 (25/12/2026, Fase 2, P1): «📜 Registro delle modifiche» in sola lettura.
// Banco comune (porta 8340) con la FINTA Firebase. Confronto con la rev 21 in /int21/. Dati INVENTATI.
// Uso: NODE_PATH=/opt/node-tools/node_modules node collaudo/int-rev22.cjs
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const BASE = 'http://127.0.0.1:' + (process.env.PORTA || '8340');
let ok = 0, ko = 0; const c = (id, f, e, cond) => { cond ? ok++ : ko++; console.log((cond ? 'OK  ' : 'KO  ') + id + ' | ' + f + ' | ' + String(e).slice(0, 300)); };
const A = 'spazio-ireos-foglio-ore', B = 'rendicontazione-usoint';
const ORA = Date.now(), G = 864e5;
const riga = (ms, x) => Object.assign({ quando: { __ts: ms }, uid: 'ADMIN0001', chi: 'spazioireos@gmail.com', campi: [], nCampi: 0 }, x);
function seme(conB, sessA) {
  const docs = { 'users/ADMIN0001': { role: 'admin' },
    'registro/r1': riga(ORA - 2 * 3600e3, { app: 'Anagrafiche', rev: 'rev 17', azione: 'salvataggio scheda', oggetto: { tipo: 'persona', id: 'AN1', nome: 'ROSSI MARIO', codice: 'ROS1' },
      campi: [{ c: 'Email', p: 'vecchia@prova.it', d: 'nuova@prova.it' }, { c: 'Indirizzo di residenza', p: 'VIA UNO 1', d: 'VIA DUE 2' }, { c: 'CAP di residenza', p: '20100', d: '20126' }, { c: 'Comune di residenza', p: 'MILANO', d: 'MONZA' }, { c: 'Dipendente', p: 'no', d: 'sì' }], nCampi: 5 }),
    'registro/r2': riga(ORA - 26 * 3600e3, { app: 'Titolari P.IVA', rev: 'rev 14', azione: 'modifica incarico', oggetto: { tipo: 'incarico', id: 'I1', nome: 'VERDI LUCA', incarico: 'Laboratorio (dal 12/10/2026)' }, campi: [{ c: 'Tariffa oraria €', p: '23,5', d: '25' }], nCampi: 1 }),
    'registro/r3': riga(ORA - 3 * G, { app: 'Fogli ore', rev: 'rev 49', uid: 'W0000001', chi: 'operatore@prova.it', azione: 'chiusura del mese', oggetto: { tipo: 'mese', uid: 'W0000001', nome: 'GAMMA PROVA', mese: 'novembre 2026' }, campi: [{ c: 'Completamento', p: '', d: 'sì' }], nCampi: 1 }),
    'registro/r4': riga(ORA - 40 * G, { app: 'Anagrafiche', rev: 'rev 17', azione: 'nuova scheda', oggetto: { tipo: 'persona', nome: 'VECCHIA RIGA' }, campi: [{ c: 'Cognome', p: '', d: 'VECCHIA' }], nCampi: 1 }),
    'registro/r5': riga(ORA - 5 * G, { app: 'Anagrafiche', rev: 'rev 17', azione: 'ripristino da backup', oggetto: { tipo: 'archivio', nome: 'backup del 20/12/2026 alle 10.00' }, nCampi: 3, nota: '3 schede riscritte dal file' }) };
  const s = { id: 'r22-' + Math.random(),
    [A]: { reset: true, users: [{ email: 'spazioireos@gmail.com', password: 'prova123', uid: 'ADMIN0001' }, { email: 'operatore@prova.it', password: 'prova123', uid: 'W0000001' }], docs, session: { email: sessA || 'spazioireos@gmail.com', app: '[DEFAULT]' } },
    [B]: { reset: true, users: [{ email: 'christian@prova.it', password: 'usoint1', uid: 'UB000001' }],
      docs: { 'users/UB000001/kv/usoint-idx': { v: '[]' }, 'users/UB000001/registro/u1': riga(ORA - 4 * 3600e3, { uid: 'UB000001', chi: 'christian@prova.it', app: 'Rendicontazione progetti', rev: 'ver192', azione: 'salvataggio lavoro', oggetto: { tipo: 'lavoro', nome: 'PROGETTO PROVA' }, campi: [{ c: 'Ore tot. — ROSSI MARIO', p: '100', d: '120' }], nCampi: 1 }) } } };
  if (conB) s[B].session = { email: 'christian@prova.it', app: 'usointegr' }; if (sessA === null) delete s[A].session; return s;
}
(async () => {
  const b = await chromium.launch();
  async function apri(cart, opz) { opz = opz || {};
    const ctx = await b.newContext({ viewport: { width: opz.w || 1280, height: 900 }, deviceScaleFactor: process.env.FOTO ? 2 : 1, acceptDownloads: true });
    await ctx.addInitScript(a => { window.__FAKEFB_SEED__ = a.s; if (a.att) try { localStorage.setItem('spazioireos_registro_attesa', JSON.stringify(a.att)); } catch (e) {} }, { s: seme(opz.conB, opz.sessA), att: opz.att || null });
    if (opz.deny) await ctx.addInitScript(d => { window.__fakefb = { deny: d }; }, opz.deny);
    const page = await ctx.newPage(); page._err = []; page.on('pageerror', e => page._err.push(e.message)); page._dlg = []; page.on('dialog', d => { page._dlg.push(d.message()); d.accept(); });
    await page.goto(BASE + '/' + cart + '/index.html'); await page.waitForTimeout(900); return { ctx, page }; }
  const aspetta = p => p.waitForFunction(() => !/Leggo il registro/.test(document.getElementById('rg-corpo').textContent), null, { timeout: 10000 }).catch(() => {});
  const righe = p => p.$$eval('.rg-tab tbody tr', rs => rs.map(r => r.innerText.replace(/\s+/g, ' ')));
  const barra = p => p.evaluate(() => { const h = document.querySelector('header.barra'); const n = document.querySelector('nav.pulsanti'); return { h: h.getBoundingClientRect().height, sw: n.scrollWidth > n.clientWidth + 1 }; });

  const V = await apri('int21'); const b21 = await barra(V.page); const bt21 = await V.page.$$eval('nav.pulsanti button', bs => bs.map(x => x.innerText.trim()).join('|')); await V.ctx.close();
  let { ctx, page } = await apri('integrata');
  const b22 = await barra(page); const bt22 = await page.$$eval('nav.pulsanti button', bs => bs.map(x => x.innerText.trim()).join('|'));
  c('G01', 'targhetta rev 22 e pulsante 📜 nella barra (sul computer solo il simbolo)', await page.textContent('.rev') + ' · ' + await page.innerText('#btn-registro'), /^rev (2[2-9]|[3-9]\d) · /.test(await page.textContent('.rev'))   /* rev 22 o successiva */ && (await page.innerText('#btn-registro')).trim() === '📜');
  c('G02', 'barra alta come la rev 21, sei pulsanti uguali, fila che non scorre (1280)', JSON.stringify([b21, b22]), Math.abs(b21.h - b22.h) < 1 && !b22.sw && bt21 === bt22);
  const larghe = []; for (const w of [1300, 1380, 1440, 1700, 1920]) { await page.setViewportSize({ width: w, height: 900 }); await page.waitForTimeout(150); const x = await barra(page); larghe.push(w + ':' + x.h + (x.sw ? ' scorre' : '')); }
  await page.setViewportSize({ width: 1280, height: 900 });
  c('G03', 'anche a 1300 · 1380 · 1440 · 1700 · 1920: barra 62px e fila che non scorre', larghe.join(' '), larghe.every(x => /:62$/.test(x)));
  const pos = await page.evaluate(() => { const t = document.querySelector('.titolo').getBoundingClientRect(), r = document.querySelector('.rev').getBoundingClientRect(), b = document.querySelector('#btn-backup').getBoundingClientRect(), g = document.querySelector('#btn-registro').getBoundingClientRect(), e = document.querySelector('#btn-errori').getBoundingClientRect(); return [r.top >= t.bottom - 1 && Math.abs(r.left - t.left) < 2, g.top >= b.bottom - 1 && Math.abs(g.top - e.top) < 1 && g.right <= e.left]; });
  c('G04', 'targhetta sotto il titolo; 📦 Backup sopra, 📜 e 🩺 sotto affiancati', JSON.stringify(pos), pos[0] && pos[1]);
  await page.click('#btn-registro'); await aspetta(page);
  c('R01', 'riquadro «Registro delle modifiche» con la riga «Solo lettura»', await page.textContent('#rg-velo h2'), /Registro delle modifiche/.test(await page.textContent('#rg-velo h2')) && /Solo lettura/.test(await page.textContent('#rg-velo .bk-nota')));
  let R = await righe(page);
  c('R02', 'ultimi 30 giorni: 4 righe, dalla più recente (la riga di 40 giorni fa no; senza Rendicontazione)', R.map(x => x.slice(0, 60)).join(' || '), R.length === 4 && /ROSSI MARIO/.test(R[0]) && /VERDI LUCA/.test(R[1]) && /GAMMA PROVA/.test(R[2]) && /backup del 20\/12/.test(R[3]) && !R.some(x => /VECCHIA RIGA/.test(x)));
  c('R03', 'una riga: app, rev, chi, persona e codice, azione', R[0], /Anagrafiche rev 17/.test(R[0]) && /amministrazione/.test(R[0]) && /ROS1/.test(R[0]) && /salvataggio scheda/.test(R[0]));
  const st = await page.$eval('.rg-p', e => { const s = getComputedStyle(e); return s.textDecorationLine + ' ' + s.backgroundColor; }), sd = await page.$eval('.rg-d', e => getComputedStyle(e).backgroundColor);
  c('R04', 'prima barrato su rosso tenue, dopo su verde', st + ' / ' + sd, /line-through/.test(st) && /253, 232, 232/.test(st) && /220, 252, 231/.test(sd));
  c('R05', 'si vedono 3 cambiamenti e «▾ altri 2 cambiamenti»', R[0], /Email: vecchia@prova\.it → nuova@prova\.it/.test(R[0]) && /altri 2 cambiamenti/.test(R[0]) && !/Comune di residenza/.test(R[0]));
  await page.click('.rg-altri'); R = await righe(page);
  c('R06', 'premuto: tutti e 5, e «▴ meno»', R[0], /Comune di residenza: MILANO → MONZA/.test(R[0]) && /Dipendente: no → sì/.test(R[0]) && /meno/.test(R[0]));
  c('R07', 'chiusura del mese del lavoratore: chi è l’operatore, mese', R[2], /operatore@prova\.it/.test(R[2]) && /novembre 2026/.test(R[2]) && /chiusura del mese/.test(R[2]));
  c('R08', 'ripristino: la nota «3 schede riscritte dal file»', R[3], /3 schede riscritte dal file/.test(R[3]));
  c('R09', 'riga d’informazione col periodo e Rendicontazione non collegata', await page.textContent('.rg-info'), /4 righe dal \d\d\/\d\d\/\d\d al \d\d\/\d\d\/\d\d/.test(await page.textContent('.rg-info')) && /non collegata/.test(await page.textContent('.rg-info')));
  // filtri
  await page.selectOption('#rg-app', 'Titolari P.IVA'); R = await righe(page);
  c('F01', 'filtro App: solo Titolari P.IVA', R.length + ' ' + (R[0] || '').slice(0, 60), R.length === 1 && /VERDI LUCA/.test(R[0]) && /1 riga su 4/.test(await page.textContent('.rg-info')));
  await page.selectOption('#rg-app', ''); await page.selectOption('#rg-az', 'chiusura del mese'); R = await righe(page);
  c('F02', 'filtro Azione: chiusura del mese', R.length, R.length === 1 && /GAMMA/.test(R[0]));
  await page.selectOption('#rg-az', ''); await page.fill('#rg-cerca', 'monza'); await page.waitForTimeout(500); R = await righe(page);
  c('F03', 'ricerca su persona e valori («monza»), senza maiuscole', R.length, R.length === 1 && /ROSSI/.test(R[0]));
  await page.fill('#rg-cerca', 'nessuno-così'); await page.waitForTimeout(500);
  c('F04', 'nessun risultato: «Nessuna modifica … con questi filtri»', await page.textContent('#rg-corpo'), /Nessuna modifica in questo periodo con questi filtri/.test(await page.textContent('#rg-corpo')) && await page.$eval('#rg-excel', b => b.disabled));
  await page.fill('#rg-cerca', ''); await page.waitForTimeout(500);
  await page.fill('#rg-dal', '01/01/20'); await page.click('#rg-carica'); await aspetta(page); R = await righe(page);
  c('F05', 'periodo più largo + «🔄 Carica»: anche la riga di 40 giorni fa', R.length, R.length === 5 && R.some(x => /VECCHIA RIGA/.test(x)));
  await page.fill('#rg-dal', '31/02/26'); await page.click('#rg-carica'); await page.waitForTimeout(300);
  c('F06', 'data impossibile: avviso, niente letto', await page.textContent('#rg-corpo'), /gg\/mm\/aa/.test(await page.textContent('.rg-ko')));
  await page.fill('#rg-dal', '01/01/20'); await page.click('#rg-carica'); await aspetta(page);
  // Excel
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#rg-excel')]); const f = await dl.path(); const nome = dl.suggestedFilename();
  c('E01', 'Excel: nome «Registro delle modifiche - ggmmmaa - rev22 - HH.MM.xlsx»', nome, /^Registro delle modifiche - \d{2}[a-z]{3}\d{2} - rev(2[2-9]|[3-9]\d) - \d{2}\.\d{2}\.xlsx$/.test(nome));   /* rev 22 o successiva */
  c('E02', 'Excel scaricato', fs.statSync(f).size, fs.statSync(f).size > 4000);
  const scritt = await page.evaluate(() => (window.__fakefb && __fakefb.log || []).filter(o => /set|update|delete|batch|add/i.test(o.op)).length);
  c('S01', 'nessuna scrittura nel database', scritt, scritt === 0);
  c('S02', 'nessun errore di pagina', page._err.join(' | '), page._err.length === 0);
  await ctx.close();
  // con Rendicontazione collegata
  ({ ctx, page } = await apri('integrata', { conB: true })); await page.click('#btn-registro'); await aspetta(page); await page.waitForTimeout(400); R = await righe(page);
  c('U01', 'con Rendicontazione collegata: anche la sua riga', R.length + ' ' + R.map(x => x.slice(0, 40)).join(' || '), R.length === 5 && R.some(x => /Rendicontazione progetti ver192.*PROGETTO PROVA.*Ore tot\. — ROSSI MARIO: 100 → 120/.test(x)) && /e Rendicontazione progetti/.test(await page.textContent('.rg-info')));
  await ctx.close();
  // senza amministratore
  ({ ctx, page } = await apri('integrata', { sessA: 'operatore@prova.it' })); await page.click('#btn-registro'); await page.waitForTimeout(400);
  c('A01', 'account non amministratore: lo dice e chiede la password', await page.textContent('#rg-corpo'), /serve l’accesso dell’amministratore/.test(await page.textContent('#rg-corpo')) && /un altro account/.test(await page.textContent('#rg-corpo')) && !!(await page.$('#rg-pw')));
  await page.fill('#rg-pw', 'prova123'); await page.click('#rg-ok'); await aspetta(page); await page.waitForTimeout(500);
  c('A02', 'con la password giusta si collega e legge', (await righe(page)).length, (await righe(page)).length === 4);
  await ctx.close();
  // lettura negata e righe in attesa
  ({ ctx, page } = await apri('integrata', { deny: [{ coll: 'registro', op: 'read' }], att: [{ dest: 'esterni', uid: 'ADMIN0001', r: {} }, { dest: 'esterni', uid: 'ADMIN0001', r: {} }] })); await page.click('#btn-registro'); await aspetta(page);
  c('N01', 'lettura negata: lo dice (e nomina le regole)', await page.textContent('#rg-corpo'), /Non riesco a leggere il registro: permesso negato/.test(await page.textContent('#rg-corpo')) && /regole del registro/.test(await page.textContent('#rg-corpo')));
  c('N02', 'righe in attesa nel browser: avviso', await page.textContent('#rg-corpo'), /ci sono 2 righe del registro non ancora scritte/.test(await page.textContent('#rg-corpo')));
  await ctx.close();
  // telefono
  ({ ctx, page } = await apri('integrata', { w: 390 })); await page.click('#btn-registro'); await aspetta(page);
  const lw = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
  c('T01', '390px: «📜 Registro» con la parola, niente scorrimento laterale (barra: targhetta sotto il titolo, tre pulsanti su una riga)', (await page.innerText('#btn-registro')).trim() + ' ' + lw, /📜\s*Registro/.test(await page.innerText('#btn-registro')) && lw[0] <= lw[1] + 1);
  const piccole = await page.evaluate(() => Array.from(document.querySelectorAll('#rg-velo *')).filter(e => Array.from(e.childNodes).some(n => n.nodeType === 3 && n.textContent.trim()) && parseFloat(getComputedStyle(e).fontSize) < 12.5).length);
  c('T02', 'nessuna scritta sotto i 12,5px nel riquadro', piccole, piccole === 0);
  if (process.env.FOTO) { await page.screenshot({ path: process.env.FOTO + '/reg-390.png', fullPage: false }); }
  await ctx.close();
  if (process.env.FOTO) { ({ ctx, page } = await apri('integrata', { conB: true })); await page.click('#btn-registro'); await aspetta(page); await page.waitForTimeout(400); await page.click('.rg-altri'); await page.screenshot({ path: process.env.FOTO + '/reg-1280.png' }); await ctx.close(); }
  await b.close(); console.log('\nint-rev22: ' + ok + ' superati, ' + ko + ' falliti'); process.exit(ko ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
