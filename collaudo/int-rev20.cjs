// int-rev20 — pagina integrata rev 20 (23/12/2026, Fase 1): nella finestra «🩺 Errori» anche Collaboratori (rev 42) e Titolari P.IVA (rev 13)
// raccolgono gli errori (prima «non raccoglie ancora gli errori»). Confronto con la rev 19 in /int19/. Dati INVENTATI.
// Uso: PORTA=8340 NODE_PATH=/opt/node-tools/node_modules node collaudo/int-rev20.cjs
const { chromium } = require('playwright');
const PORTA = process.env.PORTA || 8340, B = 'http://127.0.0.1:' + PORTA;
let ok = 0, ko = 0; const c = (id, d, eff, cond) => { cond ? ok++ : ko++; console.log((cond ? 'OK  ' : 'KO  ') + id + ' | ' + d + ' | ' + String(eff).slice(0, 240)); };
const ora = Date.now();
const ERR = [
  { quando: new Date(ora - 2 * 36e5).toISOString(), app: 'Collaboratori', rev: 'rev 42', tipo: 'salvataggio', msg: 'QuotaExceededError: memoria piena', dove: '' },
  { quando: new Date(ora - 4 * 36e5).toISOString(), app: 'Titolari P.IVA', rev: 'rev 13', tipo: 'database', msg: 'permission-denied: Missing or insufficient permissions.', dove: '' }];
(async () => {
  const b = await chromium.launch(); const errori = [];
  async function apri(url, w, semina){
    const ctx = await b.newContext({ viewport: { width: w, height: 800 } });
    if (semina) await ctx.addInitScript(a => { if (!sessionStorage.__s) { localStorage.setItem('spazioireos_errori', JSON.stringify(a)); localStorage.setItem('spazioireos_opoc_pin', '123456'); localStorage.setItem('spazioireos_opoc', '[]'); sessionStorage.__s = 1; } }, ERR);
    const p = await ctx.newPage(); p.on('pageerror', e => errori.push(url + ' ' + e.message)); p.on('dialog', d => d.accept().catch(() => {}));
    await p.goto(B + url); await p.waitForTimeout(1500); return { ctx, p };
  }
  const righe = p => p.$$eval('.er-app', r => r.map(x => x.innerText.replace(/\s+/g, ' ')));
  { const A = await apri('/int19/', 1280, true); await A.p.click('#btn-errori'); await A.p.waitForTimeout(300); const a = await righe(A.p);
    c('V01', 'rev 19: Collaboratori e Titolari P.IVA «non raccoglie ancora gli errori» (i loro errori però sono nell\'elenco)', a[2] + ' | ' + a[3], /non raccog/.test(a[2]) && /non raccog/.test(a[3])); await A.ctx.close(); }
  const { ctx, p } = await apri('/integrata/', 1280, true);
  c('N01', 'targhetta rev 20', await p.textContent('.rev'), /^rev (2\d) · \d{2}[a-z]{3}\d{2}$/.test((await p.textContent('.rev')).trim()));
  c('N02', 'pallino: 2 errori', await p.textContent('#er-num'), (await p.textContent('#er-num')) === '2');
  await p.click('#btn-errori'); await p.waitForTimeout(300); let a = await righe(p);
  c('N03', 'Collaboratori 1 errore, Titolari P.IVA 1 errore', a[2] + ' | ' + a[3], /Collaboratori 1 errore/.test(a[2]) && /Titolari P\.IVA 1 errore/.test(a[3]));
  c('N04', 'Dipendenti e Rendicontazione progetti ancora «non raccoglie ancora gli errori»; Anagrafiche «nessun errore»', a.join(' | '), /non raccog|nessun errore/.test(a[1]) && /non raccog|nessun errore/.test(a[5]) && /nessun errore/.test(a[0]));   /* dalla rev 21 anche Dipendenti e Rendicontazione progetti raccolgono gli errori (attesa aggiornata, non aggirata) */
  const el = await p.$$eval('.er-tab tbody tr', r => r.map(x => x.innerText.replace(/\s+/g, ' ')));
  c('N05', 'elenco: salvataggio di Collaboratori, poi database di Titolari', el.join(' | '), el.length === 2 && /Collaboratori/.test(el[0]) && /salvataggio non riuscito/.test(el[0]) && /Titolari/.test(el[1]));
  await p.keyboard.press('Escape'); await p.waitForTimeout(200);
  // Collaboratori aperto nel riquadro scrive nel registro: il pallino sale
  await p.click('.btn[data-tab="collaboratori"], button:has-text("Collaboratori")'); await p.waitForTimeout(2500);
  const fr = p.frames().find(f => /\/col\//.test(f.url()));
  if (fr) { const pin = await fr.$('#pinInput'); if (pin) { await pin.fill('123456'); await fr.click('.pin-btn'); await fr.waitForTimeout(300); } }
  const gsi = fr ? await fr.evaluate(() => window.GSI && GSI.versione) : null;
  c('N06', 'Collaboratori nel riquadro ha la libreria comune (v1; dalla rev 46 la v2; dalla rev 47 la v3)', String(gsi), gsi === 'v1' || gsi === 'v2' || gsi === 'v3');   /* attesa aggiornata, non aggirata (30/12/2026: Collaboratori rev 47 usa la v3) */
  if (fr) await fr.evaluate(() => { setTimeout(() => { throw new Error('errore di prova dal riquadro'); }, 0); });
  await p.waitForTimeout(800);
  c('N07', 'errore nato in Collaboratori dentro la pagina: il pallino passa da 2 a 3', await p.textContent('#er-num'), (await p.textContent('#er-num')) === '3');
  await p.click('#btn-errori'); await p.waitForTimeout(300); a = await righe(p);
  c('N08', 'la riga di Collaboratori dice 2 errori', a[2], /Collaboratori 2 errori/.test(a[2]));
  await ctx.close();
  { const M = await apri('/integrata/', 390, true); const sw = await M.p.evaluate(() => document.documentElement.scrollWidth);
    c('N09', '390px senza scorrimento laterale', sw, sw <= 390); await M.ctx.close(); }
  const veri = errori.filter(e => !/errore di prova dal riquadro/.test(e));
  c('N10', 'nessun errore di pagina (salvo quello provocato)', veri.join(' | '), veri.length === 0);
  await b.close(); console.log('\nint-rev20: ' + ok + ' superati, ' + ko + ' falliti'); process.exit(ko ? 1 : 0);
})();
