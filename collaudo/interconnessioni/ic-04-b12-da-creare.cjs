// COLLAUDO DI LIVELLO B — B12: una persona segnata «Collaboratore» o «Dipendente» in Anagrafiche si crea nella sua app
// (Christian, 05/12/2026: «preparA le due modifiche del punto 3 per Collaboratori» e «la stessa cosa anche per Dipendenti»).
// Anagrafiche rev 6 (legame messo da solo al 💾) · Collaboratori rev 31 · Dipendenti ver233 («+ Crea scheda»).
// Confronto con anag5 / col30 / dip232 congelate. Banco comune (porta 8340). SOLO DATI INVENTATI.
// Uso: NODE_PATH=/opt/node-tools/node_modules node ic-04-b12-da-creare.cjs
const K = require('./ic-01-comune.cjs');
const { chk, FO, ADMIN, PWD, ADMIN_UID } = K;
const C13 = ['cognome', 'nome', 'sesso', 'dataNascita', 'luogoNascita', 'cf', 'email', 'indRes', 'capRes', 'luogoRes', 'indDom', 'capDom', 'luogoDom'];
const sch = (cod, x) => { const o = { codice: cod, dip: false, col: false, archiviata: false, ver: 1, legami: {}, diff: [], creata: 1, modificata: 1 }; C13.forEach(c => o[c] = ''); return Object.assign(o, x); };
const ANAG = {
  'anagrafiche/A1': sch('ROS1', { cognome: 'ROSSI', nome: 'MARIO', cf: 'RSSMRA80A01F205X', dip: true, legami: { dip: 'd1' } }),
  'anagrafiche/A2': sch('VER1', { cognome: 'VERDI', nome: 'LUCA', cf: 'VRDLCU85A01F205Q', email: 'luca@esempio.it', indRes: 'VIA UNO 1', capRes: '20100', luogoRes: 'PROVOPOLI', dip: true }),
  'anagrafiche/A3': sch('GIA1', { cognome: 'GIALLI', nome: 'SARA', cf: 'GLLSRA90A41F205K', email: 'sara@esempio.it', luogoNascita: 'PROVOPOLI', col: true }),
  'anagrafiche/A4': sch('NER1', { cognome: 'NERI', nome: 'PIA', email: 'pia.nuova@esempio.it', col: true }),
  'anagrafiche/A5': sch('BIA1', { cognome: 'BIANCHI', nome: 'ANNA', cf: 'BNCNNA85M41F205Y', dip: true }),
  'anagrafiche/A6': sch('ARC1', { cognome: 'ARCHIVIO', nome: 'ZOE', col: true, dip: true, archiviata: true })
};
const DIP = { version: 4, anni: [2026], dipendenti: [
  { id: 'd1', nome: 'ROSSI MARIO', ana: { cognome: 'ROSSI', nome: 'MARIO', cf: 'RSSMRA80A01F205X' } },
  { id: 'd2', nome: 'BIANCHI ANNA', ana: { cognome: 'BIANCHI', nome: 'ANNA', cf: 'BNCNNA85M41F205Y' } }
], dati: {} };
const op = (nome, an) => ({ sheet: nome, name: nome, anag: an || {}, years: { '2026': { default_rate: 20, services: [{ name: 'SERVIZIO', residual: 0, hours: [0,0,0,0,0,0,0,0,0,0,0,0], rate: 20 }], payments: [] } } });
const seed = id => ({ id, [FO]: { reset: true, users: [{ email: ADMIN, password: PWD, uid: ADMIN_UID }],
  docs: Object.assign({ ['users/' + ADMIN_UID]: { role: 'admin', name: 'AMMINISTRAZIONE' }, ['report-ore-mensile/' + ADMIN_UID]: DIP }, ANAG) } });
