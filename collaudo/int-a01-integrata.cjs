// Collaudo A01 — pagina integrata rev 6: sul banco (http://127.0.0.1:8340/integrata/) e, con «live», sulla
// pagina VERA https://spazioireos.github.io/rendicontazione-usoint/integrata/ (nessun login nelle app).
// NODE_PATH=/opt/node-tools/node_modules node collaudo/int-a01-integrata.cjs [live]
const { chromium } = require('playwright');
const LIVE = process.argv[2] === 'live';
const URL = LIVE ? 'https://spazioireos.github.io/rendicontazione-usoint/integrata/' : 'http://127.0.0.1:' + (process.env.PORTA || '8340') + '/integrata/index.html';
const PRE = LIVE ? 'L' : 'B';
const SEZ = LIVE ? [['btn-collaboratori', '/ore-e-importi-collaboratori/'], ['btn-dipendenti', '/ore-mensili-dipendenti/'], ['btn-rendicontazione', '/rendicontazione-usoint/?'], ['btn-fogliore', '/spazioireos-foglio-ore/'], ['btn-anagrafiche', '/anagrafiche/']]
  : [['btn-collaboratori', '/col/'], ['btn-dipendenti', '/dip/'], ['btn-rendicontazione', '/uso/'], ['btn-fogliore', '/fo/'], ['btn-anagrafiche', '/anag/']];
