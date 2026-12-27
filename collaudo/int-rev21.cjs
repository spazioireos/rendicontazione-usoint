// int-rev21 — Fase 1, P10 (24/12/2026): la libreria comune v1 entra in Dipendenti (ver252) e in USOINT (ver191); la pagina integrata
// (rev 21) conta anche i loro errori. Confronto con Dipendenti ver251 (/dip251/), USOINT ver190 (/uso190/), integrata rev 20 (/int20/).
// Banco comune con finta Firebase, SOLO DATI INVENTATI. Le copie di confronto si preparano così (dalla cartella collaudo/comune):
//   git -C <repo> show <commit della versione>:index.html > /tmp/x.html ; python3 localizza.py /tmp/x.html .banco/dip251/index.html
// Uso: PORTA=8340 NODE_PATH=/opt/node-tools/node_modules node collaudo/int-rev21.cjs
const K = require('./interconnessioni/ic-01-comune.cjs');
const { URL, FO, USO, ADMIN, PWD, ADMIN_UID } = K;
let ok = 0, ko = 0; const c = (id, d, eff, cond) => { cond ? ok++ : ko++; console.log((cond ? 'OK  ' : 'KO  ') + id + ' | ' + d + ' | ' + String(eff).replace(/\s+/g, ' ').slice(0, 240)); };
const seedDip = { dipendenti: [K.dipendente('d1', 'ROSSI MARIO', { sigla: 'ROS1', ana: { cf: 'RSSMRA80A01F205X', email: 'mario.rossi@prova.it' } }), K.dipendente('d2', 'BETA PROVA')],
  dati: { '2026-10': { d1: { giorni: { '1': 4, '2': 5 } }, d2: { giorni: { '1': 3 } } } }, anni: [2026], version: 4 };
const prj = K.progettoUso('p1', 'PROGETTO PROVA', ['ROSSI MARIO', 'BETA PROVA']);
const seed = { id: 'int-rev21',
  [FO]: { reset: true, users: [{ email: ADMIN, password: PWD, uid: ADMIN_UID }], docs: Object.assign({}, K.utenteFO(ADMIN_UID, ADMIN, 'AMMINISTRAZIONE', 'PROVA', 'admin'), { ['report-ore-mensile/' + ADMIN_UID]: seedDip }) },
  [USO]: { reset: true, users: [{ email: 'uso@prova.it', password: PWD, uid: 'USO0001' }], docs: Object.assign({}, K.kvUso('USO0001', 'usoint-idx', [{ id: 'p1', title: 'PROGETTO PROVA', start: '2026-01', end: '2026-12' }]), K.kvUso('USO0001', 'usoint-p-p1', prj)) } };
const reg = p => p.evaluate(() => { try { return JSON.parse(localStorage.getItem('spazioireos_errori') || '[]'); } catch (e) { return ['?']; } });
const senzaVer = t => t.replace(/ver\d+ · \d{2}[a-z]{3}\d{2}/g, 'VER').replace(/ver\d{3}/g, 'VER').replace(/\s+/g, ' ').trim();
async function apriDip(ctx, path) {
  const p = await K.pagina(ctx); await p.goto(URL + path);
  await p.waitForSelector('.login-box input, .app-header', { timeout: 40000 });
  if (await p.$('.login-box input[type=password]')) { const i = p.locator('.login-box input'); await i.nth(0).fill(ADMIN); await i.nth(1).fill(PWD); await p.click('.login-box button'); }
  await p.waitForSelector('.app-header', { timeout: 40000 }); await K.attesa(1200); return p;
}
async function apriUso(ctx, path) {
  const p = await K.pagina(ctx); await p.goto(URL + path);
  await p.waitForSelector('input[type=email], button', { timeout: 40000 });
  if (await p.$('input[type=password]')) { await p.fill('input[type=email]', 'uso@prova.it'); await p.fill('input[type=password]', PWD); await p.press('input[type=password]', 'Enter'); }
  await K.aspettaTesto(p, /I tuoi Progetti/, 30000); await K.attesa(800); return p;
}
const vista = p => p.evaluate(() => ({ testo: document.body.innerText, pulsanti: [...document.querySelectorAll('button')].filter(b => b.offsetParent).map(b => b.innerText.replace(/\s+/g, ' ').trim()), sw: document.documentElement.scrollWidth, gsi: window.GSI ? GSI.versione : null }));

