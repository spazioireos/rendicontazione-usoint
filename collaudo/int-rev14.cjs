// int-rev14 — pagina integrata rev 14 (19/12/2026): colori dei pulsanti come nelle altre app e icone sui tortora.
// Banco comune (porta 8340); confronto con la rev 13 in /integrata13/. Dati INVENTATI. Uso: node collaudo/int-rev14.cjs
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const BASE = 'http://127.0.0.1:' + (process.env.PORTA || '8340');
let ok = 0, ko = 0; const c = (id, f, e, cond) => { cond ? ok++ : ko++; console.log((cond ? 'OK  ' : 'KO  ') + id + ' | ' + f + ' | ' + String(e).slice(0, 300)); };
const SEME = { spazioireos_opoc: JSON.stringify([{ sheet: 'ALFA PROVA', name: 'ALFA PROVA', years: { '2026': { default_rate: 20, services: [], payments: [] } } }]),
  'usoint-idx': JSON.stringify([{ id: 'p1', title: 'PROGETTO PROVA', start: '2026-01-01', end: '2026-12-31' }]), 'usoint-p-p1': JSON.stringify({ id: 'p1', title: 'PROGETTO PROVA', personnel: [], beni: [] }) };
const senzaIcone = t => t.replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\u2B07\u21A9\uFE0F]/gu, '').replace(/\s+/g, ' ').trim();
(async () => {
  const b = await chromium.launch();
  async function apri(cart, w){ const ctx = await b.newContext({ viewport: { width: w || 1280, height: 900 }, acceptDownloads: true });
    await ctx.addInitScript(s => { try { if (!localStorage.getItem('__s14')) { localStorage.setItem('__s14', '1'); for (const k in s) localStorage.setItem(k, s[k]); } } catch (e) {} }, SEME);
    const page = await ctx.newPage(); page._err = []; page.on('pageerror', e => page._err.push(e.message)); page.on('dialog', d => d.accept());
    await page.goto(BASE + '/' + cart + '/index.html'); await page.waitForTimeout(1200); return { ctx, page }; }
  const el = p => p.$$eval('button', bs => bs.filter(x => x.id !== 'btn-errori' && x.id !== 'btn-registro' && !x.closest('#er-velo') && !x.closest('#rg-velo'))  /* rev 22: anche 📜 e il riquadro del registro esclusi */.map(x => ({ t: x.innerText.replace(/\s+/g, ' ').trim(), c: x.getAttribute('data-col') || '', bg: getComputedStyle(x).backgroundColor, fg: getComputedStyle(x).color, h: Math.round(x.getBoundingClientRect().height), id: x.id })));
  const V = await apri('integrata13'); await V.page.click('#btn-backup'); await V.page.waitForTimeout(400); const e13 = await el(V.page);
  const bar13 = await V.page.evaluate(() => Math.round(document.querySelector('.barra').getBoundingClientRect().height));
  c('I00', 'la rev 13 non ha data-col', e13.length, e13.every(x => !x.c));
  const { ctx, page } = await apri('integrata'); await page.click('#btn-backup'); await page.waitForTimeout(400); const e14 = await el(page);
  const REVI = (fs.readFileSync(path.join(__dirname, '..', 'integrata', 'index.html'), 'utf8').match(/rev \d+ · \d{2}[a-z]{3}\d{2}/) || [''])[0];
  c('I01', 'targhetta ' + REVI, await page.textContent('.rev'), +(REVI.match(/rev (\d+)/)||[0,0])[1] >= 14 && (await page.textContent('.rev')).indexOf(REVI) >= 0);
  c('I02', 'stessi pulsanti della rev 13, salvo le icone', e14.map(x => x.t).join(' | '), JSON.stringify(e13.map(x => senzaIcone(x.t)).sort()) === JSON.stringify(e14.filter(x => !/Backup nel Drive|Collega|Guarda nel Drive/.test(x.t)).map(x => senzaIcone(x.t).replace('Fogli ore (TS)','Fogli ore')).sort())); // rev 15: in più «☁️ Backup nel Drive»; rev 16: ordine nuovo e «Fogli ore (TS)»
  c('I03', 'ogni pulsante ha data-col', e14.filter(x => !x.c).map(x => x.t).join(','), e14.every(x => x.c));
  const sez = e14.filter(x => /^btn-/.test(x.id) && x.id !== 'btn-backup');
  c('I04', 'le sei sezioni restano come nella rev 13 (keep, stessi colori)', sez.map(x => x.t + ' ' + x.bg).join(' | '), sez.length === 6 && sez.every(x => x.c === 'keep') && JSON.stringify(sez.map(x => x.bg + '/' + x.fg).sort()) === JSON.stringify(e13.filter(y => sez.some(x => x.id === y.id)).map(y => y.bg + '/' + y.fg).sort())); // rev 17: all'avvio è acceso Dipendenti, quindi si confrontano i colori senza badare a quale pulsante è acceso
  const tort = e14.filter(x => x.c === 'alt');
  c('I05', '«📦 Backup», «⬇️ Scarica», «⬇️ Scarica tutti», «↩️ Chiudi» tortora con scritta morello', tort.map(x => x.t).join(' | '), ['📦 Backup', '⬇️ Scarica', '⬇️ Scarica tutti', '↩️ Chiudi'].every(t => tort.some(x => x.t === t)) && tort.every(x => x.bg === 'rgb(216, 205, 176)' && x.fg === 'rgb(91, 42, 107)'));
  const bar14 = await page.evaluate(() => Math.round(document.querySelector('.barra').getBoundingClientRect().height));
  const hb = x => (x.find(y => y.id === 'btn-backup') || {}).h;
  c('I06', 'barra alta come prima a 1280px e «📦 Backup» alto come prima', bar13 + '/' + bar14 + ' · ' + hb(e13) + '/' + hb(e14), bar13 === bar14 && hb(e13) === hb(e14));
  const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 10000 }).catch(() => null), page.locator('button', { hasText: /^⬇️ Scarica$/ }).first().click()]);
  c('I07', '«⬇️ Scarica» scarica ancora (nome con rev14)', dl && dl.suggestedFilename(), !!dl && /rev(1[4-9]|[2-9]\d)/.test(dl.suggestedFilename())); // dalla rev 15 il nome porta la revisione della pagina
  await page.locator('#bk-velo button', { hasText: 'Chiudi' }).click(); /* rev 19: pulsante 🩺 e riquadro degli errori esclusi (attesa aggiornata, non aggirata) */ await page.waitForTimeout(300);
  const vis = await page.evaluate(() => { const r = document.getElementById('bk-righe'); return !!(r && r.offsetParent); });
  c('I08', '«↩️ Chiudi» chiude la finestra', vis, !vis);
  await page.click('#btn-anagrafiche'); await page.waitForTimeout(1500);
  const src = await page.evaluate(() => (document.querySelector('iframe') || {}).src || '');
  c('I09', 'una sezione si apre ancora', src, /anag/.test(src));
  c('I10', '0 errori di pagina', page._err.concat(V.page._err).join(' | '), page._err.length === 0 && V.page._err.length === 0);
  await ctx.close(); await V.ctx.close();
  const M = await apri('integrata', 390); const sw = await M.page.evaluate(() => document.documentElement.scrollWidth);
  c('I11', '390px senza scorrimento laterale', sw, sw <= 390); await M.ctx.close();
  await b.close(); console.log('\nSUPERATI ' + ok + ' · FALLITI ' + ko); process.exit(ko ? 1 : 0);
})();