let ok = 0, ko = 0;
function c(id, f, a, e, cond) { const st = cond ? 'SUPERATO' : 'FALLITO'; cond ? ok++ : ko++; console.log((cond ? 'OK  ' : 'KO  ') + `${PRE}${id} | ${f} | atteso: ${a} | effettivo: ${String(e).slice(0, 200)} | ${st}`); }
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  const errori = []; page.on('pageerror', e => errori.push(e.message));
  const docs = []; page.on('request', r => { if (r.resourceType() === 'document') docs.push(r.url()); });
  const resp = await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
  c('01', 'la pagina si apre', 'HTTP 200', resp && resp.status(), resp && resp.status() === 200);
  await page.waitForTimeout(1500);
  const html = await (await ctx.request.get(URL)).text();
  c('02', 'iframe nel sorgente', 'src="about:blank"', (html.match(/<iframe[^>]*>/) || [''])[0], /<iframe id="app"[^>]*src="about:blank"/.test(html));
  const rev = await page.textContent('.rev');
  const REVI = (require('fs').readFileSync(__dirname + '/../integrata/index.html', 'utf8').match(/rev \d+ · \d{2}[a-z]{3}\d{2}/) || [''])[0];   /* si legge dal file: non invecchia */
  c('03', 'targhetta', REVI, rev, rev.indexOf(REVI) !== -1 && !!REVI);
  c('04', 'sei pulsanti (rev 9: + Anagrafiche; rev 12: + Titolari P.IVA)', '6', await page.locator('nav.pulsanti .btn').count(), await page.locator('nav.pulsanti .btn').count() === 6);
  const g = await page.evaluate(() => ({ barra: Math.round(document.querySelector('.barra').getBoundingClientRect().height), btn: Array.from(document.querySelectorAll('.btn')).map(x => Math.round(x.getBoundingClientRect().height)), rev: getComputedStyle(document.querySelector('.rev')).fontSize, tit: getComputedStyle(document.querySelector('.titolo')).fontSize, bf: getComputedStyle(document.querySelector('.btn')).fontSize, sw: document.documentElement.scrollWidth }));
  const riga = await page.evaluate(() => { const t = document.querySelector('.titolo').getBoundingClientRect(), p = document.querySelector('.pulsanti'), b = document.querySelector('.btn').getBoundingClientRect(); return { stessa: t.top >= b.top - 2 && t.bottom <= b.bottom + 2, scorre: p.scrollWidth > p.clientWidth + 1, ff: getComputedStyle(document.body).fontFamily }; });
  c('05', 'barra a 1280px (rev 10: titolo e pulsanti su UNA riga, tutti e cinque visibili, carattere Leelawadee)', '62px · stessa riga · non scorre · Leelawadee UI', g.barra + ' · ' + JSON.stringify(riga), g.barra === 62 && riga.stessa && !riga.scorre && /^"?Leelawadee UI/.test(riga.ff));
  const col = await page.evaluate(() => ({ bg: getComputedStyle(document.querySelector('.barra')).backgroundColor, t: getComputedStyle(document.querySelector('.titolo')).color, b: getComputedStyle(document.querySelector('.btn')).color, fw: getComputedStyle(document.querySelector('.btn')).fontWeight }));
  c('05b', 'rev 9: barra ambra, scritte viola melanzana in grassetto', 'rgb(251, 191, 36) · rgb(74, 25, 66) · 800', JSON.stringify(col), col.bg === 'rgb(251, 191, 36)' && col.t === 'rgb(74, 25, 66)' && col.b === 'rgb(74, 25, 66)' && col.fw === '800');
  c('06', 'pulsanti alti 48px; a 1280px (rev 16, sei pulsanti con «Fogli ore (TS)») scritta 13px e titolo 15px per stare in una riga', '48 · 13px · 15px', g.btn.join(',') + ' · ' + g.bf + ' · ' + g.tit, g.btn.every(h => h === 48) && g.bf === '13px' && g.tit === '15px'); // rev 12: 13,5px; rev 16: 13px
  c('07', 'targhetta della pagina: misura (rilievo 🟡 dell\'11/11)', 'misura', g.rev, true);
  // apertura iniziale: una sola richiesta del documento dell'app
  const iniz = docs.filter(u => !u.startsWith(URL.replace('index.html', '')) || /\?v=/.test(u)).filter(u => /\?v=\d+/.test(u));
  c('08', 'apertura iniziale (sezione di partenza)', 'una sola richiesta, con ?v=<orario>', iniz.join(' '), iniz.length === 1);
  const vs = [];
  for (const [id, perc] of SEZ) {
    const n0 = docs.length;
    await page.click('#' + id); await page.waitForTimeout(LIVE ? 2500 : 900);
    /* rev 7: il pulsante si accende quando l'app è caricata (evento load): sul sito vero può volerci più di 2,5 s */
    if (LIVE) await page.waitForFunction(i => document.getElementById(i).classList.contains('attivo'), id, { timeout: 15000 }).catch(() => {});
    const src = await page.getAttribute('#app', 'src');
    const nuove = docs.slice(n0).filter(u => /\?v=\d+/.test(u));
    vs.push((src.match(/v=(\d+)/) || [])[1]);
    const att = await page.evaluate(id => document.getElementById(id).classList.contains('attivo') && document.querySelectorAll('.btn.attivo').length === 1, id);
    c('09-' + id, 'pulsante ' + id, 'apre ' + perc + ' con ?v=, una richiesta, pulsante attivo', src.replace(/^https?:\/\/[^/]+/, '') + ' · richieste ' + nuove.length + ' · attivo ' + att, src.includes(perc.replace('?', '')) && /[?&]v=\d+/.test(src) && (nuove.length === 1 || (id === 'btn-collaboratori' && nuove.length === 0)) && att);
  }
  c('10', '?v= diverso a ogni apertura', 'valori diversi', vs.join(','), new Set(vs.filter(Boolean)).size === vs.filter(Boolean).length && vs.filter(Boolean).length >= 3);
  const srcPrima = await page.getAttribute('#app', 'src'); const n1 = docs.length;
  await page.click('#btn-anagrafiche'); await page.waitForTimeout(800);   /* rev 9: l'ultima sezione aperta dal giro è Anagrafiche */
  c('11', 'ripremere la sezione aperta', 'non ricarica (stesso src, nessuna richiesta)', ((await page.getAttribute('#app', 'src')) === srcPrima) + ' · ' + (docs.length - n1), (await page.getAttribute('#app', 'src')) === srcPrima && docs.length === n1);
  c('12', 'titolo della scheda del browser', '«Spazio Ireos – Anagrafiche»', await page.title(), (await page.title()) === 'Spazio Ireos – Anagrafiche');
  await page.reload({ waitUntil: 'domcontentloaded' }); await page.waitForTimeout(1000);
  c('13', 'ricarica: si apre sempre Dipendenti (rev 17; prima riapriva l\'ultima sezione)', 'Dipendenti attivo', await page.evaluate(() => document.querySelector('.btn.attivo') && document.querySelector('.btn.attivo').id), await page.evaluate(() => document.querySelector('.btn.attivo') && document.querySelector('.btn.attivo').id) === 'btn-dipendenti');
  for (const w of [390, 768, 1700]) {
    await page.setViewportSize({ width: w, height: 900 }); await page.waitForTimeout(300);
    const m = await page.evaluate(() => ({ barra: Math.round(document.querySelector('.barra').getBoundingClientRect().height), btn: Array.from(document.querySelectorAll('.btn')).map(x => Math.round(x.getBoundingClientRect().height)), sw: document.documentElement.scrollWidth, righe: new Set(Array.from(document.querySelectorAll('.pulsanti .btn')).map(x => Math.round(x.getBoundingClientRect().top))).size, iw: innerWidth, area: Math.round(document.querySelector('.area').getBoundingClientRect().bottom), vh: innerHeight, frame: Math.round(document.getElementById('app').getBoundingClientRect().height) }));
    c('14-' + w, 'a ' + w + 'px', 'niente scorrimento laterale, pulsanti ≥ 46 su una riga, iframe fino in fondo', 'barra ' + m.barra + ' · pulsanti ' + m.btn.join(',') + ' · righe ' + m.righe + ' · ' + m.sw + ' su ' + m.iw + ' · area fino a ' + m.area + '/' + m.vh, m.sw <= m.iw && m.btn.every(h => h >= 46) && m.righe === 1 && m.area === m.vh && m.frame > 300);
  }
  c('15', 'errori di pagina (pagina integrata)', '0', errori.length + ' ' + errori.slice(0, 2).join('|'), errori.length === 0);
  console.log(`\n=== int-a01-integrata ${LIVE ? 'LIVE' : 'banco'}: ${ok} superati, ${ko} falliti ===`);
  await b.close();
})().catch(e => { console.error('ERRORE SCRIPT', e); process.exit(1); });
