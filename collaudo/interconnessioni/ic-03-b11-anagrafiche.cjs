// COLLAUDO DI LIVELLO B — B11: Dipendenti e Collaboratori → Anagrafiche, con i dati PRODOTTI DALLE APP VERE
// (fa-fase1.cjs usa un documento e un backup costruiti a mano). SOLO DATI INVENTATI.
// Banco comune (porta 8340, serve anche /anag/). Uso: NODE_PATH=/opt/node-tools/node_modules node ic-03-b11-anagrafiche.cjs [porta]
const K = require('./ic-01-comune.cjs');
const { chk, riga, FO, ADMIN, PWD, ADMIN_UID } = K;
const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '..', 'out'); try { fs.mkdirSync(OUT, { recursive: true }); } catch (e) {}
const ana = (c, n, x) => Object.assign({ cognome: c, nome: n }, x || {});
const DIP = { version: 4, anni: [2026], dipendenti: [
  { id: 'd1', nome: 'ROSSI MARIO', sigla: 'ROS1', ana: ana('ROSSI', 'MARIO', { cf: 'RSSMRA80A01F205X', email: 'rossi@esempio.it' }) },
  { id: 'd2', nome: 'BIANCHI ANNA', ana: ana('BIANCHI', 'ANNA', { cf: 'BNCNNA85M41F205Y', email: 'anna@esempio.it' }) }
], dati: {} };
const seed = { id: 'ic03-b11', [FO]: { reset: true, users: [{ email: ADMIN, password: PWD, uid: ADMIN_UID }],
  docs: { ['users/' + ADMIN_UID]: { role: 'admin', name: 'AMMINISTRAZIONE' }, ['report-ore-mensile/' + ADMIN_UID]: DIP } } };
const op = (nome, an) => ({ sheet: nome, name: nome, anag: an, years: { '2026': { default_rate: 20, services: [{ name: 'SERVIZIO', residual: 0, hours: [5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], rate: 20 }], payments: [] } } });
const opoc = [op('BIANCHI ANNA', ana('BIANCHI', 'ANNA', { cf: 'BNCNNA85M41F205Y', email: 'anna.bianchi@altro.it', indDom: 'VIA DUE 2', atti: [{ qualifica: 'EDUCATORE' }] })),
  op('NERI PIA', ana('NERI', 'PIA', { cf: 'NREPIA90A41F205Z', luogoNascita: 'MILANO' }))];
