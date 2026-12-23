// int-rev18 — pagina integrata rev 18 (23/12/2026): «📦 Backup di tutto il gestionale» (dati del browser + cloud + Drive).
// Banco comune (porta 8340) con la FINTA Firebase e un FINTO Google Drive. Confronto con la rev 17 in /integrata17/.
// Dati INVENTATI. Uso: node collaudo/int-rev18.cjs   (prima: bash collaudo/comune/prepara-comune.sh 8340)
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = 'http://127.0.0.1:' + (process.env.PORTA || '8340');
let ok = 0, ko = 0; const c = (id, f, e, cond) => { cond ? ok++ : ko++; console.log((cond ? 'OK  ' : 'KO  ') + id + ' | ' + f + ' | ' + String(e).slice(0, 300)); };
const A = 'spazio-ireos-foglio-ore', B = 'rendicontazione-usoint';
const B64 = Buffer.from('DOCUMENTO FIRMATO DI PROVA').toString('base64');
const LS = { spazioireos_opoc: JSON.stringify([{ sheet: 'ALFA PROVA', name: 'ALFA PROVA', years: { '2026': { default_rate: 20, services: [], payments: [] } } }]),
  'usoint-idx': JSON.stringify([{ id: 'p1', title: 'LAVORO DEL BROWSER', start: '2026-01-01', end: '2026-12-31' }]), 'usoint-p-p1': JSON.stringify({ id: 'p1', title: 'LAVORO DEL BROWSER', personnel: [], beni: [] }),
  spazioireos_reportore_v1: JSON.stringify({ version: 4, dipendenti: [{ id: 'd1', nome: 'BETA BROWSER' }], dati: {} }),
  spazioireos_contratto_template_v1: 'MODELLO-C-DEL-BROWSER', spazioireos_piva_modello: JSON.stringify({ nome: 'Modello prova.docx', b64: 'UEsDBBQAAAAI', quando: 1 }) };
function seme(conB, sessA) { const s = { id: 'r18-' + Math.random(),
  [A]: { reset: true, users: [{ email: 'spazioireos@gmail.com', password: 'prova123', uid: 'ADMIN0001' }, { email: 'operatore@prova.it', password: 'prova123', uid: 'W0000001' }],
    docs: { 'users/ADMIN0001': { role: 'admin', name: 'AMMINISTRAZIONE PROVA' }, 'users/W0000001': { role: 'worker', cognome: 'GAMMA', nome: 'PROVA', name: 'GAMMA PROVA', creato: { __ts: 1765000000000 } },
      'timesheets/W0000001__2026_11_0': { workerUid: 'W0000001', year: 2026, month: 11, days: { 3: { t1f: '09:00', t1t: '12:00' } } },
      'lightsheets/L1': { nome: 'DELTA LIGHT' }, 'svccaps/W0000001__0': { ore: 100 }, 'caps/C1': { ore: 5 }, 'locks/2026_10': { locked: true },
      'report-ore-mensile/ADMIN0001': { version: 4, dipendenti: [{ id: 'd1', nome: 'BETA CLOUD' }, { id: 'd2', nome: 'EPSILON CLOUD' }], dati: { '2026-11': {} }, modelli: { p: 'MODELLO-P-DEL-CLOUD', c: 'MODELLO-C-DEL-CLOUD' } },
      'anagrafiche/AN1': { codice: 'GAM1', cognome: 'GAMMA', nome: 'PROVA', dip: false, col: true, piva: true, legami: {}, diff: [], ver: 1 },
      'incarichiPiva/I1': { anaId: 'AN1', nome: 'GAMMA PROVA', oggetto: 'INCARICO DI PROVA', tariffa: 20 },
      'allegatiPiva/AX1': { anaId: 'AN1', nome: 'GAMMA PROVA', tipo: 'contratto', nomeFile: 'firmato.pdf', mime: 'application/pdf', byte: Buffer.from(Buffer.from(B64, 'base64')).length, parti: 1 },
      'allegatiPiva/AX1/parti/0000': { i: 0, b64: B64 } },
    session: { email: sessA || 'spazioireos@gmail.com', app: '[DEFAULT]' } },
  [B]: { reset: true, users: [{ email: 'christian@prova.it', password: 'usoint1', uid: 'UB000001' }],
    docs: { 'users/UB000001/kv/usoint-idx': { v: JSON.stringify([{ id: 'q1', title: 'LAVORO DEL CLOUD', start: '2026-01-01', end: '2026-12-31' }]) }, 'users/UB000001/kv/usoint-p-q1': { v: JSON.stringify({ id: 'q1', title: 'LAVORO DEL CLOUD', personnel: [], beni: [] }) } } } };
  if (conB) s[B].session = { email: 'christian@prova.it', app: 'usointegr' }; if (sessA === null) delete s[A].session; return s; }
