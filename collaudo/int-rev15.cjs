// int-rev15 — pagina integrata rev 15 (20/12/2026): «☁️ Backup nel Drive» nel riquadro «📦 Backup».
// Banco comune (porta 8340) con un FINTO Google Drive (richieste a www.googleapis.com servite qui, accesso Google finto).
// Confronto con la rev 14 in /integrata14/. Dati INVENTATI. Uso: node collaudo/int-rev15.cjs
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const BASE = 'http://127.0.0.1:' + (process.env.PORTA || '8340');
let ok = 0, ko = 0; const c = (id, f, e, cond) => { cond ? ok++ : ko++; console.log((cond ? 'OK  ' : 'KO  ') + id + ' | ' + f + ' | ' + String(e).slice(0, 300)); };
const SEME = { spazioireos_opoc: JSON.stringify([{ sheet: 'ALFA PROVA', name: 'ALFA PROVA', years: { '2026': { default_rate: 20, services: [], payments: [] } } }]),
  'usoint-idx': JSON.stringify([{ id: 'p1', title: 'PROGETTO PROVA', start: '2026-01-01', end: '2026-12-31' }]), 'usoint-p-p1': JSON.stringify({ id: 'p1', title: 'PROGETTO PROVA', personnel: [], beni: [] }),
  spazioireos_reportore_v1: JSON.stringify({ version: 4, dipendenti: [{ id: 'd1', nome: 'BETA PROVA' }], dati: {} }) };
