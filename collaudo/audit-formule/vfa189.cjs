// V Formule App — USOINT ver189 (19/12/2026): le formule nate DOPO la ver180, estratte dal file vero e confrontate con un ricalcolo
// indipendente scritto dalla specifica (decisioni di Christian). SOLO DATI INVENTATI. Uso: node collaudo/audit-formule/vfa189.cjs [N]
//  A) parseNum (ver186): numero scritto all'italiana; il punto con al più 4 cifre dopo è un decimale («1234.56» = 1.234,56).
//  B) taglia4 (ver186): il quinto decimale non entra.  C) fmt4 (ver186): al più 4 decimali a video, almeno 2, migliaia col punto.
//  D) prevNum + prevLeggi (ver185): preventivo Excel → voci (Ore = personale con ore = totale ÷ costo unitario; il resto beni), «SPAZIO IREOS»
//     in ATS prende il suo totale e la sua quota cofinanziata, si ferma ai COSTI INDIRETTI, salta righe vuote, «TOTALE …» e importi a 0.
//  E) portaCosto + manualiDopo (ver182/183): il costo di dicembre dell'anno X passa agli anni dopo non impostati a mano (fino al primo
//     impostato a mano, saltando Tariffario e anni senza servizio); con «forza» anche gli anni impostati a mano elencati.
const fs = require('fs');
const src = fs.readFileSync(process.env.APPF || (__dirname + '/../../index.html'), 'utf8');
function prendi(inizio) { const i = src.indexOf(inizio); if (i < 0) throw new Error('manca ' + inizio); let j = src.indexOf('{', i), d = 0; for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (d === 0) break; } } return src.slice(i, j + 1); }
function prendiArrow(nome) { const i = src.indexOf('const ' + nome + '='); if (i < 0) throw new Error('manca ' + nome); let j = src.indexOf('{', i), d = 0; for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (d === 0) break; } } return src.slice(i, j + 1) + ';'; }
const t4 = /const taglia4=\(t\)=>[^;]*;?/.exec(src) || /taglia4=\(t\)=>String\(t\)\.replace\([^)]*\)/.exec(src);
const codice = [prendi('function R2('), prendi('function grp('), prendiArrow('parseNum'), prendiArrow('fmt4'), 'var taglia4=' + /taglia4=(\(t\)=>String\(t\)\.replace\(\/\(\[,\.\]\\d\{4\}\)\\d\+\/,"\$1"\))/.exec(src)[1] + ';',
  prendi('function prevNum('), prendi('function prevLeggi('), prendi('function dLoc('), prendi('function cessFase'), prendi('function assenteAnno'),
  prendi('function tarV'), prendi('function tarDal'), prendi('function rateM('), prendi('function portaCosto('), prendi('function manualiDopo(')].join('\n');
const A = {}; new Function('A', codice + ';Object.assign(A,{parseNum,fmt4,taglia4,prevNum,prevLeggi,portaCosto,manualiDopo,rateM});')(A);
let ok = 0, ko = 0;
function c(id, desc, att, eff, cond) { if (cond) ok++; else ko++; console.log(`${cond ? 'SUPERATO' : 'FALLITO '} ${id} | ${desc} | atteso ${att} | effettivo ${eff}`); }
let seed = 189; const r = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const N = parseInt(process.argv[2] || '4000', 10);
// --- riferimenti indipendenti ---
function cifreIt(intero) { const s = String(intero); let o = ''; for (let k = 0; k < s.length; k++) { if (k && (s.length - k) % 3 === 0) o += '.'; o += s[k]; } return o; }
function scriviIt(cent4, dec, migliaia) { // cent4 = intero in decimillesimi
  const neg = cent4 < 0; const a = Math.abs(cent4); const ip = Math.floor(a / 10000); let fr = String(a % 10000).padStart(4, '0');
  fr = fr.slice(0, dec); return (neg ? '-' : '') + (migliaia ? cifreIt(ip) : String(ip)) + (dec ? ',' + fr : ''); }
function attesoFmt4(cent4) { const neg = cent4 < 0; const a = Math.abs(cent4); let fr = String(a % 10000).padStart(4, '0'); while (fr.length > 2 && fr.endsWith('0')) fr = fr.slice(0, -1);
  return (neg && a ? '-' : '') + cifreIt(Math.floor(a / 10000)) + ',' + fr; }
