// B13 — REGISTRO DELLE MODIFICHE (Fase 2) attraverso più app, fino al «📜» della pagina integrata. SOLO DATI INVENTATI.
// Fogli ore rev 49 (il lavoratore chiude novembre; l'amministratore blocca il mese) → Dipendenti ver254 (💾 dopo una cella cambiata)
// → Collaboratori rev 46 (✔ Salva, registro nel browser) → pagina integrata rev 23 («📜»: righe del cloud + righe di questo browser).
// Poi: un 💾 senza modifiche non aggiunge righe; il filtro «App» mostra solo quella app. Data del contesto fissata al 1/12/2026 ore 9.
//   NODE_PATH=/opt/node-tools/node_modules node collaudo/interconnessioni/ic-05-b13-registro.cjs [porta]
const K = require('./ic-01-comune.cjs');
const { FO, ADMIN, PWD, ADMIN_UID, chk } = K;
const DIC1 = new Date('2026-12-01T09:00:00');

const ST = { version: 4, anni: [2026], locked: {}, costoComune: {},
  dipendenti: [K.dipendente('d1', 'BIANCHI ANNA', { foUid: 'W2', mensilizzato: true, mensilizzatoDal: '01/10/2026' })],
  dati: { '2026-11': { d1: { giorni: K.giorniFeriali(2026, 11, '4') } } } };
const g = (a, b) => ({ t1f: a, t1t: b });
const docs = Object.assign({},
  K.utenteFO(ADMIN_UID, ADMIN, 'AMMINISTRAZIONE', 'PROVA', 'admin'),
  K.utenteFO('W2', 'bianchi@prova.it', 'BIANCHI', 'ANNA'),
  K.servizioFO('W2', 2026, 11, 0, { 3: g('09:00', '13:00'), 4: { absence: 'FERIE' } }),
  { 'residui/W2': { dip: true }, ['report-ore-mensile/' + ADMIN_UID]: ST });
const seed = { id: 'ic05-b13', [FO]: { reset: true, users: [{ email: ADMIN, password: PWD, uid: ADMIN_UID }, { email: 'bianchi@prova.it', password: PWD, uid: 'W2' }], docs } };
const yr = { '2026': { default_rate: 20, services: [{ name: 'DOPOSCUOLA', residual: 0, hours: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], rate: 20 }], payments: [] } };
const COL = [{ sheet: 'ROSSI MARIO', name: 'ROSSI MARIO', years: yr }];
const ls = { spazioireos_opoc_pin: '123456', spazioireos_opoc: JSON.stringify(COL) };

const pagine = [];
async function apri(ctx) { const p = await K.pagina(ctx); pagine.push(p); return p; }
const regCloud = async p => { const d = await K.dump(p, FO); return Object.keys(d).filter(k => k.indexOf('registro/') === 0).map(k => d[k]); };
const regLoc = p => p.evaluate(() => { try { return JSON.parse(localStorage.getItem('spazioireos_opoc_registro') || '[]'); } catch (e) { return []; } });
const conta = (rr, app, az) => rr.filter(r => r.app === app && (!az || r.azione === az)).length;
async function visore(ctx) {
  const p = await apri(ctx); await p.goto(K.URL + 'integrata/'); await K.attesa(1200);
  await p.click('#btn-registro');
  await p.waitForFunction(() => { const c = document.getElementById('rg-corpo'); return c && !/Leggo il registro/.test(c.textContent) && document.querySelectorAll('.rg-tab tbody tr').length > 0; }, null, { timeout: 15000 }).catch(() => {});
  await K.attesa(500);
  return p;
}
const righe = p => p.$$eval('.rg-tab tbody tr', rs => rs.map(r => r.innerText.replace(/\s+/g, ' ')));

