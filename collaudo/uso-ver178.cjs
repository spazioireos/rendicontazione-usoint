// uso-ver178 (13/12/2026, Christian: «Nu* per quanto rimane da fare»): i tre Excel di USOINT nello standard A4 del §10.9 (ExcelJS).
// Confronto con la ver177 in /uso177/ (localizza.py da origin/main): tutti i numeri e le scritte della ver177 ci sono ancora;
// A4, una pagina in larghezza, intestazione ripetuta, «Pagina N di M», autore; LibreOffice → PDF in A4. SOLO DATI INVENTATI.
//   NODE_PATH=/opt/node-tools/node_modules PORTA=8340 node collaudo/uso-ver178.cjs [cartella-png]
const L = require('./uso-a01-lib.cjs'); const { c } = L; const fs = require('fs'), path = require('path'), cp = require('child_process');
const XLSX = require('/home/user/ore-mensili-dipendenti/collaudo/.strumenti/node_modules/xlsx'); const EJ = require(__dirname + '/comune/.strumenti/node_modules/exceljs');
const PNG = process.argv[2] || ''; const OUT = __dirname + '/out/v178'; fs.mkdirSync(OUT, { recursive: true });
const MES = ['GEN', 'FEB', 'MAR', 'APR', 'MAG', 'GIU', 'LUG', 'AGO', 'SET', 'OTT', 'NOV', 'DIC'];
function md(o, n) { const a = Array.from({ length: n }, () => Array(12).fill(0)); Object.keys(o).forEach(k => { const [y, m] = k.split('-'); a[+y][MES.indexOf(m)] = o[k]; }); return a; }
const P = (nome, ore, x) => L.pers(2, Object.assign({ nome, voce: 'EDUCATORE', inq: 'D1', oreT: 400, eur: 22.99, cofin: 920, aOre: [200, 200], md: md(ore, 2) }, x || {}));
const B = (voce, imp, x) => L.bene(2, Object.assign({ voce, forf: imp, cofin: 100, aImp: [imp / 2, imp / 2], md: md({}, 2) }, x || {}));
const pA = L.prog('pa', 'PRJ EXCEL', '2026-01-01', '2027-12-31', 2, { personnel: [P('ALFA PROVA', { '0-GEN': 67.5, '0-FEB': 10, '1-MAR': 12.5 }), P('BETA PROVA', { '0-GEN': 8, '0-OTT': 20 }, { cessato: '2026-10-31' })],
  beni: [B('MATERIALI', 1000, { md: md({ '0-GEN': 150.5, '1-APR': 99.99 }, 2) })], fatture: [{ data: '2026-09-30', numero: '2026/7', tipo: 'acconto', importo: 1234.56 }, { data: '2026-12-15', numero: '2026/9', tipo: 'saldo', importo: 800 }] });
const KV = { 'usoint-idx': [{ id: 'pa', title: 'PRJ EXCEL', start: '2026-01-01', end: '2027-12-31', vincolo: false }], 'usoint-p-pa': pA, 'usoint-orelav': { 'alfa prova': { 2026: [70, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] } } };
const gma = d => String(d.getUTCDate()).padStart(2, '0') + '/' + String(d.getUTCMonth() + 1).padStart(2, '0') + '/' + d.getUTCFullYear();
function valori(f) { const wb = XLSX.readFile(f, { cellDates: true }); const n = [], s = [];
  wb.SheetNames.forEach(sn => XLSX.utils.sheet_to_json(wb.Sheets[sn], { header: 1, raw: true }).forEach(r => r.forEach(v => { if (v == null || v === '') return; if (typeof v === 'number') n.push(Math.round(v * 100) / 100); else if (v instanceof Date) s.push(gma(v)); else s.push(String(v).trim()); })));
  return { n, s, fogli: wb.SheetNames }; }
const contiene = (A, Bv) => { const m = {}; Bv.forEach(x => m[x] = (m[x] || 0) + 1); const k = []; A.forEach(x => { if (m[x]) m[x]--; else k.push(x); }); return k; };
async function stampa(f) { const wb = new EJ.Workbook(); await wb.xlsx.readFile(f); return wb.worksheets.map(ws => ({ n: ws.name, ok: ws.pageSetup.paperSize === 9 && ws.pageSetup.fitToWidth === 1 && !!ws.pageSetup.printTitlesRow && /Pagina &P di &N/.test((ws.headerFooter || {}).oddFooter || ''), a: wb.creator })); }
function pdf(f) { const d = OUT + '/pdf'; fs.mkdirSync(d, { recursive: true }); try { cp.execSync('cd ' + JSON.stringify(d) + ' && timeout 120 soffice --headless --convert-to pdf ' + JSON.stringify(f) + ' >/dev/null 2>&1'); } catch (e) {}
  const p = path.join(d, path.basename(f).replace(/\.xlsx$/, '.pdf')); if (!fs.existsSync(p)) return null; const i = cp.execSync('pdfinfo ' + JSON.stringify(p)).toString(); return { p, pag: +(/Pages:\s+(\d+)/.exec(i) || [0, 0])[1], a4: /\(A4\)/.test(i) }; }