(async () => {
  const b = await K.chromium.launch();
  /* ===== Dipendenti ===== */
  { const ctx = await K.contesto(b, { seed, viewport: { width: 1500, height: 900 } });
    const A = await apriDip(ctx, 'dip251/'); await K.dipMese(A, 'Ott'); const a = await vista(A); await A.close();
    const p = await apriDip(ctx, 'dip/'); await K.dipMese(p, 'Ott'); const v = await vista(p);
    c('D01', 'ver251 senza libreria, ver252 con la v1; targhetta ver252', a.gsi + ' → ' + v.gsi + ' · ' + (await p.locator('.app-rev').innerText()), a.gsi === null && /^v[123]$/.test(v.gsi) && (+((await p.locator('.app-rev').innerText()).match(/ver(\d+)/)||[0,0])[1]) >= 252);
    c('D02', 'Tabellone: stesso testo della ver251 (salvo la targhetta)', senzaVer(v.testo) === senzaVer(a.testo) ? 'identico' : 'diverso', senzaVer(v.testo) === senzaVer(a.testo));
    c('D03', 'stessi pulsanti, stessa larghezza della pagina', v.pulsanti.length + '/' + a.pulsanti.length + ' · ' + v.sw + '/' + a.sw, JSON.stringify(v.pulsanti) === JSON.stringify(a.pulsanti) && v.sw === a.sw);
    c('D04', 'in uso normale il registro resta vuoto', JSON.stringify(await reg(p)), (await reg(p)).length === 0);
    const cella = p.locator('.cell-in:not([disabled])').nth(5); await cella.click(); await p.keyboard.type('3'); await p.keyboard.press('Tab'); await K.attesa(400);
    await K.dipSalva(p); await K.attesa(800);
    const doc = (await K.dump(p, FO))['report-ore-mensile/' + ADMIN_UID] || {};
    c('D05', 'il 💾 salva come prima (nel cloud), registro vuoto', 'dati nel cloud: ' + Object.keys(doc.dati || {}).join(',') + ' · registro ' + (await reg(p)).length, !!doc.dati && (await reg(p)).length === 0);
    await p.evaluate(() => { window.__fakefb.failWrites = true; });
    await cella.click(); await p.keyboard.press('Control+A'); await p.keyboard.type('4'); await p.keyboard.press('Tab'); await K.attesa(400);
    await K.dipSalva(p); await K.attesa(1200);
    let r = await reg(p);
    c('D06', 'cloud caduto al 💾: avviso di sempre e riga «salvataggio» di Dipendenti ver252', JSON.stringify(r).slice(0, 200), r.some(x => x.app === 'Dipendenti' && +(String(x.rev).match(/\d+/)||[0])[0] >= 252 && x.tipo === 'salvataggio'));
    await p.evaluate(() => { window.__fakefb.failWrites = false; });
    await p.evaluate(() => { setTimeout(() => { throw new Error('prova di errore di mario.rossi@prova.it RSSMRA80A01F205X'); }, 0); }); await K.attesa(500);
    r = await reg(p);
    c('D07', 'un errore di pagina finisce nel registro, senza mail né codice fiscale', r.map(x => x.tipo + ':' + x.msg).join(' | ').slice(0, 220), r.some(x => x.tipo === 'pagina') && !/@|RSSMRA/.test(JSON.stringify(r)));
    const veri = p.__errori.filter(e => !/prova di errore|Failed to get document|offline|unavailable/.test(e));
    c('D08', 'nessun errore di pagina oltre a quelli provocati', veri.join(' | '), veri.length === 0);
    await ctx.close(); }
  /* Dipendenti senza libreria */
  { const ctx = await K.contesto(b, { seed }); await ctx.route('**/gestionale-v*.js', r => r.abort());
    const p = await apriDip(ctx, 'dip/'); await K.dipMese(p, 'Ott');
    const cella = p.locator('.cell-in:not([disabled])').nth(5); await cella.click(); await p.keyboard.type('2'); await p.keyboard.press('Tab'); await K.attesa(400);
    const salvato = await K.dipSalva(p); await K.attesa(800);
    const g = await p.evaluate(() => window.GSI === undefined);
    const veri = p.__errori.filter(e => !/gestionale-v\d|ERR_FAILED|Failed to load resource/.test(e));
    c('D09', 'se la libreria non si carica Dipendenti si apre e salva come prima', 'GSI assente ' + g + ' · salvato ' + salvato + ' · errori ' + veri.length, g && salvato && veri.length === 0);
    await ctx.close(); }
  /* ===== USOINT ===== */
  { const ctx = await K.contesto(b, { seed, viewport: { width: 1280, height: 900 } });
    const A = await apriUso(ctx, 'uso190/'); const a = await vista(A); await A.close();
    const p = await apriUso(ctx, 'uso/'); const v = await vista(p);
    c('U01', 'ver190 senza libreria, ver191 con la v1', a.gsi + ' → ' + v.gsi, a.gsi === null && /^v[123]$/.test(v.gsi));
    c('U02', 'Home: stesso testo e stessi pulsanti della ver190 (salvo la targhetta)', senzaVer(v.testo) === senzaVer(a.testo) && JSON.stringify(v.pulsanti) === JSON.stringify(a.pulsanti) ? 'identici' : senzaVer(v.testo).slice(0, 120) + ' // ' + senzaVer(a.testo).slice(0, 120), senzaVer(v.testo) === senzaVer(a.testo) && JSON.stringify(v.pulsanti) === JSON.stringify(a.pulsanti));
    c('U03', 'targhetta ver191 · 24dic26', v.testo.match(/ver\d+ · \d+[a-z]+\d+/), +((v.testo.match(/ver(\d+) · \d+[a-z]+\d+/)||[0,0])[1]) >= 191);
    await p.locator('text=PROGETTO PROVA').first().click(); await K.attesa(1500);
    c('U04', 'in uso normale (Home e scheda del lavoro) il registro resta vuoto', JSON.stringify(await reg(p)), (await reg(p)).length === 0);
    await p.evaluate(() => LS.set('usoint-prova-r21', '1')); await K.attesa(2200);
    const kv = (await K.dump(p, USO))['users/USO0001/kv/usoint-prova-r21'];
    c('U05', 'scrittura nel cloud come prima, registro vuoto', JSON.stringify(kv) + ' · registro ' + (await reg(p)).length, kv && kv.v === '1' && (await reg(p)).length === 0);
    await p.evaluate(() => { window.__fakefb.failWrites = true; LS.set('usoint-prova-r21', '2'); }); await K.attesa(2500);
    let r = await reg(p);
    c('U06', 'scrittura nel cloud caduta: «⚠ Errore sincronizzazione cloud» come prima e riga «salvataggio» di Rendicontazione progetti ver191', JSON.stringify(r).slice(0, 200), r.some(x => x.app === 'Rendicontazione progetti' && +(String(x.rev).match(/\d+/)||[0])[0] >= 191 && x.tipo === 'salvataggio'));
    await p.evaluate(() => { window.__fakefb.failWrites = false; setTimeout(() => { throw new Error('prova di errore USOINT'); }, 0); }); await K.attesa(500);
    r = await reg(p);
    c('U07', 'un errore di pagina finisce nel registro', r.map(x => x.tipo).join(','), r.some(x => x.tipo === 'pagina' && /prova di errore USOINT/.test(x.msg)));
    const veri = p.__errori.filter(e => !/prova di errore|Firebase write error|offline|unavailable/.test(e));
    c('U08', 'nessun errore di pagina oltre a quelli provocati', veri.join(' | '), veri.length === 0);
    await ctx.close(); }
  { const ctx = await K.contesto(b, { seed }); await ctx.route('**/gestionale-v*.js', r => r.abort());
    const p = await apriUso(ctx, 'uso/'); await p.evaluate(() => LS.set('usoint-prova-r21', '3')); await K.attesa(2200);
    const kv = (await K.dump(p, USO))['users/USO0001/kv/usoint-prova-r21'];
    const veri = p.__errori.filter(e => !/gestionale-v\d|ERR_FAILED|Failed to load resource/.test(e));
    c('U09', 'se la libreria non si carica USOINT si apre e salva come prima', JSON.stringify(kv) + ' · errori ' + veri.length, kv && kv.v === '3' && veri.length === 0 && await p.evaluate(() => window.GSI === undefined));
    await ctx.close(); }
  /* ===== Pagina integrata ===== */
  { const ora = Date.now();
    const ERR = [{ quando: new Date(ora - 36e5).toISOString(), app: 'Dipendenti', rev: 'ver252', tipo: 'salvataggio', msg: 'unavailable: offline', dove: '' },
      { quando: new Date(ora - 2 * 36e5).toISOString(), app: 'Rendicontazione progetti', rev: 'ver191', tipo: 'database', msg: 'permission-denied', dove: '' }];
    const ctx = await K.contesto(b, { ls: { spazioireos_errori: JSON.stringify(ERR) } });
    const righe = p => p.$$eval('.er-app', r => r.map(x => x.innerText.replace(/\s+/g, ' ')));
    const A = await K.pagina(ctx); await A.goto(URL + 'int20/'); await K.attesa(1200); await A.click('#btn-errori'); await K.attesa(300); const a = await righe(A);
    c('I01', 'rev 20: Dipendenti e Rendicontazione progetti «non raccoglie ancora gli errori»', a[1] + ' | ' + a[5], /non raccog/.test(a[1]) && /non raccog/.test(a[5])); await A.close();
    const p = await K.pagina(ctx); await p.goto(URL + 'integrata/'); await K.attesa(1200);
    c('I02', 'targhetta rev 21 · 24dic26', await p.textContent('.rev'), +(((await p.textContent('.rev')).match(/^\s*rev (\d+) · /)||[0,0])[1]) >= 21);
    await p.click('#btn-errori'); await K.attesa(300); const v = await righe(p);
    c('I03', 'Dipendenti 1 errore, Rendicontazione progetti 1 errore; nessuna app «non raccoglie ancora»', v.join(' | '), /Dipendenti 1 errore/.test(v[1]) && /Rendicontazione progetti 1 errore/.test(v[5]) && !v.some(x => /non raccog/.test(x)));
    c('I04', 'pallino: 2 errori', await p.textContent('#er-num'), (await p.textContent('#er-num')) === '2');
    await p.keyboard.press('Escape'); await p.setViewportSize({ width: 390, height: 844 }); await K.attesa(300);
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    c('I05', '390px senza scorrimento laterale', sw, sw <= 390);
    c('I06', 'nessun errore di pagina', p.__errori.join(' | '), p.__errori.length === 0);
    await ctx.close(); }
  await b.close(); console.log('\nint-rev21: ' + ok + ' superati, ' + ko + ' falliti'); process.exit(ko ? 1 : 0);
})();
