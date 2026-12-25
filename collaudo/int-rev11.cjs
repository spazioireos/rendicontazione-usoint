// int-rev11 — pagina integrata rev 11, F2 dell'audit del 10/12/2026 (Christian: «sì»): «📦 Backup».
// Banco comune (porta 8340, finta Firebase), stessa origine delle app; confronto con la rev 10 in /int10/.
// Dati INVENTATI scritti nel localStorage del banco. Per ogni app: il file scaricato è nello stesso formato del backup
// dell'app (confronto col backup fatto dall'app) e l'app lo accetta col suo ripristino.  Uso: node collaudo/int-rev11.cjs
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const BASE = 'http://127.0.0.1:' + (process.env.PORTA || '8340');
const OUT = process.env.INT_OUT || path.join(__dirname, 'out', 'int-rev11'); fs.mkdirSync(OUT, { recursive: true });
let ok = 0, ko = 0;
const c = (id, f, a, e, cond) => { cond ? ok++ : ko++; console.log((cond ? 'OK  ' : 'KO  ') + id + ' | ' + f + ' | atteso: ' + a + ' | effettivo: ' + String(e).slice(0, 260)); };
const TPL = 'MODELLO-' + 'x'.repeat(200);
const OPS = [{ sheet: 'ALFA PROVA', name: 'ALFA PROVA', years: { '2026': { default_rate: 20, services: [{ name: 'S1', residual: 0, hours: [3,0,0,0,0,0,0,0,0,0,0,0], rate: 20 }], payments: [] } } },
             { sheet: 'BETA PROVA', name: 'BETA PROVA', years: { '2026': { default_rate: 18, services: [{ name: 'S2', residual: 0, hours: [0,5,0,0,0,0,0,0,0,0,0,0], rate: 18 }], payments: [] } } }];
const DIP = { version: 4, anni: [2026], dipendenti: [{ id: 'd1', nome: 'GAMMA PROVA', oreSett: 18, livello: 'D1', dataAssunzione: '01/01/2025', colore: '#00B0F0', ana: {} }], dati: { '2026-01': { d1: { giorni: { 5: 3, 6: 'FERIE' }, nota: '' } } } };
const USO_IDX = [{ id: 'p1', title: 'PROGETTO PROVA', start: '2026-01-01', end: '2026-12-31' }];
const USO_P = { id: 'p1', title: 'PROGETTO PROVA', personnel: [], beni: [] };
const SEME = { spazioireos_opoc: JSON.stringify(OPS), spazioireos_opoc_pin: '123456', spazioireos_opoc_listino: JSON.stringify([{ nome: 'ALFA PROVA', ruolo: 'EDUCATORE' }]),
  spazioireos_opoc_belfiore: JSON.stringify({ 'PAESE PROVA': 'Z999' }), spazioireos_opoc_modello: JSON.stringify({ nome: 'm.docx', b64: 'UEsDBA==' }),
  spazioireos_reportore_v1: JSON.stringify(DIP), spazioireos_contratto_template_v1: TPL, spazioireos_proroga_template_v1: TPL + 'P',
  'usoint-idx': JSON.stringify(USO_IDX), 'usoint-p-p1': JSON.stringify(USO_P), 'usoint-orelav': JSON.stringify({ 'gamma prova': { 2026: [3,0,0,0,0,0,0,0,0,0,0,0] } }) };