const ls = { spazioireos_opoc: JSON.stringify(opoc), spazioireos_opoc_pin: '123456' };
const anagDb = pg => pg.evaluate(p => { const d = __fakefb.dump(p); const o = {}; Object.keys(d).filter(k => /^anagrafiche\//.test(k)).forEach(k => o[k.slice(12)] = d[k]); return o; }, FO);
const perNome = (o, n) => Object.values(o).filter(a => (a.cognome + ' ' + a.nome) === n);

(async () => {
  const browser = await K.chromium.launch();
  const ctx = await K.contesto(browser, { seed, ls });
  const pagine = [];
  /* 1) Dipendenti: si cambia l'email di ROSSI in ANAGRAFICA e si salva col 💾 (scrittura vera dell'app) */
  const dip = await K.pagina(ctx); pagine.push(dip);
  await K.loginDip(dip);
  await dip.locator('.tabs .tab').nth(13).click(); await K.attesa(800);
  await dip.locator('.ana-wrap button').filter({ hasText: 'ROSSI MARIO' }).first().click(); await K.attesa(400);
  const campo = dip.locator('.ana-sheet .field').filter({ has: dip.locator('label', { hasText: /^Email$/ }) }).first().locator('input').first();
  await campo.click(); await campo.press('Control+a'); await campo.press('Delete'); await dip.keyboard.type('mario.nuova@esempio.it', { delay: 5 }); await campo.press('Tab');
  await K.attesa(300); await K.dipSalva(dip); await K.attesa(800);
  const docDip = (await K.dump(dip, FO))['report-ore-mensile/' + ADMIN_UID] || {};
  const rossiDip = (docDip.dipendenti || []).find(x => x.id === 'd1') || {};
  chk('B11-01', 'Dipendenti (💾)', 'Firestore report-ore-mensile', 'email di ROSSI scritta dall\'app', 'mario.nuova@esempio.it', (rossiDip.ana || {}).email, (rossiDip.ana || {}).email === 'mario.nuova@esempio.it');

  /* 2) Collaboratori: backup scaricato dall'app vera (⬇ Backup) */
  const col = await K.pagina(ctx); pagine.push(col);
  await K.loginCol(col);
  await col.evaluate(() => { A.v = 'cover'; render(); }); await K.attesa(300);
  const [dl] = await Promise.all([col.waitForEvent('download', { timeout: 15000 }), col.evaluate(() => expJSON())]);
  const fileCol = path.join(OUT, 'ic03-backup-collaboratori.json'); await dl.saveAs(fileCol);
  let bk = {}; try { bk = JSON.parse(fs.readFileSync(fileCol, 'utf8')); } catch (e) {}
  chk('B11-02', 'Collaboratori (⬇ Backup)', 'file JSON', 'backup prodotto dall\'app', 'formato opoc-3 con 2 operatori e le loro anagrafiche', (bk.formato || '?') + ' · ' + ((bk.operatori || []).length), bk.formato === 'opoc-3' && (bk.operatori || []).length === 2 && ((bk.operatori || [])[0].anag || {}).cf === 'BNCNNA85M41F205Y');
  const colPrima = await col.evaluate(() => localStorage.getItem('spazioireos_opoc'));

  /* 3) Anagrafiche: trasferimento da Dipendenti (stesso accesso [DEFAULT] dell'amministratore) */
  const an = await K.pagina(ctx); pagine.push(an);
  await an.goto(K.URL + 'anag/');
  await an.waitForSelector('#btnSalva, #lgMail', { timeout: 20000 });
  if (await an.$('#lgMail')) { await an.fill('#lgMail', ADMIN); await an.fill('#lgPwd', PWD); await an.click('#lgOk'); await an.waitForSelector('#btnSalva', { timeout: 15000 }); }
  await K.attesa(500);
  await K.pulisciLog(an);
  await an.click('#btnDaDip'); await an.waitForSelector('#pianoOk', { timeout: 10000 });
  const pianoD = await an.innerText('#modale-corpo');
  chk('B11-03', 'Dipendenti', 'Anagrafiche (piano)', 'persone lette dal documento salvato da Dipendenti', '2 persone, 2 schede nuove', pianoD.slice(0, 120), /Ho trovato 2 persone: 2 diventano schede nuove/.test(pianoD));
  await an.click('#pianoOk'); await K.attesa(300);
  await an.click('#btnSalva'); await K.attesa(1000);
  let d = await anagDb(an);
  const ro = perNome(d, 'ROSSI MARIO')[0] || {};
  chk('B11-04', 'Dipendenti', 'Anagrafiche (Firestore)', 'email modificata in Dipendenti arriva nella scheda', 'mario.nuova@esempio.it, legame dip=d1, codice ROS1', [ro.email, (ro.legami || {}).dip, ro.codice].join(' · '), ro.email === 'mario.nuova@esempio.it' && (ro.legami || {}).dip === 'd1' && ro.codice === 'ROS1');

  /* 4) Anagrafiche: trasferimento dal backup VERO di Collaboratori */
  const [fc] = await Promise.all([an.waitForEvent('filechooser'), an.click('#btnDaCol')]); await fc.setFiles(fileCol);
  await an.waitForSelector('#pianoOk', { timeout: 10000 });
  const pianoC = await an.innerText('#modale-corpo');
  chk('B11-05', 'Collaboratori (backup)', 'Anagrafiche (piano)', 'abbinamento', 'BIANCHI si unisce (stesso CF), NERI nuova', pianoC.replace(/\s+/g, ' ').slice(0, 220), /BIANCHI ANNA[\s\S]*si unisce a BIANCHI ANNA[\s\S]*stesso codice fiscale/.test(pianoC) && /NERI PIA[\s\S]*scheda nuova/.test(pianoC));
  await an.click('#pianoOk'); await K.attesa(300); await an.click('#btnSalva'); await K.attesa(1000);
  d = await anagDb(an);
  const bi = perNome(d, 'BIANCHI ANNA'), ne = perNome(d, 'NERI PIA')[0] || {};
  const b0 = bi[0] || {};
  chk('B11-06', 'Collaboratori', 'Anagrafiche', 'una sola scheda per chi è in tutte e due', '1 scheda BIANCHI, dip+col, legami d2 e «BIANCHI ANNA»', bi.length + ' · ' + JSON.stringify(b0.legami), bi.length === 1 && b0.dip && b0.col && (b0.legami || {}).dip === 'd2' && (b0.legami || {}).col === 'BIANCHI ANNA');
  chk('B11-07', 'Collaboratori', 'Anagrafiche', 'dato diverso non sostituito, campo vuoto riempito', 'email resta anna@esempio.it; altra email fra «da controllare»; domicilio VIA DUE 2', [b0.email, JSON.stringify(b0.diff), b0.indDom].join(' · '), b0.email === 'anna@esempio.it' && (b0.diff || []).some(x => x.campo === 'email' && x.valore === 'anna.bianchi@altro.it') && b0.indDom === 'VIA DUE 2');
  chk('B11-08', 'Collaboratori', 'Anagrafiche', 'solo collaboratrice; gli atti restano in Collaboratori', 'NERI col sì dip no; nessun «EDUCATORE» nell\'archivio', [ne.col, ne.dip, JSON.stringify(d).includes('EDUCATORE')].join(' · '), ne.col === true && ne.dip === false && !JSON.stringify(d).includes('EDUCATORE'));

  const opsAn = await K.logOps(an);
  /* 5) propagazione di una modifica successiva in Dipendenti: non sovrascrive, finisce fra «da controllare» */
  await dip.bringToFront();
  await campo.click(); await campo.press('Control+a'); await campo.press('Delete'); await dip.keyboard.type('mario.terza@esempio.it', { delay: 5 }); await campo.press('Tab');
  await K.attesa(300); await K.dipSalva(dip); await K.attesa(800);
  await an.bringToFront();
  await an.click('#btnDaDip'); await an.waitForSelector('#pianoOk', { timeout: 10000 });
  const pianoD2 = await an.innerText('#modale-corpo');
  await an.click('#pianoOk'); await K.attesa(300); await an.click('#btnSalva'); await K.attesa(1000);
  d = await anagDb(an); const ro2 = perNome(d, 'ROSSI MARIO')[0] || {};
  chk('B11-09', 'Dipendenti (seconda modifica)', 'Anagrafiche', 'ritrasferimento: nessun doppione, valore diverso fra «da controllare»', '0 nuove, «già trasferita»; email resta mario.nuova, mario.terza in diff', pianoD2.replace(/\s+/g, ' ').slice(0, 80) + ' | ' + ro2.email + ' | ' + JSON.stringify(ro2.diff), /0 diventano schede nuove/.test(pianoD2) && /già trasferita/.test(pianoD2) && perNome(d, 'ROSSI MARIO').length === 1 && ro2.email === 'mario.nuova@esempio.it' && (ro2.diff || []).some(x => x.valore === 'mario.terza@esempio.it'));
  riga('B11-09b', 'Dipendenti', 'Anagrafiche', 'propagazione automatica delle modifiche', 'per scelta della Fase 1 non c\'è: si ritrasferisce a mano e il diverso va «da controllare»', 'comportamento atteso dalle regole già decise', 'SUPERATO');

  /* 6) isolamento: Anagrafiche non scrive nei dati delle due app */
  /* le scritture «batch» portano i percorsi dentro data: si aprono */
  const percorsi = K.scritture(opsAn).flatMap(o => o.op === 'batch' && Array.isArray(o.data) ? o.data.map(x => x.path) : [o.path]);
  const scrAnag = percorsi.filter(p => /^anagrafiche\//.test(p || ''));
  // dalla Fase 2a (Anagrafiche rev 17) ogni salvataggio aggiunge righe nel registro delle modifiche: ammesse, contate a parte
  const scrReg = percorsi.filter(p => /^registro\//.test(p || ''));
  const scrAltre = percorsi.filter(p => !/^(anagrafiche|registro)\//.test(p || ''));
  chk('B11-10', 'Anagrafiche', 'Dipendenti / Fogli ore (Firestore)', 'durante i due trasferimenti nessuna scrittura fuori da «anagrafiche»', '0 altrove, >0 in anagrafiche', 'altrove ' + scrAltre.length + ' · anagrafiche ' + scrAnag.length + ' · registro ' + scrReg.length + ' ' + JSON.stringify(scrAltre.slice(0, 3)), scrAnag.length > 0 && scrAltre.length === 0);
  const colDopo = await col.evaluate(() => localStorage.getItem('spazioireos_opoc'));
  chk('B11-11', 'Anagrafiche', 'Collaboratori (localStorage)', 'archivio di Collaboratori intatto', 'identico', colPrima === colDopo ? 'identico' : 'CAMBIATO', colPrima === colDopo);

  /* 7) pagina integrata: il pulsante Anagrafiche apre /anag/ */
  const ig = await K.pagina(ctx); pagine.push(ig);
  await ig.goto(K.URL + 'integrata/'); await K.attesa(800);
  await ig.click('#btn-anagrafiche'); await K.attesa(2500);
  const src = await ig.evaluate(() => (document.querySelector('iframe') || {}).src || '');
  let tit = ''; try { const fr = ig.frames().find(f => /\/anag\//.test(f.url())); tit = fr ? await fr.title() : ''; } catch (e) {}
  chk('B11-12', 'Pagina integrata', 'Anagrafiche', 'pulsante «Anagrafiche»', 'iframe su /anag/?v=… con titolo «Anagrafiche»', src.replace(K.URL, '') + ' · ' + tit, /\/anag\/\?v=\d+/.test(src) && tit === 'Anagrafiche');

  /* 8) Fasi 2 e 3 (Dipendenti ver226, Collaboratori rev 29): una modifica fatta in Anagrafiche arriva nelle due app, grigia */
  await an.bringToFront();
  await an.locator('.voce', { hasText: 'ROSSI MARIO' }).first().click(); await K.attesa(400);
  await an.fill('[data-campo="email"]', 'mario.centrale@esempio.it'); await an.locator('[data-campo="email"]').dispatchEvent('change'); await K.attesa(300);
  await an.click('#btnSalva'); await K.attesa(1000);
  d = await anagDb(an);
  chk('B11-14', 'Anagrafiche (💾)', 'Firestore anagrafiche', 'email cambiata nell\'archivio', 'mario.centrale@esempio.it', (perNome(d, 'ROSSI MARIO')[0] || {}).email, (perNome(d, 'ROSSI MARIO')[0] || {}).email === 'mario.centrale@esempio.it');
  const nAnag = lo => lo.filter(o => /set|update|delete|batch/i.test(o.op) && /"?anagrafiche\//.test(JSON.stringify([o.path, o.data]))).length;
  const nPrima = nAnag(await K.logOps(an));
  await dip.bringToFront(); await dip.reload(); await dip.waitForSelector('.app-header', { timeout: 40000 }); await K.attesa(1500);
  await dip.locator('.tabs .tab').nth(13).click(); await K.attesa(1200);
  await dip.locator('.ana-wrap button').filter({ hasText: 'ROSSI MARIO' }).first().click(); await K.attesa(500);
  const em2 = dip.locator('.ana-sheet .field').filter({ has: dip.locator('label', { hasText: /^Email$/ }) }).first().locator('input').first();
  const boxD = (await dip.locator('.ana-cen-box').innerText().catch(() => '')).replace(/\s+/g, ' ');
  chk('B11-15', 'Anagrafiche', 'Dipendenti (ANAGRAFICA)', 'Fase 2: email di Anagrafiche, grigia, riquadro', 'mario.centrale@esempio.it, casella spenta, «arrivano da Anagrafiche»', (await em2.inputValue()) + ' · ' + (await em2.isDisabled()) + ' · ' + boxD.slice(0, 60), (await em2.inputValue()) === 'mario.centrale@esempio.it' && (await em2.isDisabled()) && /arrivano da Anagrafiche/.test(boxD));
  await col.bringToFront(); await K.colCollega(col); await K.attesa(1500);
  await K.colScheda(col, 'BIANCHI ANNA'); await col.evaluate(() => { A.anagOpen = true; render(); }); await K.attesa(600);
  const emC = await col.evaluate(() => { for (let i = 0; i < A.d.length; i++) if (A.d[i].name === 'BIANCHI ANNA') return [A.d[i].anag.email, A.d[i].anaId || '', A.d[i].anag.indDom].join(' · '); });
  const boxC = (await col.locator('.ana-cen-box').innerText().catch(() => '')).replace(/\s+/g, ' ');
  chk('B11-16', 'Anagrafiche', 'Collaboratori (ANAGRAFICA)', 'Fase 3: dati della scheda di Anagrafiche (email di Dipendenti, domicilio di Collaboratori)', 'anna@esempio.it · A… · VIA DUE 2 e «arrivano da Anagrafiche»', emC + ' · ' + boxC.slice(0, 60), /^anna@esempio\.it · A\w+ · VIA DUE 2$/.test(emC) && /arrivano da Anagrafiche/.test(boxC));
  const nDopo = nAnag(await K.logOps(an));
  chk('B11-17', 'Dipendenti / Collaboratori', 'Firestore anagrafiche', 'le due app leggono e basta', 'nessuna scrittura in anagrafiche mentre Dipendenti e Collaboratori leggono', nPrima + ' → ' + nDopo, nPrima > 0 && nDopo === nPrima);

  const err = pagine.flatMap(p => p.__errori);
  chk('B11-13', 'tutte', '—', 'errori di pagina', '0', err.length + ' ' + err.slice(0, 3).join(' | '), err.length === 0);
  K.riepilogo('ic-03-b11-anagrafiche');
  await browser.close();
})().catch(e => { console.error('ERRORE', e); process.exit(2); });