// A) parseNum
{ let n = 0, diff = 0; const es = [];
  for (let t = 0; t < N; t++) { const v = Math.floor(r() * 99999999); const dec = Math.floor(r() * 5); const cent4 = Math.floor(v / 10 ** (4 - dec)) * 10 ** (4 - dec); const atteso = cent4 / 10000;
    const forme = [scriviIt(cent4, dec, false), scriviIt(cent4, dec, false).replace(',', '.')]; if (dec) forme.push(scriviIt(cent4, dec, true));
    for (const f of forme) { if (dec === 0 && f.indexOf('.') >= 0) continue; n++; const e = A.parseNum(f); if (Math.abs(e - atteso) > 1e-9) { diff++; if (es.length < 5) es.push(f + '→' + e + ' (atteso ' + atteso + ')'); } } }
  c('A01', `parseNum su ${n} numeri scritti in 2-3 modi (1234,56 · 1234.56 · 1.234,56), da 0 a 4 decimali`, '0 differenze', diff + ' differenze ' + es.join(' ; '), diff === 0);
  const casi = [['', 0], ['0', 0], ['12', 12], ['12,5', 12.5], ['12.5', 12.5], ['1.234,56', 1234.56], ['1234.5678', 1234.5678], ['1.234.567', 1234567], ['  7,25 ', 7.25], ['abc', 0]];
  const sb = casi.filter(([s, a]) => Math.abs(A.parseNum(s) - a) > 1e-9).map(x => x[0] + '→' + A.parseNum(x[0]));
  c('A02', 'parseNum casi a mano (vuoto, 0, intero, virgola, punto decimale, migliaia, 4 decimali, solo migliaia, spazi, testo)', '10/10', (10 - sb.length) + '/10 ' + sb.join(' '), sb.length === 0); }
// B) taglia4
{ const casi = [['12,34567', '12,3456'], ['12.345678', '12.3456'], ['12,3', '12,3'], ['12,3456', '12,3456'], ['1234', '1234'], ['0,00001', '0,0000']];
  const sb = casi.filter(([s, a]) => A.taglia4(s) !== a).map(x => x[0] + '→' + A.taglia4(x[0]));
  c('B01', 'taglia4: il quinto decimale non entra (virgola o punto), i numeri con meno decimali restano', casi.length + '/' + casi.length, (casi.length - sb.length) + '/' + casi.length + ' ' + sb.join(' '), sb.length === 0); }
// C) fmt4
{ let diff = 0; const es = [];
  for (let t = 0; t < N; t++) { const cent4 = Math.floor((r() - 0.3) * 2e9); const v = cent4 / 10000; const a = attesoFmt4(cent4), e = A.fmt4(v); if (a !== e) { diff++; if (es.length < 5) es.push(v + ': ' + e + ' vs ' + a); } }
  c('C01', `fmt4 su ${N} valori con al più 4 decimali (anche negativi): migliaia col punto, almeno 2 e al più 4 decimali`, '0 differenze', diff + ' ' + es.join(' ; '), diff === 0);
  const casi = [[0, '0,00'], [1.5, '1,50'], [18.33333333, '18,3333'], [2.67499999, '2,675'], [1551.825, '1.551,825'], [0.00005, '0,0001'], [-0.00004, '0,00'], [1234567.891234, '1.234.567,8912']];
  const sb = casi.filter(([v, a]) => A.fmt4(v) !== a).map(x => x[0] + '→' + A.fmt4(x[0]) + ' (atteso ' + x[1] + ')');
  c('C02', 'fmt4 casi a mano (zero, 18,3333…, mezzo decimillesimo arrotondato in su, negativo che arrotonda a zero, milioni)', casi.length + '/' + casi.length, (casi.length - sb.length) + '/' + casi.length + ' ' + sb.join(' '), sb.length === 0); }
