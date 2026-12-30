// B15 — RESIDUO FERIE DAL PROSPETTO (Dipendenti ver256-259) attraverso le altre parti del gestionale. SOLO DATI INVENTATI.
// Prospetto Paghe Infinity INVENTATO (ore-mensili-dipendenti/collaudo/out/ferie-prova-infinity.pdf, da genera-prospetto-ferie.cjs)
// → Dipendenti «📎 Carica prospetto ferie (PDF)» → «✔ Inserisci» → 💾 → Firestore (report-ore-mensile) → registro delle modifiche
// → Anagrafiche (la persona collegata: i 13 campi arrivano da lì, il residuo ferie non va perso) → «⬇ Backup JSON» → «📜» della pagina integrata.
// Ripetere l'import con lo stesso file non deve scrivere niente (idempotenza).
//   NODE_PATH=/opt/node-tools/node_modules node collaudo/interconnessioni/ic-07-b15-ferie.cjs [porta]
const K = require('./ic-01-comune.cjs');
const { FO, ADMIN, PWD, ADMIN_UID, chk, riga } = K;
const fs = require('fs'), path = require('path');
const PDF = path.join(__dirname, '..', '..', '..', 'ore-mensili-dipendenti', 'collaudo', 'out', 'ferie-prova-infinity.pdf');
const OUT = path.join(__dirname, '..', 'out'); try { fs.mkdirSync(OUT, { recursive: true }); } catch (e) {}

const ST = { version: 4, anni: [2025, 2026], locked: {}, costoComune: {}, dati: {}, dipendenti: [
  K.dipendente('a', 'ALFA PROVA', { oreSett: 38, dataAssunzione: '28/12/2015', ana: { cognome: 'ALFA', nome: 'PROVA', indRes: 'VIA UNO 1' } }),
  K.dipendente('b', 'BETA PROVA', { oreSett: 19, dataAssunzione: '05/11/2025', ana: { cognome: 'BETA', nome: 'PROVA', email: 'beta@esempio.it' } }),
  K.dipendente('c', 'GAMMA PROVA', { oreSett: 15, dataAssunzione: '06/10/2025', dataCessazione: '24/12/2025', ana: { cognome: 'GAMMA', nome: 'PROVA' } })] };
const seed = { id: 'ic07-b15', [FO]: { reset: true, users: [{ email: ADMIN, password: PWD, uid: ADMIN_UID }], docs: {
  ['users/' + ADMIN_UID]: { role: 'admin', name: 'AMMINISTRAZIONE' },
  ['report-ore-mensile/' + ADMIN_UID]: ST,
  'anagrafiche/A1': { cognome: 'ALFA', nome: 'PROVA', dip: true, legami: { dip: 'a' }, indRes: 'VIA UNO 1', cf: 'LFAPRV80A01F205X', email: 'alfa@esempio.it' } } } };

const docDip = async p => ((await K.dump(p, FO))['report-ore-mensile/' + ADMIN_UID] || {});
const fa = (doc, id) => (((doc.dipendenti || []).find(x => x.id === id) || {}).ana || {}).ferieAnni || [];
const num = s => parseFloat(String(s == null ? '' : s).replace(',', '.'));
const vicino = (a, b) => Math.abs(num(a) - b) < 0.006;
const regDip = async p => { const d = await K.dump(p, FO); return Object.keys(d).filter(k => k.indexOf('registro/') === 0).map(k => d[k]).filter(r => r.app === 'Dipendenti'); };
async function carica(p) {
  await p.locator('button:has-text("Carica prospetto ferie") + input[type=file]').setInputFiles(PDF); await K.attesa(3000);
}