(async () => {
  const b = await chromium.launch();
  async function ctxCon(seme, w) {
    const ctx = await b.newContext({ viewport: { width: w || 1280, height: 900 }, acceptDownloads: true });
    await ctx.addInitScript(f => { window.__FAKEFB_SEED__ = f; }, { id: 'int-rev11', 'spazio-ireos-foglio-ore': { reset: true, users: [{ email: 'spazioireos@gmail.com', password: 'prova123', uid: 'ADMIN0001' }], docs: { 'users/ADMIN0001': { role: 'admin', name: 'AMMINISTRAZIONE PROVA', email: 'spazioireos@gmail.com' }, 'report-ore-mensile/ADMIN0001': { version: 4, anni: [2026], dipendenti: [{ id: 'z9', nome: 'ZETA CLOUD', colore: '#FFC000' }], dati: {} } } }, 'rendicontazione-usoint': { reset: true, users: [{ email: 'uso@prova.it', password: 'prova123', uid: 'USO1' }], docs: { 'users/USO1/kv/usoint-idx': { v: SEME['usoint-idx'] }, 'users/USO1/kv/usoint-p-p1': { v: SEME['usoint-p-p1'] } } } });
    await ctx.addInitScript(s => { try { if (s && !localStorage.getItem('__seme_int11')) { localStorage.setItem('__seme_int11', '1'); for (const k in s) localStorage.setItem(k, s[k]); } } catch (e) {} }, seme);
    const page = await ctx.newPage(); page._err = []; page.on('pageerror', e => page._err.push(e.message)); page.on('dialog', d => d.accept());
    return { ctx, page };
  }
  // --- rev 10: nessun pulsante ---
  { const { ctx, page } = await ctxCon(SEME); await page.goto(BASE + '/int10/index.html'); await page.waitForTimeout(800);
    c('I00', 'Confronto: la rev 10 non ha il pulsante «📦 Backup»', 'assente', await page.locator('#btn-backup').count(), await page.locator('#btn-backup').count() === 0); await ctx.close(); }
  const { ctx, page } = await ctxCon(SEME);
  await page.goto(BASE + '/integrata/index.html'); await page.waitForTimeout(1200);
  const REVI = (fs.readFileSync(path.join(__dirname, '..', 'integrata', 'index.html'), 'utf8').match(/rev \d+ · \d{2}[a-z]{3}\d{2}/) || [''])[0];
  c('I01', 'Targhetta', REVI, await page.textContent('.rev'), (await page.textContent('.rev')).indexOf(REVI) >= 0);
  const g = await page.evaluate(() => { const p = document.querySelector('.pulsanti'), bk = document.querySelector('#btn-backup').getBoundingClientRect(), rv = document.querySelector('.rev').getBoundingClientRect();
    return { barra: Math.round(document.querySelector('.barra').getBoundingClientRect().height), scorre: p.scrollWidth > p.clientWidth + 1, bkH: Math.round(bk.height), sotto: (bk.top >= rv.bottom - 1 && Math.abs(bk.left - rv.left) < 2) || (bk.left >= rv.right - 1 && bk.top < rv.bottom),   /* rev 22: la targhetta sta sotto il titolo e «📦 Backup» alla sua destra (attesa aggiornata, non aggirata) */ btn: Math.round(document.querySelector('.btn').getBoundingClientRect().height), sw: document.documentElement.scrollWidth }; });
  c('I02', 'A 1280px: «📦 Backup» sotto la targhetta, barra ancora 62px su una riga, i cinque pulsanti tutti visibili (alti 48px)', 'sotto, 62px, non scorre, 48px', JSON.stringify(g), g.sotto && g.barra === 62 && !g.scorre && g.btn === 48 && g.sw <= 1280);
  const prima = await page.evaluate(() => JSON.stringify(Object.keys(localStorage).sort().map(k => [k, localStorage.getItem(k)])));
  await page.click('#btn-backup'); await page.waitForTimeout(200);
  const righe = await page.$$eval('#bk-righe .bk-riga', rr => rr.map(r => r.innerText.replace(/\s+/g, ' ').trim()));
  c('I03', 'Riquadro: tre app con i loro numeri, più la riga di Fogli ore e Anagrafiche', 'Collaboratori 2 schede · Rendicontazione 1 lavoro · Dipendenti 1 dipendente', righe.join(' | '),
    /* rev 18: righe in tre parti (browser, cloud, Drive); senza collegamento al cloud Rendicontazione e Dipendenti restano la copia del browser */
    righe.some(r => /^Collaboratori 2 schede/.test(r)) && righe.some(r => /^Rendicontazione progetti copia di questo browser \(1 lavoro\)/.test(r)) && righe.some(r => /^Dipendenti copia di questo browser \(1 dipendente/.test(r)) && righe.some(r => /^Fogli ore collega il progetto/.test(r)));
  const files = {};
  for (const [i, k] of [['Collaboratori', 'col'], ['Rendicontazione progetti', 'uso'], ['Dipendenti', 'dip']]) {   // rev 18: la riga si cerca per nome
    const [dl] = await Promise.all([page.waitForEvent('download'), page.locator('#bk-righe .bk-riga').filter({ has: page.locator('.bk-nome', { hasText: new RegExp('^' + i) }) }).first().locator('button').click()]);
    const p = path.join(OUT, dl.suggestedFilename()); await dl.saveAs(p); files[k] = { nome: dl.suggestedFilename(), dati: JSON.parse(fs.readFileSync(p, 'utf8')) };
  }
  const reNome = /^Backup di tutto - (Collaboratori|Rendicontazione progetti|Dipendenti) - \d{2}(gen|feb|mar|apr|mag|giu|lug|ago|set|ott|nov|dic)\d{2} - rev(1[1-9]|[2-9]\d) - \d{2}\.\d{2}\.json$/;
  c('I04', 'Nomi dei file secondo la convenzione', 'Backup di tutto - App - ggmmmaa - revN - HH.MM.json', Object.values(files).map(f => f.nome).join(' | '), Object.values(files).every(f => reNome.test(f.nome)));
  // scarica tutti
  const visti = []; page.on('download', d => visti.push(d.suggestedFilename()));
  await page.click('#bk-tutti'); await page.waitForTimeout(2000);
  c('I05', '«Scarica tutti» scarica i tre file', '3 file', visti.length + ': ' + visti.join(' | '), visti.length === 3);
  // nessuna scrittura
  await page.keyboard.press('Escape'); await page.waitForTimeout(150);
  c('I06', 'Esc chiude il riquadro', 'chiuso', await page.evaluate(() => document.getElementById('bk-velo').className), !(await page.evaluate(() => document.getElementById('bk-velo').classList.contains('aperto'))));
  const dopo0 = await page.evaluate(() => JSON.stringify(Object.keys(localStorage).sort().map(k => [k, localStorage.getItem(k)])));
  c('I15', 'La pagina integrata non scrive niente nel browser', 'localStorage identico', prima === dopo0 ? 'identico' : 'CAMBIATO', prima === dopo0 || (() => { const a = JSON.parse(prima).filter(x => x[0] !== 'spazioireos_integrato_tab'), z = JSON.parse(dopo0).filter(x => x[0] !== 'spazioireos_integrato_tab'); return JSON.stringify(a) === JSON.stringify(z); })());
  // --- Collaboratori: confronto col backup fatto dall'app e ripristino accettato ---
  const pc = await ctx.newPage(); pc.on('dialog', d => d.accept());
  await pc.goto(BASE + '/col/index.html'); await pc.waitForTimeout(600);
  const inp = await pc.$('#pinInput'); if (inp) { await inp.fill('123456'); await pc.click('.pin-btn'); await pc.waitForTimeout(300); }
  const natC = await pc.evaluate(() => pacchetto());
  const fc = files.col.dati; const senza = o => { const x = JSON.parse(JSON.stringify(o)); delete x.creato; return JSON.stringify(x); };
  c('I07', 'Collaboratori: file = backup dell’app (pacchetto opoc-3), tranne la data di creazione', 'identico', senza(fc) === senza(natC) ? 'identico' : 'DIVERSO', senza(fc) === senza(natC));
  const accC = await pc.evaluate(t => { const pk = scartaSicuro(t); return pk ? pk.operatori.length : 'rifiutato'; }, JSON.stringify(fc));
  c('I08', 'Collaboratori: il suo ripristino accetta il file', '2 operatori', accC, accC === 2);
  // --- USOINT: stesso formato e accettato ---
  const fu = files.uso.dati;
  c('I09', 'Rendicontazione progetti: __schema 1, __app USOINT, tutte e sole le chiavi usoint* del browser con i loro valori', 'schema 1, 3 chiavi uguali',
    `${fu.__schema} ${fu.__app} ${Object.keys(fu).filter(k => k.indexOf('usoint') === 0).length}`, fu.__schema === 1 && fu.__app === 'USOINT' && ['usoint-idx', 'usoint-p-p1', 'usoint-orelav'].every(k => fu[k] === SEME[k]) && Object.keys(fu).filter(k => k.indexOf('usoint') === 0).length === 3);
  const pu = await ctx.newPage(); const dlg = []; pu.on('dialog', d => { dlg.push(d.message()); d.dismiss(); });
  await pu.goto(BASE + '/uso/'); await pu.waitForSelector('input[type=email], button', { timeout: 40000 });
  if (await pu.$('input[type=password]')) { await pu.fill('input[type=email]', 'uso@prova.it'); await pu.fill('input[type=password]', 'prova123'); await pu.press('input[type=password]', 'Enter'); }
  try { await pu.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 }); } catch (e) {}
  await pu.waitForTimeout(600);
  const uRip = await pu.locator('button', { hasText: 'Ripristina backup' }).count();
  if (uRip) { const [fch] = await Promise.all([pu.waitForEvent('filechooser'), pu.locator('button', { hasText: 'Ripristina backup' }).first().click()]); await fch.setFiles(path.join(OUT, files.uso.nome)); await pu.waitForTimeout(800); }
  c('I10', 'Rendicontazione progetti: il ripristino dell’app riconosce il file e chiede conferma (annullata: niente toccato)', 'domanda di conferma, nessun «non valido»', (uRip ? '' : 'pulsante non trovato · ') + dlg.join(' / ').slice(0, 200), uRip && dlg.length && !/non valido|nessun dato di USOINT|NON ho toccato/.test(dlg[0]));
  // --- Dipendenti: stesso contenuto della copia locale + modelli, version 4, accettato dall'import ---
  const fd = files.dip.dati;
  c('I11', 'Dipendenti: stato del browser + modelli (c, p), version 4', 'version 4, 1 dipendente, modelli c e p', `${fd.version} ${fd.dipendenti.length} ${Object.keys(fd.modelli || {}).join(',')}`, fd.version === 4 && fd.dipendenti[0].nome === 'GAMMA PROVA' && fd.modelli.c === TPL && fd.modelli.p === TPL + 'P' && !fd.modelli.t && JSON.stringify(fd.dati) === JSON.stringify(DIP.dati));
  const pd = await ctx.newPage(); const td = []; pd.on('dialog', d => { td.push(d.message()); d.accept(); });
  await pd.goto(BASE + '/dip/'); await pd.waitForSelector('.login-box input, .app-header', { timeout: 40000 });
  if (await pd.$('.login-box input[type=password]')) { const inp = pd.locator('.login-box input'); await inp.nth(0).fill('spazioireos@gmail.com'); await inp.nth(1).fill('prova123'); await pd.click('.login-box button'); }
  await pd.waitForSelector('.app-header', { timeout: 40000 }); await pd.waitForTimeout(1200);
  const primaD = await pd.evaluate(() => document.body.innerText.indexOf('ZETA CLOUD') >= 0);
  await pd.setInputFiles('input.hidden-file', path.join(OUT, files.dip.nome)); await pd.waitForTimeout(2500);
  const dopoD = await pd.evaluate(() => ({ gamma: document.body.innerText.indexOf('GAMMA PROVA') >= 0, toast: document.body.innerText.match(/Backup JSON (importato|non valido)[^\n]*/) ? document.body.innerText.match(/Backup JSON (importato|non valido)[^\n]*/)[0] : '' }));
  c('I12', 'Dipendenti: l’import dell’app accetta il file e mostra i dati del backup (prima c’era la persona del cloud)', 'importato, GAMMA PROVA a video', `prima ZETA ${primaD} · ${JSON.stringify(dopoD)}`, primaD && dopoD.gamma && /importato/.test(dopoD.toast));
  // --- browser vuoto ---
  const v = await ctxCon({ x: '1' });
  await v.page.goto(BASE + '/integrata/index.html'); await v.page.waitForTimeout(800);
  await v.page.click('#btn-backup'); await v.page.waitForTimeout(200);
  const vr = await v.page.$$eval('#bk-righe .bk-riga', rr => rr.map(r => r.innerText.replace(/\s+/g, ' ')));
  c('I13', 'Browser senza dati: «nessun dato salvato in questo browser», nessun pulsante Scarica, niente «Scarica tutti»', '3 righe senza dati',
    vr.join(' | '), ['Collaboratori', 'Dipendenti', 'Rendicontazione progetti'].every(n => vr.some(r => r.indexOf(n + ' nessun dato') === 0)) && (await v.page.locator('#bk-righe button', { hasText: 'Scarica' }).count()) === 0 && !(await v.page.isVisible('#bk-tutti')));   // rev 18: restano «🔑 Collega» e «🔄 Guarda nel Drive»
  await v.ctx.close();
  // 390px
  const t = await ctxCon(SEME, 390);
  await t.page.goto(BASE + '/integrata/index.html'); await t.page.waitForTimeout(800);
  const g3 = await t.page.evaluate(() => ({ sw: document.documentElement.scrollWidth, vis: !!document.getElementById('btn-backup').getBoundingClientRect().width }));
  await t.page.click('#btn-backup'); await t.page.waitForTimeout(200);
  const box = await t.page.evaluate(() => { const r = document.querySelector('.bk-box').getBoundingClientRect(); return { l: r.left, r: r.right, sw: document.documentElement.scrollWidth, piccole: Array.from(document.querySelectorAll('.bk-box *')).filter(e => e.childElementCount === 0 && e.textContent.trim() && parseFloat(getComputedStyle(e).fontSize) < 12.5).length }; });
  if (process.env.INT_PNG) { await t.page.screenshot({ path: process.env.INT_PNG + '/int-rev11-390.png' }); await page.click('#btn-backup'); await page.waitForTimeout(200); await page.screenshot({ path: process.env.INT_PNG + '/int-rev11-1280.png', clip: { x: 0, y: 0, width: 1280, height: 560 } }); }
  c('I14', 'A 390px: pulsante visibile, riquadro dentro lo schermo, nessuna scritta sotto 12,5px', 'dentro, 0 piccole', JSON.stringify(g3) + ' ' + JSON.stringify(box), g3.vis && g3.sw <= 390 && box.l >= 0 && box.r <= 391 && box.sw <= 390 && box.piccole === 0);
  await t.ctx.close();
  c('I99', 'Nessun errore nella pagina integrata', '0', page._err.join('|') || '0', page._err.length === 0);
  await b.close();
  console.log('int-rev11: ' + ok + ' superati, ' + ko + ' falliti');
  process.exit(ko ? 1 : 0);
})().catch(e => { console.error('ERRORE SCRIPT', e); process.exit(2); });