const ls = { spazioireos_opoc: JSON.stringify([op('NERI PIA', { cognome: 'NERI', nome: 'PIA', email: 'vecchia@esempio.it' })]), spazioireos_opoc_pin: '123456' };
const anagDb = pg => pg.evaluate(p => { const d = __fakefb.dump(p); const o = {}; Object.keys(d).filter(k => /^anagrafiche\//.test(k)).forEach(k => o[k.slice(12)] = d[k]); return o; }, FO);
async function apriAnag(ctx, cart) {
  const an = await K.pagina(ctx); await an.goto(K.URL + cart + '/');
  await an.waitForSelector('#btnSalva, #lgMail', { timeout: 20000 });
  if (await an.$('#lgMail')) { await an.fill('#lgMail', ADMIN); await an.fill('#lgPwd', PWD); await an.click('#lgOk'); await an.waitForSelector('#btnSalva', { timeout: 15000 }); }
  await K.attesa(700); return an;
}
async function apriCol(ctx, cart) {
  const c = await K.pagina(ctx); await c.goto(K.URL + cart + '/'); await c.waitForSelector('#pinInput', { timeout: 15000 });
  await c.fill('#pinInput', '123456'); await c.click('.pin-btn'); await K.attesa(500);
  await c.evaluate(() => { A.v = 'cover'; render(); }); await K.attesa(300);
  await c.locator('button', { hasText: 'Collega Fogli ore' }).first().click(); await K.aspettaTesto(c, /Fogli ore ✓/, 15000); await K.attesa(1200);
  return c;
}
async function apriDip(ctx, cart) {
  const d = await K.pagina(ctx); await d.goto(K.URL + cart + '/');
  await d.waitForSelector('.login-box input, .app-header', { timeout: 40000 });
  if (await d.$('.login-box input[type=password]')) { const inp = d.locator('.login-box input'); await inp.nth(0).fill(ADMIN); await inp.nth(1).fill(PWD); await d.click('.login-box button'); }
  await d.waitForSelector('.app-header', { timeout: 40000 }); await K.attesa(1200);
  await d.locator('.tabs .tab', { hasText: 'Anagrafica' }).first().click(); await K.attesa(1000);
  return d;
}
(async () => {
  const br = await K.chromium.launch();
  /* confronto: versioni di prima */
  { const ctx = await K.contesto(br, { seed: seed('b12-v'), ls });
    const an = await apriAnag(ctx, 'anag5'); await an.locator('.voce', { hasText: 'VERDI' }).first().click(); await an.locator('[data-campo="email"]').fill('luca2@esempio.it'); await an.locator('[data-campo="email"]').dispatchEvent('change'); await an.click('#btnSalva'); await K.attesa(900);
    const d = await anagDb(an);
    chk('B12-00a', 'Anagrafiche rev 5', 'archivio', 'scheda «Dipendente» salvata', 'nessun legame (la persona non arriva in Dipendenti)', JSON.stringify(d.A2.legami), !d.A2.legami || !d.A2.legami.dip);
    const c = await apriCol(ctx, 'col30'); chk('B12-00b', 'Collaboratori rev 30', 'copertina', 'persone da creare', 'nessun riquadro', await c.locator('.ana-crea-box').count(), (await c.locator('.ana-crea-box').count()) === 0);
    const dp = await apriDip(ctx, 'dip232'); chk('B12-00c', 'Dipendenti ver232', 'Anagrafica', 'persone da creare', 'nessun riquadro', await dp.locator('.ana-crea-box').count(), (await dp.locator('.ana-crea-box').count()) === 0);
    await ctx.close(); }
  const ctx = await K.contesto(br, { seed: seed('b12'), ls });
  /* 1) Anagrafiche rev 6: i legami si mettono da soli all'apertura (💾 acceso) e si scrivono col 💾 */
  const an = await apriAnag(ctx, 'anag');
  const t1 = await K.testo(an);
  chk('B12-01', 'Anagrafiche', 'video', 'avviso all\'apertura', '4 schede collegate, premi 💾', (t1.match(/\d+ schede segnate[^.]*/) || [''])[0], /4 schede segnate Collaboratore o Dipendente sono state collegate/.test(t1));
  let d = await anagDb(an);
  chk('B12-02', 'Anagrafiche', 'archivio', 'prima del 💾', 'niente scritto', JSON.stringify(d.A2.legami), !d.A2.legami.dip);
  await an.click('#btnSalva'); await K.attesa(1000); d = await anagDb(an);
  chk('B12-03', 'Anagrafiche (💾)', 'archivio', 'legami messi da soli', 'A2 dip=A2 · A3 col=GIALLI SARA · A4 col=NERI PIA · A5 dip=A5 · A1 invariato d1 · A6 archiviata senza',
    [d.A2.legami.dip, d.A3.legami.col, d.A4.legami.col, d.A5.legami.dip, d.A1.legami.dip, JSON.stringify(d.A6.legami)].join(' · '),
    d.A2.legami.dip === 'A2' && d.A3.legami.col === 'GIALLI SARA' && d.A4.legami.col === 'NERI PIA' && d.A5.legami.dip === 'A5' && d.A1.legami.dip === 'd1' && !d.A6.legami.col && !d.A6.legami.dip);
  /* scheda nuova creata a mano e segnata Collaboratore */
  await an.click('#btnNuova').catch(() => {}); await K.attesa(300);
  if (await an.locator('[data-campo="cognome"]').count()) {
    await an.locator('[data-campo="cognome"]').fill('VIOLA'); await an.locator('[data-campo="cognome"]').dispatchEvent('change');
    await an.locator('[data-campo="nome"]').fill('ELSA'); await an.locator('[data-campo="nome"]').dispatchEvent('change');
    await an.locator('[data-cat="col"]').check(); await K.attesa(200); await an.click('#btnSalva'); await K.attesa(1000);
  }
  d = await anagDb(an); const vi = Object.values(d).find(x => x.cognome === 'VIOLA') || {};
  chk('B12-04', 'Anagrafiche (scheda nuova a mano)', 'archivio', 'spunta «Collaboratore» + 💾', 'legame col = VIOLA ELSA', JSON.stringify(vi.legami), (vi.legami || {}).col === 'VIOLA ELSA');
  chk('B12-05', 'Anagrafiche', 'video', 'errori di pagina', '0', an.__errori.length, an.__errori.length === 0);
  /* 2) Collaboratori rev 31 */
  await K.pulisciLog(an);   /* da qui il registro conta solo le scritture di Collaboratori e Dipendenti (il registro è comune alle pagine) */
  const c = await apriCol(ctx, 'col');
  const box = c.locator('.ana-crea-box'); const tb = await box.innerText().catch(() => '');
  chk('B12-06', 'Anagrafiche', 'Collaboratori (copertina)', 'persone da creare', 'GIALLI SARA e VIOLA ELSA; NERI PIA no (c\'è già e si collega); ARCHIVIO no', tb.replace(/\s+/g, ' '),
    /2<\/?b?>? ?persone|ci sono 2 persone/.test(tb.replace(/\s+/g, ' ')) && /Crea scheda GIALLI SARA/.test(tb) && /Crea scheda VIOLA ELSA/.test(tb) && !/NERI/.test(tb) && !/ARCHIVIO/.test(tb));
  const neri = await c.evaluate(() => { const o = A.d.find(x => x.name === 'NERI PIA'); return o ? [o.anaId, o.anag.email].join(' · ') : ''; });
  chk('B12-07', 'Anagrafiche', 'Collaboratori', 'NERI PIA (già presente) collegata col nome', 'anaId A4 · email di Anagrafiche', neri, neri === 'A4 · pia.nuova@esempio.it');
  await c.locator('button.ana-crea', { hasText: 'GIALLI SARA' }).click(); await K.attesa(300);
  const nN = c.locator('#nN');
  chk('B12-08', 'Collaboratori', 'Nuovo Operatore', 'modulo aperto dal pulsante', 'nome GIALLI SARA, bloccato; anno di oggi', [await nN.inputValue(), await nN.getAttribute('readonly'), await c.locator('#nYr').inputValue()].join(' · '),
    (await nN.inputValue()) === 'GIALLI SARA' && (await nN.getAttribute('readonly')) !== null && (await c.locator('#nYr').inputValue()) === String(new Date().getFullYear()));
  await c.fill('#nR', '22,50'); await c.locator('button', { hasText: /^Crea$/ }).click(); await K.attesa(800);
  const gi = await c.evaluate(() => { const o = A.d.find(x => x.name === 'GIALLI SARA'); return o ? { anaId: o.anaId, cf: o.anag && o.anag.cf, email: o.anag && o.anag.email, rate: o.years[String(new Date().getFullYear())].default_rate, v: A.v } : null; });
  chk('B12-09', 'Collaboratori (+ Crea scheda)', 'scheda', 'nuova scheda collegata', 'anaId A3, CF ed email di Anagrafiche, tariffa 22,5, scheda aperta', JSON.stringify(gi), gi && gi.anaId === 'A3' && gi.cf === 'GLLSRA90A41F205K' && gi.email === 'sara@esempio.it' && gi.rate === 22.5 && gi.v === 'sheet');
  await c.evaluate(() => { sv(); }); await K.attesa(800);
  const lsC = await c.evaluate(() => JSON.parse(localStorage.getItem('spazioireos_opoc') || '[]').map(o => o.name + ':' + (o.anaId || '')).join(','));
  chk('B12-10', 'Collaboratori (✔ Salva)', 'archivio del browser', 'scheda salvata', 'GIALLI SARA:A3 presente', lsC, /GIALLI SARA:A3/.test(lsC) && /NERI PIA:A4/.test(lsC));
  await c.evaluate(() => { A.v = 'cover'; render(); }); await K.attesa(300);
  const tb2 = await c.locator('.ana-crea-box').innerText().catch(() => '');
  chk('B12-11', 'Collaboratori', 'copertina', 'dopo la creazione', 'resta solo VIOLA ELSA', tb2.replace(/\s+/g, ' '), /VIOLA ELSA/.test(tb2) && !/GIALLI/.test(tb2));
  /* nome sbloccato col pulsante normale: modulo come prima */
  await c.evaluate(() => { A.modal = 'newop'; render(); }); await K.attesa(200);
  chk('B12-12', 'Collaboratori', 'Nuovo Operatore', 'pulsante normale', 'nome vuoto e scrivibile come prima', [await c.locator('#nN').inputValue(), await c.locator('#nN').getAttribute('readonly')].join(' · '), (await c.locator('#nN').inputValue()) === '' && (await c.locator('#nN').getAttribute('readonly')) === null);
  await c.evaluate(() => { A.modal = null; render(); });
  chk('B12-13', 'Collaboratori', 'video', 'errori di pagina', '0', c.__errori.join(' | '), c.__errori.length === 0);
  /* 3) Dipendenti ver233 */
  const dp = await apriDip(ctx, 'dip');
  const db = await dp.locator('.ana-crea-box').innerText().catch(() => '');
  chk('B12-14', 'Anagrafiche', 'Dipendenti (Anagrafica)', 'persone da creare', 'VERDI LUCA da creare; BIANCHI ANNA «c\'è già» (stesso CF); ROSSI no; ARCHIVIO no', db.replace(/\s+/g, ' '),
    /Crea scheda VERDI LUCA/.test(db) && /BIANCHI ANNA: c’è già «BIANCHI ANNA»/.test(db) && !/ROSSI/.test(db) && !/ARCHIVIO/.test(db) && (await dp.locator('button.ana-crea').count()) === 1);
  await dp.locator('button.ana-crea', { hasText: 'VERDI LUCA' }).click(); await K.attesa(1200);
  await K.dipSalva(dp); await K.attesa(1000);
  const doc = (await K.dump(dp, FO))['report-ore-mensile/' + ADMIN_UID] || {};
  const ve = (doc.dipendenti || []).find(x => x.nome === 'VERDI LUCA') || {};
  chk('B12-15', 'Dipendenti (+ Crea scheda, 💾)', 'documento', 'dipendente nuovo collegato', 'id A2, anaId A2, sigla VER1, CF ed email di Anagrafiche', [ve.id, ve.anaId, ve.sigla, (ve.ana || {}).cf, (ve.ana || {}).email].join(' · '),
    ve.id === 'A2' && ve.anaId === 'A2' && ve.sigla === 'VER1' && (ve.ana || {}).cf === 'VRDLCU85A01F205Q' && (ve.ana || {}).email === 'luca@esempio.it');
  const tSch = await K.testo(dp);
  chk('B12-16', 'Dipendenti', 'Anagrafica', 'scheda aperta con i dati grigi da Anagrafiche', 'riquadro «arrivano da Anagrafiche» di VERDI LUCA', /arrivano da Anagrafiche/.test(tSch) && /VERDI LUCA/.test(tSch), /arrivano da Anagrafiche/.test(tSch) && /VERDI LUCA/.test(tSch));
  const db2 = await dp.locator('.ana-crea-box').innerText().catch(() => '');
  chk('B12-17', 'Dipendenti', 'Anagrafica', 'dopo la creazione', 'nessun pulsante da creare; resta l\'avviso di BIANCHI', db2.replace(/\s+/g, ' '), (await dp.locator('button.ana-crea').count()) === 0 && /BIANCHI/.test(db2));
  chk('B12-18', 'Dipendenti', 'video', 'errori di pagina', '0', dp.__errori.join(' | '), dp.__errori.length === 0);
  const scr = K.scritture(await K.logOps(dp), o => /anagrafiche/.test(JSON.stringify(o))).length;
  /* 4) Anagrafiche: trasferimento da Dipendenti, nessun doppione; BIANCHI si collega alla sua scheda */
  await an.bringToFront(); await an.reload(); await an.waitForSelector('#btnSalva', { timeout: 15000 }); await K.attesa(700);
  await an.click('#btnDaDip'); await an.waitForSelector('#pianoOk', { timeout: 10000 });
  const pi = (await an.innerText('#modale-corpo')).replace(/\s+/g, ' ');
  chk('B12-19', 'Dipendenti', 'Anagrafiche (piano)', 'trasferimento dopo la creazione', '3 persone, 0 nuove, 3 si uniscono', pi.slice(0, 160), /Ho trovato 3 persone: 0 diventano schede nuove, 3 si uniscono/.test(pi));
  await an.click('#pianoOk'); await K.attesa(300); await an.click('#btnSalva'); await K.attesa(1000); d = await anagDb(an);
  chk('B12-20', 'Anagrafiche (💾)', 'archivio', 'legami finali', 'A1 d1 · A2 A2 · A5 d2 (la BIANCHI di Dipendenti); 7 schede, nessun doppione', [d.A1.legami.dip, d.A2.legami.dip, d.A5.legami.dip, Object.keys(d).length].join(' · '),
    d.A1.legami.dip === 'd1' && d.A2.legami.dip === 'A2' && d.A5.legami.dip === 'd2' && Object.keys(d).length === 7);
  /* le due app non scrivono in Anagrafiche */
  chk('B12-21', 'Collaboratori e Dipendenti', 'Anagrafiche', 'scritture delle due app', '0 (leggono e basta)', scr, scr === 0);
  /* 390px */
  await c.setViewportSize({ width: 390, height: 844 }); await c.evaluate(() => { A.v = 'cover'; render(); }); await K.attesa(300);
  const sw1 = await c.evaluate(() => document.documentElement.scrollWidth);
  await dp.setViewportSize({ width: 390, height: 844 }); await K.attesa(400);
  const sw2 = await dp.evaluate(() => document.documentElement.scrollWidth);
  chk('B12-22', 'Collaboratori e Dipendenti', 'video 390px', 'larghezza della pagina', '≤ 390', sw1 + ' · ' + sw2, sw1 <= 390 && sw2 <= 390);
  if (process.env.IC_PNG) { await c.screenshot({ path: process.env.IC_PNG + '/b12-col-390.png' }); await c.setViewportSize({ width: 1280, height: 900 }); await c.evaluate(() => { A.v = 'cover'; render(); }); await K.attesa(300); await c.locator('.ana-crea-box').screenshot({ path: process.env.IC_PNG + '/b12-col.png' }).catch(() => {});
    await dp.setViewportSize({ width: 1280, height: 900 }); await dp.reload(); await dp.waitForSelector('.app-header', { timeout: 40000 }); await K.attesa(1200); await dp.locator('.tabs .tab', { hasText: 'Anagrafica' }).first().click(); await K.attesa(1000); await dp.screenshot({ path: process.env.IC_PNG + '/b12-dip.png' }); }
  K.riepilogo('ic-04-b12-da-creare');
  await br.close();
})().catch(e => { console.error(e); process.exit(2); });
