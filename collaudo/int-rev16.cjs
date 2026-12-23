// int-rev16 — pagina integrata rev 16 (20/12/2026): pulsanti nell'ordine Dipendenti, Collaboratori, Titolari P.IVA, Fogli ore (TS),
// Rendicontazione progetti, Anagrafiche (Christian: «metti i pulsanti così ordinati …»). Confronto con la rev 15 in /integrata15/.
// Uso: PORTA=8340 node collaudo/int-rev16.cjs
const { chromium } = require('playwright');
const PORTA = process.env.PORTA || 8340, B = 'http://127.0.0.1:' + PORTA;
let ok = 0, ko = 0; const c = (id, d, eff, cond) => { cond ? ok++ : ko++; console.log((cond ? 'OK  ' : 'KO  ') + id + ' | ' + d + ' | ' + eff); };
const ORDINE = ['btn-dipendenti', 'btn-collaboratori', 'btn-titolari', 'btn-fogliore', 'btn-rendicontazione', 'btn-anagrafiche'];
(async () => {
  const b = await chromium.launch(); const errori = [];
  const leggi = async (url, w) => { const p = await b.newPage({ viewport: { width: w, height: 800 } }); p.on('pageerror', e => errori.push(url + ' ' + e.message));
    await p.goto(B + url); await p.waitForTimeout(500);
    const r = await p.evaluate(() => { const n = document.querySelector('.pulsanti'), bt = [...n.querySelectorAll('button.btn')];
      return { ids: bt.map(x => x.id), testi: bt.map(x => x.textContent.replace(/\s+/g, ' ').trim()), onclick: bt.map(x => x.getAttribute('onclick')),
        barra: Math.round(document.querySelector('.barra').getBoundingClientRect().height), scorre: n.scrollWidth > n.clientWidth + 1, sw: document.documentElement.scrollWidth,
        rev: document.querySelector('.rev').textContent.trim(), h: bt.map(x => Math.round(x.getBoundingClientRect().height)), fs: getComputedStyle(bt[0]).fontSize,
        acceso: (document.querySelector('.btn.attivo,.btn.on,.btn[aria-current]') || {}).id || '' }; });
    return { p, r }; };
  const v = await leggi('/integrata15/', 1500), n = await leggi('/integrata/', 1500);
  c('P01', 'ordine nuovo (dalla rev 17 Anagrafiche in testa, il resto nello stesso ordine)', n.r.ids.join(','), JSON.stringify(n.r.ids) === JSON.stringify(ORDINE) || JSON.stringify(n.r.ids) === JSON.stringify(['btn-anagrafiche'].concat(ORDINE.filter(k => k !== 'btn-anagrafiche'))));
  c('P02', 'stessi pulsanti della rev 15, solo in altro ordine', v.r.ids.join(','), JSON.stringify([...v.r.ids].sort()) === JSON.stringify([...n.r.ids].sort()));
  const tv = {}, tn = {}; v.r.ids.forEach((id, i) => tv[id] = v.r.testi[i]); n.r.ids.forEach((id, i) => tn[id] = n.r.testi[i]);
  c('P03', 'scritta «Fogli ore (TS)»', tn['btn-fogliore'], /Fogli ore \(TS\)$/.test(tn['btn-fogliore']));
  c('P04', 'le altre scritte identiche alla rev 15', JSON.stringify(tn), ORDINE.filter(k => k !== 'btn-fogliore').every(k => tn[k] === tv[k]));
  const ov = {}, on = {}; v.r.ids.forEach((id, i) => ov[id] = v.r.onclick[i]); n.r.ids.forEach((id, i) => on[id] = n.r.onclick[i]);
  c('P05', 'ogni pulsante apre la stessa sezione di prima', JSON.stringify(on), ORDINE.every(k => on[k] === ov[k]));
  c('P06', 'targhetta rev 16', n.r.rev, /^rev (1[6-9]|[2-9]\d) · \d{2}[a-z]{3}\d{2}$/.test(n.r.rev)); // dalla rev 17 la targhetta va avanti
  for (const w of [1280, 1440, 1700]) { const x = await leggi('/integrata/', w); c('G' + w, 'a ' + w + 'px: barra 62px su una riga, la fila non scorre, pulsanti alti 48px, pagina non più larga', JSON.stringify({ barra: x.r.barra, scorre: x.r.scorre, sw: x.r.sw, h: x.r.h, fs: x.r.fs }), x.r.barra === 62 && !x.r.scorre && x.r.sw <= w && x.r.h.every(h => h >= 48)); await x.p.close(); }
  const t = await leggi('/integrata/', 390); c('G390', 'a 390px la pagina non scorre di lato', JSON.stringify({ sw: t.r.sw }), t.r.sw <= 390); await t.p.close();
  // ogni pulsante apre la sua app
  for (const id of ORDINE) { await n.p.click('#' + id); await n.p.waitForTimeout(700); const src = await n.p.evaluate(() => document.querySelector('iframe').getAttribute('src') || ''); c('A-' + id, 'premuto apre la sua app', src.slice(0, 60), src.length > 0 && !/about:blank/.test(src)); }
  c('E01', 'nessun errore di pagina', errori.join(' | ') || 'nessuno', errori.length === 0);
  await n.p.screenshot({ path: require('path').join(__dirname, 'out', 'int-rev16-1500.png') }).catch(() => {});
  console.log(`\n=== int-rev16: ${ok} superati, ${ko} falliti ===`); await b.close(); process.exit(ko ? 1 : 0);
})();
