// uso-ver193 (27/12/2026; Christian: «Nu*» al passaggio di Rendicontazione progetti alla libreria comune v3): unica modifica, si carica la
// libreria comune v3 al posto della v2 (riprova delle righe in attesa senza doppioni, collaudo del 27/12, B14-C7).
// Confronto con la ver192 in /uso192/ (libreria v2). Banco comune 8340. SOLO DATI INVENTATI.
//   NODE_PATH=/opt/node-tools/node_modules PORTA=8340 node collaudo/uso-ver193.cjs
const L = require('./uso-a01-lib.cjs'); const { c } = L;
const TIT = ['ALFA LAVORO', 'BETA LAVORO'];
function kv() {
  const o = { 'usoint-idx': TIT.map((t, i) => ({ id: 'p' + i, title: t, start: '2026-01-01', end: '2026-12-31' })) };
  TIT.forEach((t, i) => { o['usoint-p-p' + i] = L.prog('p' + i, t, '2026-01-01', '2026-12-31', 1, { personnel: [L.pers(1, { nome: 'ROSSI PROVA', voce: 'EDUCATORE' })] }); });
  return o;
}
let ERR = [];
async function apri(app, opz) {
  opz = opz || {};
  const { ctx } = await L.contesto(Object.assign({ kv: kv() }, opz)); const T = await L.pagina(ctx);
  if (opz.senzaLib) await ctx.route('**/lib/gestionale-v*.js', r => r.abort());
  if (opz.prima) await ctx.addInitScript(opz.prima);
  await T.page.setViewportSize({ width: opz.w || 1280, height: 900 });
  await T.page.goto(L.BASE + app + '/index.html'); await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 });
  await L.aspetta(T, 400); return { ctx, T };
}
// senza libreria il browser segnala la risorsa bloccata di proposito: quella riga non è un errore dell'app
async function fineT(Z, senzaLib) { ERR = ERR.concat((Z.T.errori || []).filter(e => !(senzaLib && /Failed to load resource: net::ERR_FAILED/.test(e)))); await Z.ctx.close(); }
const reg = T => T.page.evaluate(([p, u]) => { const d = __fakefb.dump(p); return Object.keys(d).filter(k => k.indexOf('users/' + u + '/registro/') === 0).map(k => d[k]); }, [L.USO, L.UID]);
const attesa = T => T.page.evaluate(() => { try { return JSON.parse(localStorage.getItem('spazioireos_registro_attesa') || '[]').length; } catch (e) { return -1; } });
// due riprova insieme sulla stessa coda di 2 righe (come due schede che rientrano nello stesso momento)
const dueRiprova = T => T.page.evaluate(async () => {
  const a = fbAuth.currentUser, u = { uid: fbUid, email: (a && a.email) || '' };
  const riga = i => ({ dest: 'usoint', il: new Date().toISOString(), riga: { uid: u.uid, chi: u.email, app: 'Rendicontazione progetti', rev: VER, azione: 'prova coda ' + i, nCampi: 0 } });
  localStorage.setItem('spazioireos_registro_attesa', JSON.stringify([riga(1), riga(2)]));
  const coll = fbDb.collection('users').doc(fbUid).collection('registro');
  const r = await Promise.all([GSI.registro.riprova(coll, 'usoint', u), GSI.registro.riprova(coll, 'usoint', u)]);
  const s = await coll.get(); let n = 0; s.forEach(d => { if (/^prova coda/.test(d.data().azione)) n++; });
  return { lib: GSI.versione, scritte: r.map(x => x.scritte), cloud: n, coda: JSON.parse(localStorage.getItem('spazioireos_registro_attesa') || '[]').length };
});
async function scrivi(T, loc, txt) { await loc.click(); await loc.press('Control+a'); await loc.fill(txt); await loc.press('Tab'); await T.page.waitForTimeout(120); }
const giu = (T, i) => T.page.locator('.uso-sposta').nth(i).locator('button').nth(1);
(async () => {
  // ===== 0. ver192 (v2): due riprova insieme mandano le righe due volte =====
  { const Z = await apri('uso192'); const e = await dueRiprova(Z.T);
    c('V00', 'ver192 (libreria v2): due riprova insieme sulla stessa coda di 2 righe → righe doppie (il difetto)', 'più di 2 righe', JSON.stringify(e), e.lib === 'v2' && e.cloud > 2); await fineT(Z); }
  // ===== 1. targhetta, libreria, tre cicli di due riprova insieme =====
  for (let n = 1; n <= 3; n++) {
    const Z = await apri('uso');
    if (n === 1) { const tx = await L.testo(Z.T); const v = await Z.T.page.evaluate(() => [VER, window.GSI && GSI.versione]);
      c('V01', 'targhetta «ver193 · 27dic26» e libreria comune v3 caricata', 'ver193 · 27dic26 · v3', (tx.match(/ver1\d\d · \d\d[a-z]{3}\d\d/) || [''])[0] + ' · ' + v[1], tx.indexOf('ver193 · 27dic26') >= 0 && v[0] === 'ver193' && v[1] === 'v3'); }
    const e = await dueRiprova(Z.T);
    c('V1' + n, 'ciclo ' + n + ': due riprova insieme sulla stessa coda di 2 righe → ogni riga arriva una volta, coda vuota', '2 · 0', JSON.stringify(e), e.cloud === 2 && e.coda === 0 && e.scritte[0] + e.scritte[1] === 2);
    await fineT(Z);
  }
  // ===== 2. uso normale: ordine dei lavori e salvataggio di un lavoro, una riga ciascuno con ver193 =====
  { const Z = await apri('uso'), T = Z.T;
    await giu(T, 0).click(); await L.aspetta(T, 2200);
    let r = await reg(T);
    c('V20', '▼ su ALFA: una riga «ordine dei lavori» con rev ver193', '1 · ver193', r.length + ' · ' + (r[0] || {}).rev, r.length === 1 && r[0].azione === 'ordine dei lavori' && r[0].rev === 'ver193');
    await L.apriProgetto(T, 'ALFA LAVORO'); await L.aspetta(T, 500);
    const oreT = T.page.locator('input[style*="width: 53px"]').first();
    await scrivi(T, oreT, '150'); await T.page.click('button:has-text("💾 Salva")'); await L.aspetta(T, 2300);
    r = await reg(T); const s = r.filter(x => x.azione === 'salvataggio lavoro');
    c('V21', '💾 del lavoro: una riga «salvataggio lavoro» con Ore tot. → 150', '1', s.length + ' · ' + JSON.stringify((s[0] || {}).campi || []).slice(0, 120), s.length === 1 && (s[0].campi || []).some(z => /Ore tot\./.test(z.c) && z.d === '150'));
    // ===== 3. registro rifiutato → in attesa → al salvataggio dopo una riga sola, anche con una riprova in più =====
    await T.page.evaluate(() => { __fakefb.deny = [{ re: 'registro', op: 'write' }]; });
    await scrivi(T, oreT, '160'); await T.page.click('button:has-text("💾 Salva")'); await L.aspetta(T, 2600);
    const kvOre = JSON.parse(await L.cloud(T, 'usoint-p-p0')).personnel[0].oreT, a0 = await attesa(T), n0 = (await reg(T)).length;
    c('V30', 'registro rifiutato: lavoro salvato nel cloud (160), 1 riga in attesa', '160 · 1', kvOre + ' · ' + a0, kvOre === 160 && a0 === 1);
    await T.page.evaluate(() => { __fakefb.deny = null; });
    await scrivi(T, oreT, '170'); await T.page.click('button:has-text("💾 Salva")'); await L.aspetta(T, 2600);
    await T.page.evaluate(() => { const a = fbAuth.currentUser; return GSI.registro.riprova(fbDb.collection('users').doc(fbUid).collection('registro'), 'usoint', { uid: fbUid, email: (a && a.email) || '' }); }); await L.aspetta(T, 800);
    r = await reg(T); const rit = r.filter(x => /scritta in ritardo/.test(x.nota || ''));
    c('V31', 'linea buona: la riga in attesa parte una volta («scritta in ritardo») più quella nuova; una riprova in più non la rimanda', (n0 + 2) + ' · 1 · 0', r.length + ' · ' + rit.length + ' · ' + await attesa(T), r.length === n0 + 2 && rit.length === 1 && await attesa(T) === 0);
    await fineT(Z); }
  // ===== 4. riga lasciata in attesa dalla ver192 (v2, senza segno «k») → la ver193 la manda una volta =====
  { const Z = await apri('uso', { prima: 'if (!sessionStorage.getItem("v40")) { sessionStorage.setItem("v40", "1"); localStorage.setItem("spazioireos_registro_attesa", JSON.stringify([{ dest: "usoint", il: new Date().toISOString(), riga: { uid: ' + JSON.stringify(L.UID) + ', app: "Rendicontazione progetti", rev: "ver192", azione: "riga della v2", nCampi: 0 } }])); }' }), T = Z.T;
    await giu(T, 0).click(); await L.aspetta(T, 2200);
    await T.page.evaluate(() => { const a = fbAuth.currentUser; return GSI.registro.riprova(fbDb.collection('users').doc(fbUid).collection('registro'), 'usoint', { uid: fbUid, email: (a && a.email) || '' }); }); await L.aspetta(T, 800);
    const rr = (await reg(T)).filter(x => x.azione === 'riga della v2');
    c('V40', 'una riga in attesa scritta dalla ver192 (v2, senza segno) si manda una volta sola', '1 · 0', rr.length + ' · ' + await attesa(T), rr.length === 1 && await attesa(T) === 0);
    await fineT(Z); }
  // ===== 5. senza libreria =====
  { const Z = await apri('uso', { senzaLib: true }); await giu(Z.T, 0).click(); await L.aspetta(Z.T, 2200);
    const v = await L.cloud(Z.T, 'usoint-idx');
    c('V50', 'senza la libreria comune: l\'elenco si salva come prima, nessuna riga', 'BETA prima · 0', (v ? JSON.parse(v)[0].title : '—') + ' · ' + (await reg(Z.T)).length, v && JSON.parse(v)[0].title === 'BETA LAVORO' && (await reg(Z.T)).length === 0); await fineT(Z, true); }
  // ===== 6. grafica identica alla ver192 =====
  for (const W of [1280, 390]) {
    const scr = async app => { const Z = await apri(app, { w: W }), T = Z.T, o = {};
      o.home = (await L.testo(T)).replace(/ver1\d\d · \S+/g, ''); o.swH = await T.page.evaluate(() => document.documentElement.scrollWidth);
      await L.apriProgetto(T, 'ALFA LAVORO'); await L.aspetta(T, 600);
      o.prog = (await L.testo(T)).replace(/ver1\d\d · \S+/g, ''); o.swP = await T.page.evaluate(() => document.documentElement.scrollWidth);
      await fineT(Z); return o; };
    const A = await scr('uso192'), B = await scr('uso');
    c('G' + W, W + 'px: Home e lavoro con lo stesso testo della ver192, stessa larghezza', 'identici', (A.home === B.home) + ' · ' + (A.prog === B.prog) + ' · ' + A.swH + '/' + A.swP + '→' + B.swH + '/' + B.swP, A.home === B.home && A.prog === B.prog && A.swH === B.swH && A.swP === B.swP);
  }
  c('E00', 'nessun errore di pagina', '0', ERR.length + (ERR.length ? ': ' + ERR.slice(0, 3).join(' | ') : ''), ERR.length === 0);
  L.fine('uso-ver193'); await L.chiudi();
})().catch(e => { console.error(e); process.exit(2); });
