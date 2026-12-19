// uso-ver164 — Il Riepilogo operatori si apre SENZA nessuno scelto, con la pulsantiera dei nomi
// (Christian, 05/12/2026: «compare di default [il primo in ordine alfabetico] … Servirebbe che ciò non accada, ma ci sia
// un'eventuale pulsantiera subito, da cui agire»). Banco comune 8340; confronto con la ver163 in /uso163/. SOLO DATI INVENTATI.
//   NODE_PATH=/opt/node-tools/node_modules node collaudo/uso-ver164.cjs
const K = require('./interconnessioni/ic-01-comune.cjs');
const { FO, USO, ADMIN, PWD, ADMIN_UID, chk } = K;
const prj = K.progettoUso('p1', 'PROGETTO PROVA', ['ROSSI MARIO', 'BIANCHI ANNA', 'VERDI LUCA']);
prj.personnel[0].md = [[3, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]];
const doc = { dipendenti: [K.dipendente('d1', 'ROSSI MARIO'), K.dipendente('d2', 'BIANCHI ANNA')],
  dati: { '2026-10': { d1: { giorni: { '1': 3 } }, d2: { giorni: { '2': 4 } } } }, anni: [2026], version: 4 };
const seed = { id: 'uso164',
  [FO]: { reset: true, users: [{ email: ADMIN, password: PWD, uid: ADMIN_UID }], docs: Object.assign({}, K.utenteFO(ADMIN_UID, ADMIN, 'AMMINISTRAZIONE', 'PROVA', 'admin'), { ['report-ore-mensile/' + ADMIN_UID]: doc }) },
  [USO]: { reset: true, users: [{ email: 'uso@prova.it', password: PWD, uid: 'USO0001' }], docs: Object.assign({}, K.kvUso('USO0001', 'usoint-idx', [{ id: 'p1', title: 'PROGETTO PROVA', start: '2026-01', end: '2026-12' }]), K.kvUso('USO0001', 'usoint-p-p1', prj)) } };