const FOLD = 'application/vnd.google-apps.folder';
function nuovoDrive() { return { files: {}, n: 0, log: [], rotto: null, scaduto: false, corto: null }; }
function aggiungi(D, f) { const id = 'f' + (++D.n); D.files[id] = Object.assign({ id, parents: ['root'], content: '' }, f); return id; }
async function collegaDrive(ctx, D, conGoogle) {
  await ctx.route(/https:\/\/www\.googleapis\.com\/(upload\/)?drive\/v3\/files.*/, async r => {
    const req = r.request(), u = new URL(req.url()), m = req.method(), body = req.postData() || '';
    D.log.push(m + ' ' + u.pathname); const json = (o, st) => r.fulfill({ status: st || 200, contentType: 'application/json', body: JSON.stringify(o) });
    if (D.scaduto) return json({ error: { code: 401 } }, 401);
    if (m === 'GET') { const q = u.searchParams.get('q') || ''; const nm = (q.match(/name='([^']*)'/) || [])[1];
      return json({ files: Object.values(D.files).filter(f => f.name === nm && f.mimeType === FOLD).map(f => ({ id: f.id })) }); }
    if (m === 'POST' && u.pathname === '/drive/v3/files') { const meta = JSON.parse(body || '{}'); return json({ id: aggiungi(D, { name: meta.name, mimeType: meta.mimeType }) }); }
    if (m === 'POST' && u.pathname === '/upload/drive/v3/files') {
      const bnd = (req.headers()['content-type'].match(/boundary=(.+)$/) || [])[1]; // multipart vero: parti separate da --boundary, fine con --boundary--
      const parti = body.split('--' + bnd).slice(1, -1).map(x => { const i = x.indexOf('\r\n\r\n'); return x.slice(i + 4).replace(/\r\n$/, ''); });
      const meta = JSON.parse(parti[0]); const cont = parti[1] || '';
      if (D.rotto && meta.name.indexOf(D.rotto) >= 0) return json({ error: { code: 500 } }, 500);
      const id = aggiungi(D, { name: meta.name, mimeType: meta.mimeType, parents: meta.parents, content: cont });
      const size = D.corto && meta.name.indexOf(D.corto) >= 0 ? Buffer.byteLength(cont) - 5 : Buffer.byteLength(cont);
      return json({ id, name: meta.name, size: String(size) }); }
    return json({ error: 'non gestito' }, 400);
  });
  if (conGoogle !== false) await ctx.addInitScript(() => { window.google = { accounts: { oauth2: { initTokenClient: function (o) { window.__accessi = (window.__accessi || 0) + 1; return { requestAccessToken: function () { setTimeout(function () { o.callback({ access_token: 'tok-finto' }); }, 10); } }; } } } }; });
}
(async () => {
  const b = await chromium.launch();
  async function apri(cart, D, opz) { opz = opz || {}; const ctx = await b.newContext({ viewport: { width: opz.w || 1280, height: 900 }, acceptDownloads: true });
    if (!opz.vuoto) await ctx.addInitScript(s => { try { if (!localStorage.getItem('__s15')) { localStorage.setItem('__s15', '1'); for (const k in s) localStorage.setItem(k, s[k]); } } catch (e) {} }, SEME);
    if (D) await collegaDrive(ctx, D, opz.google);
    const page = await ctx.newPage(); page._err = []; page.on('pageerror', e => page._err.push(e.message)); page.on('dialog', d => d.accept());
    await page.goto(BASE + '/' + cart + '/index.html'); await page.waitForTimeout(1000); await page.click('#btn-backup'); await page.waitForTimeout(300); return { ctx, page }; }
  const esito = async p => { await p.waitForFunction(() => { const t = document.getElementById('bk-esito').textContent; return t && t.indexOf('⏳') < 0; }, null, { timeout: 15000 }).catch(() => {}); return p.textContent('#bk-esito'); };
  const testi = p => p.$$eval('#bk-velo .bk-box button', /* rev 19: solo il riquadro del backup */ bs => bs.map(x => x.innerText.replace(/\s+/g, ' ').trim()));
  // rev 14: niente pulsante
  const V = await apri('integrata14'); const t14 = await testi(V.page); await V.ctx.close();
  c('D00', 'la rev 14 non ha «Backup nel Drive»', t14.join(' | '), !t14.some(t => /Drive/.test(t)));
  const REVI = (fs.readFileSync(path.join(__dirname, '..', 'integrata', 'index.html'), 'utf8').match(/rev \d+ · \d{2}[a-z]{3}\d{2}/) || [''])[0];
  // 1) caricamento normale, cartella creata
  let D = nuovoDrive(); let { ctx, page } = await apri('integrata', D); const t15 = await testi(page);
  c('D01', 'targhetta ' + REVI, await page.textContent('.rev'), /^rev (1[5-9]|[2-9]\d) · \d{2}[a-z]{3}\d{2}$/.test(REVI)); // dalla rev 16 la targhetta va avanti
  c('D02', 'pulsanti: quelli della rev 14 più «☁️ Backup nel Drive»', t15.join(' | '), JSON.stringify(t15.filter(t => !/Drive|Collega/.test(t))) === JSON.stringify(t14) && t15.some(t => /Backup nel Drive/.test(t)));
  const col = await page.$eval('#bk-drive', x => [x.getAttribute('data-col'), getComputedStyle(x).backgroundColor, getComputedStyle(x).color]);
  c('D03', 'colore tortora con scritta morello (data-col=alt)', col.join(' '), col[0] === 'alt' && col[1] === 'rgb(216, 205, 176)' && col[2] === 'rgb(91, 42, 107)');
  c('D04', 'la nota spiega dove vanno i file', await page.textContent('#bk-righe'), /Gestionale Spazio Ireos/.test(await page.textContent('#bk-righe')));
  // file che «Scarica» produce, per confrontare il contenuto
  const scaricati = {}; for (const id of ['col', 'uso', 'dip']) { const [d] = await Promise.all([page.waitForEvent('download'), page.evaluate(i => bkScarica(i), id)]); scaricati[d.suggestedFilename().split(' - ')[1]] = JSON.parse(fs.readFileSync(await d.path(), 'utf8')); }
  await page.click('#bk-drive'); let e = await esito(page);
  const files = Object.values(D.files); const cart = files.find(f => f.mimeType === FOLD); const caricati = files.filter(f => f.mimeType !== FOLD);
  c('D05', 'esito: tre app caricate nella cartella', e, /✅ Caricati nel Drive, cartella «Gestionale Spazio Ireos»: /.test(e) && ['Collaboratori', 'Rendicontazione progetti', 'Dipendenti'].every(n => e.indexOf(n) >= 0) /* rev 18: ordine delle righe nuovo */ && !/NON/.test(e));
  c('D06', 'cartella «Gestionale Spazio Ireos» creata (non c\'era) e i 3 file dentro', (cart && cart.name) + ' · ' + caricati.map(f => f.name).join(' | '), cart && cart.name === 'Gestionale Spazio Ireos' && caricati.length === 3 && caricati.every(f => f.parents[0] === cart.id));
  c('D07', 'nomi dei file come «Scarica tutti» (Backup di tutto - ‹app› - ggmmmaa - rev15 - HH.MM.json)', caricati.map(f => f.name).join(' | '), caricati.every(f => /^Backup di tutto - (Collaboratori|Rendicontazione progetti|Dipendenti) - \d{2}[a-z]{3}\d{2} - rev(1[5-9]|[2-9]\d) - \d{2}\.\d{2}\.json$/.test(f.name)));
  const ugu = caricati.every(f => { const a = JSON.parse(f.content), x = scaricati[f.name.split(' - ')[1]]; const tog = o => { const z = JSON.parse(JSON.stringify(o)); delete z.creato; delete z.__creato; return JSON.stringify(z); }; return tog(a) === tog(x); });
  c('D08', 'contenuto di ogni file = quello di «Scarica» (salvo la data di creazione)', ugu, ugu);
  // 2) secondo giro: la cartella c'è già, si usa quella, file NUOVI (nessuna sovrascrittura), nessun nuovo accesso Google
  await page.click('#bk-drive'); e = await esito(page); const files2 = Object.values(D.files);
  c('D09', 'secondo giro: stessa cartella, 3 file in più (quelli di prima restano), un solo accesso Google', files2.filter(f => f.mimeType === FOLD).length + ' cartelle · ' + files2.filter(f => f.mimeType !== FOLD).length + ' file · accessi ' + await page.evaluate(() => window.__accessi),
    files2.filter(f => f.mimeType === FOLD).length === 1 && files2.filter(f => f.mimeType !== FOLD).length === 6 && await page.evaluate(() => window.__accessi) === 1);
  // 3) un caricamento che fallisce e uno che arriva corto: lo dice, non dice «tutti»
  D.rotto = 'Rendicontazione'; D.corto = 'Dipendenti'; await page.click('#bk-drive'); e = await esito(page);
  c('D10', 'caricamento fallito e file arrivato a metà: «NON caricati» con i due nomi, Collaboratori caricato', e, /Caricati.*Collaboratori/.test(e) && /NON caricati: .*Rendicontazione progetti \(Google Drive ha risposto 500\)/.test(e) && /NON caricati: .*Dipendenti \(arrivati \d+ byte su \d+\)/.test(e) /* rev 18: ordine nuovo */);
  // 4) sessione scaduta
  D.rotto = null; D.corto = null; D.scaduto = true; await page.click('#bk-drive'); e = await esito(page);
  c('D11', 'sessione Google scaduta: «NON caricato» e al giro dopo si richiede l\'accesso', e, /NON caricato nel Drive: sessione Google scaduta/.test(e));
  D.scaduto = false; await page.click('#bk-drive'); e = await esito(page);
  c('D12', 'ripremendo: nuovo accesso e caricamento riuscito', e + ' · accessi ' + await page.evaluate(() => window.__accessi), /✅ Caricati/.test(e) && await page.evaluate(() => window.__accessi) === 2);
  // doppio clic: un solo giro
  const prima = Object.values(D.files).length; await page.dblclick('#bk-drive'); await esito(page); await page.waitForTimeout(500);
  c('D13', 'doppio clic: un solo caricamento (3 file, non 6)', Object.values(D.files).length - prima, Object.values(D.files).length - prima === 3);
  // localStorage delle app non toccato
  const lsDopo = await page.evaluate(() => [localStorage.getItem('spazioireos_opoc'), localStorage.getItem('usoint-p-p1'), localStorage.getItem('spazioireos_reportore_v1')]);
  c('D14', 'i dati delle app nel browser non cambiano', lsDopo.map(x => (x || '').length).join(','), lsDopo[0] === SEME.spazioireos_opoc && lsDopo[1] === SEME['usoint-p-p1'] && lsDopo[2] === SEME.spazioireos_reportore_v1);
  c('D15', '0 errori di pagina', page._err.join(' | '), page._err.length === 0); await ctx.close();
  // 5) Google non caricato
  ({ ctx, page } = await apri('integrata', nuovoDrive(), { google: false })); await page.click('#bk-drive'); e = await esito(page);
  c('D16', 'senza Google: «Google non ancora caricato», niente caricato', e, /NON caricato nel Drive: Google non ancora caricato/.test(e)); await ctx.close();
  // 6) browser senza dati: il pulsante non c'è
  ({ ctx, page } = await apri('integrata', nuovoDrive(), { vuoto: true }));
  c('D17', 'senza dati nel browser il pulsante non compare', await page.$eval('#bk-drive', x => getComputedStyle(x).display), await page.$eval('#bk-drive', x => getComputedStyle(x).display) === 'none'); await ctx.close();
  // 7) telefono
  ({ ctx, page } = await apri('integrata', nuovoDrive(), { w: 390 }));
  const mis = await page.evaluate(() => { const r = document.getElementById('bk-drive').getBoundingClientRect(); return [document.documentElement.scrollWidth, Math.round(r.right), Math.round(r.height)]; });
  c('D18', '390px: niente scorrimento laterale, pulsante dentro lo schermo e alto almeno 32px', mis.join(' · '), mis[0] <= 390 && mis[1] <= 390 && mis[2] >= 32);
  await page.screenshot({ path: path.join(__dirname, 'out', 'int-rev15-390.png') }).catch(() => {}); await ctx.close();
  console.log(`\n=== int-rev15: ${ok} superati, ${ko} falliti ===`); await b.close(); process.exit(ko ? 1 : 0);
})();
