// int-rev23 — pagina integrata rev 23 (26/12/2026, Fase 2c; Christian: «Prepara il passo 2c»): il «📜 Registro» mostra anche il registro di
// Collaboratori, che sta nel browser (Collaboratori rev 46, chiave «spazioireos_opoc_registro»); il «📦 Backup» di Collaboratori lo porta.
// Banco comune (porta 8340) con la FINTA Firebase. Confronto con la rev 22 in /int22/. Dati INVENTATI.
// Uso: NODE_PATH=/opt/node-tools/node_modules node collaudo/int-rev23.cjs
const { chromium } = require('playwright');
const BASE = 'http://127.0.0.1:' + (process.env.PORTA || '8340');
let ok = 0, ko = 0; const c = (id, f, e, cond) => { cond ? ok++ : ko++; console.log((cond ? 'OK  ' : 'KO  ') + id + ' | ' + f + ' | ' + String(e).slice(0, 300)); };
const A = 'spazio-ireos-foglio-ore', ORA = Date.now(), G = 864e5;
const iso = ms => new Date(ms).toISOString();
const loc = [
  { id: 'c1', quando: iso(ORA - 3600e3), uid: '', chi: 'questo browser', app: 'Collaboratori', rev: 'rev 46', azione: 'modifica collaboratore', oggetto: { nome: 'ROSSI MARIO' }, campi: [{ c: '2026 — Servizio 1 («DOPOSCUOLA») — ore Mar', p: '0', d: '5' }], nCampi: 1 },
  { id: 'c2', quando: iso(ORA - 2 * G), uid: '', chi: 'questo browser', app: 'Collaboratori', rev: 'rev 46', azione: 'nuovo collaboratore', oggetto: { nome: 'VERDI LUCA' }, campi: [{ c: 'Nome', p: '', d: 'VERDI LUCA' }], nCampi: 1 },
  { id: 'c3', quando: iso(ORA - 60 * G), uid: '', chi: 'questo browser', app: 'Collaboratori', rev: 'rev 46', azione: 'modifica listino', oggetto: { nome: 'Listino dei servizi' }, campi: [], nCampi: 0 } ];
