// B14 — CONTRATTI E IDEMPOTENZA DEL REGISTRO DELLE MODIFICHE (collaudo del 27/12/2026, Skill sezioni 4.3, 4.5, 4.7, 7A). SOLO DATI INVENTATI.
// Tre cicli indipendenti (contesto del browser nuovo, semina nuova). In ogni ciclo:
//   C1 Fogli ore: la lavoratrice preme due volte di fila «Autorizzo e chiudo» → mese chiuso, UNA riga.
//   C2 Dipendenti: cella cambiata e 💾 premuto due volte di fila → UNA riga «modifica Tabellone».
//   C3 Dipendenti col registro rifiutato dal database → dati salvati, riga in attesa nel browser; poi, al 💾 dopo, la riga parte UNA volta.
//   C4 Collaboratori: ✔ Salva due volte (la seconda senza modifiche) → UNA riga nel browser.
//   C5 Contratto: ogni riga del cloud ha solo i campi ammessi, dei tipi giusti; ogni riga di Collaboratori ha id unico e data ISO.
//   C6 Pagina integrata «📜»: tante righe quante ce ne sono nel cloud più nel browser (niente doppioni, niente perse).
// Fuori dai cicli (una volta): C7 due «riprova» della coda partite insieme (due schede che rientrano nello stesso momento).
//   NODE_PATH=/opt/node-tools/node_modules node collaudo/interconnessioni/ic-06-b14-contratti.cjs
const K = require('./ic-01-comune.cjs');
const { FO, ADMIN, PWD, ADMIN_UID, chk } = K;
const DIC1 = new Date('2026-12-01T09:00:00');
const AMMESSI = ['uid', 'app', 'azione', 'chi', 'rev', 'oggetto', 'campi', 'nCampi', 'nota', 'quando'];
const APP = ['Fogli ore', 'Dipendenti', 'Collaboratori', 'Rendicontazione progetti', 'Anagrafiche', 'Titolari P.IVA'];

function semina(n) {
  const ST = { version: 4, anni: [2026], locked: {}, costoComune: {},
    dipendenti: [K.dipendente('d1', 'BIANCHI ANNA', { foUid: 'W2', mensilizzato: true, mensilizzatoDal: '01/10/2026' })],
    dati: { '2026-11': { d1: { giorni: K.giorniFeriali(2026, 11, '4') } } } };
  const g = (a, b) => ({ t1f: a, t1t: b });
  const docs = Object.assign({},
    K.utenteFO(ADMIN_UID, ADMIN, 'AMMINISTRAZIONE', 'PROVA', 'admin'),
    K.utenteFO('W2', 'bianchi@prova.it', 'BIANCHI', 'ANNA'),
    K.servizioFO('W2', 2026, 11, 0, { 3: g('09:00', '13:00'), 4: g('14:00', '18:00') }),
    { 'residui/W2': { dip: true }, ['report-ore-mensile/' + ADMIN_UID]: ST });
  const seed = { id: 'ic06-b14-' + n, [FO]: { reset: true, users: [{ email: ADMIN, password: PWD, uid: ADMIN_UID }, { email: 'bianchi@prova.it', password: PWD, uid: 'W2' }], docs } };
  const yr = { '2026': { default_rate: 20, services: [{ name: 'DOPOSCUOLA', residual: 0, hours: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], rate: 20 }], payments: [] } };
  const ls = { spazioireos_opoc_pin: '123456', spazioireos_opoc: JSON.stringify([{ sheet: 'ROSSI MARIO', name: 'ROSSI MARIO', years: yr }]) };
  return { seed, ls };
}
const regCloud = async p => { const d = await K.dump(p, FO); return Object.keys(d).filter(k => k.indexOf('registro/') === 0).map(k => Object.assign({ __id: k }, d[k])); };
const regLoc = p => p.evaluate(() => { try { return JSON.parse(localStorage.getItem('spazioireos_opoc_registro') || '[]'); } catch (e) { return []; } });
const attesaN = p => p.evaluate(() => { try { return JSON.parse(localStorage.getItem('spazioireos_registro_attesa') || '[]').length; } catch (e) { return -1; } });
const conta = (rr, app, az) => rr.filter(r => r.app === app && (!az || r.azione === az)).length;
const str = v => typeof v === 'string';
function contrattoCloud(r) {
  const err = [];
  Object.keys(r).filter(k => k !== '__id').forEach(k => { if (AMMESSI.indexOf(k) < 0) err.push('campo non ammesso ' + k); });
  if (!str(r.uid) || !r.uid) err.push('uid');
  if (APP.indexOf(r.app) < 0) err.push('app «' + r.app + '»');
  if (!str(r.azione) || !r.azione || r.azione.length > 80) err.push('azione');
  if (r.chi !== undefined && !str(r.chi)) err.push('chi');
  if (r.rev !== undefined && !str(r.rev)) err.push('rev');
  if (r.oggetto !== undefined && (typeof r.oggetto !== 'object' || Object.values(r.oggetto).some(v => !str(v)))) err.push('oggetto');
  if (r.campi !== undefined && (!Array.isArray(r.campi) || r.campi.some(c => !str(c.c) || !str(c.p) || !str(c.d)))) err.push('campi');
  if (typeof r.nCampi !== 'number') err.push('nCampi');
  if (r.quando === undefined || r.quando === null) err.push('quando');
  if (/password|token|apiKey/i.test(JSON.stringify(r))) err.push('segreti');
  return err;
}
function contrattoLoc(rr) {
  const err = [], ids = {};
  rr.forEach((r, i) => {
    if (!str(r.id) || !r.id) err.push(i + ':id'); else if (ids[r.id]) err.push(i + ':id doppio'); else ids[r.id] = 1;
    if (!str(r.quando) || isNaN(Date.parse(r.quando)) || !/^\d{4}-\d\d-\d\dT/.test(r.quando)) err.push(i + ':quando');
    if (r.app !== 'Collaboratori') err.push(i + ':app');
    if (!str(r.azione) || !r.azione) err.push(i + ':azione');
    if (!r.oggetto || !str(r.oggetto.nome)) err.push(i + ':oggetto.nome');
    if (r.campi && (!Array.isArray(r.campi) || r.campi.some(c => !str(c.c)))) err.push(i + ':campi');
  });
  return err;
}

