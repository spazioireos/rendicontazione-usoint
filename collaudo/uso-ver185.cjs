// uso-ver185 (18/12/2026, Christian: «Permettimi anche di caricare un file Excel con il preventivo e far sì che tu mi faccia una proposta di autocompilazione
// delle voci» → «1, nella vista budget 2, si aggiungono 3, sì»). Vista BUDGET: «📥 Carica preventivo Excel» → riquadro con le voci proposte (spunte) →
// «✔ Inserisci le voci spuntate» le mette nel budget (prima nelle righe vuote, poi in fondo), serve 💾. Confronto con la ver184 in /uso184/.
// File INVENTATI da collaudo/genera-preventivo-prova.py. Banco comune 8340.
//   NODE_PATH=/opt/node-tools/node_modules PORTA=8340 node collaudo/uso-ver185.cjs [cartella PNG]
const L = require('./uso-a01-lib.cjs'); const { c } = L;
const path = require('path'); const fs = require('fs'); const { execSync } = require('child_process');
const PNG = process.argv[2] || ''; if (PNG) fs.mkdirSync(PNG, { recursive: true });
const DIR = path.join(__dirname, 'out', 'preventivi'); execSync('python3 ' + JSON.stringify(path.join(__dirname, 'genera-preventivo-prova.py')) + ' ' + JSON.stringify(DIR));
const F = n => path.join(DIR, n);
function kv() {
  const P = [L.pers(2, { nome: 'GIÀ PRESENTE', voce: 'VOCE ESISTENTE', oreT: 10, eur: 20, aOre: [10, 0] }), L.pers(2), L.pers(2)];
  return { 'usoint-idx': [{ id: 'p1', title: 'LAVORO PREVENTIVO', start: '2026-01-01', end: '2027-12-31' }],
    'usoint-p-p1': L.prog('p1', 'LAVORO PREVENTIVO', '2026-01-01', '2027-12-31', 2, { personnel: P, beni: [L.bene(2)] }) };
}
async function apri(app, w) {
  const { ctx } = await L.contesto({ kv: kv(), dsf: PNG ? 2 : 1 }); const T = await L.pagina(ctx);
  await T.page.setViewportSize({ width: w || 1500, height: 950 });
  await T.page.goto(L.BASE + app + '/index.html'); await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 });
  await T.page.evaluate(() => { const el = [...document.querySelectorAll('div')].filter(d => getComputedStyle(d).cursor === 'pointer' && /LAVORO PREVENTIVO/.test(d.innerText)); el[el.length - 1].click(); });
  await T.page.waitForFunction(() => /BUDGET\/PREVENTIVO/.test(document.body.innerText), null, { timeout: 15000 }); await L.aspetta(T, 400);
  return { ctx, T };
}
const carica = async (T, f) => { await T.page.evaluate(() => { const i = document.querySelector('.uso-prev-file'); if (i) i.value = ''; }); /* come fa il pulsante prima di aprire la scelta del file */ await T.page.setInputFiles('.uso-prev-file', F(f)); await L.aspetta(T, 700); };
const righe = T => T.page.evaluate(() => [...document.querySelectorAll('.uso-prev-tbl tbody tr')].map(tr => [...tr.querySelectorAll('td')].slice(1).map(td => td.innerText.trim()).join('|')));
const salva = async T => { const b = T.page.locator('.uso-topbar button', { hasText: '💾 Salva' }); if (await b.count() && await b.isEnabled()) { await b.click(); await L.aspetta(T, 400); } };
const dati = async T => JSON.parse(await L.ls(T, 'usoint-p-p1'));
const shot = async (T, nome) => { if (PNG) await T.page.screenshot({ path: path.join(PNG, nome), fullPage: false }); };
(async () => {
  { const { ctx, T } = await apri('uso184');
    c('E00', 'ver184 (confronto): nessun pulsante «Carica preventivo Excel»', '0', String(await T.page.locator('.uso-prev-b').count()), (await T.page.locator('.uso-prev-b').count()) === 0);
    await ctx.close(); }
  { const { ctx, T } = await apri('uso');
    const tx = await L.testo(T);
    c('E01', 'Targhetta (letta dal file)', L.TARGA, (tx.match(/ver1\d\d · \d\d[a-z]{3}\d\d/) || [''])[0], tx.indexOf(L.TARGA) >= 0);
    c('E02', 'Vista BUDGET: pulsante «📥 Carica preventivo Excel» alto almeno 32px', '1 · ≥32', (await T.page.locator('.uso-prev-b').count()) + ' · ' + await T.page.locator('.uso-prev-b').evaluate(b => Math.round(b.getBoundingClientRect().height)),
      (await T.page.locator('.uso-prev-b').count()) === 1 && (await T.page.locator('.uso-prev-b').evaluate(b => b.getBoundingClientRect().height)) >= 32);
    await carica(T, 'ats.xlsx'); const r = await righe(T); const tb = await T.page.locator('.uso-prev-box').innerText().catch(() => '');
    c('E03', 'ATS: trova il foglio giusto e la colonna SPAZIO IREOS (salta la legenda, gli altri partner, le righe a zero e i riepiloghi)', '5 voci · PEF prova · SPAZIO IREOS',
      r.length + ' · ' + (/Foglio «PEF prova»/.test(tb)) + ' · ' + (/SPAZIO IREOS/.test(tb)), r.length === 5 && /Foglio «PEF prova»/.test(tb) && /SPAZIO IREOS/.test(tb));
    c('E04', 'Righe proposte', 'Educatore 200×24,50=4.900 cof 700 · Esperto 40×25,64 · Operatore condiviso 50 h (quota Ireos 1.000) · 2 beni', r.join(' ⏎ '),
      r[0] === 'Personale|Educatore di prova|200,00|24,50|4.900,00|700,00|' && r[1] === 'Personale|Esperto di prova|40,00|25,64|1.025,60|102,56|' &&
      r[2] === 'Personale|Operatore condiviso|50,00|20,00|1.000,00|50,00|' && r[3] === 'Beni e servizi|Materiale per laboratori|—|—|1.500,00|0,00|' && r[4] === 'Beni e servizi|Servizio di trasporto|—|—|8.000,00|0,00|');
    c('E05', 'Totale delle voci spuntate', '16.425,60 · 852,56', /16\.425,60/.test(tb) + ' · ' + /852,56/.test(tb), /16\.425,60/.test(tb) && /852,56/.test(tb));
    await shot(T, 'uso185-proposta-1500.png');
    c('E06', 'Prima di «Inserisci» il lavoro salvato non cambia', '3 righe di personale, 1 bene', (await dati(T)).personnel.length + ' · ' + (await dati(T)).beni.length, (await dati(T)).personnel.length === 3 && (await dati(T)).beni.length === 1);
    // tolgo la spunta al «Servizio di trasporto»
    await T.page.locator('.uso-prev-tbl tbody tr').nth(4).locator('input[type=checkbox]').uncheck(); await L.aspetta(T, 200);
    const ok = await T.page.locator('.uso-prev-ok').innerText();
    c('E07', 'Togliendo una spunta il pulsante dice 4', '(4)', ok, /\(4\)/.test(ok));
    T.risposte.push({ re: /Inserite 4 voci/ }); await T.page.locator('.uso-prev-ok').click(); await L.aspetta(T, 500);
    const msg = (T.dialoghi.find(d => /Inserite/.test(d.msg)) || {}).msg || '';
    c('E08', 'Avviso dopo l\'inserimento', '4 voci (3 personale, 1 beni) · nome da scrivere · 💾', msg.replace(/\n/g, ' ⏎ '), /Inserite 4 voci dal preventivo \(3 di personale, 1 di beni e servizi\)/.test(msg) && /💾 Salva/.test(msg));
    c('E09', 'Il riquadro si chiude', '0', String(await T.page.locator('.uso-prev-box').count()), (await T.page.locator('.uso-prev-box').count()) === 0);
    await salva(T); const d = await dati(T);
    const pv = d.personnel.map(p => (p.nome || '-') + ':' + (p.voce || '-') + ':' + p.oreT + ':' + p.eur + ':' + p.cofin + ':' + (p.aOre || []).join('/') + ':' + !!p.aAuto);
    c('E10', 'Personale dopo il 💾: la riga esistente resta, le 2 vuote prese per prime, la terza in fondo; annualità sulla prima (automatica)', '4 righe',
      pv.join(' ⏎ '), pv.length === 4 && pv[0] === 'GIÀ PRESENTE:VOCE ESISTENTE:10:20:0:10/0:false' && pv[1] === '-:Educatore di prova:200:24.5:700:200/0:true' &&
      pv[2] === '-:Esperto di prova:40:25.64:102.56:40/0:true' && pv[3] === '-:Operatore condiviso:50:20:50:50/0:true');
    const bv = d.beni.map(b => (b.voce || '-') + ':' + b.forf + ':' + b.cofin + ':' + (b.aImp || []).join('/'));
    c('E11', 'Beni dopo il 💾: la riga vuota presa, il trasporto (senza spunta) no', 'Materiale per laboratori:1500:0:1500/0', bv.join(' ⏎ '), bv.length === 1 && bv[0] === 'Materiale per laboratori:1500:0:1500/0');
    // ricarico lo stesso file: le voci già inserite non sono spuntate
    await carica(T, 'ats.xlsx'); const r2 = await righe(T);
    const spunte = await T.page.locator('.uso-prev-tbl tbody input[type=checkbox]').evaluateAll(a => a.map(x => x.checked ? 1 : 0).join(''));
    c('E12', 'Ricaricando: le 4 voci già inserite sono «già nel budget» e senza spunta, il trasporto spuntato', '00001 · 4 «già nel budget»', spunte + ' · ' + r2.filter(x => /già nel budget/.test(x)).length,
      spunte === '00001' && r2.filter(x => /già nel budget/.test(x)).length === 4);
    await T.page.locator('.uso-prev-no').click(); await L.aspetta(T, 300);
    c('E13', '«Annulla» chiude senza scrivere niente', 'riquadro chiuso · 💾 spento', (await T.page.locator('.uso-prev-box').count()) + ' · ' + (await T.page.locator('.uso-topbar button', { hasText: 'Salv' }).isDisabled()),
      (await T.page.locator('.uso-prev-box').count()) === 0 && (await T.page.locator('.uso-topbar button', { hasText: 'Salv' }).isDisabled()));
    // file semplice (un solo ente)
    await carica(T, 'semplice.xlsx'); const r3 = await righe(T); const tb3 = await T.page.locator('.uso-prev-box').innerText().catch(() => '');
    c('E14', 'File di un solo ente: totali della riga, «ore» minuscolo e costo scritto «22,50»', 'Animatore 120×22,50 cof 270 · Affitto 1.500 · totali della riga',
      r3.join(' ⏎ ') + ' · ' + /totali della riga/.test(tb3), r3.length === 2 && r3[0] === 'Personale|Animatore di prova|120,00|22,50|2.700,00|270,00|' && r3[1] === 'Beni e servizi|Affitto sala|—|—|1.500,00|0,00|' && /totali della riga/.test(tb3));
    await T.page.locator('.uso-prev-no').click(); await L.aspetta(T, 200);
    // file senza intestazione
    T.risposte.push({ re: /non ho trovato voci/ }); await carica(T, 'vuoto.xlsx');
    const m2 = (T.dialoghi.find(d => /non ho trovato voci/.test(d.msg)) || {}).msg || '';
    c('E15', 'File senza intestazione riconoscibile: lo dice e non apre niente', 'avviso · nessun riquadro', m2.slice(0, 90).replace(/\n/g, ' ') + ' · ' + await T.page.locator('.uso-prev-box').count(),
      /non ho trovato voci da proporre/.test(m2) && (await T.page.locator('.uso-prev-box').count()) === 0);
    // file non Excel
    fs.writeFileSync(path.join(DIR, 'rotto.xlsx'), 'questo non è un excel');
    T.risposte.push({ re: /.*/ }); await carica(T, 'rotto.xlsx');
    c('E16', 'File rotto: nessun riquadro, nessun errore di pagina', '0 · 0', (await T.page.locator('.uso-prev-box').count()) + ' · ' + L.err(T).length, (await T.page.locator('.uso-prev-box').count()) === 0 && L.err(T).length === 0);
    // vista MESI: il pulsante non c'è
    await T.page.locator('.uso-topbar button', { hasText: /^2026$/ }).first().click(); await L.aspetta(T, 500);
    c('E17', 'Vista MESI: niente pulsante del preventivo', '0', String(await T.page.locator('.uso-prev-b').count()), (await T.page.locator('.uso-prev-b').count()) === 0);
    c('E18', 'Nessun errore di pagina', '0', L.err(T).length + ' ' + L.err(T).join(' | ').slice(0, 200), L.err(T).length === 0);
    await ctx.close(); }
  { const { ctx, T } = await apri('uso', 390); await carica(T, 'ats.xlsx');
    const sw = await T.page.evaluate(() => document.documentElement.scrollWidth);
    c('E19', '390px: con la proposta aperta niente scorrimento laterale della pagina (la tabella scorre nel suo riquadro)', '≤390', String(sw), sw <= 390);
    await shot(T, 'uso185-proposta-390.png'); await ctx.close(); }
  L.fine('uso-ver185'); await L.chiudi();
})().catch(e => { console.error(e); process.exit(1); });
