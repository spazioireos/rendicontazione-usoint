// uso-ver163 — Avviso nella Home di USOINT quando Dipendenti è stato salvato dopo l'ultimo aggiornamento delle ore lavorate
// (Christian, 04/12/2026: «I1 ok»). Banco comune 8340 con finta Firebase; confronto con la ver162 congelata in /uso162/.
// SOLO DATI INVENTATI.   NODE_PATH=/opt/node-tools/node_modules node collaudo/uso-ver163.cjs
const K = require('./interconnessioni/ic-01-comune.cjs');
const { FO, USO, ADMIN, PWD, ADMIN_UID, chk } = K;
const doc = (agg, g1) => Object.assign({
  dipendenti: [K.dipendente('d1', 'ROSSI MARIO')],
  dati: { '2026-10': { d1: { giorni: { '1': g1 || 3, '2': 3 } } } }, anni: [2026], version: 4 }, agg === undefined ? {} : { cedOreAgg: agg });
const prj = K.progettoUso('p1', 'PROGETTO PROVA', ['ROSSI MARIO']);
const A0 = '2026-12-04T19:44:13.753Z';
const seed = { id: 'uso163',
  [FO]: { reset: true, users: [{ email: ADMIN, password: PWD, uid: ADMIN_UID }], docs: Object.assign({}, K.utenteFO(ADMIN_UID, ADMIN, 'AMMINISTRAZIONE', 'PROVA', 'admin'), { ['report-ore-mensile/' + ADMIN_UID]: doc(A0) }) },
  [USO]: { reset: true, users: [{ email: 'uso@prova.it', password: PWD, uid: 'USO0001' }], docs: Object.assign({}, K.kvUso('USO0001', 'usoint-idx', [{ id: 'p1', title: 'PROGETTO PROVA', start: '2026-01', end: '2026-12' }]), K.kvUso('USO0001', 'usoint-p-p1', prj)) } };
const semina = (p, d) => p.evaluate(([fo, uid, dd]) => __fakefb.seed(fo, { ['report-ore-mensile/' + uid]: dd }), [FO, ADMIN_UID, d]);
const dt = iso => { const q = new Date(iso), d2 = n => (n < 10 ? '0' : '') + n; return d2(q.getDate()) + '/' + d2(q.getMonth() + 1) + '/' + q.getFullYear() + ' alle ' + d2(q.getHours()) + '.' + d2(q.getMinutes()); };
const avviso = p => p.evaluate(() => { const e = document.querySelector('.uso-avviso-lav'); return e ? e.innerText.replace(/\s+/g, ' ').trim() : ''; });
async function home(p, url) { await p.goto(K.URL + (url || 'uso/')); await K.aspettaTesto(p, /I tuoi Progetti/, 30000); await K.attesa(1800); }
async function indietro(p) { await p.locator('button', { hasText: /(←|⬅️) Indietro/ }).first().click(); await K.aspettaTesto(p, /I tuoi Progetti/, 15000); await K.attesa(1800); }
async function salvaLav(p) { const b = p.locator('button', { hasText: 'Salva ore lavorate' }); if (await b.count()) { await b.first().click(); await K.attesa(900); } }