function seme(sess) {
  const s = { id: 'r23-' + Math.random(), [A]: { reset: true, users: [{ email: 'spazioireos@gmail.com', password: 'prova123', uid: 'ADMIN0001' }],
    docs: { 'users/ADMIN0001': { role: 'admin' }, 'registro/r1': { quando: { __ts: ORA - 5 * 3600e3 }, uid: 'ADMIN0001', chi: 'spazioireos@gmail.com', app: 'Fogli ore', rev: 'rev 49', azione: 'blocco del mese', oggetto: { nome: 'Tutti gli operatori', mese: 'Novembre 2026' }, campi: [{ c: 'Mese bloccato per tutti', p: 'no', d: 'sì' }], nCampi: 1 } } } };
  if (sess) s[A].session = { email: 'spazioireos@gmail.com', app: '[DEFAULT]' }; return s;
}
(async () => {
  const b = await chromium.launch();
  async function apri(cart, opz) { opz = opz || {};
    const ctx = await b.newContext({ viewport: { width: opz.w || 1280, height: 900 }, acceptDownloads: true });
    await ctx.addInitScript(a => { window.__FAKEFB_SEED__ = a.s; try { if (a.loc) localStorage.setItem('spazioireos_opoc_registro', JSON.stringify(a.loc)); localStorage.setItem('spazioireos_opoc', JSON.stringify([{ sheet: 'ROSSI MARIO', name: 'ROSSI MARIO', years: {} }])); } catch (e) {} }, { s: seme(opz.sess), loc: opz.loc === undefined ? loc : opz.loc });
    const page = await ctx.newPage(); page._err = []; page.on('pageerror', e => page._err.push(e.message)); page.on('dialog', d => d.accept());
    await page.goto(BASE + '/' + cart + '/index.html'); await page.waitForTimeout(900); return { ctx, page }; }
  const aspetta = p => p.waitForFunction(() => !/Leggo il registro/.test(document.getElementById('rg-corpo').textContent), null, { timeout: 10000 }).catch(() => {});
  const righe = p => p.$$eval('.rg-tab tbody tr', rs => rs.map(r => r.innerText.replace(/\s+/g, ' ')));
  let err = [];
  // 1. rev 22: senza accesso non mostra niente; con accesso solo il cloud
  { const V = await apri('int22'); await V.page.click('#btn-registro'); await V.page.waitForTimeout(600);
    c('V01', 'rev 22 senza accesso: solo il riquadro dell\'accesso, nessuna riga', (await righe(V.page)).length, (await righe(V.page)).length === 0); err = err.concat(V.page._err); await V.ctx.close(); }
  // 2. rev 23 senza accesso: le righe di Collaboratori del browser (ultimi 30 giorni)
  { const { ctx, page } = await apri('integrata');
    c('T01', 'targhetta rev 23', await page.textContent('.rev'), /^rev 23 · 26dic26/.test(await page.textContent('.rev')));
    await page.click('#btn-registro'); await page.waitForTimeout(700);
    const r = await righe(page), txt = (await page.textContent('#rg-corpo')).replace(/\s+/g, ' ');
    c('T02', 'senza accesso: riquadro dell\'accesso e sotto le 2 righe di Collaboratori degli ultimi 30 giorni (non quella di 60 giorni fa)', r.length + ' · ' + r.join(' || ').slice(0, 200), r.length === 2 && /Password dell’amministratore/.test(txt) && /Intanto qui sotto c’è il registro di Collaboratori/.test(txt) && r[0].indexOf('ROSSI MARIO') >= 0 && r[1].indexOf('VERDI LUCA') >= 0 && !/Listino dei servizi/.test(r.join(' ')));
    c('T03', 'la riga mostra app Collaboratori, chi «questo browser» e il cambiamento ore Mar 0 → 5', r[0], /Collaboratori/.test(r[0]) && /questo browser/.test(r[0]) && /ore Mar: 0 → 5/.test(r[0]));
    c('T04', 'riga d\'informazione: «solo Collaboratori (registro di questo browser)»; Excel attivo', txt.match(/\d righe[^·]*· solo Collaboratori[^.]*\)/) ? 'ok' : txt.slice(0, 200), /solo Collaboratori \(registro di questo browser\)/.test(txt) && !(await page.$eval('#rg-excel', x => x.disabled)));
    // allargando il periodo compare anche quella di 60 giorni fa
    await page.fill('#rg-dal', '01/01/24'); await page.click('#rg-carica'); await page.waitForTimeout(500);
    c('T05', 'periodo più largo: anche la riga di 60 giorni fa', (await righe(page)).length, (await righe(page)).length === 3);
    // accesso: si mescolano le righe del cloud e del browser
    await page.fill('#rg-pw', 'prova123'); await page.click('#rg-ok'); await page.waitForTimeout(1500); await aspetta(page);
    const r2 = await righe(page), t2 = (await page.textContent('#rg-corpo')).replace(/\s+/g, ' ');
    c('T06', 'dopo l\'accesso: righe del cloud (Fogli ore, blocco del mese) e del browser insieme, in ordine di tempo', r2.length + ' · ' + r2.map(x => x.slice(0, 40)).join(' || '), r2.length === 4 && /Fogli ore/.test(r2[1]) && /ROSSI MARIO/.test(r2[0]) && /Collaboratori di questo browser: 3 righe/.test(t2));
    await page.selectOption('#rg-app', 'Collaboratori'); await page.waitForTimeout(300);
    c('T07', 'filtro App = Collaboratori: solo le righe del browser', (await righe(page)).length, (await righe(page)).length === 3);
    await page.selectOption('#rg-app', ''); await page.fill('#rg-cerca', 'verdi'); await page.waitForTimeout(500);
    c('T08', 'filtro «Persona o oggetto» trova anche le righe del browser', (await righe(page)).length, (await righe(page)).length === 1);
    const dl = page.waitForEvent('download'); await page.click('#rg-excel'); const d = await dl.catch(() => null);
    c('T09', 'l\'Excel si scarica anche con le righe del browser', d ? d.suggestedFilename() : 'nessun file', !!d && /^Registro delle modifiche - .* - rev23 - /.test(d.suggestedFilename()));
    err = err.concat(page._err); await ctx.close(); }
  // 3. senza registro del browser: come la rev 22
  { const { ctx, page } = await apri('integrata', { loc: null }); await page.evaluate(() => localStorage.removeItem('spazioireos_opoc_registro')); await page.click('#btn-registro'); await page.waitForTimeout(600);
    const txt = (await page.textContent('#rg-corpo')).replace(/\s+/g, ' ');
    c('T10', 'senza registro di Collaboratori e senza accesso: solo il riquadro dell\'accesso, come la rev 22', txt.slice(0, 120), (await righe(page)).length === 0 && !/Intanto qui sotto/.test(txt) && await page.$eval('#rg-excel', x => x.disabled));
    err = err.concat(page._err); await ctx.close(); }
  // 4. 📦 Backup: il file di Collaboratori porta il registro
  { const { ctx, page } = await apri('integrata'); const dati = await page.evaluate(() => bkLocCol().dati);
    c('T11', '📦 Backup: il file di Collaboratori (opoc-3) porta anche il registro del browser', JSON.stringify({ f: dati.formato, n: (dati.registro || []).length }), dati.formato === 'opoc-3' && Array.isArray(dati.registro) && dati.registro.length === 3);
    err = err.concat(page._err); await ctx.close(); }
  c('E00', 'nessun errore di pagina', err.join(' | '), err.length === 0);
  console.log('\nRIEPILOGO int-rev23: ' + ok + ' superati, ' + ko + ' falliti'); await b.close();
})();