function nuovoDrive() { return { files: {}, n: 0 }; }
async function collegaDrive(ctx, D) {
  await ctx.route(/https:\/\/www\.googleapis\.com\/(upload\/)?drive\/v3\/files.*/, async r => {
    const req = r.request(), u = new URL(req.url()), m = req.method(), body = req.postData() || ''; const json = o => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(o) });
    if (m === 'GET') { const q = u.searchParams.get('q') || ''; const par = (q.match(/^'([^']*)' in parents/) || [])[1];
      if (par) return json({ files: Object.values(D.files).filter(f => f.parents[0] === par && f.mimeType !== 'application/vnd.google-apps.folder').sort((a, b) => b.t - a.t).map(f => ({ name: f.name, size: String(f.content.length), createdTime: new Date(f.t).toISOString() })) });
      const nm = (q.match(/name='([^']*)'/) || [])[1]; return json({ files: Object.values(D.files).filter(f => f.name === nm).map(f => ({ id: f.id })) }); }
    if (u.pathname === '/drive/v3/files') { const meta = JSON.parse(body); const id = 'f' + (++D.n); D.files[id] = { id, name: meta.name, mimeType: meta.mimeType, parents: ['root'], content: '', t: Date.now() }; return json({ id }); }
    const bnd = (req.headers()['content-type'].match(/boundary=(.+)$/) || [])[1]; const parti = body.split('--' + bnd).slice(1, -1).map(x => x.slice(x.indexOf('\r\n\r\n') + 4).replace(/\r\n$/, ''));
    const meta = JSON.parse(parti[0]); const id = 'f' + (++D.n); D.files[id] = { id, name: meta.name, parents: meta.parents, content: parti[1], t: Date.now() + D.n };
    return json({ id, name: meta.name, size: String(Buffer.byteLength(parti[1])) });
  });
  await ctx.addInitScript(() => { window.google = { accounts: { oauth2: { initTokenClient: o => ({ requestAccessToken: () => setTimeout(() => o.callback({ access_token: 'tok-finto' }), 10) }) } } }; });
}
(async () => {
  const b = await chromium.launch();
  async function apri(cart, opz) { opz = opz || {};
    const ctx = await b.newContext({ viewport: { width: opz.w || 1280, height: 900 }, deviceScaleFactor: process.env.FOTO ? 2 : 1, acceptDownloads: true });
    await ctx.addInitScript(a => { window.__FAKEFB_SEED__ = a.s; try { if (!localStorage.getItem('__s18')) { localStorage.setItem('__s18', '1'); for (const k in a.ls) localStorage.setItem(k, a.ls[k]); if (a.vecchio) localStorage.setItem('spazioireos_integrato_ultimodrive', a.vecchio); } } catch (e) {} },
      { s: seme(opz.conB, opz.sessA), ls: LS, vecchio: opz.vecchio || null });
    if (opz.deny) await ctx.addInitScript(d => { window.__fakefb = { deny: d }; }, opz.deny);
    const D = nuovoDrive(); await collegaDrive(ctx, D);
    const page = await ctx.newPage(); page._err = []; page.on('pageerror', e => page._err.push(e.message)); page._dlg = []; page.on('dialog', d => { page._dlg.push(d.message()); d.accept(); });
    await page.goto(BASE + '/' + cart + '/index.html'); await page.waitForTimeout(800); await page.click('#btn-backup');
    if (cart === 'integrata') await page.waitForFunction(() => !/leggo|controllo l’accesso/.test(document.getElementById('bk-righe').textContent), null, { timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(200); return { ctx, page, D }; }
  const riga = (p, nome) => p.$$eval('#bk-righe .bk-riga', (rs, n) => { const r = rs.find(x => x.querySelector('.bk-nome') && x.querySelector('.bk-nome').firstChild.textContent.trim() === n); return r ? r.innerText.replace(/\s+/g, ' ') : ''; }, nome);
  const scarica = async (p, id) => { const [d] = await Promise.all([p.waitForEvent('download'), p.evaluate(i => bkScarica(i), id)]); return { nome: d.suggestedFilename(), o: JSON.parse(fs.readFileSync(await d.path(), 'utf8')) }; };
  const scritture = p => p.evaluate(() => (window.__fakefb && __fakefb.log || []).filter(o => /set|update|delete|batch|add/i.test(o.op)).length);

  // rev 17: solo dati del browser
  let V = await apri('integrata17'); const t17 = await V.page.textContent('#bk-righe'); await V.ctx.close();
  c('R00', 'la rev 17 non legge il cloud', t17, !/cloud \(Firebase\)/.test(t17) && /Fogli ore e Anagrafiche/.test(t17));

  // 1) amministratore collegato in A, B non collegato
  let { ctx, page, D } = await apri('integrata');
  c('R01', 'titolo e targhetta', (await page.textContent('#bk-velo .bk-box h2')) + ' · ' + await page.textContent('.rev'), /Backup di tutto il gestionale/.test(await page.textContent('#bk-velo .bk-box h2')) && /^rev (18|19|[2-9]\d) · \d{2}[a-z]{3}\d{2}$/.test(await page.textContent('.rev'))); /* rev 19: riquadro del backup per id, revisione 18 o successiva (attesa aggiornata, non aggirata) */
  const sez = await page.$$eval('.bk-sez', xs => xs.map(x => x.textContent));
  c('R02', 'tre parti: browser, cloud, Drive', sez.join(' | '), sez.length === 3 && /browser/.test(sez[0]) && /cloud/.test(sez[1]) && /Drive/.test(sez[2]));
  c('R03', 'progetto A collegato come amministratore', await riga(page, 'Progetto Fogli ore · Dipendenti · Anagrafiche · Titolari'), /collegato come amministratore/.test(await riga(page, 'Progetto Fogli ore · Dipendenti · Anagrafiche · Titolari')));
  c('R04', 'progetto B non collegato, con «🔑 Collega»', await riga(page, 'Progetto Rendicontazione progetti'), /non collegato.*Collega/.test(await riga(page, 'Progetto Rendicontazione progetti')));
  c('R05', 'riga Fogli ore con i conteggi', await riga(page, 'Fogli ore'), /2 operatori · 1 foglio .*Backup JSON/.test(await riga(page, 'Fogli ore')));
  c('R06', 'riga Dipendenti dal cloud', await riga(page, 'Dipendenti'), /2 dipendenti · 1 mese — dal cloud/.test(await riga(page, 'Dipendenti')));
  c('R07', 'riga Anagrafiche', await riga(page, 'Anagrafiche'), /1 scheda — come/.test(await riga(page, 'Anagrafiche')));
  c('R08', 'riga Titolari con modello e documenti', await riga(page, 'Titolari P.IVA'), /1 incarico e il modello Word \(dal browser\) · 1 documento firmato: chiede se metterli/.test(await riga(page, 'Titolari P.IVA')));
  c('R09', 'Rendicontazione: copia del browser finché B non è collegato', await riga(page, 'Rendicontazione progetti'), /copia di questo browser \(1 lavoro\)/.test(await riga(page, 'Rendicontazione progetti')));
  // file uno per uno, controllati con la funzione di controllo dell'app di origine
  const fo = await scarica(page, 'fo'), dip = await scarica(page, 'dip'), ana = await scarica(page, 'ana'); page._dlg = []; const tp = await scarica(page, 'tp');
  c('R10', 'nomi dei file', [fo.nome, dip.nome, ana.nome, tp.nome].join(' | '), [fo, dip, ana, tp].every(x => /^Backup di tutto - (Fogli ore|Dipendenti|Anagrafiche|Titolari P\.IVA) - \d{2}[a-z]{3}\d{2} - rev(18|19|[2-9]\d) - \d{2}\.\d{2}\.json$/.test(x.nome)));
  c('R11', 'Fogli ore: sei collection con i documenti seminati, data in {seconds,nanoseconds}', JSON.stringify(fo.o).slice(0, 200),
    fo.o.__app === 'Fogli ore' && fo.o.__schema === 1 && fo.o.users.length === 2 && fo.o.timesheets.length === 1 && fo.o.lightsheets.length === 1 && fo.o.svccaps.length === 1 && fo.o.caps.length === 1 && fo.o.locks.length === 1
    && fo.o.timesheets[0].id === 'W0000001__2026_11_0' && JSON.stringify(Object.keys(fo.o.users.find(u => u.id === 'W0000001').creato).sort()) === '["nanoseconds","seconds"]');
  c('R12', 'Dipendenti: documento del cloud, version 4, modelli del cloud + quelli del browser (vince il browser)', JSON.stringify(dip.o.modelli), dip.o.version === 4 && dip.o.dipendenti.length === 2 && dip.o.modelli.c === 'MODELLO-C-DEL-BROWSER' && dip.o.modelli.p === 'MODELLO-P-DEL-CLOUD');
  c('R13', 'Titolari: domanda sui documenti, poi incarichi, modello e documento firmato intero', page._dlg.join(' / ').slice(0, 120) + ' · ' + (tp.o.allegati || []).length,
    page._dlg.length === 1 && /document[oi] firmat[oi]/.test(page._dlg[0]) && tp.o.incarichi.length === 1 && tp.o.modello && tp.o.modello.nome === 'Modello prova.docx' && tp.o.allegati[0].b64 === B64);
  const ip = await ctx.newPage(); await ip.goto(BASE + '/fo/index.html'); await ip.waitForTimeout(800);
  const vfo = await ip.evaluate(o => { try { return foBackupControlla(o); } catch (e) { return { err: e.message }; } }, fo.o);
  c('R14', 'Fogli ore accetta il file (foBackupControlla)', JSON.stringify(vfo).slice(0, 200), vfo && vfo.ok === true);
  await ip.goto(BASE + '/anag/index.html'); await ip.waitForTimeout(800);
  const van = await ip.evaluate(o => { try { return controllaBackup(o); } catch (e) { return ['ERR ' + e.message]; } }, ana.o);
  c('R15', 'Anagrafiche accetta il file (controllaBackup)', JSON.stringify(van), Array.isArray(van) && van.length === 0);
  await ip.goto(BASE + '/tpiva/index.html'); await ip.waitForTimeout(800);
  const vtp = await ip.evaluate(o => { try { return controllaBackup(o); } catch (e) { return ['ERR ' + e.message]; } }, tp.o);
  c('R16', 'Titolari accetta il file con i documenti (controllaBackup)', JSON.stringify(vtp), Array.isArray(vtp) && vtp.length === 0); await ip.close();
  // collegamento del progetto B dal riquadro
  await page.click('button:has-text("Collega")'); await page.fill('#bk-em-B', 'christian@prova.it'); await page.fill('#bk-pw-B', 'sbagliata'); await page.click('#bk-ok-B'); await page.waitForTimeout(400);
  c('R17', 'password sbagliata: lo dice', await riga(page, 'Progetto Rendicontazione progetti'), /Accesso non riuscito: mail o password non giuste/.test(await riga(page, 'Progetto Rendicontazione progetti')));
  await page.fill('#bk-pw-B', 'usoint1'); await page.click('#bk-ok-B'); await page.waitForFunction(() => /dal cloud, come «💾/.test(document.getElementById('bk-righe').textContent), null, { timeout: 8000 }).catch(() => {});
  c('R18', 'B collegato: Rendicontazione dal cloud', await riga(page, 'Rendicontazione progetti'), /1 lavoro — dal cloud/.test(await riga(page, 'Rendicontazione progetti')));
  const uso = await scarica(page, 'uso');
  c('R19', 'Rendicontazione: chiavi del cloud nel formato del «💾 Backup dati»', Object.keys(uso.o).join(','), uso.o.__app === 'USOINT' && uso.o.__schema === 1 && /LAVORO DEL CLOUD/.test(uso.o['usoint-idx']) && uso.o['usoint-p-q1'] && !uso.o['usoint-p-p1']);
  // Drive: ultimo backup, elenco, caricamento
  c('R20', 'Drive: nessun backup registrato → avviso rosso', await page.textContent('#bk-righe'), /Nessun «☁️ Backup nel Drive» registrato da questo browser/.test(await page.textContent('#bk-righe')));
  page._dlg = []; await page.click('#bk-drive'); await page.waitForFunction(() => { const t = document.getElementById('bk-esito').textContent; return t && t.indexOf('⏳') < 0; }, null, { timeout: 15000 }).catch(() => {});
  const es = await page.textContent('#bk-esito'), car = Object.values(D.files).filter(f => /^Backup di tutto/.test(f.name));
  c('R21', 'Backup nel Drive: sei file (anche quelli del cloud), una sola domanda sui documenti', es + ' · ' + car.length + ' · dom ' + page._dlg.length, /✅ Caricati.*Collaboratori · Fogli ore · Dipendenti · Anagrafiche · Titolari P\.IVA · Rendicontazione progetti/.test(es) && !/NON/.test(es) && car.length === 6 && page._dlg.length === 1);
  const ult = await page.textContent('#bk-righe');
  c('R22', 'dopo il caricamento: «Ultimo: oggi», niente avviso rosso', ult, /Ultimo: \d{2}\/\d{2}\/\d{4} alle/.test(ult) && !/fanne uno adesso/.test(ult));
  await page.click('text=Guarda nel Drive'); await page.waitForFunction(() => /Nella cartella/.test(document.getElementById('bk-righe').textContent), null, { timeout: 8000 }).catch(() => {});
  c('R23', '«🔄 Guarda nel Drive» elenca la cartella', await page.textContent('#bk-righe'), /Nella cartella «Gestionale Spazio Ireos»: 6 file\. Ultimi: (Rendicontazione progetti|Titolari P\.IVA|Fogli ore|Dipendenti|Anagrafiche|Collaboratori) \(\d{2}\/\d{2}\/\d{4}, /.test(await page.textContent('#bk-righe')));
  // Scarica tutti
  let nd = 0; page.on('download', () => nd++); page._dlg = []; await page.click('#bk-tutti'); await page.waitForTimeout(4500);
  c('R24', '«Scarica tutti»: sei file', nd + ' · dom ' + page._dlg.length, nd === 6 && page._dlg.length === 1);
  c('R25', 'niente scritto in nessun database', await scritture(page), await scritture(page) === 0);
  c('R26', 'i dati delle app nel browser non cambiano', '', await page.evaluate(ls => Object.keys(ls).every(k => localStorage.getItem(k) === ls[k]), LS));
  const colori = await page.$$eval('#bk-velo .bk-box button', bs => bs.map(x => x.getAttribute('data-col'))); /* rev 19: solo il riquadro del backup */
  c('R27', 'pulsanti del riquadro tortora (data-col=alt)', colori.join(','), colori.every(x => x === 'alt'));
  if (process.env.FOTO) await page.screenshot({ path: process.env.FOTO + '-1280.png', fullPage: true });
  c('R28', '0 errori di pagina', page._err.join(' | '), page._err.length === 0); await ctx.close();

  // 2) backup nel Drive vecchio di 10 giorni
  ({ ctx, page } = await apri('integrata', { vecchio: new Date(Date.now() - 10 * 86400000).toISOString() }));
  c('R29', 'ultimo backup di 10 giorni fa: avviso rosso', await page.textContent('#bk-righe'), /ha 10 giorni: fanne uno adesso/.test(await page.textContent('#bk-righe'))); await ctx.close();

  // 3) browser entrato con un operatore: niente dati del cloud, Dipendenti e Titolari dal browser
  ({ ctx, page } = await apri('integrata', { sessA: 'operatore@prova.it' }));
  c('R30', 'operatore: «non è l’amministratore», con «🔑 Collega»', await riga(page, 'Progetto Fogli ore · Dipendenti · Anagrafiche · Titolari'), /operatore@prova\.it, che non è l’amministratore.*Collega/.test(await riga(page, 'Progetto Fogli ore · Dipendenti · Anagrafiche · Titolari')));
  c('R31', 'operatore: Fogli ore da collegare, Dipendenti e Titolari dal browser', [await riga(page, 'Fogli ore'), await riga(page, 'Dipendenti'), await riga(page, 'Titolari P.IVA')].join(' / '),
    /collega il progetto/.test(await riga(page, 'Fogli ore')) && /copia di questo browser \(1 dipendente/.test(await riga(page, 'Dipendenti')) && /solo il modello Word/.test(await riga(page, 'Titolari P.IVA')));
  const tpl = await scarica(page, 'tp');
  c('R32', 'Titolari dal browser: solo il modello, nessun incarico (il ripristino non cancella niente)', JSON.stringify(tpl.o).slice(0, 160), tpl.o.incarichi.length === 0 && tpl.o.modello.nome === 'Modello prova.docx');
  c('R33', 'operatore: niente scritto e la sessione non cambia', await scritture(page), await scritture(page) === 0 && /operatore@prova\.it/.test(await riga(page, 'Progetto Fogli ore · Dipendenti · Anagrafiche · Titolari'))); await ctx.close();

  // 4) lettura negata: lo dice e non offre il file
  ({ ctx, page } = await apri('integrata', { deny: [{ project: A, coll: 'timesheets', op: 'read' }] }));
  c('R34', 'lettura negata: «non letto: permesso negato», niente pulsante', await riga(page, 'Fogli ore'), /non letto: permesso negato/.test(await riga(page, 'Fogli ore')) && !/Scarica/.test(await riga(page, 'Fogli ore')));
  c('R35', 'le altre righe si leggono lo stesso', await riga(page, 'Anagrafiche'), /1 scheda/.test(await riga(page, 'Anagrafiche'))); await ctx.close();

  // 5) telefono
  ({ ctx, page } = await apri('integrata', { w: 390 }));
  if (process.env.FOTO) await page.screenshot({ path: process.env.FOTO + '-390.png', fullPage: true });
  const lar = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
  c('R36', '390px: niente scorrimento laterale', lar.join('/'), lar[0] <= lar[1]); await ctx.close();
  await b.close(); console.log('\nTOTALE: ' + ok + ' superati, ' + ko + ' falliti'); process.exit(ko ? 1 : 0);
})();