async function ciclo(browser, n) {
  const pagine = [];
  const apri = async ctx => { const p = await K.pagina(ctx); pagine.push(p); return p; };
  const { seed, ls } = semina(n);
  const ctx = await K.contesto(browser, { seed, ls });
  await ctx.clock.setFixedTime(DIC1);
  const T = 'B14-' + n + '-';

  /* C1 — Fogli ore: doppio clic su «Autorizzo e chiudo» */
  const fo = await apri(ctx);
  await K.loginFO(fo, 'bianchi@prova.it'); await K.attesa(1500);
  await fo.check('#chiu-box input[value=si]').catch(() => {}); await fo.check('#chiu-chk').catch(() => {});
  await fo.evaluate(() => { const b = document.getElementById('chiu-ok'); if (b) { b.click(); b.click(); } }); await K.attesa(3000);
  let rc = await regCloud(fo); let dbf = await K.dump(fo, FO);
  chk(T + 'C1', 'Fogli ore (lavoratrice)', 'registro (cloud)', 'doppio clic su «Autorizzo e chiudo»: mese chiuso e UNA sola riga «chiusura del mese»', 'meseChiuso · 1',
    'meseChiuso=' + (dbf['timesheets/W2__2026_11_0'] || {}).meseChiuso + ' righe=' + conta(rc, 'Fogli ore', 'chiusura del mese'),
    (dbf['timesheets/W2__2026_11_0'] || {}).meseChiuso === true && conta(rc, 'Fogli ore', 'chiusura del mese') === 1);
  await fo.evaluate(() => auth.signOut()).catch(() => {}); await K.attesa(600); await fo.close();

  /* C2 — Dipendenti: cella 4 → 6 e 💾 due volte di fila */
  const dip = await apri(ctx); await K.loginDip(dip); await K.dipMese(dip, 'Nov');
  const card = dip.locator('.emp-card').first();
  let c1 = card.locator('input.cell-in:not([disabled])').nth(0); await c1.click(); await c1.fill('6'); await c1.press('Tab'); await K.attesa(600);
  await dip.evaluate(() => { const b = document.querySelector('button.btn-save'); if (b) { b.click(); b.click(); } }); await K.attesa(1200);
  const ls1 = dip.locator('button', { hasText: 'Salva lo stesso' }); if (await ls1.count()) { await ls1.first().click(); await K.attesa(800); }
  await K.attesa(1500);
  rc = await regCloud(dip);
  const docD = (await K.dump(dip, FO))['report-ore-mensile/' + ADMIN_UID] || {};
  const v1 = String((((docD.dati || {})['2026-11'] || {}).d1 || {}).giorni && Object.values(docD.dati['2026-11'].d1.giorni).filter(x => String(x) === '6').length);
  chk(T + 'C2', 'Dipendenti (💾 ×2)', 'registro (cloud)', 'doppio clic sul 💾: dato salvato e UNA sola riga «modifica Tabellone»', 'cella 6 nel database · 1 riga',
    'celle a 6=' + v1 + ' righe=' + conta(rc, 'Dipendenti', 'modifica Tabellone'), v1 === '1' && conta(rc, 'Dipendenti', 'modifica Tabellone') === 1);

  /* C3 — Dipendenti: registro rifiutato → riga in attesa; poi riparte una volta */
  const rDip0 = conta(await regCloud(dip), 'Dipendenti');
  await dip.evaluate(() => { window.__fakefb.deny = [{ coll: 'registro', op: 'write' }]; });
  c1 = card.locator('input.cell-in:not([disabled])').nth(1); await c1.click(); await c1.fill('7'); await c1.press('Tab'); await K.attesa(600);
  await K.dipSalva(dip);
  const avv = await K.aspettaTesto(dip, /Registro delle modifiche non scritto: 1 riga resta in attesa/, 6000); await K.attesa(800);
  const nAtt1 = await attesaN(dip);
  const docD2 = (await K.dump(dip, FO))['report-ore-mensile/' + ADMIN_UID] || {};
  const salv7 = Object.values(((docD2.dati || {})['2026-11'] || {}).d1.giorni).some(x => String(x) === '7');
  const rDip1 = conta(await regCloud(dip), 'Dipendenti');
  await dip.evaluate(() => { window.__fakefb.deny = null; });
  c1 = card.locator('input.cell-in:not([disabled])').nth(2); await c1.click(); await c1.fill('5'); await c1.press('Tab'); await K.attesa(600);
  await K.dipSalva(dip); await K.attesa(3000);
  rc = await regCloud(dip); const nAtt2 = await attesaN(dip);
  const rDip2 = rc.filter(r => r.app === 'Dipendenti'); const ritardo = rDip2.filter(r => /scritta in ritardo/.test(r.nota || '')).length;
  chk(T + 'C3a', 'Dipendenti (💾, registro rifiutato)', 'database + coda nel browser', 'i dati si salvano, la riga resta in attesa (1) e non entra nel cloud', 'cella 7 salvata · attesa 1 · nessuna riga nuova nel cloud · avviso arancio',
    'salvato=' + salv7 + ' attesa=' + nAtt1 + ' righe nuove=' + (rDip1 - rDip0) + ' avviso=' + avv, salv7 && nAtt1 === 1 && rDip1 === rDip0 && avv);
  chk(T + 'C3b', 'Dipendenti (💾 dopo, registro di nuovo accettato)', 'registro (cloud)', 'la riga in attesa parte UNA volta («scritta in ritardo») insieme alla nuova; coda vuota', '2 righe nuove (1 in ritardo, 1 nuova) · attesa 0',
    'righe nuove=' + (rDip2.length - rDip1) + ' ritardo=' + ritardo + ' attesa=' + nAtt2, rDip2.length - rDip1 === 2 && ritardo === 1 && nAtt2 === 0);
  await dip.close();

  /* C4 — Collaboratori: ✔ Salva due volte */
  const col = await apri(ctx); await col.goto(K.URL + 'col/index.html'); await col.waitForSelector('#pinInput', { timeout: 15000 });
  await col.fill('#pinInput', '123456'); await col.click('.pin-btn'); await K.attesa(500);
  await col.evaluate(() => { A.d.find(o => o.name === 'ROSSI MARIO').years['2026'].services[0].hours[2] = 5; markD(); sv(); sv(); }); await K.attesa(800);
  const rl = await regLoc(col);
  chk(T + 'C4', 'Collaboratori (✔ Salva ×2)', 'registro di questo browser', 'UNA sola riga «modifica collaboratore»', '1', rl.length + ' ' + rl.map(r => r.azione).join(','), rl.length === 1 && rl[0].azione === 'modifica collaboratore');

  /* C5 — contratto delle righe */
  rc = await regCloud(col);
  const errC = rc.map(r => ({ id: r.__id, e: contrattoCloud(r) })).filter(x => x.e.length);
  chk(T + 'C5a', 'tutte le app del cloud', 'registro (cloud)', 'ogni riga ha solo i campi ammessi dalle regole e dei tipi giusti; niente segreti', '0 righe difformi',
    rc.length + ' righe · difformi ' + errC.length + ' ' + JSON.stringify(errC).slice(0, 160), rc.length >= 4 && errC.length === 0);
  const errL = contrattoLoc(rl);
  chk(T + 'C5b', 'Collaboratori', 'registro di questo browser', 'id unici, data ISO, app, azione, nome', '0 difformità', errL.join(',') || 'nessuna', errL.length === 0);

  /* C6 — 📜 conta tutto una volta */
  const int = await apri(ctx); await int.goto(K.URL + 'integrata/'); await K.attesa(1200);
  await int.click('#btn-registro');
  await int.waitForFunction(() => document.querySelectorAll('.rg-tab tbody tr').length > 0, null, { timeout: 15000 }).catch(() => {});
  await K.attesa(800);
  const nVis = await int.$$eval('.rg-tab tbody tr', rs => rs.length);
  chk(T + 'C6', 'Fogli ore, Dipendenti, Collaboratori', 'pagina integrata · 📜', 'tante righe quante nel cloud più nel browser', (rc.length + rl.length) + '', nVis, nVis === rc.length + rl.length);

  const err = [].concat(...pagine.map(p => p.__errori)).filter(e => !/favicon|ERR_FAILED|Failed to load resource|permission|insufficient/i.test(e));
  chk(T + 'C8', 'tutte', '—', 'nessun errore di pagina (salvo i rifiuti voluti del C3)', '0', err.length + ' ' + err.slice(0, 2).join(' | '), err.length === 0);
  await ctx.close();
}

