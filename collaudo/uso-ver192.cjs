// uso-ver192 (26/12/2026, Fase 2 passo 2b; Christian: «La riga c'è, prepara il passo 2b»): registro delle modifiche di Rendicontazione progetti
// in users/<uid>/registro (libreria comune v2). Confronto con la ver191 in /uso191/. Banco comune 8340. SOLO DATI INVENTATI.
//   NODE_PATH=/opt/node-tools/node_modules PORTA=8340 node collaudo/uso-ver192.cjs
const L = require('./uso-a01-lib.cjs'); const { c } = L;
const TIT = ['ALFA LAVORO', 'BETA LAVORO'];
function kv() {
  const o = { 'usoint-idx': TIT.map((t, i) => ({ id: 'p' + i, title: t, start: '2026-01-01', end: '2026-12-31' })) };
  TIT.forEach((t, i) => { o['usoint-p-p' + i] = L.prog('p' + i, t, '2026-01-01', '2026-12-31', 1, { personnel: [L.pers(1, { nome: 'ROSSI PROVA', voce: 'EDUCATORE' })] }); });
  return o;
}
async function apri(app, opz) {
  const { ctx } = await L.contesto(Object.assign({ kv: kv() }, opz || {})); const T = await L.pagina(ctx);
  if (opz && opz.senzaLib) await ctx.route('**/lib/gestionale-v2.js', r => r.abort());
  await T.page.setViewportSize({ width: 1280, height: 900 });
  await T.page.goto(L.BASE + app + '/index.html'); await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 });
  await L.aspetta(T, 400); return { ctx, T };
}
const reg = T => T.page.evaluate(([p, u]) => { const d = __fakefb.dump(p); return Object.keys(d).filter(k => k.indexOf('users/' + u + '/registro/') === 0).map(k => d[k]).sort((a, b) => ((a.quando && a.quando.__ts) || 0) - ((b.quando && b.quando.__ts) || 0)); }, [L.USO, L.UID]);
const attesa = T => T.page.evaluate(() => { try { return JSON.parse(localStorage.getItem('spazioireos_registro_attesa') || '[]').length; } catch (e) { return -1; } });
async function scrivi(T, loc, txt) { await loc.click(); await loc.press('Control+a'); await loc.fill(txt); await loc.press('Tab'); await T.page.waitForTimeout(120); }
const giu = (T, i) => T.page.locator('.uso-sposta').nth(i).locator('button').nth(1);
(async () => {
{ const { ctx, T } = await apri('uso191'); await giu(T, 0).click({ timeout: 8000 }); await L.aspetta(T, 2200);
    c('R00', 'ver191 (confronto): spostando un lavoro nessuna riga nel registro', '0', String((await reg(T)).length), (await reg(T)).length === 0); await ctx.close(); }
  const { ctx, T } = await apri('uso');
  const tx = await L.testo(T); c('R01', 'Targhetta (letta dal file)', L.TARGA, (tx.match(/ver1\d\d · \d\d[a-z]{3}\d\d/) || [''])[0], tx.indexOf(L.TARGA) >= 0);
  c('R02', 'All\'apertura niente nel registro', '0', String((await reg(T)).length), (await reg(T)).length === 0);
  // 1) ordine dei lavori
  await giu(T, 0).click(); await L.aspetta(T, 2200);
  let r = await reg(T), x = r[r.length - 1] || {};
  c('R03', '▼ su ALFA: riga «ordine dei lavori»', 'ordine dei lavori', x.azione + ' · ' + (x.nota || ''), r.length === 1 && x.azione === 'ordine dei lavori' && x.app === 'Rendicontazione progetti' && x.rev === L.VER && x.uid === L.UID && !!x.quando);
  // 2) un lavoro salvato
  await L.apriProgetto(T, 'ALFA LAVORO'); await L.aspetta(T, 500);
  const oreT = T.page.locator('input[style*="width: 53px"]').first(); const prima = await oreT.inputValue();
  await scrivi(T, oreT, '150'); await T.page.click('button:has-text("💾 Salva")'); await L.aspetta(T, 2300);
  r = await reg(T); x = r[r.length - 1] || {};
  const cOre = (x.campi || []).find(z => /Personale 1 \(«ROSSI PROVA»\) — Ore tot\./.test(z.c));
  c('R04', '💾 del lavoro: riga «salvataggio lavoro» per ALFA LAVORO con «Personale 1 («ROSSI PROVA») — Ore tot.» prima → 150', 'prima ' + prima + ' → 150', JSON.stringify(cOre || x).slice(0, 220), x.azione === 'salvataggio lavoro' && x.oggetto && x.oggetto.nome === 'ALFA LAVORO' && !!cOre && cOre.d === '150');
  // 3) senza modifiche, nessuna riga in più
  const n0 = r.length; await L.aspetta(T, 2000);
  c('R05', 'Niente si scrive se niente cambia', String(n0), String((await reg(T)).length), (await reg(T)).length === n0);
  // 4) registro negato: la riga resta in attesa, il lavoro è salvato
  await T.page.evaluate(() => { __fakefb.deny = [{ re: 'registro', op: 'write' }]; });
  await scrivi(T, oreT, '160'); await T.page.click('button:has-text("💾 Salva")'); await L.aspetta(T, 2600);
  const kvOre = JSON.parse(await L.cloud(T, 'usoint-p-p0')).personnel[0].oreT;
  c('R06', 'registro rifiutato: lavoro salvato nel cloud (160), riga in attesa nel browser', '160 · 1', kvOre + ' · ' + await attesa(T), kvOre === 160 && await attesa(T) === 1);
  await T.page.evaluate(() => { __fakefb.deny = null; });
  await scrivi(T, oreT, '170'); await T.page.click('button:has-text("💾 Salva")'); await L.aspetta(T, 2600);
  r = await reg(T);
  c('R07', 'linea buona: la riga in attesa parte con «scritta in ritardo», più quella nuova; nessuna in attesa', String(n0 + 2) + ' · 0', r.length + ' · ' + await attesa(T), r.length === n0 + 2 && r.some(y => /scritta in ritardo/.test(y.nota || '')) && await attesa(T) === 0);
  c('R08', 'nessun errore di pagina', '0', String(T.errori ? T.errori.length : 0), !(T.errori && T.errori.length), (T.errori || []).join(' | '));
  await ctx.close();
  { const Z = await apri('uso', { senzaLib: true }); await giu(Z.T, 0).click(); await L.aspetta(Z.T, 2200);
    const v = await L.cloud(Z.T, 'usoint-idx');
    c('R09', 'senza la libreria comune: l\'elenco si salva come prima, nessuna riga', 'BETA prima · 0', (v ? JSON.parse(v)[0].title : '—') + ' · ' + (await reg(Z.T)).length, v && JSON.parse(v)[0].title === 'BETA LAVORO' && (await reg(Z.T)).length === 0); await Z.ctx.close(); }
  L.fine('uso-ver192'); await L.chiudi();
})().catch(e => { console.error(e); process.exit(2); });
