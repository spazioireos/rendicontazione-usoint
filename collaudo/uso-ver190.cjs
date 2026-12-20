// uso-ver190 (20/12/2026, Christian: «ok 3» → «Sì, prepara l'anteprima»): codice operatore di Anagrafiche in USOINT.
// Pastiglia grigia col codice accanto al nome nel budget; tendina gialla per gli omonimi (codice · anno di nascita);
// il Riepilogo operatori tiene distinti gli omonimi; l'import dai Dipendenti li abbina col codice. Confronto con la ver189 in /uso189/.
// SOLO DATI INVENTATI.   NODE_PATH=/opt/node-tools/node_modules PORTA=8340 node collaudo/uso-ver190.cjs
const L = require('./uso-a01-lib.cjs'); const { c } = L;
const MES = ['GEN', 'FEB', 'MAR', 'APR', 'MAG', 'GIU', 'LUG', 'AGO', 'SET', 'OTT', 'NOV', 'DIC'];
const ANA = {
  'anagrafiche/A1': { cognome: 'ROSSI', nome: 'MARIO', codice: 'ROS1', dataNascita: '01/02/1980', dip: true },
  'anagrafiche/A2': { cognome: 'ROSSI', nome: 'MARIO', codice: 'ROS2', dataNascita: '03/04/1992', dip: true },
  'anagrafiche/A3': { cognome: 'BIANCHI', nome: 'ANNA', codice: 'BIA1', dataNascita: '05/06/1975', dip: true },
  'anagrafiche/A4': { cognome: 'VERDI', nome: 'LUCA', codice: 'VER1', dataNascita: '07/08/1970', col: true },
  'anagrafiche/A5': { cognome: 'VERDI', nome: 'LUCA', codice: 'VER2', dataNascita: '09/10/1960', col: true, archiviata: true }
};
const md = o => { const a = [Array(12).fill(0)]; Object.keys(o).forEach(m => { a[0][MES.indexOf(m)] = o[m]; }); return a; };
const P = (nome, ore, x) => L.pers(1, Object.assign({ nome, voce: 'EDUCATORE', oreT: 500, eur: 20, aOre: [500], md: md(ore || {}), eurOk: { 0: true } }, x || {}));
function KV(pers) { return { 'usoint-idx': [{ id: 'pa', title: 'PRJ A', start: '2026-01-01', end: '2026-12-31', vincolo: false }], 'usoint-p-pa': L.prog('pa', 'PRJ A', '2026-01-01', '2026-12-31', 1, { personnel: pers }) }; }
const PERS = () => [P('ROSSI MARIO', { GEN: 4 }), P('ROSSI MARIO', { GEN: 6 }), P('BIANCHI ANNA', { GEN: 3 }), P('GAMMA PROVA', { GEN: 2 }), P('VERDI LUCA', { GEN: 1 })];
const DIP = { dipendenti: [{ id: 'd1', nome: 'ROSSI MARIO', sigla: 'ROS1' }, { id: 'd2', nome: 'ROSSI MARIO', sigla: 'ROS2' }, { id: 'd3', nome: 'BIANCHI ANNA', sigla: 'BIA1' }],
  dati: { '2026-03': { d1: { giorni: { 1: 10 } }, d2: { giorni: { 1: 20 } }, d3: { giorni: { 1: 5 } } } } };
async function apri(app, opz) {
  const { ctx } = await L.contesto(Object.assign({ foDocs: ANA }, opz)); const T = await L.pagina(ctx);
  await T.page.setViewportSize({ width: opz.w || 1280, height: 900 });
  await T.page.goto(L.BASE + app + '/index.html'); await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 }); await L.aspetta(T, 600);
  return { ctx, T };
}
const budget = async T => { await T.page.evaluate(() => { const el = [...document.querySelectorAll('div')].filter(d => getComputedStyle(d).cursor === 'pointer' && /PRJ A/.test(d.innerText)); el[el.length - 1].click(); }); await T.page.waitForFunction(() => /BUDGET\/PREVENTIVO/.test(document.body.innerText), null, { timeout: 15000 }); await L.aspetta(T, 900); };
const righe = T => T.page.evaluate(() => [...document.querySelectorAll('input[list="uso-nomi-op"]')].map(inp => { const box = inp.parentElement; const sel = box.querySelector('select.uso-cod-sel'); const pill = box.querySelector('.uso-cod-pill');
  return { nome: inp.value, sel: sel ? { v: sel.value, o: [...sel.options].map(o => o.text), bg: getComputedStyle(sel).backgroundColor, bc: getComputedStyle(sel).borderTopColor } : null, pill: pill ? pill.innerText.trim() : null }; }));
