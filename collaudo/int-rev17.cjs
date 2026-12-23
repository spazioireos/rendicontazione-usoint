// int-rev17 — pagina integrata rev 17 (20/12/2026): all'avvio si apre sempre Dipendenti (Christian: «Dipendenti sia la sezione che si apre
// all'avvio»), e Anagrafiche diventa il primo pulsante («Anagrafiche all'inizio»). Confronto con la rev 16 in /integrata16/ (lì si apriva l'ultima sezione usata, di serie Collaboratori).
// Uso: PORTA=8340 node collaudo/int-rev17.cjs
const { chromium } = require('playwright');
const PORTA = process.env.PORTA || 8340, B = 'http://127.0.0.1:' + PORTA;
let ok = 0, ko = 0; const c = (id, d, eff, cond) => { cond ? ok++ : ko++; console.log((cond ? 'OK  ' : 'KO  ') + id + ' | ' + d + ' | ' + eff); };
(async () => {
  const b = await chromium.launch(); const errori = [];
  const stato = async p => p.evaluate(() => ({ att: (document.querySelector('.btn.attivo') || {}).id || '', src: document.getElementById('app').getAttribute('src') || '', tit: document.title }));
  for (const [url, nome] of [['/integrata16/', 'rev16'], ['/integrata/', 'rev17']]) {
    const ctx = await b.newContext({ viewport: { width: 1500, height: 800 } }); const p = await ctx.newPage(); p.on('pageerror', e => errori.push(nome + ' ' + e.message));
    await p.goto(B + url); await p.waitForTimeout(1500); const s0 = await stato(p);
    await p.click('#btn-fogliore'); await p.waitForTimeout(1200); await p.reload(); await p.waitForTimeout(1500); const s1 = await stato(p);
    if (nome === 'rev16') {
      c('V01', 'rev 16: prima apertura su Collaboratori', s0.att, s0.att === 'btn-collaboratori');
      c('V02', 'rev 16: ricaricando riapre l\'ultima sezione (Fogli ore)', s1.att, s1.att === 'btn-fogliore');
    } else {
      c('N01', 'rev 17: prima apertura su Dipendenti, con l\'app Dipendenti nel riquadro', s0.att + ' · ' + s0.src.slice(0, 30) + ' · ' + s0.tit, s0.att === 'btn-dipendenti' && /\/dip\/\?v=\d+/.test(s0.src) && s0.tit === 'Spazio Ireos – Dipendenti');
      c('N02', 'rev 17: anche dopo aver usato Fogli ore, ricaricando si riapre Dipendenti', s1.att + ' · ' + s1.src.slice(0, 30), s1.att === 'btn-dipendenti' && /\/dip\//.test(s1.src));
      await p.click('#btn-collaboratori'); await p.waitForTimeout(1200); const s2 = await stato(p);
      c('N03', 'gli altri pulsanti aprono ancora la loro app', s2.att + ' · ' + s2.src.slice(0, 30), s2.att === 'btn-collaboratori' && /\/col\//.test(s2.src));
      const n0 = s2.src; await p.click('#btn-collaboratori'); await p.waitForTimeout(600); const s3 = await stato(p);
      c('N04', 'ripremere la sezione aperta non ricarica', String(s3.src === n0), s3.src === n0);
      const ord = await p.evaluate(() => [...document.querySelectorAll('.pulsanti button.btn')].map(x => x.id));
      c('N06', 'rev 17: Anagrafiche in testa, poi Dipendenti, Collaboratori, Titolari, Fogli ore (TS), Rendicontazione (Christian: «Anagrafiche all\'inizio»)', ord.join(','), JSON.stringify(ord) === JSON.stringify(['btn-anagrafiche', 'btn-dipendenti', 'btn-collaboratori', 'btn-titolari', 'btn-fogliore', 'btn-rendicontazione']));
      await p.click('#btn-anagrafiche'); await p.waitForTimeout(1200); const s4 = await stato(p);
      c('N07', 'Anagrafiche apre ancora la sua app', s4.att + ' · ' + s4.src.slice(0, 30), s4.att === 'btn-anagrafiche' && /\/anag\//.test(s4.src));
      c('N05', 'targhetta rev 17', await p.textContent('.rev'), /^rev (1[7-9]|[2-9]\d) · \d{2}[a-z]{3}\d{2}$/.test((await p.textContent('.rev')).trim()));
    }
    await ctx.close();
  }
  c('E01', 'nessun errore di pagina', errori.join(' | ') || 'nessuno', errori.length === 0);
  console.log(`\n=== int-rev17: ${ok} superati, ${ko} falliti ===`); await b.close(); process.exit(ko ? 1 : 0);
})();