(async () => {
  const browser = await K.chromium.launch();
  const ctx = await K.contesto(browser, { seed });
  /* il banco comune non serve pdf.js: lo prende dagli strumenti di Dipendenti (stessa versione 3.11.174 dell'app) */
  const PJ = path.join(__dirname, '..', '..', '..', 'ore-mensili-dipendenti', 'collaudo', '.strumenti', 'node_modules', 'pdfjs-dist', 'build');
  await ctx.route(/cdnjs\.cloudflare\.com\/ajax\/libs\/pdf\.js\/3\.11\.174\/pdf(\.worker)?\.min\.js/, r => r.fulfill({ path: path.join(PJ, /worker/.test(r.request().url()) ? 'pdf.worker.min.js' : 'pdf.min.js'), contentType: 'application/javascript' }));
  const dip = await K.pagina(ctx);
  await K.loginDip(dip);
  await dip.locator('.tabs .tab').nth(13).click(); await K.attesa(1500);

  /* 1. import del prospetto */
  await carica(dip);
  const letti = await dip.$$eval('.fr-tutti tbody tr', rs => rs.map(r => { const f = r.querySelector('.fr-f'), h = r.querySelector('.fr-h'); return [r.innerText.split('\n')[0], f ? f.value : '', h ? h.value : '']; }));
  const L = n => letti.find(x => x[0].indexOf(n) >= 0) || ['', '', ''];
  chk('B15-01', 'prospetto PDF', 'Dipendenti (tabella di controllo)', 'ferie e ex festività lette dalla colonna TOTALI → Residuo, G in ore',
    'ALFA 39,49 / 143,77 · BETA 0,33 / 2,11 · GAMMA 0 / 0', JSON.stringify(letti),
    vicino(L('ALFA')[1], 39.49) && vicino(L('ALFA')[2], 143.77) && vicino(L('BETA')[1], 0.33) && vicino(L('BETA')[2], 2.11) && num(L('GAMMA')[1]) === 0 && num(L('GAMMA')[2]) === 0);

  const reg0 = (await regDip(dip)).length;
  const prima = await docDip(dip);
  dip.__dialoghi = [];
  await dip.locator('.fr-tutti button').filter({ hasText: 'Inserisci' }).click(); await K.attesa(500);
  const doc1 = await docDip(dip);
  chk('B15-02', 'Dipendenti («✔ Inserisci»)', 'Firestore', 'prima del 💾 nel cloud non cambia niente', 'ferieAnni vuoto nel cloud', JSON.stringify(fa(doc1, 'a')),
    fa(doc1, 'a').length === 0 && JSON.stringify(prima.dipendenti) === JSON.stringify(doc1.dipendenti));
  await K.dipSalva(dip); await K.attesa(1500);

  /* 2. cloud dopo il 💾 */
  const doc2 = await docDip(dip);
  const A2 = fa(doc2, 'a'), B2 = fa(doc2, 'b'), C2 = fa(doc2, 'c');
  chk('B15-03', 'Dipendenti (💾)', 'Firestore report-ore-mensile', 'residuo al 31/12/2025 scritto per le tre persone', 'una riga 2025 ciascuna, valori del prospetto',
    JSON.stringify([A2, B2, C2].map(l => l.map(r => [r.anno, r.ferieGG, r.permH]))),
    A2.length === 1 && A2[0].anno == '2025' && vicino(A2[0].ferieGG, 39.49) && vicino(A2[0].permH, 143.77) && B2.length === 1 && vicino(B2[0].ferieGG, 0.33) && C2.length === 1);
  const alfa2 = (doc2.dipendenti || []).find(x => x.id === 'a') || {};
  chk('B15-04', 'Anagrafiche', 'Dipendenti (cloud)', 'persona collegata: anaId e dati di Anagrafiche restano accanto al residuo ferie', 'anaId A1, indRes VIA UNO 1, cf da Anagrafiche',
    alfa2.anaId + ' · ' + (alfa2.ana || {}).indRes + ' · ' + (alfa2.ana || {}).cf, alfa2.anaId === 'A1' && (alfa2.ana || {}).indRes === 'VIA UNO 1' && (alfa2.ana || {}).cf === 'LFAPRV80A01F205X');

  /* 3. registro delle modifiche */
  const reg1 = await regDip(dip); const nuove = reg1.length - reg0;
  const perPers = id => reg1.filter(r => r.azione === 'modifica dipendente' && r.oggetto && r.oggetto.id === id).length;
  chk('B15-05', 'Dipendenti (💾)', 'registro (cloud)', 'una riga «modifica dipendente» per persona cambiata', '3 righe (a, b, c una ciascuna)',
    'nuove=' + nuove + ' a=' + perPers('a') + ' b=' + perPers('b') + ' c=' + perPers('c'), nuove === 3 && perPers('a') === 1 && perPers('b') === 1 && perPers('c') === 1);
  const ra = reg1.find(r => r.azione === 'modifica dipendente' && r.oggetto && r.oggetto.id === 'a') || { campi: [] };
  const etich = (ra.campi || []).map(x => x.c);
  riga('B15-06', 'Dipendenti', 'registro (cloud)', 'etichette leggibili dei campi del residuo ferie', 'etichette in italiano, senza l\'identificativo interno della riga',
    JSON.stringify(etich), etich.some(e => /ferieAnni\[|\.id$/.test(e)) ? 'PARZIALE' : 'SUPERATO');

  /* 4. idempotenza: stesso file di nuovo */
  await carica(dip);
  dip.__dialoghi = [];
  await dip.locator('.fr-tutti button').filter({ hasText: 'Inserisci' }).click().catch(() => {}); await K.attesa(500);
  const spento = await dip.locator('button.btn-save').first().isDisabled().catch(() => false);
  await K.dipSalva(dip); await K.attesa(1200);
  const doc3 = await docDip(dip); const reg2 = await regDip(dip);
  chk('B15-07', 'Dipendenti (import ripetuto)', 'Firestore + registro', 'lo stesso prospetto una seconda volta non cambia niente', 'righe del residuo uguali, nessuna riga nuova nel registro, 💾 spento',
    '💾 spento=' + spento + ' righe ferie a=' + fa(doc3, 'a').length + ' registro +' + (reg2.length - reg1.length) + ' dialoghi=' + JSON.stringify((dip.__dialoghi || []).map(d => d.msg.slice(0, 80))),
    spento && JSON.stringify(fa(doc3, 'a')) === JSON.stringify(A2) && reg2.length === reg1.length);
  const chiudi = dip.locator('.fr-tutti button').filter({ hasText: 'Annulla' }); if (await chiudi.count()) await chiudi.first().click().catch(() => {});

  /* 5. Anagrafiche cambia l'indirizzo: arriva in Dipendenti e il residuo ferie resta */
  await dip.evaluate(() => firebase.firestore().collection('anagrafiche').doc('A1').update({ indRes: 'VIA DUE 2' }));
  await dip.reload(); await dip.waitForSelector('.app-header', { timeout: 40000 }); await K.attesa(1200);
  await dip.locator('.tabs .tab').nth(13).click(); await K.attesa(1500);
  await dip.locator('.ana-wrap button').filter({ hasText: 'BETA PROVA' }).first().click(); await K.attesa(400);
  const campo = dip.locator('.ana-sheet .field').filter({ has: dip.locator('label', { hasText: /^Email$/ }) }).first().locator('input').first();
  await campo.click(); await campo.press('Control+a'); await campo.press('Delete'); await dip.keyboard.type('beta.nuova@esempio.it', { delay: 5 }); await campo.press('Tab');
  await K.attesa(300); await K.dipSalva(dip); await K.attesa(1500);
  const doc4 = await docDip(dip); const alfa4 = (doc4.dipendenti || []).find(x => x.id === 'a') || {}; const beta4 = (doc4.dipendenti || []).find(x => x.id === 'b') || {};
  chk('B15-08', 'Anagrafiche (indirizzo cambiato)', 'Dipendenti (💾 dopo)', 'il dato di Anagrafiche arriva e il residuo ferie resta', 'indRes VIA DUE 2 · ferieAnni invariato · email di BETA salvata',
    (alfa4.ana || {}).indRes + ' · ' + JSON.stringify(fa(doc4, 'a').map(r => [r.anno, r.ferieGG, r.permH])) + ' · ' + (beta4.ana || {}).email,
    (alfa4.ana || {}).indRes === 'VIA DUE 2' && JSON.stringify(fa(doc4, 'a')) === JSON.stringify(A2) && (beta4.ana || {}).email === 'beta.nuova@esempio.it' && JSON.stringify(fa(doc4, 'b')) === JSON.stringify(B2));

  /* 6. backup JSON di Dipendenti */
  let bk = {};
  try {
    const [dl] = await Promise.all([dip.waitForEvent('download', { timeout: 15000 }), dip.locator('.app-header button, button').filter({ hasText: /Backup$/ }).first().click()]);
    const f = path.join(OUT, 'ic07-backup-dipendenti.json'); await dl.saveAs(f); bk = JSON.parse(fs.readFileSync(f, 'utf8'));
  } catch (e) { bk = { errore: String(e).slice(0, 120) }; }
  const bkA = (((bk.dipendenti || []).find(x => x.id === 'a') || {}).ana || {}).ferieAnni || [];
  chk('B15-09', 'Dipendenti («⬇ Backup JSON»)', 'file JSON', 'il backup porta il residuo ferie', 'ferieAnni di ALFA uguale al cloud', (bk.version || '?') + ' · ' + JSON.stringify(bkA.map(r => [r.anno, r.ferieGG, r.permH])),
    JSON.stringify(bkA) === JSON.stringify(A2) && bk.version === 4);

  /* 7. «📜» della pagina integrata */
  const vis = await K.pagina(ctx); await vis.goto(K.URL + 'integrata/'); await K.attesa(1500);
  await vis.click('#btn-registro');
  await vis.waitForFunction(() => { const c = document.getElementById('rg-corpo'); return c && !/Leggo il registro/.test(c.textContent) && document.querySelectorAll('.rg-tab tbody tr').length > 0; }, null, { timeout: 15000 }).catch(() => {});
  await K.attesa(600);
  /* ogni riga mostra tre cambiamenti: si aprono gli altri («▾ altri N cambiamenti») */
  for (let i = 0; i < 20; i++) { const b = vis.locator('button.rg-altri').filter({ hasText: /altri/ }); if (!(await b.count())) break; await b.first().click().catch(() => {}); await K.attesa(150); }
  await K.attesa(300);
  const rr = await vis.$$eval('.rg-tab tbody tr', rs => rs.map(r => r.innerText.replace(/\s+/g, ' ')));
  const rAlfa = rr.filter(t => /ALFA PROVA/.test(t) && /Dipendenti/.test(t));
  chk('B15-10', 'registro (cloud)', 'pagina integrata «📜»', 'le righe di Dipendenti sul residuo ferie si vedono', 'almeno una riga di ALFA PROVA con 39,49',
    rAlfa.length + ' righe · ' + (rAlfa[0] || '').slice(0, 200), rAlfa.length >= 1 && rr.some(t => /ALFA PROVA/.test(t) && /39[,.]49/.test(t)));

  const err = dip.__errori.concat(vis.__errori);
  chk('B15-11', 'tutte', '—', 'nessun errore di pagina', '0', err.length + ' ' + err.join(' · ').slice(0, 200), err.length === 0);
  chk('B15-12', 'tutte', '—', 'nessuna richiesta fuori dal banco (salvo pdf.js servito in locale)', '0', ctx.__esterni.join(' '), ctx.__esterni.length === 0);
  await browser.close();
  K.riepilogo('ic-07-b15-ferie');
})();