(async () => {
  const browser = await K.chromium.launch();
  for (let n = 1; n <= 3; n++) await ciclo(browser, n);

  /* C7 — due «riprova» insieme sulla stessa coda (due schede che rientrano nello stesso momento). Si prova in Dipendenti (dalla ver255 usa la
     libreria comune v3); in Fogli ore si controlla dalla rev 50 (v3); con la v2 si stampa solo, come informazione. */
  const { seed, ls } = semina(9);
  const ctx = await K.contesto(browser, { seed, ls });
  const prova = async (pag) => pag.evaluate(async () => {
    const fb = window.firebase; const a = fb.auth().currentUser; const u = { uid: a.uid, email: a.email };
    const riga = i => ({ dest: 'prova-ic06', il: new Date().toISOString(), riga: { uid: u.uid, app: 'Dipendenti', azione: 'prova coda ' + i, nCampi: 0 } });
    localStorage.setItem('spazioireos_registro_attesa', JSON.stringify([riga(1), riga(2)]));
    const coll = fb.firestore().collection('registro');
    const prima = await coll.get(); let n0 = 0; prima.forEach(d => { if (/^prova coda/.test(d.data().azione)) n0++; });
    const r = await Promise.all([GSI.registro.riprova(coll, 'prova-ic06', u), GSI.registro.riprova(coll, 'prova-ic06', u)]);
    const snap = await coll.get(); let n = 0; snap.forEach(d => { if (/^prova coda/.test(d.data().azione)) n++; });
    return { libreria: GSI.versione, scritte: r.map(x => x.scritte), nel_cloud: n - n0, coda: JSON.parse(localStorage.getItem('spazioireos_registro_attesa') || '[]').length };
  });
  const pd = await K.pagina(ctx); await K.loginDip(pd); await K.attesa(800);
  const esito = await prova(pd);
  chk('B14-C7', 'Dipendenti · libreria comune (GSI.registro.riprova)', 'registro (cloud)', 'due riprova contemporanee della stessa coda di 2 righe: ognuna arriva una volta', '2 righe nel cloud · coda 0',
    JSON.stringify(esito), esito.nel_cloud === 2 && esito.coda === 0);
  const pf = await K.pagina(ctx); await K.loginFO(pf, ADMIN); await K.attesa(1200);
  const libFO = await pf.evaluate(() => GSI.versione), esFO = await prova(pf);
  if (libFO === 'v2') console.log('   INFO B14-C7-FO (Fogli ore, libreria v2): ' + JSON.stringify(esFO));
  else chk('B14-C7-FO', 'Fogli ore · libreria comune (GSI.registro.riprova)', 'registro (cloud)', 'due riprova contemporanee della stessa coda di 2 righe: ognuna arriva una volta (dalla rev 50, libreria v3)', '2 righe nel cloud · coda 0',
    JSON.stringify(esFO), esFO.nel_cloud === 2 && esFO.coda === 0);
  await ctx.close(); await browser.close();
  K.riepilogo('ic-06-b14-contratti');
})().catch(e => { console.error(e); process.exit(1); });