(async () => {
  const browser = await K.chromium.launch();
  const ctx = await K.contesto(browser, { seed, ls });
  await ctx.clock.setFixedTime(DIC1);

  /* 1. Fogli ore: la lavoratrice chiude novembre (dipendente: risponde «Sì») */
  const fo = await apri(ctx);
  await K.loginFO(fo, 'bianchi@prova.it'); await K.attesa(1500);
  const velo = await fo.evaluate(() => !!document.getElementById('chiusura-velo'));
  await fo.check('#chiu-box input[value=si]').catch(() => {}); await fo.check('#chiu-chk').catch(() => {});
  await fo.click('#chiu-ok').catch(() => {}); await K.attesa(2500);
  let rc = await regCloud(fo); let dbf = await K.dump(fo, FO);
  chk('B13-01', 'Fogli ore (lavoratrice)', 'registro (cloud)', 'chiusura di novembre: mese chiuso e UNA riga «chiusura del mese»', 'meseChiuso · 1 riga',
    'velo=' + velo + ' meseChiuso=' + (dbf['timesheets/W2__2026_11_0'] || {}).meseChiuso + ' righe=' + conta(rc, 'Fogli ore', 'chiusura del mese'),
    velo && (dbf['timesheets/W2__2026_11_0'] || {}).meseChiuso === true && conta(rc, 'Fogli ore', 'chiusura del mese') === 1);

  /* 2. Fogli ore: l'amministratore blocca novembre */
  await fo.evaluate(() => auth.signOut()); await K.attesa(800);
  await K.loginFO(fo, ADMIN); await K.attesa(1200);
  await fo.evaluate(() => toggleMonthLock(2026, 11, true)); await K.attesa(1200);
  rc = await regCloud(fo); dbf = await K.dump(fo, FO);
  chk('B13-02', 'Fogli ore (amministratore)', 'registro (cloud)', '🔒 blocco di novembre: locks scritto e UNA riga «blocco del mese»', 'locked · 1 riga',
    'locked=' + (dbf['locks/2026_11'] || {}).locked + ' righe=' + conta(rc, 'Fogli ore', 'blocco del mese'),
    (dbf['locks/2026_11'] || {}).locked === true && conta(rc, 'Fogli ore', 'blocco del mese') === 1);
  await fo.close();

  /* 3. Dipendenti (stessa sessione dell'amministratore): una cella di novembre 4 → 6 e 💾 */
  const dip = await apri(ctx); await K.loginDip(dip); await K.dipMese(dip, 'Nov');
  const card = dip.locator('.emp-card').first();
  const c1 = card.locator('input.cell-in:not([disabled])').first(); await c1.click(); await c1.fill('6'); await c1.press('Tab'); await K.attesa(600);
  const salvato = await K.dipSalva(dip); await K.attesa(1500);
  rc = await regCloud(dip);
  const rd = rc.filter(r => r.app === 'Dipendenti');
  chk('B13-03', 'Dipendenti (💾)', 'registro (cloud)', 'una riga «modifica Tabellone» con BIANCHI ANNA e la cella 4 → 6', '1 riga',
    'salvato=' + salvato + ' · ' + JSON.stringify(rd.map(r => r.azione + ' ' + ((r.oggetto || {}).nome || '') + ' ' + (r.campi || []).map(c => c.c + ':' + c.p + '→' + c.d).join(';'))).slice(0, 220),
    salvato && rd.length === 1 && rd[0].azione === 'modifica Tabellone' && /BIANCHI ANNA/.test(JSON.stringify(rd[0].oggetto)) && (rd[0].campi || []).some(c => c.p === '4' && c.d === '6'));
  /* 💾 di nuovo senza modifiche: nessuna riga in più (il pulsante è spento, oppure salva senza differenze) */
  await K.dipSalva(dip); await K.attesa(1200);
  chk('B13-04', 'Dipendenti (💾 senza modifiche)', 'registro (cloud)', 'nessuna riga in più', '1 riga di Dipendenti', conta(await regCloud(dip), 'Dipendenti'), conta(await regCloud(dip), 'Dipendenti') === 1);
  await dip.close();

  /* 4. Collaboratori: ore di marzo a ROSSI MARIO e ✔ Salva (registro nel browser) */
  const col = await apri(ctx); await col.goto(K.URL + 'col/index.html'); await col.waitForSelector('#pinInput', { timeout: 15000 });
  await col.fill('#pinInput', '123456'); await col.click('.pin-btn'); await K.attesa(500);
  await col.evaluate(() => { A.d.find(o => o.name === 'ROSSI MARIO').years['2026'].services[0].hours[2] = 5; markD(); sv(); }); await K.attesa(600);
  const rl = await regLoc(col);
  chk('B13-05', 'Collaboratori (✔ Salva)', 'registro di questo browser', 'una riga «modifica collaboratore» per ROSSI MARIO con le ore di marzo 0 → 5', '1 riga',
    JSON.stringify(rl.map(r => r.azione + ' ' + r.oggetto.nome + ' ' + (r.campi || []).map(c => c.c + ':' + c.p + '→' + c.d).join(';'))).slice(0, 220),
    rl.length === 1 && rl[0].azione === 'modifica collaboratore' && rl[0].oggetto.nome === 'ROSSI MARIO' && (rl[0].campi || []).some(c => /Mar/.test(c.c) && c.d === '5'));
  await col.close();

  /* 5. Pagina integrata, «📜»: tutte e quattro le righe, una volta sola */
  const int = await visore(ctx);
  const R = await righe(int); const T = R.join('\n');
  const n = re => R.filter(r => re.test(r)).length;
  chk('B13-06', 'Fogli ore, Dipendenti, Collaboratori', 'pagina integrata · 📜', 'le 4 righe compaiono, ognuna una volta', 'chiusura · blocco · Tabellone · collaboratore = 1 ciascuna',
    'righe=' + R.length + ' chiusura=' + n(/chiusura del mese/) + ' blocco=' + n(/blocco del mese/) + ' tabellone=' + n(/modifica Tabellone/) + ' collaboratore=' + n(/modifica collaboratore/),
    n(/chiusura del mese/) === 1 && n(/blocco del mese/) === 1 && n(/modifica Tabellone/) === 1 && n(/modifica collaboratore/) === 1);
  chk('B13-07', 'pagina integrata', '📜', 'le righe dicono di chi sono: BIANCHI ANNA (Fogli ore, Dipendenti) e ROSSI MARIO (Collaboratori), con prima → dopo', 'nomi e valori presenti',
    T.slice(0, 260), /BIANCHI ANNA/.test(T) && /ROSSI MARIO/.test(T) && /\b4\b[\s\S]*\b6\b/.test(R.find(r => /modifica Tabellone/.test(r)) || ''));
  const inf = await int.evaluate(() => (document.getElementById('rg-corpo') || {}).innerText || '');
  chk('B13-08', 'pagina integrata', '📜', 'la riga d\'informazione conta le righe di Collaboratori di questo browser', '«Collaboratori di questo browser: 1 righe»', (inf.match(/Collaboratori di questo browser[^\n·]*/) || [''])[0], /Collaboratori di questo browser: 1 rig/.test(inf));
  /* filtro App = Collaboratori */
  const opts = await int.$$eval('#rg-app option', os => os.map(o => o.value + '|' + o.textContent)).catch(() => []);
  const vCol = (opts.find(o => /Collaboratori/.test(o)) || '').split('|')[0];
  if (vCol) { await int.selectOption('#rg-app', vCol); await K.attesa(500); }
  const Rf = await righe(int);
  chk('B13-09', 'pagina integrata', '📜 filtro «App»', 'scegliendo Collaboratori restano solo le sue righe', '1 riga, Collaboratori',
    'opzione=' + vCol + ' righe=' + Rf.length + ' ' + (Rf[0] || '').slice(0, 80), !!vCol && Rf.length === 1 && /Collaboratori/.test(Rf[0]) && /modifica collaboratore/.test(Rf[0]));

  /* 6. nessuna riga rimasta in attesa e nessun errore di pagina */
  const att = await int.evaluate(() => { try { return JSON.parse(localStorage.getItem('spazioireos_registro_attesa') || '[]').length; } catch (e) { return -1; } });
  chk('B13-10', 'tutte', 'browser', 'nessuna riga rimasta in attesa (spazioireos_registro_attesa)', '0', att, att === 0);
  const err = [].concat(...pagine.map(p => p.__errori)).filter(e => !/favicon|ERR_FAILED|Failed to load resource/.test(e));
  chk('B13-11', 'tutte', '—', 'nessun errore di pagina in Fogli ore, Dipendenti, Collaboratori, pagina integrata', '0', err.length + ' ' + err.slice(0, 2).join(' | '), err.length === 0);
  await browser.close();
  K.riepilogo('ic-05-b13-registro');
})().catch(e => { console.error(e); process.exit(1); });