async function scarica(T, azione, nome) { const [dl] = await Promise.all([T.page.waitForEvent('download', { timeout: 20000 }).catch(() => null), azione()]); if (!dl) return null; const f = OUT + '/' + nome + ' ' + dl.suggestedFilename(); await dl.saveAs(f); return { f, nome: dl.suggestedFilename() }; }
async function tutto(app) { const { ctx } = await L.contesto({ kv: KV }); const T = await L.pagina(ctx); await T.page.setViewportSize({ width: 1400, height: 900 });
  await T.page.goto(L.BASE + app + '/index.html'); await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 30000 });
  const o = {};
  await T.page.evaluate(() => { const el = [...document.querySelectorAll('div')].filter(d => getComputedStyle(d).cursor === 'pointer' && /PRJ EXCEL/.test(d.innerText)); el[el.length - 1].click(); });
  await T.page.waitForFunction(() => /BUDGET\/PREVENTIVO|Torna a budget/.test(document.body.innerText), null, { timeout: 15000 });
  o.prog = await scarica(T, () => T.page.click('button:has-text("📊 Excel")'), app);
  await T.page.click('button:text-matches("^(←|⬅️)")').catch(() => {}); await L.aspetta(T, 500);
  await T.page.waitForFunction(() => /I tuoi Progetti/.test(document.body.innerText), null, { timeout: 15000 }).catch(() => {});
  await T.page.click('button:has-text("👥 Riepilogo operatori")'); await L.aspetta(T, 1500);
  await T.page.locator('button', { hasText: 'ALFA PROVA' }).first().click(); await L.aspetta(T, 600);
  o.pers = await scarica(T, () => T.page.click('button:has-text("📄 Excel")'), app);
  const s = T.page.locator('select').first(); const v = await s.evaluate(s => { const x = [...s.options].find(o => /TUTTE LE PERSONE/.test(o.text)); return x ? x.value : null; }); if (v) await s.selectOption(v); await L.aspetta(T, 600);
  o.tutti = await scarica(T, () => T.page.click('button:has-text("📄 Excel")'), app);
  o.err = L.err(T); o.T = T; o.ctx = ctx; return o; }
(async () => {
  const V = await tutto('uso177'), N = await tutto(process.env.USO_APP || 'uso');
  const nomi = { prog: 'Excel del progetto', pers: 'Riepilogo di una persona', tutti: 'Riepilogo di tutte le persone' };
  for (const k of Object.keys(nomi)) { const a = V[k], b = N[k];
    c('X-' + k, nomi[k] + ': si scarica con le due versioni', 'stesso nome salvo la versione', (a && a.nome) + ' → ' + (b && b.nome), a && b && a.nome.replace(/ver1\d\d/, 'v').replace(/\d\d\.\d\d\.xlsx/, '') === b.nome.replace(/ver1\d\d/, 'v').replace(/\d\d\.\d\d\.xlsx/, ''));
    if (!a || !b) continue; const A = valori(a.f), Bv = valori(b.f);
    const mn = contiene(A.n, Bv.n);
    // scritte: un titolo diviso in più fogli («PERSONALE — 2026» → «PERSONALE — 2026 — ore») vale se una scritta nuova comincia così; una data «AAAA-MM-GG» vale se c'è come data vera
    const iso = x => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(x); return m ? m[3] + '/' + m[2] + '/' + m[1] : x; };
    const ms = contiene(A.s.map(iso), Bv.s).filter(x => !Bv.s.some(y => y.indexOf(x + ' — ') === 0));
    c('N-' + k, nomi[k] + ': tutti i numeri della ver177 ci sono ancora', A.n.length + ' numeri', 'mancano ' + mn.length + ': ' + mn.slice(0, 6).join(' '), mn.length === 0);
    c('S-' + k, nomi[k] + ': tutte le scritte della ver177 ci sono ancora', A.s.length + ' scritte', 'mancano ' + ms.length + ': ' + ms.slice(0, 4).join(' | '), ms.length === 0);
    const st = await stampa(b.f); c('P-' + k, nomi[k] + ': A4, una pagina in larghezza, intestazione ripetuta, «Pagina N di M», autore Christian', st.length + ' fogli', JSON.stringify(st.filter(x => !x.ok)), st.length && st.every(x => x.ok && x.a === 'Christian'));
    const p = pdf(b.f); c('D-' + k, nomi[k] + ': LibreOffice → PDF in A4', 'A4', p && ('pagine ' + p.pag), p && p.a4 && p.pag >= 1);
    if (PNG && p) cp.execSync('pdftoppm -png -r 60 -f 1 -l 1 ' + JSON.stringify(p.p) + ' ' + JSON.stringify(path.join(PNG, 'uso178-' + k)));
  }
  const wb = new EJ.Workbook(); await wb.xlsx.readFile(N.prog.f);
  c('M-01', 'Excel del progetto: fogli divisi (budget personale e beni, per anno ore, euro e beni, Riepilogo, Fatture)', '10 fogli, nessuno oltre 20 colonne', wb.worksheets.map(w => w.name + ':' + w.columnCount).join(' '), wb.worksheets.length === 10 && wb.worksheets.every(w => w.columnCount <= 20));
  const ff = wb.getWorksheet('Fatture'); let dataOk = false; ff && ff.eachRow(r => r.eachCell(cl => { if (cl.value instanceof Date && cl.numFmt === 'dd/mm/yy') dataOk = true; }));
  c('M-02', 'Fatture: data vera in gg/mm/aa, importi in €', 'data e € #,##0.00', String(dataOk), dataOk);
  c('M-03', 'Errori di pagina', '0 e 0', V.err.length + ' e ' + N.err.length, !V.err.length && !N.err.length);
  await V.ctx.close(); await N.ctx.close();
  L.fine('uso-ver178'); await L.chiudi();
})().catch(e => { console.error(e); process.exit(1); });