const salva = async T => { const b = T.page.locator('button', { hasText: 'Salva' }).filter({ hasNotText: 'ore' }).first(); await b.click(); await L.aspetta(T, 900); };
const prj = async T => JSON.parse(await L.ls(T, 'usoint-p-pa'));
const riep = async T => { await T.page.locator('button', { hasText: 'Riepilogo operatori' }).first().click(); await T.page.waitForFunction(() => /importate|Nessun dato|Collega il gestionale|non riuscito|scegli un operatore/.test(document.body.innerText), null, { timeout: 15000 }).catch(() => {}); await L.aspetta(T, 1500); };
const opzioni = T => T.page.evaluate(() => { const s = document.querySelector('select'); return s ? [...s.options].map(o => o.text) : []; });
const indietro = async T => { T.risposte.push({}); await T.page.locator('button', { hasText: /^(←|⬅️)/ }).first().click().catch(() => {}); await L.aspetta(T, 800); if (!/I tuoi Progetti/.test(await L.testo(T))) { await T.page.locator('button', { hasText: /Indietro/ }).first().click().catch(() => {}); await L.aspetta(T, 800); } };
(async () => {
  /* ---------- A: budget con Anagrafiche leggibile ---------- */
  { const { ctx, T } = await apri('uso', { kv: KV(PERS()), dip: DIP });
    const tx = await L.testo(T); c('V01', 'Targhetta (letta dal file)', L.TARGA, (tx.match(/ver1\d\d · \d\d[a-z]{3}\d\d/) || [''])[0], tx.indexOf(L.TARGA) >= 0);
    await budget(T); let r = await righe(T);
    c('V02', 'BIANCHI ANNA: pastiglia grigia col codice di Anagrafiche', 'BIA1', r[2].pill, r[2].pill === 'BIA1' && !r[2].sel);
    c('V03', 'GAMMA PROVA (non in Anagrafiche): niente codice', 'niente', JSON.stringify([r[3].pill, r[3].sel]), !r[3].pill && !r[3].sel);
    c('V04', 'ROSSI MARIO (2 persone): tendina gialla bordo ambra con codice · anno', '— scegli — · ROS1 · 1980 · ROS2 · 1992', r[0].sel && r[0].sel.o.join(' · ') + ' | ' + r[0].sel.bg + ' ' + r[0].sel.bc,
      !!r[0].sel && r[0].sel.o.join('|') === '— scegli —|ROS1 · 1980|ROS2 · 1992' && r[0].sel.bg === 'rgb(255, 253, 231)' && r[0].sel.bc === 'rgb(245, 158, 11)' && !!r[1].sel);
    c('V05', 'VERDI LUCA (una archiviata): la tendina la dice', 'VER2 · 1960 (archiviata)', r[4].sel && r[4].sel.o.join(' · '), !!r[4].sel && r[4].sel.o.indexOf('VER2 · 1960 (archiviata)') >= 0);
    const sels = T.page.locator('select.uso-cod-sel'); await sels.nth(0).selectOption('ROS1'); await L.aspetta(T, 200); await sels.nth(1).selectOption('ROS2'); await L.aspetta(T, 200);
    let d = await prj(T); c('V06', 'Prima del 💾 l\'archivio non cambia', 'cod assente', JSON.stringify(d.personnel.map(p => p.cod || '')), d.personnel.every(p => !p.cod));
    await salva(T); d = await prj(T);
    c('V07', 'Col 💾 il codice scelto si salva nella riga', 'ROS1, ROS2', JSON.stringify(d.personnel.map(p => p.cod || '')), d.personnel[0].cod === 'ROS1' && d.personnel[1].cod === 'ROS2' && !d.personnel[2].cod);
    /* cambio del nome: codice rimesso da solo */
    const nomi = T.page.locator('input[list="uso-nomi-op"]'); await nomi.nth(3).fill('BIANCHI ANNA'); await L.aspetta(T, 300);
    r = await righe(T); c('V08', 'Scrivendo un nome con una sola persona in Anagrafiche il codice si mette da solo', 'BIA1', r[3].pill, r[3].pill === 'BIA1');
    await nomi.nth(3).fill('ROSSI MARIO'); await L.aspetta(T, 300); r = await righe(T);
    c('V09', 'Scrivendo un nome di due persone compare la tendina, vuota', '— scegli —', r[3].sel && r[3].sel.v, !!r[3].sel && r[3].sel.v === '');
    await nomi.nth(3).fill('GAMMA PROVA'); await L.aspetta(T, 300); await salva(T); d = await prj(T);
    c('V10', 'Tornando a un nome fuori da Anagrafiche il codice si toglie', '""', JSON.stringify(d.personnel[3].cod), !d.personnel[3].cod);
    /* Riepilogo */
    await indietro(T); await riep(T); let op = await opzioni(T);
    c('V11', 'Riepilogo: gli omonimi sono due persone distinte', 'ROSSI MARIO · ROS1 e · ROS2', op.filter(o => /ROSSI/.test(o)).join(' | '), op.indexOf('ROSSI MARIO · ROS1') >= 0 && op.indexOf('ROSSI MARIO · ROS2') >= 0);
    c('V12', 'Riepilogo: chi non ha omonimi resta come prima', 'BIANCHI ANNA, GAMMA PROVA', op.filter(o => /BIANCHI|GAMMA/.test(o)).join(' | '), op.indexOf('BIANCHI ANNA') >= 0 && op.indexOf('GAMMA PROVA') >= 0);
    let t = await L.testo(T); c('V13', 'Import: nessun omonimo bloccato, nessun non abbinato', 'niente', ((t.match(/Non abbinati:[^\n]*/) || [''])[0] + (t.match(/STESSO nome[^\n]*/) || [''])[0]) || 'niente', !/Non abbinati/.test(t) && !/STESSO nome in Dipendenti/.test(t));
    c('V14', 'Riquadro degli omonimi divisi', '«Persone con lo stesso nome … ROSSI MARIO»', (t.match(/👥 Persone con lo stesso nome[^\n]*/) || [''])[0].slice(0, 160), /Persone con lo stesso nome, tenute distinte col codice di Anagrafiche: [^\n]*ROSSI MARIO/.test(t));
    await T.page.locator('button', { hasText: 'Salva ore lavorate' }).first().click().catch(() => {}); await L.aspetta(T, 800);
    const ol = JSON.parse(await L.ls(T, 'usoint-orelav') || '{}');
    const g = k => ol[k] && ol[k]['2026'] ? ol[k]['2026'][2] : null;
    c('V15', 'Ore lavorate di marzo per codice (Dipendenti ROS1 10, ROS2 20, BIA1 5)', '10 · 20 · 5', [g('rossi mario#ROS1'), g('rossi mario#ROS2'), g('bianchi anna')].join(' · '), g('rossi mario#ROS1') === 10 && g('rossi mario#ROS2') === 20 && g('bianchi anna') === 5 && !ol['rossi mario']);
    const ro = await T.page.evaluate(() => { const s = document.querySelector('select'); const o = [...s.options].find(x => x.text === 'ROSSI MARIO · ROS2'); return o ? o.value : null; });
    await T.page.locator('select').first().selectOption(ro); await L.aspetta(T, 700); t = await L.testo(T);
    c('V16', 'Scheda di ROSSI MARIO · ROS2: rendicontate solo le sue (GEN 6)', 'Rendicontate nel 2026 6,00', (t.match(/Rendicontate nel 2026[^\n]*\n?[^\n]*/) || [''])[0].replace(/\s+/g, ' ').slice(0, 60), /Rendicontate nel 2026\s*\n?\s*6,00/.test(t));
    c('V17', 'Nessun errore di pagina', '0', T.errori.length + ' ' + T.errori.slice(0, 2).join(' | '), T.errori.length === 0);
    await ctx.close(); }
  /* ---------- B: confronto con la ver189 (stessi dati, codici già scelti) ---------- */
  { const pers = PERS(); pers[0].cod = 'ROS1'; pers[1].cod = 'ROS2';
    const { ctx, T } = await apri('uso189', { kv: KV(pers), dip: DIP }); await riep(T);
    const op = await opzioni(T); const t = await L.testo(T);
    c('V18', 'ver189: gli omonimi erano fusi e le loro ore NON si importavano', 'una sola «ROSSI MARIO» + avviso STESSO nome', op.filter(o => /ROSSI/.test(o)).join(' | ') + ' · ' + /STESSO nome in Dipendenti: ROSSI MARIO/.test(t), op.filter(o => /ROSSI/.test(o)).length === 1 && /STESSO nome in Dipendenti: ROSSI MARIO/.test(t));
    await ctx.close(); }
  /* ---------- C: senza omonimi, ver190 = ver189 ---------- */
  { const pers = () => [P('BIANCHI ANNA', { GEN: 3, MAR: 2 }), P('GAMMA PROVA', { GEN: 2 })];
    const dip = { dipendenti: [{ id: 'd3', nome: 'BIANCHI ANNA', sigla: 'BIA1' }], dati: { '2026-03': { d3: { giorni: { 1: 5, 2: 7.5 } } } } };
    const out = {};
    for (const app of ['uso189', 'uso']) { const { ctx, T } = await apri(app, { kv: KV(pers()), dip }); await riep(T);
      const op = await opzioni(T); await T.page.locator('button', { hasText: 'Salva ore lavorate' }).first().click().catch(() => {}); await L.aspetta(T, 800);
      const v = await T.page.evaluate(() => { const s = document.querySelector('select'); const o = [...s.options].find(x => x.text === 'BIANCHI ANNA'); return o.value; });
      await T.page.locator('select').first().selectOption(v); await L.aspetta(T, 700);
      out[app] = { op: op.join('|'), ol: await L.ls(T, 'usoint-orelav'), tx: (await L.testo(T)).replace(/ver1\d\d · \d+[a-z]+\d+/g, '').replace(/\d\d\/\d\d\/\d{4} alle \d\d\.\d\d/g, '') .split('\n').filter(x => /Lavorate|Rendicontate|Avanzo|BIANCHI/.test(x)).join('\n'), err: T.errori.length }; await ctx.close(); }
    c('V19', 'Senza omonimi: stessi operatori nel Riepilogo della ver189', out.uso189.op, out.uso.op, out.uso.op === out.uso189.op);
    c('V20', 'Senza omonimi: stesse ore lavorate salvate (usoint-orelav identico)', 'identico', out.uso.ol === out.uso189.ol ? 'identico' : out.uso.ol, out.uso.ol === out.uso189.ol && !!out.uso.ol);
    c('V21', 'Senza omonimi: stessi numeri nella scheda (lavorate, rendicontate, avanzo)', 'identici', out.uso.tx === out.uso189.tx ? 'identici' : out.uso.tx.slice(0, 120), out.uso.tx === out.uso189.tx && out.uso.err + out.uso189.err === 0); }
  /* ---------- D: Anagrafiche non leggibile (nessun accesso «dip») ---------- */
  { const pers = PERS(); pers[0].cod = 'ROS1'; pers[1].cod = 'ROS2';
    const { ctx, T } = await apri('uso', { kv: KV(pers) }); await budget(T); const r = await righe(T);
    c('V22', 'Senza Anagrafiche: niente tendine; restano le pastiglie dei codici già salvati', 'ROS1 · ROS2 · – · – · –', r.map(x => x.pill || '–').join(' · ') + (r.some(x => x.sel) ? ' + tendine' : ''), !r.some(x => x.sel) && r[0].pill === 'ROS1' && r[1].pill === 'ROS2' && !r[2].pill);
    await indietro(T); await riep(T); const op = await opzioni(T);
    c('V23', 'Senza Anagrafiche: due codici diversi salvati bastano a tenere distinti gli omonimi', 'ROSSI MARIO · ROS1 e · ROS2', op.filter(o => /ROSSI/.test(o)).join(' | '), op.indexOf('ROSSI MARIO · ROS1') >= 0 && op.indexOf('ROSSI MARIO · ROS2') >= 0);
    c('V24', 'Senza Anagrafiche: nessun errore di pagina', '0', T.errori.length + ' ' + T.errori.slice(0, 2).join(' | '), T.errori.length === 0);
    await ctx.close(); }
  /* ---------- E: omonimi senza codice scelto ---------- */
  { const { ctx, T } = await apri('uso', { kv: KV(PERS()), dip: DIP }); await riep(T); const t = await L.testo(T); const op = await opzioni(T);
    c('V25', 'Codice non ancora scelto: lo dice il Riepilogo', '«Codice da scegliere nel budget … ROSSI MARIO»', (t.match(/Codice da scegliere[^\n.]*/) || [''])[0] + ' / ' + op.join('|'), /Codice da scegliere nel budget[^\n]*ROSSI MARIO/.test(t) && op.some(o => /^ROSSI MARIO · codice da scegliere$/i.test(o)));
    await ctx.close(); }
  /* ---------- F: grafica 390px e 1280px ---------- */
  for (const w of [390, 1280]) { const { ctx, T } = await apri('uso', { kv: KV(PERS()), dip: DIP, w }); await budget(T);
    const m = await T.page.evaluate(() => { const s = document.querySelector('select.uso-cod-sel'); const inp = s.parentElement.querySelector('input[list]'); const a = s.getBoundingClientRect(), b = inp.getBoundingClientRect(); const cell = s.closest('div[style*="flex"]');
      return { sw: document.documentElement.scrollWidth, sovr: a.left < b.right - 1, h: Math.round(a.height), pill: (() => { const p = document.querySelector('.uso-cod-pill'); return p ? Math.round(p.getBoundingClientRect().height) : 0; })() }; });
    c('V26-' + w, w + 'px: la tendina sta accanto al nome senza coprirlo, pagina senza scorrimento laterale', 'sw ≤ ' + w, JSON.stringify(m), m.sw <= w && !m.sovr);
    if (w === 1280) await T.page.screenshot({ path: '/tmp/claude-0/s/844746487576/scratchpad/prev20/uso190-budget.png', clip: { x: 0, y: 150, width: 1280, height: 420 } }).catch(() => {});
    await ctx.close(); }
  L.fine('uso-ver190'); await L.chiudi();
})();