// D) prevNum + prevLeggi
{ const pn = [['1.234,56', 1234.56], ['€ 1.234,56', 1234.56], [1234.5, 1234.5], ['1234.5', 1234.5], ['', 0], [NaN, 0], ['x', 0]];
  const sb = pn.filter(([s, a]) => Math.abs(A.prevNum(s) - a) > 1e-9);
  c('D01', 'prevNum (testo all\'italiana, euro, numero vero, vuoto, non numero)', pn.length + '/' + pn.length, (pn.length - sb.length) + '/' + pn.length, sb.length === 0);
  let diff = 0; const es = [];
  for (let t = 0; t < 300; t++) {
    const ats = r() < .5; const rows = [['PIANO ECONOMICO'], []]; if (ats) rows.push(['', '', '', '', '', '', 'CAPOFILA', '', 'SPAZIO IREOS', '']);
    rows.push(['VOCE', 'Descrizione', 'UNITÀ DI MISURA', 'QUANTITÀ', 'COSTO UNITARIO', 'TOTALE', ats ? 'TOTALE' : 'QUOTA COF.', ats ? 'QUOTA COF.' : '', ats ? 'TOTALE' : '', ats ? 'QUOTA COF.' : '']);
    const att = []; const nr = 2 + Math.floor(r() * 7);
    for (let k = 0; k < nr; k++) { const ore = r() < .5; const cu = Math.round((10 + r() * 30) * 100) / 100, q = Math.round(r() * 300); const tot = Math.round(cu * q * 100) / 100;
      const totSI = ats ? Math.round(tot * (0.2 + r() * 0.8) * 100) / 100 : tot; const cof = Math.round(totSI * r() * 0.3 * 100) / 100; const de = 'Voce ' + t + '.' + k + (r() < .3 ? '  con  spazi ' : '');
      if (r() < .15) { rows.push(['', '', '', '', '', '', '', '', '', '']); continue; }
      const it = r() < .5; const f = x => it ? x.toFixed(2).replace('.', ',') : x;
      rows.push(ats ? ['A.' + k, de, ore ? 'Ore' : 'a corpo', q, f(cu), f(tot), f(tot), '', f(totSI), f(cof)] : ['A.' + k, de, ore ? 'Ore' : 'a corpo', q, f(cu), f(tot), f(cof), '', '', '']);
      const quale = ats ? totSI : tot; if (quale > 0) att.push(ore && cu > 0 ? { tipo: 'P', voce: de.replace(/\s+/g, ' ').trim(), eur: cu, ore: Math.round(quale / cu * 100) / 100, imp: quale, cofin: Math.min(quale, cof) } : { tipo: 'B', voce: de.replace(/\s+/g, ' ').trim(), imp: quale, cofin: Math.min(quale, cof) }); }
    rows.push(['', 'TOTALE COSTI DIRETTI', '', '', '', 1, 1, '', 1, 1]); rows.push(['B', 'COSTI INDIRETTI', '', '', '', 99, 99, '', 99, 99]); rows.push(['B.1', 'Voce dopo gli indiretti', 'Ore', 1, 20, 20, 20, '', 20, 20]);
    const out = A.prevLeggi(rows); const e = (out && out.voci) || [];
    const same = e.length === att.length && e.every((v, k) => { const a = att[k]; return v.tipo === a.tipo && v.voce === a.voce && Math.abs(v.imp - a.imp) < 0.005 && Math.abs(v.cofin - a.cofin) < 0.005 && (v.tipo === 'B' || (Math.abs(v.eur - a.eur) < 0.005 && Math.abs(v.ore - a.ore) < 0.005)); }) && (out.partner === (ats ? 'SPAZIO IREOS' : ''));
    if (!same) { diff++; if (es.length < 3) es.push(`caso ${t} ats=${ats}: app ${JSON.stringify(e).slice(0, 200)} · atteso ${JSON.stringify(att).slice(0, 200)}`); } }
  c('D02', 'prevLeggi su 300 preventivi casuali (semplici e in ATS con SPAZIO IREOS, numeri veri e testo, righe vuote, TOTALE, COSTI INDIRETTI)', '0 differenze', diff + ' ' + es.join(' ; '), diff === 0);
  c('D03', 'prevLeggi senza intestazione COSTO UNITARIO → nessuna proposta', 'null', String(A.prevLeggi([['a', 'b'], ['c', 'd']])), A.prevLeggi([['a', 'b'], ['c', 'd']]) === null); }
// E) portaCosto + manualiDopo — riferimento indipendente
function cy3(y0, n) { return Array.from({ length: n }, (_, k) => ({ year: y0 + k })); }
function decIndip(p, y) { // costo di dicembre dell'anno y: ultimo cambio «dal mese» valido, poi costo dell'anno, poi budget
  let best = null; (p.eurDal || []).forEach(cc => { if (!(cc.eur > 0)) return; if (cc.yi > y) return; if (cc.yi < y && (cc.solo || (p.eurA && p.eurA[y] > 0))) return; if (!best || cc.yi > best.yi || (cc.yi === best.yi && cc.m > best.m)) best = cc; });
  return best ? best.eur : ((p.eurA && p.eurA[y]) || p.eur || 0); }