const stato = p => p.evaluate(() => {
  const pul = [...document.querySelectorAll('.uso-pulsp-b button')].map(b => b.innerText.trim());
  const sel = document.querySelector('select'); const opt = sel ? sel.options[sel.selectedIndex].text : '';
  const t = document.body.innerText; const m = t.match(/👤 ([A-Z' ]+)/);
  const exc = [...document.querySelectorAll('button')].some(b => /📄 Excel/.test(b.innerText));
  return { pul, opt, persona: m ? m[1].trim() : '', tutte: /Tutti gli operatori — ore per anno civile/.test(t), exc, scegli: !!document.querySelector('.uso-sceglip') };
});
async function indietro(p) { await p.locator('button', { hasText: /(←|⬅️) Indietro/ }).first().click(); await K.aspettaTesto(p, /I tuoi Progetti/, 15000); await K.attesa(600); }
(async () => {
  const browser = await K.chromium.launch();
  const ctx = await K.contesto(browser, { seed });
  const uso = await K.pagina(ctx);
  // confronto: la ver163 apre subito la prima persona in ordine alfabetico
  await uso.goto(K.URL + 'uso163/'); await K.aspettaTesto(uso, /I tuoi Progetti|password/, 30000);
  if (await uso.$('input[type=password]')) { await uso.fill('input[type=email]', 'uso@prova.it'); await uso.fill('input[type=password]', PWD); await uso.press('input[type=password]', 'Enter'); await K.aspettaTesto(uso, /I tuoi Progetti/, 30000); }
  await K.attesa(500); await K.usoRiepilogo(uso);
  let s = await stato(uso);
  chk('P00', 'ver163 (confronto)', 'apertura del Riepilogo', 'si apre già sulla prima persona', 'BIANCHI ANNA', s.persona + ' · tendina ' + s.opt, s.persona === 'BIANCHI ANNA' && !s.scegli);
  await K.loginUso(uso);
  const VERF = (require('fs').readFileSync(__dirname + '/../index.html', 'utf8').match(/const VER="(ver\d+)"/) || [])[1];
  const DATF = (require('fs').readFileSync(__dirname + '/../index.html', 'utf8').match(/\{VER\} · (\d+[a-z]+\d+)/) || [])[1];
  chk('P01', 'USOINT', 'targhetta', VERF + ' · ' + DATF, VERF, (await K.testo(uso)).match(/ver\d+ · \d+[a-z]+\d+/)?.[0], new RegExp(VERF + ' · ' + DATF).test(await K.testo(uso)));
  await K.usoRiepilogo(uso);
  s = await stato(uso);
  chk('P02', 'Riepilogo operatori', 'apertura', 'nessuno scelto: riquadro «Scegli un operatore» e tendina «— scegli un operatore —»', '', JSON.stringify({ persona: s.persona, opt: s.opt, scegli: s.scegli }), !s.persona && s.scegli && s.opt === '— scegli un operatore —');
  chk('P03', 'Riepilogo operatori', 'pulsantiera', 'TUTTE LE PERSONE + i tre nomi in ordine alfabetico', '4 pulsanti', s.pul.join(' | '), s.pul.join('|') === '👥 TUTTE LE PERSONE|BIANCHI ANNA|ROSSI MARIO|VERDI LUCA');
  chk('P04', 'Riepilogo operatori', 'Excel senza nessuno scelto', 'pulsante nascosto (prima non faceva niente)', 'nascosto', s.exc ? 'visibile' : 'nascosto', !s.exc);
  const t0 = await K.testo(uso);
  chk('P05', 'Dipendenti → USOINT', 'import all\'apertura', 'funziona come prima', '2 operatori aggiornati', (t0.match(/\(\d+ operatori aggiornati\)/) || [''])[0], /\(2 operatori aggiornati\)/.test(t0) && !/Non abbinati/.test(t0));
  await uso.locator('.uso-pulsp-b button', { hasText: 'ROSSI MARIO' }).click(); await K.attesa(600);
  s = await stato(uso);
  chk('P06', 'Riepilogo operatori', 'tocco su ROSSI MARIO', 'si apre la sua scheda, tendina su di lui, Excel visibile', 'ROSSI MARIO', s.persona + ' · ' + s.opt + ' · Excel ' + s.exc, s.persona === 'ROSSI MARIO' && s.opt === 'ROSSI MARIO' && s.exc && !s.scegli && s.pul.length === 0);
  const t1 = await K.testo(uso);
  chk('P07', 'Riepilogo operatori', 'scheda di ROSSI MARIO', 'tabella con le ore del progetto e le lavorate da Dipendenti', 'PROGETTO PROVA', /PROGETTO PROVA/.test(t1) ? 'presente' : 'assente', /PROGETTO PROVA/.test(t1));
  await uso.selectOption('select', '*'); await K.attesa(600); s = await stato(uso);
  chk('P08', 'Riepilogo operatori', 'tendina → TUTTE LE PERSONE', 'tabella di tutti, Excel visibile', 'tabella', 'tutte ' + s.tutte + ' · Excel ' + s.exc, s.tutte && s.exc && !s.scegli);
  await indietro(uso); await K.usoRiepilogo(uso);
  await uso.locator('.uso-pulsp-b button', { hasText: 'TUTTE LE PERSONE' }).click(); await K.attesa(600); s = await stato(uso);
  chk('P09', 'Riepilogo operatori', 'pulsante 👥 TUTTE LE PERSONE', 'tabella di tutti', 'tabella', 'tutte ' + s.tutte, s.tutte && !s.scegli);
  await uso.locator('td', { hasText: 'VERDI LUCA' }).first().click(); await K.attesa(600); s = await stato(uso);
  chk('P10', 'Riepilogo operatori', 'clic sul nome nella tabella di tutti', 'apre la scheda come prima', 'VERDI LUCA', s.persona, s.persona === 'VERDI LUCA');
  await indietro(uso); await K.usoRiepilogo(uso); s = await stato(uso);
  chk('P11', 'Riepilogo operatori', 'uscita e rientro', 'di nuovo nessuno scelto', 'pulsantiera', s.persona + ' · ' + s.pul.length + ' pulsanti', !s.persona && s.pul.length === 4);
  await uso.setViewportSize({ width: 390, height: 840 }); await K.attesa(500);
  const m = await uso.evaluate(() => { const e = document.querySelector('.uso-pulsp'); const bb = [...e.querySelectorAll('button')]; const fs = Math.min(...[e, ...e.querySelectorAll('*')].map(x => parseFloat(getComputedStyle(x).fontSize))); return { sw: document.documentElement.scrollWidth, r: Math.max(...bb.map(b => b.getBoundingClientRect().right)), fs, bh: Math.min(...bb.map(b => b.getBoundingClientRect().height)) }; });
  chk('P12', 'Riepilogo 390px', 'pulsantiera sul telefono', 'dentro lo schermo, scritte ≥12,5px, pulsanti ≥40px', '390', JSON.stringify(m), m.sw <= 390 && m.r <= 390 && m.fs >= 12.5 && m.bh >= 40);
  await uso.setViewportSize({ width: 1280, height: 900 });
  chk('P13', 'USOINT', 'errori di pagina', '0', '0', String(uso.__errori.length) + ' ' + uso.__errori.join(' | ').slice(0, 300), uso.__errori.length === 0);
  await browser.close();
  K.riepilogo('uso-ver164');
})();