(async () => {
  const browser = await K.chromium.launch();
  const ctx = await K.contesto(browser, { seed });
  const uso = await K.pagina(ctx);
  await K.loginUso(uso);
  const VERF = (require('fs').readFileSync(__dirname + '/../index.html', 'utf8').match(/const VER="(ver\d+)"/) || [])[1];
  chk('H00', 'USOINT', 'targhetta', VERF, VERF, (await K.testo(uso)).match(/ver\d+ · \d+[a-z]+\d+/)?.[0], new RegExp(VERF + ' · ').test(await K.testo(uso)));
  chk('H01', 'USOINT Home', 'senza accesso a Dipendenti', 'nessun avviso', '(vuoto)', await avviso(uso), (await avviso(uso)) === '');
  await K.usoRiepilogo(uso);                                   // accesso «dip» + import (ore cambiate, non salvate)
  { const t = await K.testo(uso); chk('H01b', 'Dipendenti → USOINT', 'import nel Riepilogo', 'la persona si abbina come prima (1 aggiornato, nessun «Non abbinati»)', '1 operatori aggiornati', (t.match(/\(\d+ operatori aggiornati\)/) || [''])[0] + (/Non abbinati/.test(t) ? ' · NON ABBINATI' : ''), /\(1 operatori aggiornati\)/.test(t) && !/Non abbinati/.test(t)); }
  await indietro(uso);                                         // l'uscita senza 💾 chiede: risposta automatica OK
  let a = await avviso(uso);
  chk('H02', 'USOINT Home', 'Dipendenti salvato, ore lavorate mai aggiornate qui', 'avviso con la data di Dipendenti', dt(A0) + ' · «non risulta ancora»', a, a.indexOf(dt(A0)) >= 0 && /non risulta ancora nessun aggiornamento/.test(a));
  const lsKeys = await uso.evaluate(() => Object.keys(localStorage));
  chk('H03', 'USOINT', 'nessun marcatore senza 💾', 'uso-lav-dip assente', 'assente', lsKeys.includes('uso-lav-dip') ? 'presente' : 'assente', !lsKeys.includes('uso-lav-dip'));
  await uso.locator('button', { hasText: 'Apri il Riepilogo operatori' }).first().click();
  const aperto = await K.aspettaTesto(uso, /importate|Gestionale Dipendenti/, 15000); await K.attesa(2500);
  chk('H04', 'USOINT', 'pulsante dell\'avviso', 'apre il Riepilogo operatori', 'Riepilogo aperto', String(aperto), aperto);
  await salvaLav(uso); await indietro(uso);
  a = await avviso(uso); let mark = await uso.evaluate(() => localStorage.getItem('uso-lav-dip'));
  chk('H05', 'USOINT Home', 'dopo 💾 Salva ore lavorate', 'avviso sparito, marcatore = 💾 di Dipendenti', A0, (a || '(vuoto)') + ' · ' + mark, a === '' && mark === A0);
  const cloud = JSON.stringify(await K.dump(uso, USO));
  chk('H06', 'USOINT', 'marcatore fuori dal cloud e dal backup', 'nessuna chiave uso-lav-dip nel cloud', 'assente', /uso-lav-dip/.test(cloud) ? 'presente' : 'assente', !/uso-lav-dip/.test(cloud));
  // tre cicli: nuovo 💾 di Dipendenti con ore cambiate → avviso → Riepilogo → 💾 → avviso sparito, ore nuove salvate
  const giri = ['2026-12-05T08:10:00.000Z', '2026-12-06T17:45:00.000Z', '2027-01-02T00:05:00.000Z'];
  let prec = A0;
  for (let c = 0; c < 3; c++) {
    await semina(uso, doc(giri[c], 4 + c)); await home(uso);
    a = await avviso(uso);
    chk('H07.' + (c + 1), 'USOINT Home', 'nuovo 💾 di Dipendenti', 'avviso con le due date', dt(giri[c]) + ' · il ' + dt(prec), a, a.indexOf(dt(giri[c])) >= 0 && a.indexOf('(il ' + dt(prec) + ')') >= 0);
    await uso.locator('button', { hasText: 'Apri il Riepilogo operatori' }).first().click(); await K.aspettaTesto(uso, /importate/, 15000); await K.attesa(2500);
    await salvaLav(uso); await indietro(uso);
    const lav = await K.usoLav(uso); const ott = lav && lav['rossi mario'] && lav['rossi mario']['2026'] ? lav['rossi mario']['2026'][9] : null;
    a = await avviso(uso); mark = await uso.evaluate(() => localStorage.getItem('uso-lav-dip'));
    chk('H08.' + (c + 1), 'USOINT', 'dopo il 💾', 'avviso sparito, ore di ottobre nuove salvate', 'ott ' + (4 + c + 3), (a || '(vuoto)') + ' · ott ' + ott + ' · ' + mark, a === '' && ott === 4 + c + 3 && mark === giri[c]);
    prec = giri[c];
  }
  // Dipendenti risalvato SENZA cambiare le ore: aprendo il Riepilogo non c'è niente da salvare e l'avviso sparisce da sé
  const A4 = '2027-01-03T09:00:00.000Z';
  await semina(uso, doc(A4, 6)); await home(uso);
  a = await avviso(uso);
  chk('H09', 'USOINT Home', '💾 di Dipendenti senza ore cambiate', 'avviso', dt(A4), a, a.indexOf(dt(A4)) >= 0);
  await K.pulisciLog(uso);
  await uso.locator('button', { hasText: 'Apri il Riepilogo operatori' }).first().click(); await K.aspettaTesto(uso, /importate/, 15000); await K.attesa(2500);
  const nonSalv = /non sono ancora salvate/.test(await K.testo(uso));
  await indietro(uso); a = await avviso(uso);
  const scrLav = K.scritture(await K.logOps(uso), o => /usoint-orelav/.test(JSON.stringify(o)));
  chk('H10', 'USOINT', 'Riepilogo aperto, niente di cambiato', 'avviso sparito senza 💾, nessuna scrittura delle ore', '(vuoto) · 0 scritture', (a || '(vuoto)') + ' · da salvare: ' + nonSalv + ' · scritture ore ' + scrLav.length, a === '' && !nonSalv && scrLav.length === 0);
  // documento senza cedOreAgg (Dipendenti vecchio): nessun avviso
  await uso.evaluate(() => localStorage.removeItem('uso-lav-dip'));
  await semina(uso, doc(undefined, 6)); await home(uso);
  chk('H11', 'USOINT Home', 'Dipendenti senza cedOreAgg', 'nessun avviso', '(vuoto)', await avviso(uso), (await avviso(uso)) === '');
  // accesso a Dipendenti chiuso: nessun avviso, nessun errore
  await semina(uso, doc('2027-02-01T10:00:00.000Z', 6));
  await uso.evaluate(([fo]) => __fakefb.logout(fo, 'dip'), [FO]); await home(uso);
  chk('H12', 'USOINT Home', 'senza accesso «dip»', 'nessun avviso', '(vuoto)', await avviso(uso), (await avviso(uso)) === '');
  await uso.evaluate(([fo, e]) => __fakefb.login(fo, e, 'dip'), [FO, ADMIN]); await home(uso);
  a = await avviso(uso);
  chk('H13', 'USOINT Home', 'accesso «dip» di nuovo', 'avviso', '01/02/2027', a, a.indexOf(dt('2027-02-01T10:00:00.000Z')) >= 0);
  // telefono 390px: niente scorrimento laterale, scritte ≥ 12,5px, pulsante ≥ 34px
  await uso.setViewportSize({ width: 390, height: 840 }); await K.attesa(500);
  const m390 = await uso.evaluate(() => { const e = document.querySelector('.uso-avviso-lav'); const b = e.querySelector('button'); const fs = Math.min(...[e, ...e.querySelectorAll('*')].map(x => parseFloat(getComputedStyle(x).fontSize))); return { sw: document.documentElement.scrollWidth, r: e.getBoundingClientRect().right, fs, bh: b.getBoundingClientRect().height }; });
  chk('H14', 'USOINT Home 390px', 'avviso sul telefono', 'dentro lo schermo, scritte ≥12,5px, pulsante ≥34px', '390', JSON.stringify(m390), m390.sw <= 390 && m390.r <= 390 && m390.fs >= 12.5 && m390.bh >= 34);
  await uso.setViewportSize({ width: 1280, height: 900 });
  // confronto con la ver162: lo stesso stato non mostra nessun avviso
  await home(uso, 'uso162/');
  const v162 = await uso.evaluate(() => document.querySelectorAll('.uso-avviso-lav').length);
  chk('H15', 'ver162 (confronto)', 'stesso stato', 'nessun avviso (prima della ver163 non c\'era)', '0', String(v162), v162 === 0 && /ver162/.test(await K.testo(uso)));
  chk('H16', 'USOINT', 'errori di pagina', '0', '0', String(uso.__errori.length) + ' ' + uso.__errori.join(' | ').slice(0, 300), uso.__errori.length === 0);
  await browser.close();
  K.riepilogo('uso-ver163');
})();