function portaIndip(p, X, cy, tar, forza) { const q = JSON.parse(JSON.stringify(p)); q.eurA = (q.eurA || []).slice(); while (q.eurA.length < cy.length) q.eurA.push(0); q.eurOk = q.eurOk || {}; q.eurAuto = q.eurAuto || {};
  const fz = forza || []; if (fz.length) q.eurDal = (q.eurDal || []).filter(cc => fz.indexOf(cc.yi) < 0);
  const vX = decIndip(p, X);
  // anni «toccati»: dopo X, non del Tariffario, in servizio, fino al primo impostato a mano (o quelli elencati in forza)
  const tocc = []; for (let y = X + 1; y < cy.length; y++) { if (tar[y] || (p.cessAnno != null && cy[y].year > p.cessAnno)) continue; const man = p.eurOk && p.eurOk[y] && !(p.eurAuto && p.eurAuto[y]); if (man) { if (fz.indexOf(y) >= 0) { tocc.push(y); continue; } if (fz.length) continue; break; } tocc.push(y); }
  if (!tocc.length) return p; const anyAu = tocc.some(y => p.eurAuto && p.eurAuto[y]);
  if (!(Math.abs(vX - (p.eur || 0)) > 1e-6) && !anyAu && !fz.length) return p;
  let last = X; for (let y = X + 1; y < cy.length; y++) { if (tar[y] || (p.cessAnno != null && cy[y].year > p.cessAnno)) continue; const man = p.eurOk && p.eurOk[y] && !(p.eurAuto && p.eurAuto[y]);
    if (man && fz.indexOf(y) < 0) { if (fz.length) continue; break; } const v = decIndip(q, last); if (v > 0) { q.eurA[y] = v; q.eurOk[y] = true; q.eurAuto[y] = true; } last = y; }
  return q; }
{ let diff = 0, n = 0; const es = [];
  for (let t = 0; t < N; t++) { const L = 2 + Math.floor(r() * 4), cy = cy3(2024, L); const p = { nome: 'X', eur: [20, 22.5, 25][Math.floor(r() * 3)], eurA: Array.from({ length: L }, () => r() < .4 ? [18, 24, 27.2][Math.floor(r() * 3)] : 0), eurOk: {}, eurAuto: {}, eurDal: [] };
    for (let y = 0; y < L; y++) { if (r() < .4) { p.eurOk[y] = true; if (r() < .4) p.eurAuto[y] = true; } }
    if (r() < .35) p.eurDal.push({ yi: Math.floor(r() * L), m: Math.floor(r() * 12), eur: [15, 26.5][Math.floor(r() * 2)] });
    const cess = r() < .2 ? 2024 + Math.floor(r() * L) : null; if (cess != null) { p.cessato = cess + '-06-30'; p.cessAnno = cess; }
    const tar = Array.from({ length: L }, () => r() < .1); const cRate = (nome, yr) => tar[yr - 2024] ? 30 : 0;
    const X = Math.floor(r() * (L - 1)); const forza = r() < .3 ? A.manualiDopo(p, X, cy, cRate).map(o => o.y) : null; n++;
    const a = A.portaCosto(p, X, cy, cRate, forza), b = portaIndip(p, X, cy, tar, forza);
    const nz = o => { const ea = (o.eurA || []).slice(); while (ea.length < L) ea.push(0); return JSON.stringify([ea, o.eurOk || {}, o.eurAuto || {}, o.eurDal || []]); }; // si confrontano i valori, non l'oggetto
    const fA = nz(a), fB = nz(b);
    if (fA !== fB) { diff++; if (es.length < 3) es.push(`caso ${t} X=${X} p=${JSON.stringify(p)} forza=${forza} app=${fA} indip=${fB}`); } }
  c('E01', `portaCosto su ${n} persone casuali (costi dell'anno, confermati, automatici, cambi «dal mese», cessazione, Tariffario, con e senza «forza»)`, '0 differenze', diff + ' ' + es.join(' ; '), diff === 0);
  // caso di Christian (ver183): 24 € nel 2024, 2025 e 2026 confermati per sbaglio a 27,20 → manualiDopo li elenca, con forza diventano 24
  const cy = cy3(2024, 3); const p = { nome: 'CALZA PROVA', eur: 27.2, eurA: [24, 27.2, 27.2], eurOk: { 0: true, 1: true, 2: true }, eurAuto: {}, eurDal: [] };
  const md = A.manualiDopo(p, 0, cy, () => 0); const q = A.portaCosto(p, 0, cy, () => 0, md.map(o => o.y));
  c('E02', 'caso della ver183: 2024 a 24 €, 2025-2026 confermati a 27,20 → li elenca, con OK diventano 24 automatici', '[1,2] · 24/24', JSON.stringify(md.map(o => o.y)) + ' · ' + q.eurA[1] + '/' + q.eurA[2], JSON.stringify(md.map(o => o.y)) === '[1,2]' && q.eurA[1] === 24 && q.eurA[2] === 24 && q.eurAuto[1] && q.eurAuto[2]);
  const q2 = A.portaCosto(p, 0, cy, () => 0, null); c('E03', 'stesso caso senza OK: gli anni impostati a mano restano', '27,2/27,2', q2.eurA[1] + '/' + q2.eurA[2], q2.eurA[1] === 27.2 && q2.eurA[2] === 27.2); }
console.log(`\n=== vfa189: ${ok} superati, ${ko} falliti ===`);
process.exit(ko ? 1 : 0);
